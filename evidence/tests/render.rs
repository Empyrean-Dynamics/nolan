//! The README block: rendered from the results, held to the house rules,
//! and equal to what the newest results file renders.

mod common;

use evidence::accuracy::{FdRow, Spread};
use evidence::render::*;
use evidence::results::*;
use evidence::sysinfo;
use evidence::verify;

fn golden_path() -> std::path::PathBuf {
    sysinfo::manifest_dir().join("tests/fixtures/readme_block.md")
}

#[test]
fn the_block_of_the_fixture_is_the_golden_text() {
    let block = render_block(&common::golden_fixture());
    if std::env::var("UPDATE_GOLDEN").is_ok() {
        std::fs::write(golden_path(), &block).unwrap();
    }
    let want = std::fs::read_to_string(golden_path())
        .expect("tests/fixtures/readme_block.md (UPDATE_GOLDEN=1 writes it)");
    assert_eq!(block, want);
}

#[test]
fn the_rendered_text_contains_none_of_the_forbidden_phrases() {
    let r = common::fixture();
    let block = render_block(&r);
    assert!(
        forbidden_found(&block).is_empty(),
        "{:?}",
        forbidden_found(&block)
    );
    assert!(!block.contains("**"));
    let digits: Vec<&str> = block
        .lines()
        .filter(|l| l.starts_with("| hyperjet"))
        .collect();
    assert_eq!(
        digits.len(),
        1 + r.platforms.len(),
        "a row in the digits table and in each platform table"
    );
    // The check can fail: each forbidden phrase is found when present.
    for f in FORBIDDEN {
        assert!(
            !forbidden_found(&format!("text {f} text")).is_empty(),
            "{f}"
        );
    }
    // Every timed number has a unit and nothing is a ratio.
    assert!(block.contains(" ns") && block.contains("\u{b5}s") && block.contains(" kB"));
    assert!(block.contains(LINK));
}

#[test]
fn the_published_num_dual_route_is_the_quickest_not_the_documented_one() {
    let r = common::fixture();
    let q = quickest(&r, "fixture-m3", "release", "num-dual", 3);
    assert_eq!(q.len(), 9);
    assert!(
        q.iter()
            .all(|c| c.route.contains("HyperHyperDual64 seeded") || c.route.contains("nested")),
        "{:?}",
        q.iter().map(|c| &c.route).collect::<Vec<_>>()
    );
    assert!(q.iter().all(|c| !c.route.contains("third_partial")));
}

#[test]
fn a_stack_under_the_floor_is_text_never_zero() {
    let mut r = common::fixture();
    for m in r
        .memory
        .iter_mut()
        .filter(|m| m.krate == "hyperjet" && m.order == 1)
    {
        m.stack_bytes = None;
    }
    let block = render_block(&r);
    assert!(block.contains("under 152 B"), "{block}");
    assert!(!block.contains(" 0 B"));
}

#[test]
fn splice_replaces_the_block_and_is_idempotent_and_detects_a_difference() {
    let r = common::fixture();
    let block = render_block(&r);
    let readme = format!("# title\n\ntext\n\n{START}\nold numbers 1.0\n{END}\n\nmore\n");
    let once = splice(&readme, &block).unwrap();
    assert!(once.contains("hyperjet") && !once.contains("old numbers"));
    assert!(once.starts_with("# title") && once.ends_with("\nmore\n"));
    assert_eq!(splice(&once, &block).unwrap(), once);
    // A README whose block was edited by hand differs from the render.
    let edited = once.replace("15.", "14.");
    assert_ne!(splice(&edited, &block).unwrap(), edited);
    assert!(splice("no markers", &block).is_err());
}

#[test]
fn the_fixture_is_a_sound_results_file_and_the_verifier_can_fail() {
    let r = common::fixture();
    let text = r.to_json();
    let problems = verify::verify(&r, &text);
    assert!(problems.is_empty(), "{problems:?}");
    let mut bad = r.clone();
    bad.speed[0].repeats = 3;
    bad.speed[1].checked_against_reference = 1e-3;
    bad.provenance.reference_sha256 = "0".into();
    bad.memory[0].stack_bytes = Some(0);
    bad.platforms[0].threads = 4;
    bad.provenance.hyperjet.version = "0.1.0".into();
    // Timed at a clock that moved: one row with slow repeats, one build at a
    // lower clock than the others, one with repeats missing, one unwatched.
    bad.speed[2].ns.median = 1.2 * bad.speed[2].ns.p10;
    bad.speed[2].ns.p90 = 1.3 * bad.speed[2].ns.p10;
    bad.clock[0].top_links_per_ns = 1.05;
    bad.clock[1].kept = 100;
    bad.clock.remove(2);
    let p = verify::verify(&bad, &bad.to_json());
    for want in [
        "repeats",
        "checked_against_reference",
        "reference_sha256",
        "must be null",
        "single-threaded",
        "which is not the release",
        "disturbed, the median is 17% above p10",
        "differs between its builds",
        "was not timed at the full clock throughout",
        "no clock figures for",
    ] {
        assert!(
            p.iter().any(|m| m.contains(want)),
            "{want} not reported in {p:?}"
        );
    }
}

