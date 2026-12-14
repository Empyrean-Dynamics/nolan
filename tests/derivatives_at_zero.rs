//! Derivatives at points where an intermediate formula is singular and the
//! function is not: a whole power at zero, and the arctangent on the axis
//! where its second argument is zero. Both are ordinary inputs (a state with a
//! zero component, an angle of 90 degrees).

use hyperjet::differentiate::{differentiate1, differentiate2, differentiate3};
use hyperjet::traits::DifferentiableMath;

/// The k-th derivative of x^n at zero for a whole n >= 0: n! when k = n.
fn power_at_zero(n: usize, k: usize) -> f64 {
    if n == k {
        (1..=n).map(|i| i as f64).product()
    } else {
        0.0
    }
}

#[test]
fn a_whole_power_has_all_its_derivatives_at_zero() {
    for zero in [0.0, -0.0] {
        for n in 0..=5usize {
            let want: Vec<f64> = (0..=3).map(|k| power_at_zero(n, k)).collect();
            for (name, got) in [
                (
                    "powi",
                    differentiate3::<1, 1, 1, _>([zero], |[x]| x.powi(n as i32)),
                ),
                (
                    "powf",
                    differentiate3::<1, 1, 1, _>([zero], |[x]| x.powf(n as f64)),
                ),
            ] {
                let got = [got.0, got.1[0], got.2[0][0], got.3[0][0][0]];
                assert_eq!(got, want[..], "Jet3 x.{name}({n}) at {zero}");
            }
            for (name, got) in [
                (
                    "powi",
                    differentiate2::<1, 1, _>([zero], |[x]| x.powi(n as i32)),
                ),
                (
                    "powf",
                    differentiate2::<1, 1, _>([zero], |[x]| x.powf(n as f64)),
                ),
            ] {
                let got = [got.0, got.1[0], got.2[0][0]];
                assert_eq!(got, want[..3], "Jet2 x.{name}({n}) at {zero}");
            }
            for (name, got) in [
                ("powi", differentiate1([zero], |[x]| x.powi(n as i32))),
                ("powf", differentiate1([zero], |[x]| x.powf(n as f64))),
            ] {
                assert_eq!([got.0, got.1[0]], want[..2], "Jet1 x.{name}({n}) at {zero}");
            }
        }
    }
}

/// A power that is singular at zero stays so, at every order from the first
/// that is: nothing is hidden.
#[test]
fn a_singular_power_at_zero_is_not_finite() {
    // (exponent, first order whose derivative does not exist at zero)
    for (n, from) in [
        (-2.0, 0),
        (-1.0, 0),
        (-0.5, 0),
        (0.5, 1),
        (1.5, 2),
        (2.5, 3),
    ] {
        let (v, g, h, t) = differentiate3::<1, 1, 1, _>([0.0], |[x]| x.powf(n));
        let third = [v, g[0], h[0][0], t[0][0][0]];
        let (v, g, h) = differentiate2::<1, 1, _>([0.0], |[x]| x.powf(n));
        let second = [v, g[0], h[0][0]];
        let (v, g) = differentiate1([0.0], |[x]| x.powf(n));
        for got in [&third[..], &second[..], &[v, g[0]][..]] {
            for (order, value) in got.iter().enumerate() {
                assert_eq!(
                    value.is_finite(),
                    order < from,
                    "powf({n}), order {order} of {got:?}"
                );
            }
        }
    }
    let (_, g, h, t) = differentiate3::<1, 1, 1, _>([0.0], |[x]| x.powi(-1));
    assert!(!g[0].is_finite() && !h[0][0].is_finite() && !t[0][0][0].is_finite());
}

