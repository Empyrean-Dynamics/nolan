//! Schema and provenance checks on a results file.

use crate::accuracy::CHECK_TOLERANCE;
use crate::cases;
use crate::clock;
use crate::probe::{KNOWN, MARGIN, RESOLVED_FROM};
use crate::refdata;
use crate::results::*;
use crate::sysinfo;
use std::collections::BTreeSet;

type Key = (String, usize, u8, String, String);

fn expected_routes() -> BTreeSet<Key> {
    cases::all()
        .iter()
        .flat_map(|c| {
            c.kernels.iter().filter(|k| k.meta.order >= 1).map(|k| {
                (
                    c.workload.to_string(),
                    c.n,
                    k.meta.order,
                    k.meta.krate.to_string(),
                    k.meta.route.to_string(),
                )
            })
        })
        .collect()
}

fn hostname() -> Option<String> {
    let mut b = [0u8; 256];
    // SAFETY: gethostname writes a NUL-terminated name of at most 256 bytes.
    let r = unsafe { libc::gethostname(b.as_mut_ptr() as *mut _, b.len()) };
    if r != 0 {
        return None;
    }
    let n = b.iter().position(|&c| c == 0).unwrap_or(b.len());
    Some(String::from_utf8_lossy(&b[..n]).to_string())
}

/// How far the median lies above p10, as a share of the median.
fn above_p10(ns: &Ns) -> f64 {
    (ns.median - ns.p10) / ns.median
}

/// Every problem found; empty when the file is sound. `text` is the file as
/// written, scanned for personal data.
pub fn verify(r: &Results, text: &str) -> Vec<String> {
    let tree = sysinfo::src_tree().unwrap_or_default();
    verify_at(r, text, &sysinfo::manifest_version(), &tree)
}

