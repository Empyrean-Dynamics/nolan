//! `evidence`: the instrument behind the accuracy, time and memory report of
//! hyperjet. See README.md.

use evidence::accuracy;
use evidence::cases;
use evidence::measure::{self, Opts};
use evidence::refdata::Reference;
use evidence::render;
use evidence::results::{self, Results};
use evidence::sysinfo;
use evidence::verify;
use std::path::PathBuf;
use std::process::{Command, ExitCode};

#[global_allocator]
static ALLOC: evidence::alloc::Counting = evidence::alloc::Counting;

const USAGE: &str = "\
evidence accuracy [--write]
evidence speed  [--profiles release,cgu1,lto,lto-cgu1] [OPTIONS]
evidence memory [--profiles ...] [OPTIONS]
evidence render [--check] [--into PATH] [--results PATH]
evidence verify [FILE]

OPTIONS
  --repeats N       repeats of every timed route (default 101, at least 25)
  --target-ms T     milliseconds one repeat takes at least (default 0.3)
  --max-load X      refuse to start above this 1-minute load average (default 2.0)
  --wait-quiet S    wait up to S seconds for the load to fall under the limit (default 0;
                    the driver passes 300 to its runs, which follow a build)
  --platform ID     id of this machine in the file (default from the CPU name)
  --allow-dirty     measure a modified src/; output goes to results/<version>.dirty.json
  --smoke           few repeats, output to target/evidence-smoke/, for checking the machinery
  --out FILE        write here instead of results/<version>.json";

struct Args {
    rest: Vec<String>,
}

impl Args {
    fn flag(&mut self, name: &str) -> bool {
        let n = self.rest.len();
        self.rest.retain(|a| a != name);
        self.rest.len() != n
    }
    fn value(&mut self, name: &str) -> Option<String> {
        let i = self.rest.iter().position(|a| a == name)?;
        self.rest.remove(i);
        (i < self.rest.len()).then(|| self.rest.remove(i))
    }
}

fn fail(m: impl std::fmt::Display) -> ExitCode {
    eprintln!("error: {m}");
    ExitCode::FAILURE
}

struct Common {
    opts: Opts,
    out: PathBuf,
    profiles: Vec<String>,
}

fn output_path(a: &mut Args, smoke: bool, allow_dirty: bool) -> PathBuf {
    match a.value("--out") {
        Some(o) => PathBuf::from(o),
        None => results::output_path(
            results::release_number(&sysinfo::manifest_version()),
            smoke,
            allow_dirty,
        ),
    }
}

fn common(a: &mut Args) -> Result<Common, String> {
    let smoke = a.flag("--smoke");
    let allow_dirty = a.flag("--allow-dirty");
    let num = |a: &mut Args, n: &str, d: f64| -> Result<f64, String> {
        a.value(n)
            .map(|s| s.parse::<f64>().map_err(|_| format!("{n} wants a number")))
            .unwrap_or(Ok(d))
    };
    let repeats = num(a, "--repeats", if smoke { 5.0 } else { 101.0 })? as usize;
    let target_ms = num(a, "--target-ms", 0.3)?;
    let max_load = num(a, "--max-load", 2.0)?;
    let wait_quiet_s = num(a, "--wait-quiet", 0.0)? as u64;
    let platform = a
        .value("--platform")
        .unwrap_or_else(sysinfo::default_platform_id);
    let profiles = a
        .value("--profiles")
        .map(|s| s.split(',').map(String::from).collect())
        .unwrap_or_else(|| {
            results::profile_table("")
                .into_iter()
                .map(|p| p.id)
                .collect()
        });
    let out = output_path(a, smoke, allow_dirty);
    Ok(Common {
        opts: Opts {
            repeats,
            target_s: target_ms / 1e3,
            max_load,
            allow_dirty,
            platform,
            smoke,
            wait_quiet_s,
        },
        out,
        profiles,
    })
}

