//! Error metrics, the check every route passes before it is timed, and the
//! finite-difference sweep.

use crate::cases::Case;
use crate::kernel::{Kernel, segment};
use crate::refdata::Reference;
use serde::{Deserialize, Serialize};

/// A derivative that disagrees with the reference by more than this fraction
/// of the largest entry of its order fails the run. Automatic differentiation
/// is far inside it (1e-12 at worst on these cases); a wrong route or a wrong
/// entry is far outside.
pub const CHECK_TOLERANCE: f64 = 1e-9;

/// The largest number of digits reported: binary64 has 15.95.
pub const DIGITS_CAP: f64 = 15.9;

/// Entries of the reference smaller than this fraction of the largest entry of
/// their order are structural zeros of the reference's own cancellation, not
/// entries, for the relative error of a single entry.
const NEGLIGIBLE: f64 = 1e-40;

pub const FD_STEPS: [f64; 11] = [
    1e-1, 1e-2, 1e-3, 1e-4, 1e-5, 1e-6, 1e-7, 1e-8, 1e-9, 1e-10, 1e-11,
];

#[derive(Clone, Copy, Debug, Serialize, Deserialize, PartialEq)]
pub struct Spread {
    pub median: f64,
    pub max: f64,
}

#[derive(Clone, Copy, Debug)]
pub struct Errors {
    /// Largest error over the entries of one order, over the largest entry of
    /// that order, after every entry is multiplied by the scales of its inputs
    /// ([`entry_scales`]).
    pub of_largest: f64,
    /// Worst relative error of any single nonzero entry.
    pub per_entry: f64,
}

/// The product of the input scales of every entry of one order, in the dense
/// layout. The inputs of `orbit` carry different units (km, km/s, km/s^2), so
/// two of its derivatives cannot be compared as they stand: a third derivative
/// by three accelerations of 1e-9 is a number 1e36 times larger than its effect.
/// Multiplied by the scales, an entry is the change of the output, in the
/// output's own unit, when its inputs change by their typical size.
pub fn entry_scales(scale: &[f64], m: usize, order: u8) -> Vec<f64> {
    let mut one = vec![1.0];
    for _ in 0..order {
        one = one
            .iter()
            .flat_map(|a| scale.iter().map(move |s| a * s))
            .collect();
    }
    one.repeat(m)
}

/// Errors of `y` against the double-double reference `hi + lo`, entries
/// multiplied by `w`.
pub fn errors(y: &[f64], hi: &[f64], lo: &[f64], w: &[f64]) -> Errors {
    assert_eq!(y.len(), w.len());
    let big = hi
        .iter()
        .zip(w)
        .fold(0.0f64, |m, (v, w)| m.max(v.abs() * w));
    let (mut abs, mut rel) = (0.0f64, 0.0f64);
    for e in 0..y.len() {
        // y - hi is exact when they are within a factor of two, and the error
        // is small only then; the reference's lo part is applied after.
        let err = if y[e].is_finite() {
            ((y[e] - hi[e]) - lo[e]).abs()
        } else {
            f64::INFINITY
        };
        abs = abs.max(err * w[e]);
        if hi[e].abs() * w[e] > NEGLIGIBLE * big {
            rel = rel.max(err / hi[e].abs());
        }
    }
    Errors {
        of_largest: if big > 0.0 { abs / big } else { abs },
        per_entry: rel,
    }
}

pub fn digits(err: f64) -> f64 {
    if err <= 0.0 {
        DIGITS_CAP
    } else {
        (-err.log10()).min(DIGITS_CAP)
    }
}

pub fn median(v: &mut [f64]) -> f64 {
    v.sort_by(|a, b| a.partial_cmp(b).unwrap());
    let n = v.len();
    if n % 2 == 1 {
        v[n / 2]
    } else {
        0.5 * (v[n / 2 - 1] + v[n / 2])
    }
}

fn spread(of: &mut [f64]) -> Spread {
    let max = of.iter().cloned().fold(0.0, f64::max);
    Spread {
        median: median(of),
        max,
    }
}

/// Errors of one order of `y` against the reference at one point.
pub fn order_errors(
    case: &Case,
    y: &[f64],
    reference: &(Vec<f64>, Vec<f64>),
    scale: &[f64],
    order: u8,
) -> Errors {
    let s = segment(case.m, case.n, order);
    errors(
        &y[s.clone()],
        &reference.0[s.clone()],
        &reference.1[s],
        &entry_scales(scale, case.m, order),
    )
}