/// [`verify`] for a given version and `src/` tree of the crate.
pub fn verify_at(r: &Results, text: &str, manifest: &str, src_tree: &str) -> Vec<String> {
    let mut p: Vec<String> = vec![];
    let mut bad = |m: String| p.push(m);
    if r.schema != SCHEMA {
        bad(format!("schema is {} not {SCHEMA}", r.schema));
    }
    let pr = &r.provenance;
    if pr.reference_sha256 != refdata::reference_sha256() {
        bad("reference_sha256 is not the hash of data/points.json and data/reference.bin".into());
    }
    if pr.lockfile_sha256 != refdata::lockfile_sha256() {
        bad("lockfile_sha256 is not the hash of Cargo.lock".into());
    }
    let reference = refdata::Reference::load();
    if (pr.points, pr.points_seed) != (reference.points.points, reference.points.seed) {
        bad("points or points_seed differ from data/points.json".into());
    }
    for (name, v) in [
        ("num-dual", env!("EVIDENCE_NUM_DUAL")),
        ("hyperdual", env!("EVIDENCE_HYPERDUAL")),
    ] {
        match pr.compared.get(name) {
            Some(c) if c.version == v => {}
            _ => bad(format!("compared crate {name} is not version {v}")),
        }
    }
    if pr.hyperjet.version.is_empty()
        || pr.hyperjet.commit.len() < 7
        || pr.hyperjet.src_tree.len() < 7
        || pr.evidence_tree.len() < 7
    {
        bad("hyperjet provenance is incomplete".into());
    }
    if release_number(&pr.hyperjet.version) != release_number(manifest) {
        bad(format!(
            "measured on hyperjet {}, which is not the release of the manifest version {manifest}",
            pr.hyperjet.version
        ));
    }
    if !manifest.ends_with("-dev") {
        if pr.hyperjet.dirty {
            bad("a release file was measured on a dirty tree".into());
        }
        if pr.hyperjet.src_tree != src_tree {
            bad(format!(
                "measured src tree {}, but this commit's is {src_tree}",
                pr.hyperjet.src_tree
            ));
        }
    }

    let want = expected_routes();
    if !r.accuracy.is_empty() {
        let got: BTreeSet<Key> = r
            .accuracy
            .iter()
            .map(|a| {
                (
                    a.workload.clone(),
                    a.n,
                    a.order,
                    a.krate.clone(),
                    a.route.clone(),
                )
            })
            .collect();
        if got != want {
            bad(format!(
                "accuracy rows are not the {} routes of the nine cases",
                want.len()
            ));
        }
        if r.finite_differences.len() != 9 * 3 * crate::accuracy::FD_STEPS.len() {
            bad(format!(
                "finite_differences has {} rows",
                r.finite_differences.len()
            ));
        }
    } else {
        bad("accuracy is empty".into());
    }

    let table = profile_table(env!("EVIDENCE_RUSTFLAGS"));
    for pf in &r.profiles {
        match table.iter().find(|t| t.id == pf.id) {
            Some(t)
                if t.opt_level == pf.opt_level
                    && t.lto == pf.lto
                    && t.codegen_units == pf.codegen_units => {}
            _ => bad(format!("profile {} does not match Cargo.toml", pf.id)),
        }
    }
    for pl in &r.platforms {
        let tops = r.clock.iter().filter(|c| c.platform == pl.id);
        let (lo, hi) = tops.fold((f64::INFINITY, 0.0f64), |(lo, hi), c| {
            (lo.min(c.top_links_per_ns), hi.max(c.top_links_per_ns))
        });
        if hi > lo * (1.0 + clock::MAX_TOP_DIFFERENCE) {
            bad(format!(
                "the full clock of {} differs between its builds ({lo:.3} to {hi:.3})",
                pl.id
            ));
        }
        if pl.threads != 1 {
            bad(format!("platform {} was not single-threaded", pl.id));
        }
        if !(pl.load_before.is_finite() && pl.load_after.is_finite()) {
            bad(format!("platform {} has no load figures", pl.id));
        }
        if pl.cpu.is_empty() || pl.os.is_empty() || pl.rustc.is_empty() {
            bad(format!("platform {} lacks cpu, os or rustc", pl.id));
        }
        for pf in r
            .speed
            .iter()
            .filter(|s| s.platform == pl.id)
            .map(|s| &s.profile)
            .collect::<BTreeSet<_>>()
        {
            let rows: Vec<&SpeedRow> = r
                .speed
                .iter()
                .filter(|s| s.platform == pl.id && &s.profile == pf)
                .collect();
            let got: BTreeSet<Key> = rows
                .iter()
                .map(|s| {
                    (
                        s.workload.clone(),
                        s.n,
                        s.order,
                        s.krate.clone(),
                        s.route.clone(),
                    )
                })
                .collect();
            if got != want || rows.len() != want.len() {
                bad(format!(
                    "speed rows of {}/{pf} are not the routes of the nine cases",
                    pl.id
                ));
            }
            if r.baseline
                .iter()
                .filter(|b| b.platform == pl.id && &b.profile == pf)
                .count()
                != 9
            {
                bad(format!(
                    "baseline of {}/{pf} does not have nine cases",
                    pl.id
                ));
            }
            match r
                .clock
                .iter()
                .find(|c| c.platform == pl.id && &c.profile == pf)
            {
                None => bad(format!("no clock figures for {}/{pf}", pl.id)),
                Some(c) => {
                    let least = (MIN_REPEATS * (want.len() + 9)) as u64;
                    if c.floor < clock::FLOOR || c.kept < least {
                        bad(format!(
                            "{}/{pf} was not timed at the full clock throughout",
                            pl.id
                        ));
                    }
                }
            }
            for s in rows {
                if s.repeats < MIN_REPEATS {
                    bad(format!(
                        "{}/{pf} {} {} has {} repeats",
                        pl.id, s.workload, s.route, s.repeats
                    ));
                }
                if !(s.ns.p10 > 0.0 && s.ns.p10 <= s.ns.median && s.ns.median <= s.ns.p90) {
                    bad(format!(
                        "{}/{pf} {} {} {}: ns are not ordered",
                        pl.id, s.workload, s.n, s.route
                    ));
                }
                // A long call cannot be watched inside; see `LONG_CALL_NS`.
                let never_published = r.speed.iter().any(|q| {
                    (&q.platform, &q.profile, &q.workload, q.n, q.order, &q.krate)
                        == (&s.platform, &s.profile, &s.workload, s.n, s.order, &s.krate)
                        && q.ns.median < s.ns.p10
                });
                let limit = if s.ns.p10 > clock::LONG_CALL_NS && never_published {
                    clock::MAX_ABOVE_P10_LONG
                } else {
                    clock::MAX_ABOVE_P10
                };
                if above_p10(&s.ns) > limit {
                    bad(format!(
                        "{}/{pf} {} {} {}: disturbed, the median is {:.0}% above p10",
                        pl.id,
                        s.workload,
                        s.n,
                        s.route,
                        above_p10(&s.ns) * 100.0
                    ));
                }
                if s.checked_against_reference.is_nan()
                    || s.checked_against_reference > CHECK_TOLERANCE
                {
                    bad(format!(
                        "{}/{pf} {} {} {}: checked_against_reference too large",
                        pl.id, s.workload, s.n, s.route
                    ));
                }
            }
        }
        for pf in r
            .memory
            .iter()
            .filter(|s| s.platform == pl.id)
            .map(|s| &s.profile)
            .collect::<BTreeSet<_>>()
        {
            let rows: Vec<&MemoryRow> = r
                .memory
                .iter()
                .filter(|s| s.platform == pl.id && &s.profile == pf)
                .collect();
            let got: BTreeSet<Key> = rows
                .iter()
                .map(|s| {
                    (
                        s.workload.clone(),
                        s.n,
                        s.order,
                        s.krate.clone(),
                        s.route.clone(),
                    )
                })
                .collect();
            if got != want || rows.len() != want.len() {
                bad(format!(
                    "memory rows of {}/{pf} are not the routes of the nine cases",
                    pl.id
                ));
            }
            match r
                .calibration
                .iter()
                .find(|c| c.platform == pl.id && &c.profile == pf)
            {
                None => bad(format!("no probe calibration for {}/{pf}", pl.id)),
                Some(c) => {
                    if c.known.len() != KNOWN.len() {
                        bad(format!("calibration of {}/{pf} lacks known sizes", pl.id));
                    }
                    for &(k, got) in &c.known {
                        if k >= RESOLVED_FROM as u64
                            && !got.is_some_and(|g| g >= k && g <= k + MARGIN as u64)
                        {
                            bad(format!(
                                "calibration of {}/{pf}: frame {k} read back as {got:?}",
                                pl.id
                            ));
                        }
                    }
                    if rows.iter().any(|m| m.floor_bytes != c.floor_bytes) {
                        bad(format!(
                            "memory rows of {}/{pf} carry a floor that is not the calibrated one",
                            pl.id
                        ));
                    }
                    for m in &rows {
                        if m.stack_bytes == Some(0) {
                            bad(format!(
                                "{}/{pf} {} {}: a stack of 0 bytes must be null",
                                pl.id, m.workload, m.route
                            ));
                        }
                    }
                }
            }
        }
    }

    // No personal data.
    if let Some(h) = hostname()
        && h.len() >= 3
        && text.contains(&h)
    {
        bad("the file contains this machine's host name".into());
    }
    if let Ok(u) = std::env::var("USER")
        && u.len() >= 3
        && text.contains(&u)
    {
        bad("the file contains the user name".into());
    }
    if let Ok(h) = std::env::var("HOME")
        && h.len() > 3
        && text.contains(&h)
    {
        bad("the file contains a home directory path".into());
    }
    p
}
