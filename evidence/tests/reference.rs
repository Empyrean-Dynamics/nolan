//! Every route of every crate against the reference, and proof that the check
//! can fail.

use evidence::accuracy::{self, check_flat, check_kernel};
use evidence::cases;
use evidence::kernel::segment;
use evidence::refdata::Reference;
use evidence::workloads;

fn hex(v: f64) -> String {
    v.to_bits()
        .to_be_bytes()
        .iter()
        .map(|b| format!("{b:02x}"))
        .collect()
}

#[test]
fn every_route_of_every_crate_agrees_with_the_reference_in_all_nine_cases() {
    let reference = Reference::load();
    let all = cases::all();
    assert_eq!(all.len(), 9);
    let mut routes = 0;
    for (ci, case) in all.iter().enumerate() {
        for k in &case.kernels {
            let worst = check_kernel(case, ci, k, &reference).unwrap_or_else(|e| panic!("{e}"));
            assert!(
                worst < 1e-13,
                "{} {}: worst {worst:e} is far over rounding",
                case.label(),
                k.meta.route
            );
            routes += 1;
        }
    }
    // 9 cases x (plain + 4 + 3 + 4 routes).
    assert_eq!(routes, 9 * 12);
}

fn corrupt(
    case: &cases::Case,
    ci: usize,
    order: u8,
    how: &dyn Fn(&mut Vec<f64>, usize),
) -> Result<f64, String> {
    let reference = Reference::load();
    let k = case
        .kernels
        .iter()
        .find(|k| k.meta.krate == "hyperjet" && k.meta.order == 3)
        .unwrap();
    let x = &reference.points.cases[ci].points[0];
    let mut y = (k.flat)(x);
    let seg = segment(case.m, case.n, order);
    how(&mut y, seg.start);
    check_flat(
        case,
        3,
        &y,
        &reference.dense(ci, 0),
        &reference.points.cases[ci].scale,
    )
}

#[test]
fn a_deliberately_corrupted_derivative_is_caught_by_the_same_check() {
    let all = cases::all();
    // The uncorrupted route passes: the check is not simply failing.
    assert!(corrupt(&all[3], 3, 3, &|_, _| {}).is_ok());
    for (ci, case) in all.iter().enumerate() {
        for order in 0..=3u8 {
            // One entry off by 1e-6 of the largest entry of its order.
            let r = corrupt(case, ci, order, &|y, at| {
                let big = y[segment(case.m, case.n, order)]
                    .iter()
                    .fold(0.0f64, |m, v| m.max(v.abs()));
                y[at] += 1e-6 * big;
            });
            assert!(
                r.is_err(),
                "{} order {order}: a 1e-6 error in one entry passed",
                case.label()
            );
        }
    }
}

#[test]
fn an_unfilled_permutation_of_the_cube_is_caught() {
    let all = cases::all();
    // A route that fills one of the six orderings of an index triple only.
    let case = &all[3];
    let r = corrupt(case, 3, 3, &|y, at| {
        let n = case.n;
        y[at + (n + 2) * n + 3] = 0.0; // entry (1, 2, 3)
    });
    assert!(r.is_err(), "a zeroed permutation of the cube passed");
    // And a route that returns fewer orders than it claims.
    let reference = Reference::load();
    let k = case
        .kernels
        .iter()
        .find(|k| k.meta.krate == "hyperjet" && k.meta.order == 3)
        .unwrap();
    let mut y = (k.flat)(&reference.points.cases[3].points[0]);
    y.truncate(segment(case.m, case.n, 2).end);
    assert!(
        check_flat(
            case,
            3,
            &y,
            &reference.dense(3, 0),
            &reference.points.cases[3].scale
        )
        .is_err()
    );
}

#[test]
fn the_constants_computed_in_f64_are_the_references_to_the_bit() {
    let reference = Reference::load();
    let c = &reference.points.constants;
    assert_eq!(hex(workloads::MU), c.mu);
    assert_eq!(hex(workloads::KJ2), c.kj2);
    let t = workloads::fit_times();
    assert_eq!(c.fit_t.len(), 8);
    for (i, ti) in t.iter().enumerate() {
        assert_eq!(hex(*ti), c.fit_t[i], "fit time {i}");
    }
}

