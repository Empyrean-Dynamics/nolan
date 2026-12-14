//! A synthetic results file for the renderer's tests: real accuracy rows
//! (deterministic) and invented speed, memory and calibration rows.
#![allow(dead_code)]

use evidence::accuracy;
use evidence::cases;
use evidence::measure;
use evidence::refdata::Reference;
use evidence::results::*;
use std::sync::OnceLock;

static ACCURACY: OnceLock<(Vec<accuracy::AccuracyRow>, Vec<accuracy::FdRow>)> = OnceLock::new();

pub fn real_accuracy() -> &'static (Vec<accuracy::AccuracyRow>, Vec<accuracy::FdRow>) {
    ACCURACY.get_or_init(|| {
        let r = Reference::load();
        let all = cases::all();
        (
            accuracy::accuracy(&all, &r),
            accuracy::finite_differences(&all, &r),
        )
    })
}

/// Invented accuracy rows. The real digits move in the last tenth from one
/// machine to the next (the mathematics library and the compiler differ), so a
/// text that is compared letter by letter cannot be rendered from them.
fn invented_accuracy() -> (Vec<accuracy::AccuracyRow>, Vec<accuracy::FdRow>) {
    let both = |e: f64| accuracy::Spread {
        median: e,
        max: 4.0 * e,
    };
    let (mut rows, mut fd) = (vec![], vec![]);
    for (ci, case) in cases::all().iter().enumerate() {
        for k in case.kernels.iter().filter(|k| k.meta.order >= 1) {
            let digits = 15.8 - 0.2 * k.meta.order as f64 - 0.02 * ci as f64;
            let error = 10f64.powf(-digits);
            rows.push(accuracy::AccuracyRow {
                workload: case.workload.into(),
                n: case.n,
                order: k.meta.order,
                krate: k.meta.krate.into(),
                route: k.meta.route.into(),
                documented: k.meta.documented,
                error_of_largest: both(error),
                error_per_entry: both(50.0 * error),
            });
        }
        for order in 1..=3u8 {
            for step in accuracy::FD_STEPS {
                // Truncation falls with the step, rounding grows as it shrinks.
                let error = step * step + 1e-16 / step.powi(order as i32);
                fd.push(accuracy::FdRow {
                    workload: case.workload.into(),
                    n: case.n,
                    order,
                    stencil: "central".into(),
                    step_rule: "h*max(|x|,s)".into(),
                    step,
                    evaluations: accuracy::fd_evaluations(case.n, order),
                    error_of_largest: both(error),
                    error_per_entry: both(50.0 * error),
                });
            }
        }
    }
    (rows, fd)
}

/// The fixture with a fixed version, for the text that is compared letter by
/// letter.
pub fn golden_fixture() -> Results {
    let mut r = fixture();
    r.provenance.hyperjet.version = "1.16.0-dev+0123456789ab".into();
    r
}

/// A sound file of the version in the manifest.
pub fn fixture() -> Results {
    let mut prov = measure::provenance(true).expect("provenance");
    prov.hyperjet.commit = "0123456789abcdef0123456789abcdef01234567".into();
    prov.hyperjet.dirty = false;
    let mut r = Results::new(prov);
    let (a, f) = invented_accuracy();
    r.accuracy = a;
    r.finite_differences = f;
    r.profiles = profile_table("");
    for (pi, pid) in ["fixture-m3", "fixture-x86"].iter().enumerate() {
        r.platforms.push(Platform {
            id: pid.to_string(),
            cpu: if pi == 0 {
                "Fixture CPU A"
            } else {
                "Fixture CPU B"
            }
            .into(),
            arch: if pi == 0 { "aarch64" } else { "x86_64" }.into(),
            os: "Fixture OS 1".into(),
            rustc: "1.93.1".into(),
            threads: 1,
            started: "2026-12-13T00:00:00Z".into(),
            load_before: 0.4,
            load_after: 0.5,
        });
        for (fi, prof) in ["release", "cgu1", "lto", "lto-cgu1"].iter().enumerate() {
            r.clock.push(ClockRow {
                platform: pid.to_string(),
                profile: prof.to_string(),
                top_links_per_ns: 1.35,
                floor: 0.98,
                kept: 3348,
                discarded: 12,
            });
            for (ci, case) in cases::all().iter().enumerate() {
                let size = (case.n * case.n * case.n) as f64;
                for (ki, k) in case.kernels.iter().enumerate() {
                    let m = &k.meta;
                    // Invented: the hand-seeded num-dual routes are the
                    // quickest of their crate at the third order.
                    let scale = match (m.krate, m.order, m.documented) {
                        ("hyperjet", 1, _) => 10.0,
                        ("hyperjet", 2, _) => 80.0,
                        ("hyperjet", 3, _) => 300.0,
                        ("num-dual", 1, d) => {
                            if d {
                                30.0
                            } else {
                                20.0
                            }
                        }
                        ("num-dual", 2, d) => {
                            if d {
                                200.0
                            } else {
                                190.0
                            }
                        }
                        ("num-dual", 3, d) => {
                            if d {
                                900.0
                            } else {
                                700.0
                            }
                        }
                        ("hyperdual", _, _) => 6.0,
                        _ => 1.0,
                    };
                    let med = scale
                        * (1.0 + 0.01 * ci as f64 + 0.001 * ki as f64)
                        * (1.0 + pi as f64 * 0.3 + fi as f64 * 0.1)
                        * size.sqrt();
                    let ns = Ns {
                        median: med,
                        p10: med * 0.98,
                        p90: med * 1.03,
                    };
                    if m.order == 0 {
                        r.baseline.push(BaselineRow {
                            platform: pid.to_string(),
                            profile: prof.to_string(),
                            workload: m.workload.into(),
                            n: m.n,
                            ns,
                            repeats: 31,
                        });
                        continue;
                    }
                    r.speed.push(SpeedRow {
                        platform: pid.to_string(),
                        profile: prof.to_string(),
                        workload: m.workload.into(),
                        n: m.n,
                        order: m.order,
                        krate: m.krate.into(),
                        route: m.route.into(),
                        documented: m.documented,
                        ns,
                        repeats: 31,
                        calls_per_repeat: 1000,
                        checked_against_reference: 1e-15,
                    });
                    let stack = (m.order as u64) * 1000 * (case.n as u64) + ki as u64 * 17;
                    r.memory.push(MemoryRow {
                        platform: pid.to_string(),
                        profile: prof.to_string(),
                        workload: m.workload.into(),
                        n: m.n,
                        order: m.order,
                        krate: m.krate.into(),
                        route: m.route.into(),
                        stack_bytes: if m.workload == "rosen"
                            && m.n == 6
                            && m.order == 1
                            && m.krate == "hyperjet"
                        {
                            None
                        } else {
                            Some(stack)
                        },
                        floor_bytes: 152,
                        heap_bytes: 0,
                    });
                }
            }
            r.calibration.push(CalibrationRow {
                platform: pid.to_string(),
                profile: prof.to_string(),
                floor_bytes: 152,
                known: vec![
                    (64, None),
                    (128, None),
                    (256, Some(256)),
                    (512, Some(512)),
                    (1024, Some(1048)),
                    (4096, Some(4112)),
                    (65536, Some(65552)),
                    (1048576, Some(1048592)),
                ],
            });
        }
    }
    r.sort();
    r
}
