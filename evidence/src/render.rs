//! The README block and the console summaries, rendered from a results file.
//! Nothing here is typed by hand: every number is read from the results, and
//! the house rules for the text (every tool's own number with its unit, no
//! ratios, no ranking, no em dashes) are held by `FORBIDDEN` and a test.

use crate::accuracy::{AccuracyRow, DIGITS_CAP, FdRow, digits, median};
use crate::results::{MemoryRow, Platform, Results, SpeedRow, release_number};
use std::collections::BTreeSet;

pub const START: &str = "<!-- evidence:start -->";
pub const END: &str = "<!-- evidence:end -->";
pub const LINK: &str = "https://github.com/Empyrean-Dynamics/nolan/tree/release/evidence";
pub const CRATES: [&str; 3] = ["hyperjet", "num-dual", "hyperdual"];

/// Phrases and marks that must not appear in rendered text.
pub const FORBIDDEN: [&str; 14] = [
    "faster",
    "slower",
    "fastest",
    "slowest",
    "times as",
    "x times",
    "\u{d7}",
    " ratio",
    "speedup",
    "outperform",
    "beats",
    "\u{2014}",
    "**",
    "Hyperjet",
];

fn case_keys(acc: &[AccuracyRow]) -> BTreeSet<(String, usize)> {
    acc.iter().map(|r| (r.workload.clone(), r.n)).collect()
}

/// The digits of one crate at one order for one case: the first documented
/// route, median over the points.
fn route_digits(
    acc: &[AccuracyRow],
    krate: &str,
    order: u8,
    case: &(String, usize),
) -> Option<(f64, f64)> {
    acc.iter()
        .filter(|r| r.krate == krate && r.order == order && (&r.workload, r.n) == (&case.0, case.1))
        .find(|r| r.documented)
        .map(|r| {
            (
                digits(r.error_of_largest.median),
                digits(r.error_of_largest.max),
            )
        })
}

/// Median over the cases of the median over the points, and the single worst
/// case (the least digits at the worst point), for one crate and order.
pub fn digits_cell(acc: &[AccuracyRow], krate: &str, order: u8) -> Option<(f64, f64)> {
    let mut med = vec![];
    let mut worst = f64::MAX;
    for c in case_keys(acc) {
        let (m, w) = route_digits(acc, krate, order, &c)?;
        med.push(m);
        worst = worst.min(w);
    }
    if med.is_empty() {
        None
    } else {
        Some((median(&mut med), worst))
    }
}

/// Finite differences at their best: for each case the step whose median over
/// the points has the most digits, then the median over the cases. Returns
/// (digits, worst case at its worst point and best step, range of those steps).
pub fn fd_best(fd: &[FdRow], order: u8) -> Option<(f64, f64, (f64, f64))> {
    let cases: BTreeSet<(String, usize)> = fd.iter().map(|r| (r.workload.clone(), r.n)).collect();
    let (mut med, mut worst, mut steps) = (vec![], f64::MAX, (f64::MAX, 0.0f64));
    for (workload, n) in cases {
        let best = fd
            .iter()
            .filter(|r| r.order == order && r.workload == workload && r.n == n)
            .min_by(|a, b| {
                a.error_of_largest
                    .median
                    .total_cmp(&b.error_of_largest.median)
            })?;
        med.push(digits(best.error_of_largest.median));
        worst = worst.min(digits(best.error_of_largest.max));
        steps = (steps.0.min(best.step), steps.1.max(best.step));
    }
    (!med.is_empty()).then(|| (median(&mut med), worst, steps))
}

pub fn fmt_digits(d: f64) -> String {
    format!("{:.1}", (d.min(DIGITS_CAP) * 10.0).round() / 10.0)
}

pub fn fmt_time(ns: f64) -> String {
    if ns < 1e3 {
        format!("{ns:.0} ns")
    } else if ns < 1e6 {
        format!("{:.1} \u{b5}s", ns / 1e3)
    } else {
        format!("{:.1} ms", ns / 1e6)
    }
}

pub fn fmt_bytes(b: u64) -> String {
    if b < 1000 {
        format!("{b} B")
    } else if b < 100_000 {
        format!("{:.1} kB", b as f64 / 1e3)
    } else {
        format!("{:.0} kB", b as f64 / 1e3)
    }
}

/// Time and stack of the quickest route of a crate at an order, one value per
/// case. `stack` is `None` when no memory row exists for the route and
/// `Some(None)` when the reading was at or under the floor.
pub struct CaseCell {
    pub case: (String, usize),
    pub ns: f64,
    pub route: String,
    pub stack: Option<Option<u64>>,
    pub floor: Option<u64>,
}

