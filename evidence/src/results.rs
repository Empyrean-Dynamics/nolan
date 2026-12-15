//! The results file, schema `hyperjet-evidence/1`, and how several machines
//! merge into one.

use crate::accuracy::{AccuracyRow, FdRow};
use serde::{Deserialize, Serialize};
use std::collections::BTreeMap;
use std::path::{Path, PathBuf};

pub const SCHEMA: &str = "hyperjet-evidence/1";
/// Fewest repeats of a published speed row.
pub const MIN_REPEATS: usize = 25;

#[derive(Clone, Debug, Serialize, Deserialize, PartialEq)]
pub struct HyperjetProvenance {
    /// `hyperjet::version()` of the measured build.
    pub version: String,
    pub commit: String,
    pub dirty: bool,
    /// `git rev-parse HEAD:src`.
    pub src_tree: String,
}

#[derive(Clone, Debug, Serialize, Deserialize, PartialEq)]
pub struct Compared {
    pub version: String,
    pub features: Vec<String>,
}

#[derive(Clone, Debug, Serialize, Deserialize, PartialEq)]
pub struct Provenance {
    pub hyperjet: HyperjetProvenance,
    /// `git rev-parse HEAD:evidence/src`: the measuring code, which a run
    /// refuses to use with uncommitted changes.
    #[serde(default)]
    pub evidence_tree: String,
    pub compared: BTreeMap<String, Compared>,
    pub lockfile_sha256: String,
    pub reference_sha256: String,
    pub points: usize,
    pub points_seed: u64,
}

#[derive(Clone, Debug, Serialize, Deserialize)]
pub struct Platform {
    pub id: String,
    pub cpu: String,
    pub arch: String,
    pub os: String,
    pub rustc: String,
    pub threads: usize,
    pub started: String,
    pub load_before: f64,
    pub load_after: f64,
}

#[derive(Clone, Debug, Serialize, Deserialize)]
pub struct Profile {
    pub id: String,
    pub opt_level: u8,
    /// `false` or `"fat"`.
    pub lto: serde_json::Value,
    pub codegen_units: u32,
    pub rustflags: String,
}

/// The four profiles of `Cargo.toml`. A test holds this table to the manifest.
pub fn profile_table(rustflags: &str) -> Vec<Profile> {
    let p = |id: &str, lto: serde_json::Value, cgu: u32| Profile {
        id: id.into(),
        opt_level: 3,
        lto,
        codegen_units: cgu,
        rustflags: rustflags.into(),
    };
    let fat = || serde_json::json!("fat");
    vec![
        p("release", serde_json::json!(false), 16),
        p("cgu1", serde_json::json!(false), 1),
        p("lto", fat(), 16),
        p("lto-cgu1", fat(), 1),
    ]
}

#[derive(Clone, Copy, Debug, Serialize, Deserialize, PartialEq)]
pub struct Ns {
    pub median: f64,
    pub p10: f64,
    pub p90: f64,
}

#[derive(Clone, Debug, Serialize, Deserialize)]
pub struct SpeedRow {
    pub platform: String,
    pub profile: String,
    pub workload: String,
    pub n: usize,
    pub order: u8,
    #[serde(rename = "crate")]
    pub krate: String,
    pub route: String,
    pub documented: bool,
    pub ns: Ns,
    pub repeats: usize,
    pub calls_per_repeat: u64,
    /// Worst error of any returned order, over the largest entry, at all 32
    /// points, checked before the route was timed.
    pub checked_against_reference: f64,
}

#[derive(Clone, Debug, Serialize, Deserialize)]
pub struct BaselineRow {
    pub platform: String,
    pub profile: String,
    pub workload: String,
    pub n: usize,
    pub ns: Ns,
    pub repeats: usize,
}

#[derive(Clone, Debug, Serialize, Deserialize)]
pub struct MemoryRow {
    pub platform: String,
    pub profile: String,
    pub workload: String,
    pub n: usize,
    pub order: u8,
    #[serde(rename = "crate")]
    pub krate: String,
    pub route: String,
    /// Peak stack of one call net of the probe's floor; `null` when the
    /// reading is at or under the floor.
    pub stack_bytes: Option<u64>,
    pub floor_bytes: u64,
    /// Bytes requested from the heap by one call.
    pub heap_bytes: u64,
}

