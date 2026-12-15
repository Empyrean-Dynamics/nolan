//! Speed and memory measurement of one build profile, and the provenance and
//! gates that go with it.

use crate::accuracy::check_kernel;
use crate::alloc;
use crate::cases::{self, Case};
use crate::clock::{self, Clock};
use crate::kernel::on_big_thread;
use crate::probe::{Calibration, Probe};
use crate::refdata::{self, Reference};
use crate::results::*;
use crate::sysinfo;
use std::collections::BTreeMap;

/// The profile this binary was built with, from the directory cargo put it in.
pub const PROFILE: &str = env!("EVIDENCE_PROFILE");

pub struct Opts {
    pub repeats: usize,
    /// Seconds of one repeat of one kernel; calls per repeat are chosen so
    /// that a repeat takes at least this long.
    pub target_s: f64,
    pub max_load: f64,
    pub allow_dirty: bool,
    pub platform: String,
    pub smoke: bool,
    /// Seconds to wait for the load average to fall under `max_load` before
    /// refusing: a build just before a measurement leaves it high for a minute.
    pub wait_quiet_s: u64,
}

impl Opts {
    pub fn check(&self) -> Result<(), String> {
        if !self.smoke && self.repeats < MIN_REPEATS {
            return Err(format!(
                "{} repeats is under the {MIN_REPEATS} a published row needs",
                self.repeats
            ));
        }
        let start = std::time::Instant::now();
        loop {
            let load = sysinfo::load1();
            if load <= self.max_load {
                return Ok(());
            }
            if start.elapsed().as_secs() >= self.wait_quiet_s {
                return Err(format!(
                    "refusing to measure: the 1-minute load average is {load:.2}, over the limit {:.2} (--max-load)",
                    self.max_load
                ));
            }
            std::thread::sleep(std::time::Duration::from_secs(5));
        }
    }
}

/// The dirty-source gate: a modified `src/` is refused unless allowed.
pub fn gate_dirty(dirty: bool, allow_dirty: bool) -> Result<(), String> {
    if dirty && !allow_dirty {
        return Err("refusing to measure: src/, Cargo.toml or the measuring code in evidence/ has uncommitted changes (--allow-dirty writes results/<version>.dirty.json, which render does not read)".into());
    }
    Ok(())
}

pub fn provenance(allow_dirty: bool) -> Result<Provenance, String> {
    let dirty = sysinfo::sources_dirty();
    gate_dirty(dirty, allow_dirty)?;
    let commit = sysinfo::commit().ok_or("git rev-parse HEAD failed")?;
    let src_tree = sysinfo::src_tree().ok_or("git rev-parse HEAD:src failed")?;
    let evidence_tree = sysinfo::evidence_tree().ok_or("git rev-parse HEAD:evidence/src failed")?;
    let mut compared = BTreeMap::new();
    compared.insert(
        "num-dual".to_string(),
        Compared {
            version: env!("EVIDENCE_NUM_DUAL").into(),
            features: vec!["nalgebra".into()],
        },
    );
    compared.insert(
        "hyperdual".to_string(),
        Compared {
            version: env!("EVIDENCE_HYPERDUAL").into(),
            features: vec![],
        },
    );
    let points = refdata::Reference::load().points;
    Ok(Provenance {
        hyperjet: HyperjetProvenance {
            version: hyperjet::version().into(),
            commit,
            dirty,
            src_tree,
        },
        evidence_tree,
        compared,
        lockfile_sha256: refdata::lockfile_sha256(),
        reference_sha256: refdata::reference_sha256(),
        points: points.points,
        points_seed: points.seed,
    })
}

pub fn platform(o: &Opts, load_before: f64) -> Platform {
    Platform {
        id: o.platform.clone(),
        cpu: sysinfo::cpu(),
        arch: std::env::consts::ARCH.into(),
        os: sysinfo::os(),
        rustc: env!("EVIDENCE_RUSTC").into(),
        threads: 1,
        started: sysinfo::utc_now(),
        load_before,
        load_after: sysinfo::load1(),
    }
}

fn profile_entry(id: &str) -> Result<Profile, String> {
    profile_table(env!("EVIDENCE_RUSTFLAGS"))
        .into_iter()
        .find(|p| p.id == id)
        .ok_or_else(|| format!("unknown profile {id}"))
}

fn percentile(sorted: &[f64], p: f64) -> f64 {
    sorted[((sorted.len() - 1) as f64 * p).round() as usize]
}

fn ns_of(mut v: Vec<f64>) -> Ns {
    v.sort_by(|a, b| a.partial_cmp(b).unwrap());
    Ns {
        median: crate::accuracy::median(&mut v.clone()),
        p10: percentile(&v, 0.10),
        p90: percentile(&v, 0.90),
    }
}

/// Calls per repeat so that one repeat takes at least `target` seconds.
fn calibrate(k: &crate::kernel::Kernel, x: &[f64], target: f64) -> u64 {
    let mut reps = 1u64;
    loop {
        let t = (k.time)(x, reps);
        if t >= target || reps >= 1 << 32 {
            return reps;
        }
        let grow = if t <= 0.0 {
            16.0
        } else {
            (target * 1.25 / t).clamp(2.0, 16.0)
        };
        reps = (reps as f64 * grow).ceil() as u64;
    }
}