/// Away from zero a power's derivatives are the plain formula, to the bit.
#[test]
fn a_power_away_from_zero_is_the_plain_formula() {
    for x in [1e-3f64, 0.7, 1.0, 3.3, 1e5] {
        for n in [-3i32, -1, 1, 2, 3, 4, 7] {
            let (v, g, h, t) = differentiate3::<1, 1, 1, _>([x], |[x]| x.powi(n));
            let c = n as f64;
            assert_eq!(v, x.powi(n));
            assert_eq!(g[0], c * x.powi(n - 1));
            assert_eq!(h[0][0], c * (c - 1.0) * x.powi(n - 2));
            assert_eq!(t[0][0][0], c * (c - 1.0) * (c - 2.0) * x.powi(n - 3));
        }
        for n in [-0.5f64, 0.5, 1.5, 2.5, 4.0] {
            let (v, g, h, t) = differentiate3::<1, 1, 1, _>([x], |[x]| x.powf(n));
            assert_eq!(v, x.powf(n));
            assert_eq!(g[0], n * x.powf(n - 1.0));
            assert_eq!(h[0][0], n * (n - 1.0) * x.powf(n - 2.0));
            assert_eq!(t[0][0][0], n * (n - 1.0) * (n - 2.0) * x.powf(n - 3.0));
        }
    }
}

/// The distance of a planar state, written with powers and with products.
#[test]
fn the_radius_of_a_planar_state_has_its_third_derivatives() {
    fn with_powers<T: DifferentiableMath>([x, y, z]: [T; 3]) -> T {
        (x.powi(2) + y.powf(2.0) + z.powi(2)).sqrt()
    }
    fn with_products<T: DifferentiableMath>([x, y, z]: [T; 3]) -> T {
        (x * x + y * y + z * z).sqrt()
    }
    for at in [[1.0, 0.0, 0.0], [0.0, -2.0, 0.0], [3.0, 4.0, 0.0]] {
        let a = differentiate3::<3, 6, 10, _>(at, with_powers);
        let b = differentiate3::<3, 6, 10, _>(at, with_products);
        assert_eq!(a.0, b.0);
        for i in 0..3 {
            assert!((a.1[i] - b.1[i]).abs() < 1e-15);
            for j in 0..3 {
                assert!((a.2[i][j] - b.2[i][j]).abs() < 1e-15);
                for k in 0..3 {
                    assert!((a.3[i][j][k] - b.3[i][j][k]).abs() < 1e-15, "{at:?}");
                }
            }
        }
    }
    // d^3 r / dx dy dy at (1, 0, 0) is -1 / r^2.
    let (_, _, _, t) = differentiate3::<3, 6, 10, _>([1.0, 0.0, 0.0], with_powers);
    assert_eq!(t[0][1][1], -1.0);
}

/// The angle of z = x + iy is the imaginary part of ln z, whose third
/// derivative is 2 / z^3, so every third derivative has a closed form.
fn third_derivatives_of_the_angle(x: f64, y: f64) -> [f64; 4] {
    let r6 = (x * x + y * y).powi(3);
    // 1 / z^3 = conj(z)^3 / |z|^6
    let re = (x * x * x - 3.0 * x * y * y) / r6;
    let im = (y * y * y - 3.0 * x * x * y) / r6;
    // xxx, xxy, xyy, yyy
    [2.0 * im, 2.0 * re, -2.0 * im, -2.0 * re]
}

#[test]
fn the_arctangent_has_its_third_derivatives_in_every_direction() {
    let mut points: Vec<(f64, f64)> = (0..360)
        .map(|d| (d as f64).to_radians())
        .map(|a| (2.5 * a.cos(), 2.5 * a.sin()))
        .collect();
    // The axes exactly, with both zeros, and points next to them.
    for r in [1.0, 3.0, 7000.0] {
        for s in [1.0, -1.0] {
            for small in [0.0, -0.0, 1e-200, -1e-200, 1e-9] {
                points.push((small, s * r));
                points.push((s * r, small));
            }
        }
    }
    for (x, y) in points {
        let (v, _, _, t) = differentiate3::<2, 3, 4, _>([x, y], |[x, y]| y.atan2(x));
        assert_eq!(v, y.atan2(x));
        let want = third_derivatives_of_the_angle(x, y);
        let size = 2.0 / (x * x + y * y).powf(1.5);
        for (got, want) in [t[0][0][0], t[0][0][1], t[0][1][1], t[1][1][1]]
            .into_iter()
            .zip(want)
        {
            assert!(
                (got - want).abs() <= 8.0 * f64::EPSILON * size,
                "({x}, {y}): {got} {want}"
            );
        }
    }
}