#[derive(Clone, Debug, Serialize, Deserialize)]
pub struct CalibrationRow {
    pub platform: String,
    pub profile: String,
    /// What a function must exceed to be seen.
    pub floor_bytes: u64,
    /// (requested frame bytes, use read back; null under the floor).
    pub known: Vec<(u64, Option<u64>)>,
}

/// The processor's clock during the timing of one profile, see [`crate::clock`].
#[derive(Clone, Debug, Serialize, Deserialize)]
pub struct ClockRow {
    pub platform: String,
    pub profile: String,
    /// Links of the probe's chain per nanosecond at the full clock.
    pub top_links_per_ns: f64,
    /// The share of it that a kept repeat had before and after.
    pub floor: f64,
    /// Repeats kept and thrown away, over all routes.
    pub kept: u64,
    pub discarded: u64,
}

#[derive(Clone, Debug, Serialize, Deserialize)]
pub struct Results {
    pub schema: String,
    pub provenance: Provenance,
    pub platforms: Vec<Platform>,
    pub profiles: Vec<Profile>,
    pub accuracy: Vec<AccuracyRow>,
    pub finite_differences: Vec<FdRow>,
    pub speed: Vec<SpeedRow>,
    pub baseline: Vec<BaselineRow>,
    pub clock: Vec<ClockRow>,
    pub memory: Vec<MemoryRow>,
    pub calibration: Vec<CalibrationRow>,
}

impl Results {
    pub fn new(provenance: Provenance) -> Results {
        Results {
            schema: SCHEMA.into(),
            provenance,
            platforms: vec![],
            profiles: vec![],
            accuracy: vec![],
            finite_differences: vec![],
            speed: vec![],
            baseline: vec![],
            clock: vec![],
            memory: vec![],
            calibration: vec![],
        }
    }

    /// Merge `new` into `self`: the machines and profiles of `new` replace
    /// their own rows and leave the others. Refuses when the two were not
    /// made from the same sources, lockfile and reference.
    pub fn merge(&mut self, new: Results) -> Result<(), String> {
        let timed = !new.speed.is_empty();
        let (a, b) = (&self.provenance, &new.provenance);
        for (what, x, y) in [
            (
                "hyperjet src tree",
                &a.hyperjet.src_tree,
                &b.hyperjet.src_tree,
            ),
            ("measuring code tree", &a.evidence_tree, &b.evidence_tree),
            ("lockfile hash", &a.lockfile_sha256, &b.lockfile_sha256),
            ("reference hash", &a.reference_sha256, &b.reference_sha256),
        ] {
            if x != y {
                return Err(format!(
                    "refusing to merge: the {what} differs ({x} against {y})"
                ));
            }
        }
        if a.compared != b.compared || a.points != b.points || a.points_seed != b.points_seed {
            return Err("refusing to merge: the compared crates or the points differ".into());
        }
        // The merged file names the newest build; the commits may differ
        // while the source tree is the same.
        self.provenance.hyperjet.dirty |= new.provenance.hyperjet.dirty;

        let keep = |pl: &str, pr: &str, sets: &[(&str, &str)]| {
            !sets.iter().any(|(p, q)| *p == pl && *q == pr)
        };
        let sets: Vec<(String, String)> = new
            .speed
            .iter()
            .map(|r| (r.platform.clone(), r.profile.clone()))
            .chain(
                new.baseline
                    .iter()
                    .map(|r| (r.platform.clone(), r.profile.clone())),
            )
            .collect();
        let sets: Vec<(&str, &str)> = sets.iter().map(|(a, b)| (a.as_str(), b.as_str())).collect();
        self.speed.retain(|r| keep(&r.platform, &r.profile, &sets));
        self.baseline
            .retain(|r| keep(&r.platform, &r.profile, &sets));
        self.clock.retain(|r| keep(&r.platform, &r.profile, &sets));
        self.speed.extend(new.speed);
        self.baseline.extend(new.baseline);
        self.clock.extend(new.clock);

        let msets: Vec<(String, String)> = new
            .memory
            .iter()
            .map(|r| (r.platform.clone(), r.profile.clone()))
            .chain(
                new.calibration
                    .iter()
                    .map(|r| (r.platform.clone(), r.profile.clone())),
            )
            .collect();
        let msets: Vec<(&str, &str)> = msets
            .iter()
            .map(|(a, b)| (a.as_str(), b.as_str()))
            .collect();
        self.memory
            .retain(|r| keep(&r.platform, &r.profile, &msets));
        self.calibration
            .retain(|r| keep(&r.platform, &r.profile, &msets));
        self.memory.extend(new.memory);
        self.calibration.extend(new.calibration);

        if !new.accuracy.is_empty() {
            self.accuracy = new.accuracy;
            self.finite_differences = new.finite_differences;
        }
        // A memory-only run does not replace the load figures of a speed run.
        for p in new.platforms {
            match self.platforms.iter_mut().find(|q| q.id == p.id) {
                Some(q) if timed => *q = p,
                Some(_) => {}
                None => self.platforms.push(p),
            }
        }
        for p in new.profiles {
            if !self.profiles.iter().any(|q| q.id == p.id) {
                self.profiles.push(p);
            }
        }
        self.sort();
        Ok(())
    }