/// Time every route of every case. Every route is checked against the
/// reference at all points before anything is timed; a mismatch stops the run.
pub fn speed(profile: &str, o: &Opts) -> Result<Results, String> {
    o.check()?;
    let prov = provenance(o.allow_dirty)?;
    let load_before = sysinfo::load1();
    let started = Platform {
        started: sysinfo::utc_now(),
        ..platform(o, load_before)
    };
    let (repeats, target, platform_id, profile_id) = (
        o.repeats,
        o.target_s,
        o.platform.clone(),
        profile.to_string(),
    );
    let patience = std::time::Duration::from_secs(if o.smoke { 10 } else { 120 });
    let (speed, baseline, clock) = on_big_thread(move || -> Result<_, String> {
        let reference = Reference::load();
        let all = cases::all();
        // Check first: nothing is timed until every route of every case agrees.
        let mut checked: Vec<Vec<f64>> = vec![];
        for (ci, case) in all.iter().enumerate() {
            let mut v = vec![];
            for k in &case.kernels {
                v.push(check_kernel(case, ci, k, &reference)?);
            }
            checked.push(v);
        }
        let (mut speed, mut baseline) = (vec![], vec![]);
        let mut clock = Clock::find(patience);
        let mut kept = 0;
        for (ci, case) in all.iter().enumerate() {
            let x = reference.points.cases[ci].points[0].clone();
            let kn = case.kernels.len();
            let reps: Vec<u64> = case
                .kernels
                .iter()
                .map(|k| calibrate(k, &x, target))
                .collect();
            let mut samples = vec![Vec::with_capacity(repeats); kn];
            // Interleaved: every repeat visits every route, in a rotating
            // order, so that drift of the machine falls on all of them, and a
            // repeat counts only when the processor ran at its full clock.
            for rep in 0..repeats {
                for step in 0..kn {
                    let i = (step + rep) % kn;
                    let t = clock.at_full(|| (case.kernels[i].time)(&x, reps[i]))?;
                    kept += 1;
                    samples[i].push(t / reps[i] as f64 * 1e9);
                }
            }
            eprintln!("  {profile_id}: {} timed", case.label());
            for (i, k) in case.kernels.iter().enumerate() {
                let ns = ns_of(samples[i].clone());
                if k.meta.order == 0 {
                    baseline.push(BaselineRow {
                        platform: platform_id.clone(),
                        profile: profile_id.clone(),
                        workload: case.workload.into(),
                        n: case.n,
                        ns,
                        repeats,
                    });
                } else {
                    speed.push(SpeedRow {
                        platform: platform_id.clone(),
                        profile: profile_id.clone(),
                        workload: case.workload.into(),
                        n: case.n,
                        order: k.meta.order,
                        krate: k.meta.krate.into(),
                        route: k.meta.route.into(),
                        documented: k.meta.documented,
                        ns,
                        repeats,
                        calls_per_repeat: reps[i],
                        checked_against_reference: checked[ci][i],
                    });
                }
            }
        }
        let clock = ClockRow {
            platform: platform_id,
            profile: profile_id,
            top_links_per_ns: clock.top,
            floor: clock::FLOOR,
            kept,
            discarded: clock.discarded,
        };
        Ok((speed, baseline, clock))
    })?;
    let mut r = Results::new(prov);
    r.platforms.push(Platform {
        load_after: sysinfo::load1(),
        ..started
    });
    r.profiles.push(profile_entry(profile)?);
    r.speed = speed;
    r.baseline = baseline;
    r.clock.push(clock);
    Ok(r)
}

/// Peak stack and heap bytes of one call of every route.
pub fn memory(profile: &str, o: &Opts) -> Result<Results, String> {
    o.check()?;
    let prov = provenance(o.allow_dirty)?;
    let load_before = sysinfo::load1();
    let (platform_id, profile_id) = (o.platform.clone(), profile.to_string());
    let (rows, cal) = on_big_thread(move || -> Result<_, String> {
        let reference = Reference::load();
        let all = cases::all();
        let mut probe = Probe::new();
        let cal = Calibration::run(&mut probe);
        cal.verify()?;
        let mut rows = vec![];
        for (ci, case) in all.iter().enumerate() {
            let x = reference.points.cases[ci].points[0].clone();
            for k in case.kernels.iter().filter(|k| k.meta.order >= 1) {
                (k.once)(&x); // bind lazy symbols and fault in code pages first
                let heap = alloc::bytes_during(|| (k.once)(&x));
                let raw = probe.raw(|| (k.once)(&x));
                rows.push(MemoryRow {
                    platform: platform_id.clone(),
                    profile: profile_id.clone(),
                    workload: case.workload.into(),
                    n: case.n,
                    order: k.meta.order,
                    krate: k.meta.krate.into(),
                    route: k.meta.route.into(),
                    stack_bytes: cal.net(raw).map(|b| b as u64),
                    floor_bytes: cal.floor() as u64,
                    heap_bytes: heap as u64,
                });
            }
            eprintln!("  {profile_id}: {} probed", case.label());
        }
        Ok((rows, cal))
    })?;
    let mut r = Results::new(prov);
    r.platforms.push(platform(o, load_before));
    r.profiles.push(profile_entry(profile)?);
    r.memory = rows;
    r.calibration.push(CalibrationRow {
        platform: o.platform.clone(),
        profile: profile.into(),
        floor_bytes: cal.floor() as u64,
        known: cal
            .known
            .iter()
            .map(|&(a, b)| (a as u64, b.map(|v| v as u64)))
            .collect(),
    });
    Ok(r)
}

#[allow(dead_code)]
fn _case_type(_: &Case) {}
