# The rest of the crate

Full signatures: <https://docs.rs/hyperjet>. The same text ships in the
downloaded crate (`README.md` and `src/lib.rs`).

```rust
// The jet types, and the packed index of their second- and third-order parts.
use hyperjet::jets::{Jet1, Jet2, Jet3, hess_idx, hess_size, tens_idx, tens_size};

// Traits. DifferentiableMath covers f64 and every jet; the others read
// derivatives: grad(i), hess(i, j), tens(i, j, k).
use hyperjet::traits::{
    AutoDiff, Differentiable, DifferentiableMath, FirstOrder, SecondOrder, ThirdOrder,
};

// Fixed-size linear algebra. mat_solve, mat_inv and the 3, 6 and 9 variants
// also run on jets, which differentiates the solution of a linear system.
use hyperjet::linalg::{
    condition_number, mahalanobis_distance_squared, mat_cholesky, mat_det, mat_inv, mat_mul,
    mat_solve, mat_symmetric_eigen, mat_trace_product, mat_transpose,
};
use hyperjet::linalg::regularize::{nearest_psd, tikhonov, tikhonov_with_report};

// Nonlinear least squares.
use hyperjet::optimization::lm::{LMConfig, NLLSEvaluation, NLLSPrior, solve, solve_nlls};

// Gaussians: sigma points, splitting into a mixture, sample moments, tails.
use hyperjet::statistics::{
    chi2_sf, normal_cdf, normal_cdf_difference, normal_pdf, normal_sf, sample_statistics,
    sigma_points, sigma_points_scaled, split_gaussian, weighted_sample_statistics,
};

// Angles and grids.
use hyperjet::angles::{wrap_2pi, wrap_180, wrap_360, wrap_pi};
use hyperjet::grids::{linear_clamped, linspace, logspace};
```

## Working with a jet directly

`differentiate*` is the short way. Use the types when a jet has to live in a
struct or pass through several functions.

```rust
use hyperjet::jets::{Jet2, hess_size};
use hyperjet::traits::SecondOrder;

type J = Jet2<2, { hess_size(2) }>;

let x = J::variable(2.0, 0); // the value, and the index of this input
let y = J::variable(3.0, 1);
let f = x * x * y;

assert_eq!(f.value, 12.0);
assert_eq!(f.grad, [12.0, 4.0]);
assert_eq!(f.hess(0, 1), 4.0); // any order of the two indices
assert_eq!(f.hess, [6.0, 4.0, 0.0]); // packed: (0,0), (1,0), (1,1)
```

| Type | Holds | Size for 6 inputs | for 9 | for 15 |
|---|---|---|---|---|
| `Jet1<N>` | value, gradient | 56 B | 80 B | 128 B |
| `Jet2<N, H>` | and the Hessian, packed | 224 B | 440 B | 1088 B |
| `Jet3<N, H, T>` | and the third-order tensor, packed | 672 B | 1760 B | 6528 B |