    /// A stable order, so that two merges of the same rows give one file.
    pub fn sort(&mut self) {
        let prof = |id: &str| {
            profile_table("")
                .iter()
                .position(|p| p.id == id)
                .unwrap_or(99)
        };
        self.platforms.sort_by(|a, b| a.id.cmp(&b.id));
        self.profiles.sort_by_key(|p| prof(&p.id));
        self.speed.sort_by(|a, b| {
            (
                &a.platform,
                prof(&a.profile),
                &a.workload,
                a.n,
                a.order,
                &a.krate,
                &a.route,
            )
                .cmp(&(
                    &b.platform,
                    prof(&b.profile),
                    &b.workload,
                    b.n,
                    b.order,
                    &b.krate,
                    &b.route,
                ))
        });
        self.baseline.sort_by(|a, b| {
            (&a.platform, prof(&a.profile), &a.workload, a.n).cmp(&(
                &b.platform,
                prof(&b.profile),
                &b.workload,
                b.n,
            ))
        });
        self.clock
            .sort_by(|a, b| (&a.platform, prof(&a.profile)).cmp(&(&b.platform, prof(&b.profile))));
        self.memory.sort_by(|a, b| {
            (
                &a.platform,
                prof(&a.profile),
                &a.workload,
                a.n,
                a.order,
                &a.krate,
                &a.route,
            )
                .cmp(&(
                    &b.platform,
                    prof(&b.profile),
                    &b.workload,
                    b.n,
                    b.order,
                    &b.krate,
                    &b.route,
                ))
        });
        self.calibration
            .sort_by(|a, b| (&a.platform, prof(&a.profile)).cmp(&(&b.platform, prof(&b.profile))));
    }

    pub fn to_json(&self) -> String {
        let mut s = serde_json::to_string_pretty(self).expect("results serialise");
        s.push('\n');
        s
    }

    pub fn read(path: &Path) -> Result<Results, String> {
        let t = std::fs::read_to_string(path).map_err(|e| format!("{}: {e}", path.display()))?;
        serde_json::from_str(&t).map_err(|e| format!("{}: {e}", path.display()))
    }
}

/// Write `new` to `path`, merging with what is there.
pub fn write_merged(path: &Path, new: Results) -> Result<(), String> {
    let mut out = if path.exists() {
        let mut old = Results::read(path)?;
        old.merge(new)?;
        old
    } else {
        let mut n = new;
        n.sort();
        n
    };
    out.sort();
    if let Some(d) = path.parent() {
        std::fs::create_dir_all(d).map_err(|e| e.to_string())?;
    }
    std::fs::write(path, out.to_json()).map_err(|e| format!("{}: {e}", path.display()))
}

/// Where a measurement is written: `results/<version>.json`, or
/// `results/<version>.dirty.json` for `--allow-dirty` (which `render` never
/// reads), or `target/evidence-smoke/<version>.json` for a smoke run.
pub fn output_path(version: &str, smoke: bool, allow_dirty: bool) -> PathBuf {
    if smoke {
        return crate::sysinfo::manifest_dir()
            .join("target/evidence-smoke")
            .join(format!("{version}.json"));
    }
    let name = if allow_dirty {
        format!("{version}.dirty.json")
    } else {
        format!("{version}.json")
    };
    results_dir().join(name)
}