#[test]
fn only_a_long_call_that_is_never_published_may_be_disturbed() {
    let disturbed = |ms: f64, above: f64, quicker_exists: bool| {
        let mut r = common::fixture();
        let i = r
            .speed
            .iter()
            .position(|s| s.krate == "num-dual" && s.order == 3)
            .unwrap();
        let s = r.speed[i].clone();
        if !quicker_exists {
            for q in r.speed.iter_mut().filter(|q| {
                (&q.platform, &q.profile, &q.workload, q.n, q.order, &q.krate)
                    == (&s.platform, &s.profile, &s.workload, s.n, s.order, &s.krate)
            }) {
                q.ns = Ns {
                    median: 9e7,
                    p10: 9e7,
                    p90: 9e7,
                };
            }
        }
        r.speed[i].ns = Ns {
            median: ms * 1e6 / (1.0 - above),
            p10: ms * 1e6,
            p90: ms * 2e6,
        };
        verify::verify(&r, &r.to_json())
            .iter()
            .any(|m| m.contains("disturbed"))
    };
    assert!(!disturbed(3.0, 0.20, true), "long and not published");
    assert!(disturbed(3.0, 0.30, true), "long, but too far off");
    assert!(disturbed(3.0, 0.20, false), "long and published");
    assert!(disturbed(0.5, 0.20, true), "short enough to be watched");
    assert!(!disturbed(0.5, 0.05, true), "sound");
}

#[test]
fn the_readme_and_the_skill_carry_the_render_of_the_newest_results_file() {
    let path = newest(&results_dir()).expect("evidence/results/ holds a results file");
    let block = render_block(&Results::read(&path).unwrap());
    for target in TARGETS {
        let text = std::fs::read_to_string(sysinfo::repo_root().join(target)).unwrap();
        let want = splice(&text, &block).unwrap_or_else(|e| panic!("{target}: {e}"));
        assert_eq!(
            text,
            want,
            "{target} differs from the render of {}; run `evidence render`",
            path.display()
        );
    }
}

/// Finite differences are shown at their best: the step is chosen for each
/// case, not one step for all of them.
#[test]
fn finite_differences_get_the_best_step_of_each_case() {
    let row = |workload: &str, step: f64, error: f64| FdRow {
        workload: workload.into(),
        n: 6,
        order: 1,
        stencil: "central".into(),
        step_rule: String::new(),
        step,
        evaluations: 12,
        error_of_largest: Spread {
            median: error,
            max: error,
        },
        error_per_entry: Spread {
            median: error,
            max: error,
        },
    };
    let rows = [
        row("a", 1e-3, 1e-4),
        row("a", 1e-6, 1e-10),
        row("b", 1e-3, 1e-8),
        row("b", 1e-6, 1e-2),
    ];
    let (digits, worst, steps) = fd_best(&rows, 1).unwrap();
    assert!((digits - 9.0).abs() < 1e-12, "{digits}");
    assert!((worst - 8.0).abs() < 1e-12, "{worst}");
    assert_eq!(steps, (1e-6, 1e-3));
}

/// Cutting a release changes hyperjet's version in the lock file and nothing
/// else; the results measured before the cut still belong to it.
#[test]
fn the_lock_file_hash_leaves_out_hyperjets_own_entry() {
    let lock = evidence::refdata::CARGO_LOCK;
    assert!(lock.contains("name = \"hyperjet\"\n"));
    assert!(lock.contains("name = \"num-dual\"\nversion = \"0.16.0\""));
    let hash = evidence::refdata::lockfile_sha256_of;
    let entry = lock
        .split("\n\n")
        .find(|e| e.contains("name = \"hyperjet\"\n"))
        .unwrap();
    let cut = lock.replace(
        entry,
        "[[package]]\nname = \"hyperjet\"\nversion = \"9.9.9\"",
    );
    assert_ne!(lock, cut);
    assert_eq!(hash(lock), hash(&cut));
    let other = lock.replace("version = \"0.16.0\"", "version = \"0.16.1\"");
    assert_ne!(hash(lock), hash(&other));
}

/// The digits are deterministic, so the published ones must be what the code
/// computes now: a change to a workload or to the error measure cannot leave
/// stale rows behind. The mathematics library and the compiler move the last
/// tenth of a digit from one machine to the next.
#[test]
fn the_published_digits_are_what_the_code_computes() {
    let path = newest(&results_dir()).expect("evidence/results/ holds a results file");
    let published = Results::read(&path).unwrap();
    let (accuracy, finite_differences) = common::real_accuracy();
    let digits = |s: &Spread| [-s.median.log10(), -s.max.log10()];
    let close = |what: &str, a: &Spread, b: &Spread| {
        for (x, y) in digits(a).into_iter().zip(digits(b)) {
            assert!(
                (x - y).abs() <= 0.25,
                "{what}: {x:.2} digits published, {y:.2} computed"
            );
        }
    };
    assert_eq!(published.accuracy.len(), accuracy.len());
    for row in accuracy {
        let key = (&row.workload, row.n, row.order, &row.krate, &row.route);
        let p = published
            .accuracy
            .iter()
            .find(|p| (&p.workload, p.n, p.order, &p.krate, &p.route) == key)
            .unwrap_or_else(|| panic!("{key:?} is not in {}", path.display()));
        close(
            &format!("{key:?}"),
            &p.error_of_largest,
            &row.error_of_largest,
        );
    }
    assert_eq!(published.finite_differences.len(), finite_differences.len());
    for row in finite_differences {
        let key = (&row.workload, row.n, row.order, &row.stencil, row.step);
        let p: &FdRow = published
            .finite_differences
            .iter()
            .find(|p| (&p.workload, p.n, p.order, &p.stencil, p.step) == key)
            .unwrap_or_else(|| panic!("{key:?} is not in {}", path.display()));
        close(
            &format!("{key:?}"),
            &p.error_of_largest,
            &row.error_of_largest,
        );
    }
}