fn accuracy_cmd(mut a: Args) -> Result<(), String> {
    let write = a.flag("--write");
    let c = common(&mut a)?;
    let prov = if write {
        Some(measure::provenance(c.opts.allow_dirty)?)
    } else {
        None
    };
    let reference = Reference::load();
    let all = cases::all();
    for (ci, case) in all.iter().enumerate() {
        for k in &case.kernels {
            accuracy::check_kernel(case, ci, k, &reference)?;
        }
    }
    let t = std::time::Instant::now();
    let acc = accuracy::accuracy(&all, &reference);
    let fd = accuracy::finite_differences(&all, &reference);
    eprintln!(
        "accuracy and finite differences in {:.1} s",
        t.elapsed().as_secs_f64()
    );
    let mut r =
        Results::new(prov.unwrap_or_else(|| measure::provenance(true).expect("provenance")));
    r.accuracy = acc;
    r.finite_differences = fd;
    print!("{}", render::accuracy_summary(&r));
    if write {
        results::write_merged(&c.out, r)?;
        println!("wrote {}", c.out.display());
    }
    Ok(())
}

fn target_dir() -> PathBuf {
    std::env::var_os("CARGO_TARGET_DIR")
        .map(PathBuf::from)
        .unwrap_or_else(|| sysinfo::manifest_dir().join("target"))
}

/// Build each profile, run it as a child, merge what the children measured.
fn drive(what: &str, mut a: Args) -> Result<(), String> {
    let c = common(&mut a)?;
    c.opts.check()?;
    measure::provenance(c.opts.allow_dirty)?;
    let tmp = sysinfo::manifest_dir().join("target/evidence-partial");
    std::fs::create_dir_all(&tmp).map_err(|e| e.to_string())?;
    for p in &c.profiles {
        eprintln!("== {what}: building profile {p}");
        let st = Command::new("cargo")
            .args(["build", "--locked", "--profile", p, "--bin", "evidence"])
            .current_dir(sysinfo::manifest_dir())
            .status()
            .map_err(|e| format!("cargo: {e}"))?;
        if !st.success() {
            return Err(format!("cargo build --profile {p} failed"));
        }
    }
    let mut merged: Option<Results> = None;
    let mut first_platform = None;
    let mut last_load_after = f64::NAN;
    for p in &c.profiles {
        let part = tmp.join(format!("{what}-{p}.json"));
        let _ = std::fs::remove_file(&part);
        let mut cmd = Command::new(target_dir().join(p).join("evidence"));
        cmd.args([
            "measure",
            what,
            "--profile",
            p,
            "--platform",
            &c.opts.platform,
        ])
        .args(["--repeats", &c.opts.repeats.to_string()])
        .args(["--target-ms", &(c.opts.target_s * 1e3).to_string()])
        .args(["--max-load", &c.opts.max_load.to_string()])
        .args([
            "--wait-quiet",
            &c.opts
                .wait_quiet_s
                .max(if c.opts.smoke { 0 } else { 300 })
                .to_string(),
        ])
        .args(["--partial", part.to_str().unwrap()]);
        if c.opts.allow_dirty {
            cmd.arg("--allow-dirty");
        }
        if c.opts.smoke {
            cmd.arg("--smoke");
        }
        eprintln!("== {what}: running profile {p}");
        let st = cmd.status().map_err(|e| format!("{}: {e}", p))?;
        if !st.success() {
            return Err(format!("{what} run of profile {p} failed"));
        }
        let r = Results::read(&part)?;
        if let Some(pl) = r.platforms.first() {
            first_platform.get_or_insert_with(|| (pl.started.clone(), pl.load_before));
            last_load_after = pl.load_after;
        }
        match merged.as_mut() {
            None => merged = Some(r),
            Some(m) => m.merge(r)?,
        }
    }
    let mut merged = merged.ok_or("no profile was run")?;
    // The platform's run began with the first profile and ended with the last.
    if let (Some(pl), Some((started, before))) = (
        merged
            .platforms
            .iter_mut()
            .find(|q| q.id == c.opts.platform),
        first_platform,
    ) {
        pl.started = started;
        pl.load_before = before;
        pl.load_after = last_load_after;
    }
    results::write_merged(&c.out, merged)?;
    println!("wrote {}", c.out.display());
    Ok(())
}