pub fn results_dir() -> PathBuf {
    crate::sysinfo::manifest_dir().join("results")
}

/// `(major, minor, patch, pre-release rank)`: `-dev` before `-rc.N` before the
/// release.
pub fn version_key(v: &str) -> Option<(u64, u64, u64, i64)> {
    let (core, pre) = match v.split_once('-') {
        Some((c, p)) => (c, Some(p)),
        None => (v, None),
    };
    let mut it = core.split('.').map(|x| x.parse::<u64>().ok());
    let (a, b, c) = (it.next()??, it.next()??, it.next()??);
    if it.next().is_some() {
        return None;
    }
    let rank = match pre {
        None => i64::MAX,
        Some("dev") => -1,
        Some(p) => p.strip_prefix("rc.")?.parse::<i64>().ok()?,
    };
    Some((a, b, c, rank))
}

/// The results files that `render` reads: `<version>.json`, never a file made
/// with `--allow-dirty` (`<version>.dirty.json`) or by a smoke run.
pub fn results_files(dir: &Path) -> Vec<(String, PathBuf)> {
    let mut v: Vec<(String, PathBuf)> = std::fs::read_dir(dir)
        .into_iter()
        .flatten()
        .flatten()
        .filter_map(|e| {
            let name = e.file_name().into_string().ok()?;
            let ver = name.strip_suffix(".json")?;
            version_key(ver)?;
            Some((ver.to_string(), e.path()))
        })
        .collect();
    v.sort_by_key(|(ver, _)| version_key(ver));
    v
}

/// The newest results file, or `None` when there is none yet.
pub fn newest(dir: &Path) -> Option<PathBuf> {
    results_files(dir).pop().map(|(_, p)| p)
}

/// The release a version belongs to: `1.16.0` for `1.16.0-dev+614009f3a2c1`,
/// `1.16.0-rc.0` and `1.16.0`.
pub fn release_number(version: &str) -> &str {
    version.split(['-', '+']).next().unwrap_or(version)
}

/// The rule for `results/`: while the manifest reads `X.Y.Z-dev` any results
/// file is allowed; otherwise `results/X.Y.Z.json` must exist, measure exactly
/// the sources of this commit, be sound, and hold everything that is
/// published. The measurement comes before the commit that sets the version,
/// so the file may name a `-dev` build of the same release: what ties it to
/// the release is the tree of `src/`.
pub fn check_version_rule(
    dir: &Path,
    manifest_version: &str,
    src_tree: &str,
) -> Result<(), String> {
    if manifest_version.ends_with("-dev") {
        return Ok(());
    }
    let name = format!("results/{}.json", release_number(manifest_version));
    let path = dir.join(format!("{}.json", release_number(manifest_version)));
    let required = |e: String| format!("{name} is required at version {manifest_version}: {e}");
    let text = std::fs::read_to_string(&path).map_err(|e| required(e.to_string()))?;
    let r = Results::read(&path).map_err(required)?;
    let mut problems = crate::verify::verify_at(&r, &text, manifest_version, src_tree);
    // Times and stack of at least one machine, and every machine in the file in
    // every build profile: a table is never published from half a measurement.
    if r.platforms.is_empty() {
        problems.push("no machine was measured".into());
    }
    for machine in &r.platforms {
        for profile in profile_table("") {
            let here = |platform: &str, p: &str| platform == machine.id && p == profile.id;
            if !r.speed.iter().any(|s| here(&s.platform, &s.profile)) {
                problems.push(format!(
                    "no times on {} in profile {}",
                    machine.id, profile.id
                ));
            }
            if !r.memory.iter().any(|s| here(&s.platform, &s.profile)) {
                problems.push(format!(
                    "no stack readings on {} in profile {}",
                    machine.id, profile.id
                ));
            }
        }
    }
    if problems.is_empty() {
        Ok(())
    } else {
        Err(format!("{name}: {}", problems.join("; ")))
    }
}