/// Check what a route of order `order` returned at one point against the
/// reference, for the value and every order up to its own. Returns the worst
/// `of_largest`; `Err` names the first order that disagrees by more than
/// [`CHECK_TOLERANCE`]. Entries are compared twice, as they stand and
/// multiplied by the scales of their inputs: either alone would let a wrong
/// entry hide behind larger ones.
pub fn check_flat(
    case: &Case,
    order: u8,
    y: &[f64],
    reference: &(Vec<f64>, Vec<f64>),
    scale: &[f64],
) -> Result<f64, String> {
    let need = segment(case.m, case.n, order).end;
    if y.len() != need {
        return Err(format!(
            "a route of order {order} returned {} numbers, not {need}",
            y.len()
        ));
    }
    let mut worst = 0.0f64;
    for o in 0..=order {
        for scale in [scale, &vec![1.0; case.n][..]] {
            let e = order_errors(case, y, reference, scale, o);
            worst = worst.max(e.of_largest);
            if e.of_largest.is_nan() || e.of_largest > CHECK_TOLERANCE {
                return Err(format!(
                    "{} {}: the derivative of order {o} differs from the reference by {:.3e} of the largest entry",
                    case.workload, case.n, e.of_largest
                ));
            }
        }
    }
    Ok(worst)
}

/// Check one route at every point, every order it returns, before timing.
/// Returns the worst `of_largest` seen.
pub fn check_kernel(
    case: &Case,
    ci: usize,
    k: &Kernel,
    reference: &Reference,
) -> Result<f64, String> {
    let mut worst = 0.0f64;
    let data = &reference.points.cases[ci];
    for (p, x) in data.points.iter().enumerate() {
        let w = check_flat(
            case,
            k.meta.order,
            &(k.flat)(x),
            &reference.dense(ci, p),
            &data.scale,
        )
        .map_err(|e| {
            format!(
                "{} / {} (order {}, point {p}): {e}",
                k.meta.krate, k.meta.route, k.meta.order
            )
        })?;
        worst = worst.max(w);
    }
    Ok(worst)
}

#[derive(Clone, Debug, Serialize, Deserialize)]
pub struct AccuracyRow {
    pub workload: String,
    pub n: usize,
    pub order: u8,
    #[serde(rename = "crate")]
    pub krate: String,
    pub route: String,
    pub documented: bool,
    pub error_of_largest: Spread,
    pub error_per_entry: Spread,
}

#[derive(Clone, Debug, Serialize, Deserialize)]
pub struct FdRow {
    pub workload: String,
    pub n: usize,
    pub order: u8,
    pub stencil: String,
    pub step_rule: String,
    pub step: f64,
    pub evaluations: usize,
    pub error_of_largest: Spread,
    pub error_per_entry: Spread,
}

fn summarize(per_point: Vec<Errors>) -> (Spread, Spread) {
    let mut a: Vec<f64> = per_point.iter().map(|e| e.of_largest).collect();
    let mut b: Vec<f64> = per_point.iter().map(|e| e.per_entry).collect();
    (spread(&mut a), spread(&mut b))
}

/// Every route of every crate at every order, over the 32 points.
pub fn accuracy(cases: &[Case], reference: &Reference) -> Vec<AccuracyRow> {
    let mut rows = Vec::new();
    for (ci, case) in cases.iter().enumerate() {
        for k in case.kernels.iter().filter(|k| k.meta.order >= 1) {
            let per_point = reference.points.cases[ci]
                .points
                .iter()
                .enumerate()
                .map(|(p, x)| {
                    order_errors(
                        case,
                        &(k.flat)(x),
                        &reference.dense(ci, p),
                        &reference.points.cases[ci].scale,
                        k.meta.order,
                    )
                })
                .collect();
            let (l, e) = summarize(per_point);
            rows.push(AccuracyRow {
                workload: case.workload.into(),
                n: case.n,
                order: k.meta.order,
                krate: k.meta.krate.into(),
                route: k.meta.route.into(),
                documented: k.meta.documented,
                error_of_largest: l,
                error_per_entry: e,
            });
        }
    }
    rows
}

