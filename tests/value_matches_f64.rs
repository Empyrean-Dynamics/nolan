//! The value carried by a jet is the value a plain `f64` evaluation gives,
//! bit for bit, for every operator and every function of
//! [`DifferentiableMath`]. A function propagated with derivatives and the same
//! function propagated without them must follow the same path: one differing
//! last bit is enough to send an adaptive integrator down another sequence of
//! steps.

use hyperjet::jets::{Jet1, Jet2, Jet3};
use hyperjet::traits::DifferentiableMath;

type D = (f64, f64, f64, i32);

/// Each case by name, for inputs `x`, `y` and constants `c`, `n`.
macro_rules! cases {
    ($t:ty, $x:expr, $y:expr, $c:expr, $n:expr) => {{
        let (x, y, c, n): ($t, $t, f64, i32) = ($x, $y, $c, $n);
        let p = x * x + 1.0;
        let u = x / (x * x + 1.0);
        let mut add = x;
        add += y;
        let mut sub = x;
        sub -= y;
        let mut add_c = x;
        add_c += c;
        let mut sub_c = x;
        sub_c -= c;
        let mut mul_c = x;
        mul_c *= c;
        let mut div_c = x;
        div_c /= c;
        let (s, k) = <$t as DifferentiableMath>::sin_cos(x);
        vec![
            ("x + y", x + y),
            ("x - y", x - y),
            ("x * y", x * y),
            ("x / y", x / y),
            ("-x", -x),
            ("x + c", x + c),
            ("x - c", x - c),
            ("x * c", x * c),
            ("x / c", x / c),
            ("c + x", c + x),
            ("c - x", c - x),
            ("c * x", c * x),
            ("c / x", c / x),
            ("x += y", add),
            ("x -= y", sub),
            ("x += c", add_c),
            ("x -= c", sub_c),
            ("x *= c", mul_c),
            ("x /= c", div_c),
            ("sin", <$t as DifferentiableMath>::sin(x)),
            ("cos", <$t as DifferentiableMath>::cos(x)),
            ("tan", <$t as DifferentiableMath>::tan(x)),
            ("asin", <$t as DifferentiableMath>::asin(u)),
            ("acos", <$t as DifferentiableMath>::acos(u)),
            ("atan", <$t as DifferentiableMath>::atan(x)),
            ("atan2", <$t as DifferentiableMath>::atan2(y, x)),
            ("sin_cos.0", s),
            ("sin_cos.1", k),
            ("sinh", <$t as DifferentiableMath>::sinh(u)),
            ("cosh", <$t as DifferentiableMath>::cosh(u)),
            ("tanh", <$t as DifferentiableMath>::tanh(u)),
            ("exp", <$t as DifferentiableMath>::exp(u)),
            ("ln", <$t as DifferentiableMath>::ln(p)),
            ("log10", <$t as DifferentiableMath>::log10(p)),
            ("log", <$t as DifferentiableMath>::log(p, c.abs() + 1.5)),
            ("sqrt", <$t as DifferentiableMath>::sqrt(p)),
            ("powf", <$t as DifferentiableMath>::powf(p, 1.7)),
            ("powi", <$t as DifferentiableMath>::powi(x, n)),
            ("abs", <$t as DifferentiableMath>::abs(x)),
        ]
    }};
}

/// Deterministic inputs over twelve decades and both signs.
fn inputs() -> Vec<D> {
    let mut state = 0x9E37_79B9_7F4A_7C15_u64;
    let mut draw = || {
        state ^= state << 13;
        state ^= state >> 7;
        state ^= state << 17;
        let unit = (state >> 12) as f64 / (1u64 << 52) as f64 * 2.0 - 1.0;
        (
            unit * 10f64.powi((state % 13) as i32 - 6),
            (state % 11) as i32 - 5,
        )
    };
    (0..20_000)
        .map(|_| (draw().0, draw().0, draw().0, draw().1))
        .collect()
}