pub fn quickest(
    r: &Results,
    platform: &str,
    profile: &str,
    krate: &str,
    order: u8,
) -> Vec<CaseCell> {
    let mut cells = vec![];
    for c in case_keys(&r.accuracy)
        .into_iter()
        .chain(r.speed.iter().map(|s| (s.workload.clone(), s.n)))
        .collect::<BTreeSet<_>>()
    {
        let best: Option<&SpeedRow> = r
            .speed
            .iter()
            .filter(|s| {
                s.platform == platform
                    && s.profile == profile
                    && s.krate == krate
                    && s.order == order
                    && (&s.workload, s.n) == (&c.0, c.1)
            })
            .min_by(|a, b| a.ns.median.partial_cmp(&b.ns.median).unwrap());
        if let Some(s) = best {
            let mem: Option<&MemoryRow> = r.memory.iter().find(|m| {
                m.platform == platform
                    && m.profile == profile
                    && m.krate == krate
                    && m.order == order
                    && m.route == s.route
                    && (&m.workload, m.n) == (&c.0, c.1)
            });
            cells.push(CaseCell {
                case: c.clone(),
                ns: s.ns.median,
                route: s.route.clone(),
                stack: mem.map(|m| m.stack_bytes),
                floor: mem.map(|m| m.floor_bytes),
            });
        }
    }
    cells
}

fn median_stack(cells: &[CaseCell]) -> Option<Result<u64, u64>> {
    if cells.is_empty() || cells.iter().any(|c| c.stack.is_none()) {
        return None;
    }
    let mut v: Vec<(u64, bool, u64)> = cells
        .iter()
        .map(|c| {
            (
                c.stack.unwrap().unwrap_or(0),
                c.stack.unwrap().is_none(),
                c.floor.unwrap_or(0),
            )
        })
        .collect();
    v.sort();
    let m = v[v.len() / 2];
    Some(if m.1 { Err(m.2) } else { Ok(m.0) })
}

fn stack_text(cells: &[CaseCell]) -> String {
    match median_stack(cells) {
        None => "stack not measured".into(),
        Some(Ok(b)) => fmt_bytes(b),
        Some(Err(floor)) => format!("under {}", fmt_bytes(floor)),
    }
}

fn median_ns(cells: &[CaseCell]) -> f64 {
    median(&mut cells.iter().map(|c| c.ns).collect::<Vec<_>>())
}

fn table1(r: &Results) -> String {
    let mut s = String::new();
    s.push_str(
        "| Digits correct | First order | Second order | Third order |\n|---|---|---|---|\n",
    );
    for c in CRATES {
        let cells: Vec<String> = (1..=3u8)
            .map(|o| {
                digits_cell(&r.accuracy, c, o)
                    .map(|d| fmt_digits(d.0))
                    .unwrap_or_else(|| "-".into())
            })
            .collect();
        s.push_str(&format!("| {c} | {} |\n", cells.join(" | ")));
    }
    let fd: Vec<String> = (1..=3u8)
        .map(|o| {
            fd_best(&r.finite_differences, o)
                .map(|b| fmt_digits(b.0))
                .unwrap_or_else(|| "-".into())
        })
        .collect();
    s.push_str(&format!(
        "| finite differences, the best step for each case | {} |\n",
        fd.join(" | ")
    ));
    s
}

fn table2(r: &Results, platform: &str, profile: &str) -> String {
    let mut s = String::new();
    s.push_str(
        "| Time, peak stack | First order | Second order | Third order |\n|---|---|---|---|\n",
    );
    for c in CRATES {
        let cells: Vec<String> = (1..=3u8)
            .map(|o| {
                let q = quickest(r, platform, profile, c, o);
                if q.is_empty() {
                    "-".into()
                } else {
                    format!("{}, {}", fmt_time(median_ns(&q)), stack_text(&q))
                }
            })
            .collect();
        s.push_str(&format!("| {c} | {} |\n", cells.join(" | ")));
    }
    s
}

/// num-dual's quickest third-order route, named when one route is the quickest
/// in most of the cases.
fn third_order_route(r: &Results, platform: &str, profile: &str) -> Option<String> {
    let routes: Vec<String> = quickest(r, platform, profile, "num-dual", 3)
        .into_iter()
        .map(|c| c.route)
        .collect();
    routes
        .iter()
        .find(|a| 2 * routes.iter().filter(|b| b == a).count() > routes.len())
        .cloned()
}

/// Where another crate needs less: first order at 15 inputs, on every
/// platform, and the largest stack at third order.
fn limits(r: &Results, platforms: &[&Platform], profile: &str) -> Option<String> {
    let at15 = |p: &Platform, c: &str| {
        let q: Vec<CaseCell> = quickest(r, &p.id, profile, c, 1)
            .into_iter()
            .filter(|k| k.case.1 == 15)
            .collect();
        (!q.is_empty()).then(|| fmt_time(median_ns(&q)))
    };
    let mut first = vec![];
    for p in platforms {
        first.push(format!(
            "{} with hyperjet and {} with hyperdual on the {}",
            at15(p, "hyperjet")?,
            at15(p, "hyperdual")?,
            p.cpu
        ));
    }
    let largest = |c: &str| {
        quickest(r, &platforms.first()?.id, profile, c, 3)
            .iter()
            .filter_map(|k| k.stack.flatten())
            .max()
            .map(fmt_bytes)
    };
    Some(format!(
        "Known limits: a first-order call with 15 inputs takes {}; the third-order call that needs the most stack takes {} with hyperjet and {} with num-dual.\n",
        first.join(", "),
        largest("hyperjet")?,
        largest("num-dual")?
    ))
}

