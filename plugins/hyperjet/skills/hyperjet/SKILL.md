---
name: hyperjet
description: "Automatic differentiation in Rust with the hyperjet crate: value, gradient, Jacobian, Hessian and third-order tensor of a function written as ordinary Rust code, with no truncation error. Use when Rust code needs derivatives: Jacobians for an extended Kalman filter or a Gauss-Newton or Levenberg-Marquardt fit, state transition matrices and parameter sensitivities through an integrator, Hessians for Newton's method, second- and third-order Taylor maps, or a check on derivatives derived by hand. Triggers: Rust derivative, gradient, Jacobian, Hessian, automatic differentiation, autodiff, dual numbers, hyper-dual numbers, jets, sensitivity, state transition matrix, finite differences."
license: BSD-3-Clause
metadata:
  homepage: https://docs.rs/hyperjet
  repository: https://github.com/Empyrean-Dynamics/nolan
---

# hyperjet

`cargo add hyperjet` gives a Rust function its exact-formula derivatives
while it runs: the function is evaluated on numbers that carry their own
derivatives, so there is nothing to derive by hand, no step size to choose
and nothing to keep in step when the function changes. First, second and
third order, jets that are fixed-size arrays on the stack, no dependencies,
BSD-3-Clause.

## Use it when

- The function can be written as Rust code with `+ - * /`, powers, roots,
  `exp`, `ln` and the trigonometric and hyperbolic functions.
- The number of inputs is known when the code is compiled, and is small:
  up to about 15 is what the measurements below cover.
- The alternative on the table is a Jacobian or Hessian derived by hand, a
  finite-difference step, or a dual-number type written in the session.

## When to use something else

- **`no_std` or no allocator**: hyperjet needs the standard library.
- **Scalars other than `f64`**, sizes known only at run time, or code built
  on `nalgebra` types: `num-dual` covers these.
- **Hundreds of inputs and one output** (a neural network, a large mesh):
  use reverse mode. The cost of forward mode grows with the number of
  inputs.

## Start here

One call per task. The closure receives the inputs already seeded.

```rust
use hyperjet::differentiate::{differentiate1, differentiate1_vec, differentiate2, differentiate3_6};

// Gradient of a scalar function. Any number of inputs.
let (value, grad) = differentiate1([1.5, 2.0], |[x, y]| x * y + x * x);
assert_eq!((value, grad), (5.25, [5.0, 1.5]));

// Jacobian of a vector function: jac[output][input].
let (polar, jac) = differentiate1_vec([3.0, 4.0], |[x, y]| {
    [(x * x + y * y).sqrt(), y.atan2(x)]
});
assert_eq!(polar[0], 5.0);
assert!((jac[0][1] - 0.8).abs() < 1e-15);

// Hessian: the second number is N * (N + 1) / 2 and has to be written out.
let (_, _, hess) = differentiate2::<3, 6, _>([1.0, 2.0, 3.0], |[x, y, z]| x * y * z);
assert_eq!(hess[0][1], 3.0);

// Third order. Six and nine inputs have helpers that hide the sizes.
let (_, _, _, tens) = differentiate3_6([1.0; 6], |x| x[0] * x[1] * x[2]);
assert_eq!(tens[0][1][2], 1.0);
```

| You want | Call | Returns |
|---|---|---|
| gradient | `differentiate1` | `(f, [f64; N])` |
| Jacobian | `differentiate1_vec` | `([f64; M], [[f64; N]; M])` |
| Hessian | `differentiate2::<N, H, _>`, `differentiate2_6`, `differentiate2_9` | adds `[[f64; N]; N]` |
| Hessian per output | `differentiate2_vec::<N, H, M, _>` | adds `[[[f64; N]; N]; M]` |
| third-order tensor | `differentiate3::<N, H, T, _>`, `differentiate3_6`, `differentiate3_9` | adds `[[[f64; N]; N]; N]` |
| order chosen at run time | `differentiate_dyn` with `AutoDiffFn` | `Derivatives`, read through accessors |

`H = N(N+1)/2` and `T = N(N+1)(N+2)/6`:

| N | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 12 | 15 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| H | 1 | 3 | 6 | 10 | 15 | 21 | 28 | 36 | 45 | 55 | 78 | 120 |
| T | 1 | 4 | 10 | 20 | 35 | 56 | 84 | 120 | 165 | 220 | 364 | 680 |

Worked recipes (state transition matrix, parameter sensitivities, extended
Kalman filter, Newton's method, Levenberg-Marquardt, Taylor maps, checking
hand-written derivatives, coming from `num-dual`) are in
`references/recipes.md`. The rest of the crate is in `references/api.md`.

## Three habits, and what to weigh

- **Reaching for `num-dual` because it is the known name.** It is a good
  crate with the same accuracy and a wider set of types. Both return a full
  Hessian from one evaluation. At third order hyperjet's `Jet3` returns the
  full tensor; `num-dual` returns it by nesting `DualSVec64` in `Dual2SVec`,
  or one entry at a time with `HyperHyperDual64`. hyperjet has no
  dependencies. The measurements below
  show both; pick on your order, size and build, and say which you chose.
