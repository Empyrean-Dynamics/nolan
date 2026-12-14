# Recipes

Every block here compiles and passes as a test of the hyperjet repository.

- [State transition matrix](#state-transition-matrix)
- [Sensitivities to parameters through an integrator](#sensitivities-to-parameters-through-an-integrator)
- [Extended Kalman filter](#extended-kalman-filter)
- [Newton's method](#newtons-method)
- [Least squares with Levenberg-Marquardt](#least-squares-with-levenberg-marquardt)
- [Second-order map of a covariance](#second-order-map-of-a-covariance)
- [Order chosen at run time](#order-chosen-at-run-time)
- [Checking derivatives written by hand](#checking-derivatives-written-by-hand)
- [More inputs than one jet should carry](#more-inputs-than-one-jet-should-carry)
- [Coming from num-dual](#coming-from-num-dual)

## State transition matrix

Differentiate the propagation itself. The state transition matrix is the
Jacobian of the final state with respect to the initial state, so there are
no variational equations to write and no Jacobian of the force model.

```rust
use hyperjet::differentiate::differentiate1_vec;
use hyperjet::traits::DifferentiableMath;

/// Two-body motion. Runs on f64 and on every jet.
fn deriv<T: DifferentiableMath>(s: &[T; 6], mu: f64) -> [T; 6] {
    let r2 = s[0] * s[0] + s[1] * s[1] + s[2] * s[2];
    let r3 = r2 * r2.sqrt();
    let a = |x: T| -x * mu / r3;
    [s[3], s[4], s[5], a(s[0]), a(s[1]), a(s[2])]
}

fn rk4<T: DifferentiableMath>(mut s: [T; 6], mu: f64, dt: f64, steps: usize) -> [T; 6] {
    let step = |s: &[T; 6], k: &[T; 6], h: f64| -> [T; 6] {
        std::array::from_fn(|i| s[i] + k[i] * h)
    };
    for _ in 0..steps {
        let k1 = deriv(&s, mu);
        let k2 = deriv(&step(&s, &k1, dt / 2.0), mu);
        let k3 = deriv(&step(&s, &k2, dt / 2.0), mu);
        let k4 = deriv(&step(&s, &k3, dt), mu);
        s = std::array::from_fn(|i| s[i] + (k1[i] + k2[i] * 2.0 + k3[i] * 2.0 + k4[i]) * (dt / 6.0));
    }
    s
}

let x0 = [1.0, 0.0, 0.0, 0.0, 1.0, 0.0];
let (x1, stm) = differentiate1_vec(x0, |s| rk4(s, 1.0, 0.01, 100));

// The values are those of the plain run.
assert_eq!(x1, rk4(x0, 1.0, 0.01, 100));
// Two-body flow preserves volume: the determinant is 1.
assert!((hyperjet::linalg::mat_det(&stm) - 1.0).abs() < 1e-9);
```

Map a covariance with `mat_mul(&mat_mul(&stm, &p0), &mat_transpose(&stm))`.

## Sensitivities to parameters through an integrator

Seed the parameters instead of the state, and start the state as constants.

```rust
use hyperjet::differentiate::differentiate1_vec;
use hyperjet::traits::DifferentiableMath;

fn lotka_volterra<T: DifferentiableMath>(p: [T; 4], x0: [f64; 2], dt: f64, steps: usize) -> [T; 2] {
    let [alpha, beta, delta, gamma] = p;
    let f = |x: [T; 2]| {
        [
            alpha * x[0] - beta * x[0] * x[1],
            delta * x[0] * x[1] - gamma * x[1],
        ]
    };
    let mut x = x0.map(T::constant);
    for _ in 0..steps {
        let k1 = f(x);
        let k2 = f([x[0] + k1[0] * (dt / 2.0), x[1] + k1[1] * (dt / 2.0)]);
        let k3 = f([x[0] + k2[0] * (dt / 2.0), x[1] + k2[1] * (dt / 2.0)]);
        let k4 = f([x[0] + k3[0] * dt, x[1] + k3[1] * dt]);
        x = std::array::from_fn(|i| {
            x[i] + (k1[i] + k2[i] * 2.0 + k3[i] * 2.0 + k4[i]) * (dt / 6.0)
        });
    }
    x
}

// dx[i][j]: prey and predators at the end, by alpha, beta, delta, gamma.
let (x, dx) = differentiate1_vec([1.1, 0.4, 0.1, 0.4], |p| lotka_volterra(p, [10.0, 5.0], 0.01, 500));
assert!(x[0] > 0.0 && dx[0][0].is_finite());
```

State and parameters together are one array: ten inputs for six states and
four parameters.

## Extended Kalman filter

Both Jacobians come from the two model functions the filter already calls.

```rust
use hyperjet::differentiate::differentiate1_vec;
use hyperjet::linalg::{mat_mul, mat_transpose};
use hyperjet::traits::DifferentiableMath;

/// Constant turn rate and speed: x, y, heading, speed, turn rate.
fn motion<T: DifferentiableMath>(s: [T; 5], dt: f64) -> [T; 5] {
    let [x, y, heading, speed, rate] = s;
    let turn = rate * dt;
    let half = turn * 0.5;
    // sin(h) / h has no value at zero, so use its series there. Keep the h * h
    // term: a constant 1 would have the right value and the wrong curvature.
    let sinc = if half.value().abs() < 1e-4 {
        T::constant(1.0) - half * half / 6.0
    } else {
        half.sin() / half
    };
    let chord = speed * dt * sinc;
    let mid = heading + half;
    [x + chord * mid.cos(), y + chord * mid.sin(), heading + turn, speed, rate]
}

/// Range and bearing from the origin.
fn observe<T: DifferentiableMath>(s: [T; 5]) -> [T; 2] {
    [(s[0] * s[0] + s[1] * s[1]).sqrt(), T::atan2(s[1], s[0])]
}

let state = [10.0, 5.0, 0.3, 2.0, 0.1];
let p = [[0.1; 5]; 5];
let (predicted, f) = differentiate1_vec(state, |s| motion(s, 0.1));
let (_z, h) = differentiate1_vec(predicted, observe);

let p = mat_mul(&mat_mul(&f, &p), &mat_transpose(&f)); // add the process noise here
let hp: [[f64; 5]; 2] = mat_mul(&h, &p);
assert!(hp[0][0].is_finite());
```

Wrap the bearing residual with `hyperjet::angles::wrap_pi`.

## Newton's method

```rust
use hyperjet::differentiate::differentiate2;
use hyperjet::linalg::mat_solve;
use hyperjet::traits::DifferentiableMath;

fn cost<T: DifferentiableMath>(x: [T; 3]) -> T {
    let a = x[0] - 1.0;
    let b = x[1] - x[0] * x[0];
    let c = x[2] - x[1] * x[1];
    a * a + b * b * 10.0 + c * c * 10.0
}

let mut x = [0.9, 0.9, 0.9];
for _ in 0..20 {
    let (_, grad, hess) = differentiate2::<3, 6, _>(x, cost);
    let step = mat_solve(&hess, &grad).expect("the Hessian is singular here");
    for i in 0..3 {
        x[i] -= step[i];
    }
}
assert!(x.iter().all(|v| (v - 1.0).abs() < 1e-12));
```

Far from a minimum the Hessian can be indefinite and a plain Newton step goes
uphill. Check the cost and shorten the step, or use the solver below when the
cost is a sum of squares.

## Least squares with Levenberg-Marquardt

`optimization::lm` is a gain-ratio Levenberg-Marquardt solver. It takes the
residuals, their Jacobian and the cost, which is the plain sum of squares.

```rust
use hyperjet::differentiate::differentiate1;
use hyperjet::optimization::lm::{LMConfig, NLLSEvaluation, solve_nlls};
use hyperjet::traits::DifferentiableMath;

fn model<T: DifferentiableMath>(p: [T; 2], t: f64) -> T {
    p[0] * (p[1] * -t).exp()
}

let data: Vec<(f64, f64)> = (0..10)
    .map(|i| (i as f64 * 0.3, model([2.0, 0.7], i as f64 * 0.3)))
    .collect();

let solution = solve_nlls::<std::convert::Infallible, _, _, 2>(
    |p| {
        let mut residuals = Vec::new();
        let mut jacobian = Vec::new();
        for &(t, y) in &data {
            let (r, row) = differentiate1(*p, |p| model(p, t) - y);
            residuals.push(r);
            jacobian.push(row);
        }
        let cost = residuals.iter().map(|r| r * r).sum();
        Ok(NLLSEvaluation { residuals, jacobian, cost })
    },
    |p| Ok(data.iter().map(|&(t, y)| (model(*p, t) - y).powi(2)).sum()),
    [1.0, 1.0],
    &LMConfig::default(),
    None,
)
.unwrap();

assert!((solution.x[0] - 2.0).abs() < 1e-9 && (solution.x[1] - 0.7).abs() < 1e-9);
let _covariance = solution.covariance.expect("the normal matrix is invertible");
```

Weight residuals and Jacobian rows before handing them over: divide both by
the standard deviation of the observation. The covariance is then the
covariance of the parameters.

## Second-order map of a covariance

The mean of `f(x)` for a Gaussian `x` with covariance `P` to first order in `P`,
and its covariance to second order. The mean moves by half the trace of `H P`;
its next term needs fourth derivatives. The covariance takes two terms: one from the Hessians, and one from the gradient
with the third derivatives, which is of the same size. With the Hessian term
alone the result can be further from the truth than the linear map.

```rust
use hyperjet::differentiate::differentiate3_vec;
use hyperjet::linalg::{mat_mul, mat_trace_product, mat_transpose, mat_vec_mul};

let x: [f64; 2] = [1.0, 0.2];
let p: [[f64; 2]; 2] = [[0.01, 0.0], [0.0, 0.04]];

// Polar to Cartesian: two outputs, two inputs, H = 3, T = 4.
let (y, j, h, t) = differentiate3_vec::<2, 3, 4, 2, _>(x, |[r, a]| [r * a.cos(), r * a.sin()]);

let linear = mat_mul(&mat_mul(&j, &p), &mat_transpose(&j));
let hp = h.map(|hm| mat_mul(&hm, &p));
// c[m][k] = sum over i, j of T[m][i][j][k] P[i][j], then times P.
let c = t.map(|tm| {
    let contracted = std::array::from_fn(|k| {
        (0..2).flat_map(|i| (0..2).map(move |j| (i, j))).map(|(i, j)| tm[i][j][k] * p[i][j]).sum()
    });
    mat_vec_mul(&p, &contracted)
});
let dot = |a: &[f64; 2], b: &[f64; 2]| a[0] * b[0] + a[1] * b[1];

let mean: [f64; 2] = std::array::from_fn(|m| y[m] + 0.5 * mat_trace_product(&h[m], &p));
let cov: [[f64; 2]; 2] = std::array::from_fn(|a| {
    std::array::from_fn(|b| {
        linear[a][b]
            + 0.5 * mat_trace_product(&hp[a], &hp[b])
            + 0.5 * (dot(&j[a], &c[b]) + dot(&j[b], &c[a]))
    })
});

// The exact moments of r cos(a) for independent Gaussian r and a.
let (vr, va) = (p[0][0], p[1][1]);
let exact_mean = x[0] * (-va / 2.0).exp() * x[1].cos();
let exact_var = (x[0] * x[0] + vr) * 0.5 * (1.0 + (-2.0 * va).exp() * (2.0 * x[1]).cos())
    - exact_mean * exact_mean;
assert!((mean[0] - exact_mean).abs() < 0.02 * (y[0] - exact_mean).abs());
assert!((cov[0][0] - exact_var).abs() < 0.1 * (linear[0][0] - exact_var).abs());
```

## Order chosen at run time

```rust
use hyperjet::differentiate::{AutoDiffFn, Order, differentiate_dyn_6};
use hyperjet::traits::AutoDiff;

struct Distance;
impl AutoDiffFn<6, 1> for Distance {
    fn eval<T: AutoDiff>(&self, s: [T; 6]) -> [T; 1] {
        [(s[0] * s[0] + s[1] * s[1] + s[2] * s[2]).sqrt()]
    }
}

let d = differentiate_dyn_6(Order::Second, [3.0, 4.0, 0.0, 0.0, 0.0, 0.0], &Distance);
assert_eq!(d.values()[0], 5.0);
assert!(d.hessians().is_some() && d.tensors().is_none());
```

## Checking derivatives written by hand

Compare with hyperjet to a relative tolerance near rounding. A finite
difference cannot see an error below its own truncation and rounding.

```rust
use hyperjet::differentiate::differentiate1;
use hyperjet::traits::DifferentiableMath;

fn energy<T: DifferentiableMath>(x: [T; 2]) -> T {
    let stretch = (x[0] * x[0] + x[1] * x[1]).sqrt() - 1.0;
    stretch * stretch * 0.5
}

fn gradient_by_hand(x: [f64; 2]) -> [f64; 2] {
    let r = x[0].hypot(x[1]);
    [(r - 1.0) * x[0] / r, (r - 1.0) * x[1] / r]
}

let x = [0.8, 1.1];
let (_, grad) = differentiate1(x, energy);
let by_hand = gradient_by_hand(x);
for i in 0..2 {
    assert!((grad[i] - by_hand[i]).abs() <= 1e-13 * by_hand[i].abs().max(1.0));
}
```

## More inputs than one jet should carry

Seed a few inputs at a time and collect the gradient in pieces. Each pass
costs one evaluation with a small jet.

```rust
use hyperjet::jets::Jet1;

fn f(x: &[Jet1<4>]) -> Jet1<4> {
    x.iter().fold(Jet1::constant(0.0), |sum, &v| sum + v * v)
}

let x: Vec<f64> = (0..10).map(f64::from).collect();
let mut grad = vec![0.0; x.len()];
for start in (0..x.len()).step_by(4) {
    let seeded: Vec<Jet1<4>> = (0..x.len())
        .map(|i| match i.checked_sub(start) {
            Some(slot) if slot < 4 => Jet1::variable(x[i], slot),
            _ => Jet1::constant(x[i]),
        })
        .collect();
    let y = f(&seeded);
    for slot in 0..4.min(x.len() - start) {
        grad[start + slot] = y.grad[slot];
    }
}
assert_eq!(grad[9], 18.0);
```

## Coming from num-dual

| num-dual | hyperjet |
|---|---|
| `first_derivative(f, x)` | `differentiate1([x], \|[x]\| f(x))` |
| `gradient(f, &x)` | `differentiate1(x, f)` |
| `jacobian(f, &x)` | `differentiate1_vec(x, f)` |
| `hessian(f, &x)` | `differentiate2::<N, H, _>(x, f)` |
| `third_partial_derivative_vec(f, &x, i, j, k)`, one call per entry | `differentiate3::<N, H, T, _>(x, f)`, every entry at once |
| `D: DualNum` | `T: DifferentiableMath` |
| `x.re()` | `x.value()` |
| `SVector<D, N>` | `[T; N]` |