/// The block between the markers, markers included.
pub fn render_block(r: &Results) -> String {
    let mut s = format!("{START}\n");
    s.push_str(&format!(
        "Correct decimal digits of the derivatives against symbolic derivatives evaluated at 60 digits, relative to the largest one of each order once every entry is multiplied by the typical sizes of its inputs. A single entry much smaller than the largest can have fewer. Three functions (an orbital acceleration, a damped-sinusoid fit, a Rosenbrock polynomial) with 6, 9 and 15 inputs make nine cases of {} points; a cell is the median over the cases.\n\n",
        r.provenance.points
    ));
    s.push_str(&table1(r));
    let timed: Vec<&Platform> = r
        .platforms
        .iter()
        .filter(|p| {
            r.speed
                .iter()
                .any(|x| x.platform == p.id && x.profile == "release")
        })
        .collect();
    if timed.is_empty() {
        s.push_str("\nTime and peak stack: not measured in this results file.\n");
    } else {
        s.push_str(
            "\nTime and peak stack of one call that returns the value and every derivative up to the order (the stack includes the returned arrays), on one thread at the processor's full clock, built with plain `cargo build --release`; medians over the nine cases. Each crate runs its quickest route",
        );
        s.push_str(&match third_order_route(r, &timed[0].id, "release") {
            Some(route) => format!("; for num-dual at third order that is {route}.\n"),
            None => ".\n".to_string(),
        });
    }
    for p in &timed {
        s.push_str(&format!("\n{} ({}, {}):\n\n", p.cpu, p.os, p.arch));
        s.push_str(&table2(r, &p.id, "release"));
    }
    if !timed.is_empty()
        && let Some(l) = limits(r, &timed, "release")
    {
        s.push('\n');
        s.push_str(&l);
    }
    let rustcs: BTreeSet<&str> = r.platforms.iter().map(|p| p.rustc.as_str()).collect();
    let compared: Vec<String> = r
        .provenance
        .compared
        .iter()
        .map(|(k, v)| format!("{k} {}", v.version))
        .collect();
    s.push_str(&format!(
        "\nhyperjet {}, {}, rustc {}. The method, every case and the other build profiles: <{LINK}>\n",
        release_number(&r.provenance.hyperjet.version),
        compared.join(", "),
        rustcs.into_iter().collect::<Vec<_>>().join(" and ")
    ));
    s.push_str(END);
    s.push('\n');
    s
}

/// The files that carry the block, from the repository root.
pub const TARGETS: [&str; 2] = ["README.md", "plugins/hyperjet/skills/hyperjet/SKILL.md"];

/// Replace the block between the markers in `readme`.
pub fn splice(readme: &str, block: &str) -> Result<String, String> {
    let a = readme.find(START).ok_or("no evidence:start marker")?;
    let b = readme.find(END).ok_or("no evidence:end marker")?;
    if b < a {
        return Err("evidence:end comes before evidence:start".into());
    }
    let mut out = readme[..a].to_string();
    out.push_str(block.trim_end_matches('\n'));
    out.push_str(&readme[b + END.len()..]);
    Ok(out)
}

/// Why the text breaks a house rule, if it does.
pub fn forbidden_found(text: &str) -> Vec<&'static str> {
    FORBIDDEN
        .iter()
        .copied()
        .filter(|f| text.contains(f))
        .collect()
}

/// A console summary of accuracy: digits by crate and order, the median over
/// the nine cases and the worst case, and the finite-difference curve.
pub fn accuracy_summary(r: &Results) -> String {
    let mut s = String::from(
        "digits of accuracy (median over cases of the median over points; worst case at its worst point)\n",
    );
    for c in CRATES {
        for o in 1..=3u8 {
            if let Some((m, w)) = digits_cell(&r.accuracy, c, o) {
                s.push_str(&format!(
                    "  {c:10} order {o}: median {m:5.2}  worst {w:5.2}\n"
                ));
            }
        }
    }
    for o in 1..=3u8 {
        if let Some((m, w, (a, b))) = fd_best(&r.finite_differences, o) {
            s.push_str(&format!(
                "  finite differences order {o}: median {m:5.2}  worst {w:5.2}  best steps {a:.0e} to {b:.0e}\n"
            ));
        }
    }
    s
}