#[test]
fn the_points_are_the_seeded_32_of_each_case_and_inside_the_domain() {
    let reference = Reference::load();
    assert_eq!(reference.points.seed, 20261213);
    assert_eq!(reference.points.points, 32);
    assert_eq!(reference.points.cases.len(), 9);
    for c in &reference.points.cases {
        assert_eq!(c.points.len(), 32);
        for x in &c.points {
            assert_eq!(x.len(), c.n);
            if c.workload == "orbit" {
                let r = (x[0] * x[0] + x[1] * x[1] + x[2] * x[2]).sqrt();
                assert!((6600.0..=42000.0).contains(&r), "radius {r} km");
                let v = (x[3] * x[3] + x[4] * x[4] + x[5] * x[5]).sqrt();
                assert!((3.0..=8.0).contains(&v), "speed {v} km/s");
            }
        }
    }
}

#[test]
fn the_reference_packing_expands_to_symmetric_dense_tensors() {
    let reference = Reference::load();
    let all = cases::all();
    for (ci, case) in all.iter().enumerate() {
        let (hi, _) = reference.dense(ci, 5);
        let (m, n) = (case.m, case.n);
        let (h, c) = (segment(m, n, 2).start, segment(m, n, 3).start);
        for o in 0..m {
            for i in 0..n {
                for j in 0..n {
                    assert_eq!(hi[h + (o * n + i) * n + j], hi[h + (o * n + j) * n + i]);
                    for k in 0..n {
                        let a = hi[c + ((o * n + i) * n + j) * n + k];
                        assert_eq!(a, hi[c + ((o * n + k) * n + i) * n + j]);
                        assert_eq!(a, hi[c + ((o * n + j) * n + k) * n + i]);
                    }
                }
            }
        }
    }
}

#[test]
fn hyperjet_and_num_dual_digits_and_the_finite_difference_bound_hold() {
    let reference = Reference::load();
    let all = cases::all();
    let acc = accuracy::accuracy(&all, &reference);
    for krate in ["hyperjet", "num-dual"] {
        for order in 1..=3u8 {
            let (med, worst) = evidence::render::digits_cell(&acc, krate, order).unwrap();
            assert!(
                med > 15.0 && worst > 14.0,
                "{krate} order {order}: {med} / {worst}"
            );
        }
    }
    let fd = accuracy::finite_differences(&all, &reference);
    for order in 1..=3u8 {
        let (_, best, _) = evidence::render::fd_best(&fd, order).unwrap();
        assert!(
            best < 11.0,
            "finite differences order {order} at {best} digits: no truncation-free bound"
        );
    }
}

/// The error measure does not depend on the units the inputs are written in.
/// Without the scales a third derivative by three small accelerations, whose
/// true value is zero, outweighs everything else of its order.
#[test]
fn the_error_measure_does_not_depend_on_the_units_of_the_inputs() {
    let scale = [7000.0, 1e-9];
    let (hi, lo) = (vec![2.0, 3.0e9, 3.0e9, 0.0], vec![0.0; 4]);
    let y = [2.0, 3.0e9, 3.0e9 * (1.0 + 1e-6), 5.0e3];
    let w = accuracy::entry_scales(&scale, 1, 2);
    assert_eq!(w, [4.9e7, 7000.0 * 1e-9, 1e-9 * 7000.0, 1e-9 * 1e-9]);
    let here = accuracy::errors(&y, &hi, &lo, &w).of_largest;

    // The second input in units a million times larger.
    let u = 1e6;
    let unit = [1.0, u, u, u * u];
    let in_unit = |v: &[f64]| -> Vec<f64> { v.iter().zip(unit).map(|(v, u)| v * u).collect() };
    let w = accuracy::entry_scales(&[scale[0], scale[1] / u], 1, 2);
    let there = accuracy::errors(&in_unit(&y), &in_unit(&hi), &lo, &w).of_largest;
    assert!((here / there - 1.0).abs() < 1e-9, "{here:e} {there:e}");
}
