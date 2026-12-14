//! The rule for results/ and the merge of several machines.

mod common;

use evidence::results::*;
use evidence::sysinfo;

#[test]
fn results_follow_the_version_rule() {
    let v = sysinfo::manifest_version();
    let tree = sysinfo::src_tree().expect("git rev-parse HEAD:src");
    check_version_rule(&results_dir(), &v, &tree).unwrap_or_else(|e| panic!("{e}"));
}

/// Drop every row of the machines that are not `id`.
fn keep_machine(r: &mut Results, id: &str) {
    r.platforms.retain(|p| p.id == id);
    r.speed.retain(|s| s.platform == id);
    r.baseline.retain(|s| s.platform == id);
    r.clock.retain(|s| s.platform == id);
    r.memory.retain(|s| s.platform == id);
    r.calibration.retain(|s| s.platform == id);
}

fn forget_machines(r: &mut Results) {
    keep_machine(r, "");
}

#[test]
fn a_release_needs_a_sound_and_complete_file_of_its_own_sources() {
    let dir = std::env::temp_dir().join(format!("evidence-rule-{}", std::process::id()));
    std::fs::create_dir_all(&dir).unwrap();
    let rule = |version: &str, tree: &str| check_version_rule(&dir, version, tree);
    let write = |r: &Results| std::fs::write(dir.join("7.8.9.json"), r.to_json()).unwrap();

    assert!(rule("7.8.9-dev", "abc").is_ok(), "untagged work needs none");
    assert!(rule("7.8.9", "abc").unwrap_err().contains("required"));

    // Measured on the -dev build before the version was set: it belongs to the
    // release, and to nothing else.
    let mut good = common::fixture();
    good.provenance.hyperjet.version = "7.8.9-dev+0123456789ab".into();
    good.provenance.hyperjet.src_tree = "abc1234".into();
    write(&good);
    rule("7.8.9", "abc1234").unwrap();
    rule("7.8.9-rc.0", "abc1234").unwrap();
    assert!(rule("7.8.9", "def5678").unwrap_err().contains("src tree"));
    assert!(rule("7.8.10", "abc1234").unwrap_err().contains("required"));

    // One machine is enough when it was measured in every profile.
    let mut one = good.clone();
    keep_machine(&mut one, "fixture-m3");
    write(&one);
    rule("7.8.9", "abc1234").unwrap();

    // Each thing that is published has to be in the file.
    type Break = fn(&mut Results);
    let broken: [(&str, Break); 7] = [
        ("no machine was measured", forget_machines),
        ("no times on fixture-x86", |r| {
            r.speed.retain(|s| s.platform == "fixture-m3")
        }),
        ("no times on fixture-m3 in profile lto", |r| {
            r.speed
                .retain(|s| s.platform != "fixture-m3" || s.profile != "lto")
        }),
        ("no stack readings on fixture-m3", |r| r.memory.clear()),
        ("accuracy is empty", |r| r.accuracy.clear()),
        ("not the release", |r| {
            r.provenance.hyperjet.version = "7.8.8".into()
        }),
        ("dirty", |r| r.provenance.hyperjet.dirty = true),
    ];
    for (want, break_it) in broken {
        let mut r = good.clone();
        break_it(&mut r);
        write(&r);
        let e = rule("7.8.9", "abc1234").expect_err(want);
        assert!(e.contains(want), "{want}: {e}");
    }
    std::fs::remove_dir_all(&dir).ok();
}

#[test]
fn newest_picks_the_highest_version_and_never_a_dirty_or_smoke_file() {
    let dir = std::env::temp_dir().join(format!("evidence-newest-{}", std::process::id()));
    std::fs::create_dir_all(&dir).unwrap();
    for f in [
        "1.15.0.json",
        "1.16.0-dev.json",
        "1.16.0-rc.1.json",
        "1.16.0-rc.10.json",
        "1.16.0.json",
        "1.17.0.dirty.json",
        "notes.json",
        "2.0.0-dev.dirty.json",
    ] {
        std::fs::write(dir.join(f), "{}").unwrap();
    }
    assert_eq!(newest(&dir).unwrap().file_name().unwrap(), "1.16.0.json");
    std::fs::remove_file(dir.join("1.16.0.json")).unwrap();
    assert_eq!(
        newest(&dir).unwrap().file_name().unwrap(),
        "1.16.0-rc.10.json"
    );
    std::fs::remove_dir_all(&dir).ok();
}