/// Central finite differences of order 1 to 3 of `f` at `x`, every entry, in
/// the dense layout of one order. The step of input i is `h * max(|x_i|, s_i)`.
/// Every entry is one stencil of 2^order evaluations at `x` displaced by
/// plus or minus the steps of its indices; a repeated index displaces twice.
pub fn finite_difference(
    f: &dyn Fn(&[f64]) -> Vec<f64>,
    x: &[f64],
    scale: &[f64],
    m: usize,
    order: u8,
    h: f64,
) -> Vec<f64> {
    let n = x.len();
    let step: Vec<f64> = (0..n).map(|i| h * x[i].abs().max(scale[i])).collect();
    let mut out = vec![0.0; m * n.pow(order as u32)];
    let mut xp = x.to_vec();
    // One stencil: the divided signed sum over the 2^order corners.
    let mut stencil = |idx: &[usize]| -> Vec<f64> {
        let mut acc = vec![0.0; m];
        for corner in 0..1usize << idx.len() {
            let mut sign = 1.0;
            for (b, &i) in idx.iter().enumerate() {
                let s = if corner >> b & 1 == 1 { 1.0 } else { -1.0 };
                sign *= s;
                xp[i] += s * step[i];
            }
            let y = f(&xp);
            for o in 0..m {
                acc[o] += sign * y[o];
            }
            for &i in idx {
                xp[i] = x[i];
            }
        }
        let denom: f64 = idx.iter().map(|&i| 2.0 * step[i]).product();
        acc.iter().map(|a| a / denom).collect()
    };
    match order {
        1 => {
            for i in 0..n {
                for (o, v) in stencil(&[i]).into_iter().enumerate() {
                    out[o * n + i] = v;
                }
            }
        }
        2 => {
            for i in 0..n {
                for j in 0..=i {
                    for (o, v) in stencil(&[i, j]).into_iter().enumerate() {
                        out[(o * n + i) * n + j] = v;
                        out[(o * n + j) * n + i] = v;
                    }
                }
            }
        }
        3 => {
            for i in 0..n {
                for j in 0..=i {
                    for k in 0..=j {
                        for (o, v) in stencil(&[i, j, k]).into_iter().enumerate() {
                            for (a, b, c) in [
                                (i, j, k),
                                (i, k, j),
                                (j, i, k),
                                (j, k, i),
                                (k, i, j),
                                (k, j, i),
                            ] {
                                out[((o * n + a) * n + b) * n + c] = v;
                            }
                        }
                    }
                }
            }
        }
        _ => panic!("order {order}"),
    }
    out
}

/// Evaluations of the function that one finite-difference derivative of the
/// given order takes.
pub fn fd_evaluations(n: usize, order: u8) -> usize {
    match order {
        1 => n * 2,
        2 => n * (n + 1) / 2 * 4,
        _ => n * (n + 1) * (n + 2) / 6 * 8,
    }
}

pub fn finite_differences(cases: &[Case], reference: &Reference) -> Vec<FdRow> {
    let mut rows = Vec::new();
    for (ci, case) in cases.iter().enumerate() {
        let plain = &case.kernels[0];
        assert_eq!(plain.meta.order, 0);
        let data = &reference.points.cases[ci];
        for order in 1..=3u8 {
            let refs: Vec<_> = (0..data.points.len())
                .map(|p| reference.dense(ci, p))
                .collect();
            let scales = entry_scales(&data.scale, case.m, order);
            for &h in &FD_STEPS {
                let per_point = data
                    .points
                    .iter()
                    .zip(&refs)
                    .map(|(x, r)| {
                        let d = finite_difference(&*plain.flat, x, &data.scale, case.m, order, h);
                        let s = segment(case.m, case.n, order);
                        errors(&d, &r.0[s.clone()], &r.1[s], &scales)
                    })
                    .collect();
                let (l, e) = summarize(per_point);
                rows.push(FdRow {
                    workload: case.workload.into(),
                    n: case.n,
                    order,
                    stencil: "central".into(),
                    step_rule: "h*max(|x|,s)".into(),
                    step: h,
                    evaluations: fd_evaluations(case.n, order),
                    error_of_largest: l,
                    error_per_entry: e,
                });
            }
        }
    }
    rows
}
