//! # hyperjet: automatic differentiation for Rust
//!
//! Gradients, Jacobians, Hessians and third-order tensors of ordinary Rust
//! functions. The function runs on numbers that carry their own derivatives
//! (*jets*, or hyper-dual numbers): nothing is derived by hand, there is no
//! step size, and there is no truncation error. Forward mode, jets that are
//! fixed-size arrays on the stack, no dependencies.
//!
//! ```
//! use hyperjet::differentiate::{differentiate1, differentiate1_vec, differentiate2};
//!
//! // Gradient
//! let (value, grad) = differentiate1([1.5, 2.0], |[x, y]| x * y + x * x);
//! assert_eq!((value, grad), (5.25, [5.0, 1.5]));
//!
//! // Jacobian, jac[output][input]
//! let (_, jac) = differentiate1_vec([3.0, 4.0], |[x, y]| [(x * x + y * y).sqrt(), x * y]);
//! assert_eq!(jac[1], [4.0, 3.0]);
//!
//! // Hessian: 3 inputs, 6 = 3 * 4 / 2 distinct second derivatives
//! let (_, _, hess) = differentiate2::<3, 6, _>([1.0, 2.0, 3.0], |[x, y, z]| x * y * z);
//! assert_eq!(hess[0][1], 3.0);
//! ```
//!
//! ## Where to start
//!
//! | You want | Use |
//! |---|---|
//! | the derivatives of one function | [`differentiate`]: `differentiate1`, `differentiate2`, `differentiate3`, and their `_vec` forms for several outputs |
//! | one function body for `f64` and every order | the bound [`traits::DifferentiableMath`] |
//! | the order chosen at run time | [`differentiate::differentiate_dyn`] |
//! | a jet inside your own types | [`jets::Jet1`], [`jets::Jet2`], [`jets::Jet3`] |
//! | a least-squares fit | [`optimization::lm`] |
//! | to solve or invert a small matrix on `f64` or on jets, or factor one on `f64` | [`linalg`] |
//! | sigma points, Gaussian mixtures, normal and chi-squared tails | [`statistics`] |
//! | to wrap an angle, or a grid | [`angles`], [`grids`] |
//!
//! ## Writing a function that takes jets
//!
//! ```
//! use hyperjet::differentiate::differentiate1;
//! use hyperjet::traits::DifferentiableMath;
//!
//! fn energy<T: DifferentiableMath>([q, p]: [T; 2], stiffness: f64) -> T {
//!     p * p * 0.5 + T::constant(1.0) - (q * stiffness).cos()
//! }
//!
//! let plain: f64 = energy([0.3, 0.1], 2.0);
//! let (value, _gradient) = differentiate1([0.3, 0.1], |x| energy(x, 2.0));
//! assert_eq!(plain, value);
//! ```
//!
//! - [`DifferentiableMath`](traits::DifferentiableMath) covers `f64` and every
//!   jet. [`AutoDiff`](traits::AutoDiff) leaves `f64` out.
//! - In generic code the plain number goes on the right (`x * 2.0`), a
//!   reciprocal is `T::constant(1.0) / x`, and the arctangent is
//!   `T::atan2(y, x)`. On a concrete jet `2.0 * x`, `1.0 / x` and `y.atan2(x)`
//!   work too.
//! - Jets have no ordering. Branch on `x.value()`; the derivative is that of
//!   the branch taken.
//!
//! ## When to use something else
//!
//! hyperjet computes in `f64`, needs the standard library, and fixes the
//! number of inputs at compile time. For other scalars, `no_std`, or sizes
//! known only at run time, choose another crate. Forward mode costs more with
//! every input, so a gradient with hundreds of inputs belongs to reverse mode.
//! The README has accuracy and timing beside `num-dual`, `hyperdual` and finite
//! differences.

// Validate that every ```rust block in README.md compiles as a doctest.
// Blocks that reference undefined identifiers should be marked with
// `no_run` or `ignore`; blocks that are intended to be runnable are
// exercised by `cargo test --doc`.
#[doc = include_str!("../README.md")]
#[cfg(doctest)]
pub struct ReadmeDoctests;

// The same for the coding-agent skill, whose examples an agent copies. The
// package on crates.io ships neither `plugins/` nor `build.rs`, and the build
// script is what sets `hyperjet_stamped`, so this exists in the repository
// only.
#[doc = include_str!("../plugins/hyperjet/skills/hyperjet/SKILL.md")]
#[doc = include_str!("../plugins/hyperjet/skills/hyperjet/references/recipes.md")]
#[doc = include_str!("../plugins/hyperjet/skills/hyperjet/references/api.md")]
#[cfg(all(doctest, hyperjet_stamped))]
pub struct SkillDoctests;

pub mod angles;
pub mod differentiate;
pub mod grids;
pub mod impls;
pub mod jets;
pub mod linalg;
pub mod optimization;
pub mod statistics;
pub mod traits;

/// The version of this build.
///
/// The number is the manifest's in every build. A release reports it bare
/// (in the form `1.2.3`), and so does a release candidate (`1.2.3-rc.0`). A
/// build of untagged work in a git checkout, whose manifest ends in `-dev`,
/// also names the commit it was built from (`1.2.3-dev+614009f3a2c1`) and
/// says when the sources differ from that commit
/// (`1.2.3-dev+614009f3a2c1.dirty`).
///
/// The stamp is made by `build.rs`, which the package published to crates.io
/// does not ship. A published version is a candidate or a release, whose
/// stamp is the manifest version, so the package reports that directly: its
/// build runs no build script and reads nothing from the environment.
pub fn version() -> &'static str {
    #[cfg(hyperjet_stamped)]
    {
        env!("HYPERJET_VERSION")
    }
    #[cfg(not(hyperjet_stamped))]
    {
        env!("CARGO_PKG_VERSION")
    }
}