- **Writing a dual-number type in the session.** The type is short at
  first order. At second order it needs rules for division, `powf` and
  `atan2`, and tests for each. The crate has both and is one line in
  `Cargo.toml`.
- **Deriving a Jacobian by hand and checking it with finite differences.**
  Write the function once, generic over the number type, and the derivative
  always belongs to the code that runs. If hand-written derivatives have to
  stay, check them against hyperjet: a finite difference agrees only to the
  digits shown below.

## Rules that avoid the usual errors

- Bound generic functions with `DifferentiableMath`. It covers `f64` and
  every jet, so one body gives the value and the derivatives. `AutoDiff` is
  the narrower bound that leaves `f64` out; use it only when the body reads
  derivatives.
- In generic code, put the plain number on the right: `x * 2.0`, never
  `2.0 * x`. For `1.0 / x` write `T::constant(1.0) / x`. Both orders work on
  a concrete jet, and so in the closures above.
- In generic code, write `T::atan2(y, x)`. On a concrete jet `y.atan2(x)`
  works as it does on `f64`.
- Jets have no ordering. Compare values: `if r.value() < limit`, or the
  `value` field on a concrete jet (the method there needs
  `use hyperjet::traits::Differentiable`). The result is the derivative of
  the branch taken.
- A jet has `+= -=` with a jet or a number, and `*= /=` with a number only:
  write `x = x * y`. It has no `sum()`, `max`, `min`, `hypot`, `recip`,
  `cbrt`, `exp_m1` or `mul_add`, and `powf` takes a plain exponent. Build
  them from what is there: a `fold` from `T::constant(0.0)`,
  `(x * x + y * y).sqrt()`, `(y * x.ln()).exp()` for `x` to the power `y`.
- `sqrt` and `ln` at zero, `asin` and `acos` at one, and `atan2` with both
  arguments zero have no derivative. Expect an infinity or a NaN there, also
  when the argument is a constant, and treat the special case before the call. `abs` at zero returns the
  derivative zero.
- Give a jet only to the inputs you differentiate with respect to. Pass
  everything else as `f64`, or as `T::constant(v)` where the type has to match.
- An integrator with step control decides its steps on `.value()`, so the
  steps are those of the plain run.
- A jet is a plain array on the stack: a `Jet3` in 15 inputs is 6.5 kB, and
  an expression holds several at once. Give a thread that evaluates third
  order in many inputs a larger stack.
- Build with `--release`.

## Measured

<!-- evidence:start -->
Correct decimal digits of the derivatives against symbolic derivatives evaluated at 60 digits, relative to the largest one of each order once every entry is multiplied by the typical sizes of its inputs. A single entry much smaller than the largest can have fewer. Three functions (an orbital acceleration, a damped-sinusoid fit, a Rosenbrock polynomial) with 6, 9 and 15 inputs make nine cases of 32 points; a cell is the median over the cases.

| Digits correct | First order | Second order | Third order |
|---|---|---|---|
| hyperjet | 15.7 | 15.4 | 15.3 |
| num-dual | 15.6 | 15.3 | 15.3 |
| hyperdual | 15.7 | - | - |
| finite differences, the best step for each case | 10.1 | 7.5 | 5.1 |

Time and peak stack of one call that returns the value and every derivative up to the order (the stack includes the returned arrays), on one thread at the processor's full clock, built with plain `cargo build --release`; medians over the nine cases. Each crate runs its quickest route; for num-dual at third order that is HyperHyperDual64 seeded per entry.

Apple M3 Max (macOS 26.6.2, aarch64):

| Time, peak stack | First order | Second order | Third order |
|---|---|---|---|
| hyperjet | 124 ns, 872 B | 1.2 µs, 8.1 kB | 19.6 µs, 35.1 kB |
| num-dual | 244 ns, 1.7 kB | 9.9 µs, 28.0 kB | 35.8 µs, 22.0 kB |
| hyperdual | 89 ns, 952 B | - | - |

Known limits: a first-order call with 15 inputs takes 287 ns with hyperjet and 113 ns with hyperdual on the Apple M3 Max; the third-order call that needs the most stack takes 588 kB with hyperjet and 294 kB with num-dual.

hyperjet 1.16.0, hyperdual 1.5.0, num-dual 0.16.0, rustc 1.93.1. The method, every case and the other build profiles: <https://github.com/Empyrean-Dynamics/nolan/tree/release/evidence>
<!-- evidence:end -->

## Report

Say which order was computed and with respect to what, and give the
Jacobian's layout (`[output][input]`). If a result feeds a covariance, say
whether it was mapped at first order or beyond.

This skill documents the hyperjet version named in the plugin's manifest.
`cargo tree -i hyperjet` shows the version a project resolved.