fn measure_cmd(mut a: Args) -> Result<(), String> {
    let what = if a.rest.is_empty() {
        return Err("measure speed|memory".into());
    } else {
        a.rest.remove(0)
    };
    let profile = a.value("--profile").ok_or("--profile")?;
    let part = a.value("--partial").ok_or("--partial")?;
    let c = common(&mut a)?;
    if profile != measure::PROFILE {
        return Err(format!(
            "this binary was built with profile {}, not {profile}",
            measure::PROFILE
        ));
    }
    let r = match what.as_str() {
        "speed" => measure::speed(&profile, &c.opts)?,
        "memory" => measure::memory(&profile, &c.opts)?,
        w => return Err(format!("unknown measurement {w}")),
    };
    std::fs::write(&part, r.to_json()).map_err(|e| e.to_string())
}

fn render_cmd(mut a: Args) -> Result<(), String> {
    let check = a.flag("--check");
    let targets: Vec<PathBuf> = match a.value("--into") {
        Some(p) => vec![PathBuf::from(p)],
        None => render::TARGETS
            .iter()
            .map(|t| sysinfo::repo_root().join(t))
            .collect(),
    };
    let results_path = match a.value("--results") {
        Some(p) => PathBuf::from(p),
        None => {
            results::newest(&results::results_dir()).ok_or("no results file in results/ yet")?
        }
    };
    let block = render::render_block(&Results::read(&results_path)?);
    for target in targets {
        let text =
            std::fs::read_to_string(&target).map_err(|e| format!("{}: {e}", target.display()))?;
        let want =
            render::splice(&text, &block).map_err(|e| format!("{}: {e}", target.display()))?;
        if !check {
            std::fs::write(&target, want).map_err(|e| e.to_string())?;
            println!("wrote {} into {}", results_path.display(), target.display());
        } else if want == text {
            println!("{} matches {}", target.display(), results_path.display());
        } else {
            return Err(format!(
                "{} differs from the render of {}; run `evidence render`",
                target.display(),
                results_path.display()
            ));
        }
    }
    Ok(())
}

fn verify_cmd(mut a: Args) -> Result<(), String> {
    let path = match a.rest.pop() {
        Some(p) => PathBuf::from(p),
        None => {
            results::newest(&results::results_dir()).ok_or("no results file in results/ yet")?
        }
    };
    let text = std::fs::read_to_string(&path).map_err(|e| format!("{}: {e}", path.display()))?;
    let r: Results = serde_json::from_str(&text).map_err(|e| format!("{}: {e}", path.display()))?;
    let problems = verify::verify(&r, &text);
    if problems.is_empty() {
        println!("{}: ok", path.display());
        Ok(())
    } else {
        Err(problems.join("\n"))
    }
}

fn main() -> ExitCode {
    let mut args: Vec<String> = std::env::args().skip(1).collect();
    if args.is_empty() || args[0] == "--help" || args[0] == "-h" {
        println!("{USAGE}");
        return ExitCode::SUCCESS;
    }
    let cmd = args.remove(0);
    let a = Args { rest: args };
    let r = match cmd.as_str() {
        "accuracy" => accuracy_cmd(a),
        "speed" => drive("speed", a),
        "memory" => drive("memory", a),
        "measure" => measure_cmd(a),
        "render" => render_cmd(a),
        "verify" => verify_cmd(a),
        _ => Err(format!("unknown command {cmd}\n{USAGE}")),
    };
    match r {
        Ok(()) => ExitCode::SUCCESS,
        Err(e) => fail(e),
    }
}