/// Arguments that carry derivatives of every order themselves: the angle of
/// (r cos a, r sin a) is a, so its gradient is (0, 1) and the rest is zero.
#[test]
fn the_arctangent_undoes_polar_coordinates_to_third_order() {
    for degrees in 0..360 {
        // Just inside (-180, 180], where the angle comes back as it went in.
        let a = (degrees as f64 - 179.5).to_radians();
        let (_, g, h, t) =
            differentiate3::<2, 3, 4, _>([1.7, a], |[r, a]| (r * a.sin()).atan2(r * a.cos()));
        assert!(
            g[0].abs() < 1e-15 && (g[1] - 1.0).abs() < 1e-15,
            "{degrees}: {g:?}"
        );
        for e in h.as_flattened() {
            assert!(e.abs() < 2e-15, "{degrees}: {h:?}");
        }
        for e in t.as_flattened().as_flattened() {
            assert!(e.abs() < 1e-14, "{degrees}: {t:?}");
        }
    }
    // Straight up, where the second argument is as near zero as an f64 gets.
    let up = std::f64::consts::FRAC_PI_2;
    let (_, _, _, t) =
        differentiate3::<2, 3, 4, _>([1.0, up], |[r, a]| (r * a.sin()).atan2(r * a.cos()));
    assert!(
        t.as_flattened()
            .as_flattened()
            .iter()
            .all(|e| e.abs() < 1e-14)
    );
}

/// Three inputs, so that entries with three different indices exist, and
/// arguments whose gradients, Hessians and tensors are all full. The angle is
/// also atan(f / g) where g is not zero, and the angle of (g, -f) turned by 90
/// degrees; all three must agree.
#[test]
fn the_arctangent_of_full_arguments_agrees_with_two_other_routes() {
    fn arguments<T: DifferentiableMath>([a, b, c]: [T; 3]) -> (T, T) {
        (a * b * c + b * a.sin(), (b * c).exp() + a * c * c)
    }
    let at = [0.7, -0.4, 1.3];
    let angle = differentiate3::<3, 6, 10, _>(at, |x| {
        let (f, g) = arguments(x);
        f.atan2(g)
    });
    let quotient = differentiate3::<3, 6, 10, _>(at, |x| {
        let (f, g) = arguments(x);
        (f / g).atan()
    });
    let turned = differentiate3::<3, 6, 10, _>(at, |x| {
        let (f, g) = arguments(x);
        g.atan2(-f)
    });
    for other in [quotient, turned] {
        for i in 0..3 {
            assert!((angle.1[i] - other.1[i]).abs() < 1e-14);
            for j in 0..3 {
                assert!((angle.2[i][j] - other.2[i][j]).abs() < 1e-14);
                for k in 0..3 {
                    let (a, b) = (angle.3[i][j][k], other.3[i][j][k]);
                    assert!((a - b).abs() < 1e-14, "({i}, {j}, {k}): {a} {b}");
                }
            }
        }
    }
    assert!(
        angle.3[0][1][2].abs() > 1e-2,
        "the mixed entry is not trivial"
    );
}

#[test]
fn the_arctangent_has_no_derivatives_at_the_origin() {
    let (v, g, h, t) = differentiate3::<2, 3, 4, _>([0.0, 0.0], |[x, y]| y.atan2(x));
    assert_eq!(v, 0.0);
    assert!(g.iter().all(|e| !e.is_finite()));
    assert!(h.as_flattened().iter().all(|e| !e.is_finite()));
    assert!(
        t.as_flattened()
            .as_flattened()
            .iter()
            .all(|e| !e.is_finite())
    );
}