#[test]
fn a_second_machine_merges_its_rows_and_refuses_other_sources() {
    let a = common::fixture();
    let mut b = a.clone();
    b.platforms.retain(|p| p.id == "fixture-x86");
    b.speed
        .retain(|r| r.platform == "fixture-x86" && r.profile == "release");
    b.baseline
        .retain(|r| r.platform == "fixture-x86" && r.profile == "release");
    b.memory
        .retain(|r| r.platform == "fixture-x86" && r.profile == "release");
    b.calibration
        .retain(|r| r.platform == "fixture-x86" && r.profile == "release");
    b.accuracy.clear();
    b.finite_differences.clear();
    for r in b.speed.iter_mut() {
        r.ns.median *= 2.0;
        r.ns.p10 *= 2.0;
        r.ns.p90 *= 2.0;
    }
    let mut merged = a.clone();
    let rows_before = merged.speed.len();
    merged.merge(b.clone()).unwrap();
    assert_eq!(
        merged.speed.len(),
        rows_before,
        "same rows replaced, none added or lost"
    );
    assert_eq!(merged.platforms.len(), 2);
    let x = merged
        .speed
        .iter()
        .find(|r| r.platform == "fixture-x86" && r.profile == "release")
        .unwrap();
    let y = a
        .speed
        .iter()
        .find(|r| {
            r.platform == x.platform
                && r.profile == x.profile
                && r.workload == x.workload
                && r.n == x.n
                && r.route == x.route
        })
        .unwrap();
    assert_eq!(x.ns.median, 2.0 * y.ns.median);
    // The other profile of that machine is kept.
    assert!(
        merged
            .speed
            .iter()
            .any(|r| r.platform == "fixture-x86" && r.profile == "cgu1")
    );
    assert_eq!(merged.accuracy.len(), a.accuracy.len(), "accuracy kept");

    for (what, f) in [
        (
            "src tree",
            (|r: &mut Results| r.provenance.hyperjet.src_tree = "other".into()) as fn(&mut Results),
        ),
        ("measuring code", |r| {
            r.provenance.evidence_tree = "other".into()
        }),
        ("lockfile", |r| {
            r.provenance.lockfile_sha256 = "other".into()
        }),
        ("reference", |r| {
            r.provenance.reference_sha256 = "other".into()
        }),
    ] {
        let mut c = b.clone();
        f(&mut c);
        let mut m = a.clone();
        let e = m.merge(c).expect_err(what);
        assert!(e.contains("refusing to merge"), "{e}");
    }
}

#[test]
fn measuring_refuses_a_loaded_machine_too_few_repeats_and_is_never_silent() {
    let o = |load: f64, repeats: usize| evidence::measure::Opts {
        repeats,
        target_s: 0.01,
        max_load: load,
        allow_dirty: true,
        platform: "t".into(),
        smoke: false,
        wait_quiet_s: 0,
    };
    assert!(o(1e9, 31).check().is_ok());
    assert!(o(-1.0, 31).check().unwrap_err().contains("load average"));
    assert!(o(1e9, 24).check().unwrap_err().contains("repeats"));
}

#[test]
fn a_modified_src_is_refused_and_its_output_is_a_file_render_never_reads() {
    assert!(
        evidence::measure::gate_dirty(true, false)
            .unwrap_err()
            .contains("uncommitted")
    );
    assert!(evidence::measure::gate_dirty(true, true).is_ok());
    assert!(evidence::measure::gate_dirty(false, false).is_ok());
    // An untagged build measures for the release it leads to.
    assert_eq!(release_number("1.16.0-dev"), "1.16.0");
    let dirty = output_path("1.16.0", false, true);
    assert!(
        dirty
            .to_string_lossy()
            .ends_with("results/1.16.0.dirty.json")
    );
    let smoke = output_path("1.16.0", true, false);
    assert!(smoke.to_string_lossy().contains("target/evidence-smoke/"));
    assert!(!smoke.starts_with(results_dir()) && !dirty.eq(&output_path("1.16.0", false, false)));
    // render reads neither: put both beside a real one.
    let dir = std::env::temp_dir().join(format!("evidence-dirty-{}", std::process::id()));
    std::fs::create_dir_all(&dir).unwrap();
    std::fs::write(dir.join("1.16.0.dirty.json"), "{}").unwrap();
    assert!(newest(&dir).is_none());
    std::fs::remove_dir_all(&dir).ok();
}