#[test]
fn every_operation_returns_the_f64_value() {
    let mut differing = std::collections::BTreeMap::<String, usize>::new();
    for (x, y, c, n) in inputs() {
        let plain = cases!(f64, x, y, c, n);
        macro_rules! check {
            ($order:literal, $t:ty) => {
                for ((name, jet), (_, want)) in
                    cases!($t, <$t>::variable(x, 0), <$t>::variable(y, 1), c, n)
                        .iter()
                        .zip(&plain)
                {
                    if jet.value.to_bits() != want.to_bits()
                        && !(jet.value.is_nan() && want.is_nan())
                    {
                        *differing.entry(format!("{} {name}", $order)).or_default() += 1;
                    }
                }
            };
        }
        check!("Jet1", Jet1<2>);
        check!("Jet2", Jet2<2, 3>);
        check!("Jet3", Jet3<2, 3, 4>);
    }
    assert!(
        differing.is_empty(),
        "values that differ from the f64 evaluation, with counts: {differing:#?}"
    );
}

/// Dividing a jet by a constant divides every one of its components.
#[test]
fn division_by_a_constant_divides_every_derivative() {
    let same = |got: &[f64], from: &[f64], c: f64| {
        assert_eq!(got.len(), from.len());
        for (g, f) in got.iter().zip(from) {
            assert_eq!(g.to_bits(), (f / c).to_bits(), "{f} / {c}");
        }
    };
    let c = 0.3;
    let one = Jet1::<2> {
        value: 0.7,
        grad: [1.1, -0.9],
    };
    let two = Jet2::<2, 3> {
        value: 0.7,
        grad: [1.1, -0.9],
        hess: [0.1, 1.3, -2.9],
    };
    let three = Jet3::<2, 3, 4> {
        value: 0.7,
        grad: [1.1, -0.9],
        hess: [0.1, 1.3, -2.9],
        tens: [0.77, -0.13, 3.1, 1.9],
    };
    let (mut one_in_place, mut two_in_place, mut three_in_place) = (one, two, three);
    one_in_place /= c;
    two_in_place /= c;
    three_in_place /= c;
    for q in [one / c, one_in_place] {
        same(&q.grad, &one.grad, c);
    }
    for q in [two / c, two_in_place] {
        same(&q.grad, &two.grad, c);
        same(&q.hess, &two.hess, c);
    }
    for q in [three / c, three_in_place] {
        same(&q.grad, &three.grad, c);
        same(&q.hess, &three.hess, c);
        same(&q.tens, &three.tens, c);
    }
}

/// The derivatives of a logarithm to base `b` are those of `1 / (x ln b)`.
#[test]
fn logarithms_have_the_derivatives_of_their_base() {
    let close = |got: f64, want: f64| {
        assert!(
            (got - want).abs() <= 8.0 * f64::EPSILON * want.abs(),
            "{got} {want}"
        );
    };
    let x = 2.7;
    macro_rules! check {
        ($base:expr, $f:expr) => {
            let k = f64::ln($base);
            let f = $f;
            let one = f.0(Jet1::<1>::variable(x, 0));
            let two = f.1(Jet2::<1, 1>::variable(x, 0));
            let three = f.2(Jet3::<1, 1, 1>::variable(x, 0));
            for first in [one.grad[0], two.grad[0], three.grad[0]] {
                close(first, 1.0 / (x * k));
            }
            for second in [two.hess[0], three.hess[0]] {
                close(second, -1.0 / (x * x * k));
            }
            close(three.tens[0], 2.0 / (x * x * x * k));
        };
    }
    check!(
        10.0,
        (
            |j: Jet1<1>| j.log10(),
            |j: Jet2<1, 1>| j.log10(),
            |j: Jet3<1, 1, 1>| j.log10()
        )
    );
    check!(
        3.5,
        (
            |j: Jet1<1>| j.log(3.5),
            |j: Jet2<1, 1>| j.log(3.5),
            |j: Jet3<1, 1, 1>| j.log(3.5)
        )
    );
}

/// `1.0 / c` overflows here; the quotient does not.
#[test]
fn division_by_a_subnormal_constant_stays_finite() {
    let c = 1e-310;
    let q = Jet2::<1, 1>::variable(1e-305, 0) / c;
    assert_eq!(q.value.to_bits(), (1e-305_f64 / c).to_bits());
    let g = Jet1::<1> {
        value: 0.0,
        grad: [1e-305],
    } / c;
    assert_eq!(g.grad[0].to_bits(), (1e-305_f64 / c).to_bits());
}
