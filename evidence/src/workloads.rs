//! The expression text of the three workloads, written once and compiled for
//! every scalar type by `workload_bodies!`.
//!
//! `tools/reference.py` holds the same expressions for the reference; a
//! transcription difference shows up at once as a disagreement of order one
//! between every route and the reference, and the constants that are computed
//! in f64 arithmetic are compared bit for bit with the reference's
//! (`tests/reference.rs`).

/// Gravitational parameter, km^3/s^2.
pub const MU: f64 = 398600.4418;
/// J2 coefficient of the acceleration: 3/2 J2 mu Re^2.
pub const KJ2: f64 = 1.5 * 1.08262668e-3 * 398600.4418 * 6378.137 * 6378.137;

/// Observation times of the `fit` workload.
pub fn fit_times() -> [f64; 8] {
    std::array::from_fn(|i| 0.2 + 0.35 * i as f64)
}

/// Workloads: `orbit` (3 outputs at 6, 9 or 15 inputs), `fit` (1 output, one
/// damped sinusoid per three inputs), `rosen` (1 output).
///
/// `$m` names the module, `$T` the scalar type, and the bracketed tokens are
/// the `use` items the type's operations need (`powi`, `exp`, ...).
#[macro_export]
macro_rules! workload_bodies {
    ($m:ident, $T:ty, [$($imp:tt)*]) => {
        pub mod $m {
            #![allow(unused_imports, clippy::needless_range_loop, clippy::assign_op_pattern, clippy::neg_multiply)]
            use $crate::workloads::{KJ2, MU};
            $($imp)*

            pub type T = $T;

            /// Acceleration: two-body, J2 and drag at six inputs (position,
            /// velocity); three radial, transverse and normal accelerations
            /// at nine; GM, J2 and drag factors and a constant acceleration
            /// at fifteen.
            #[inline(always)]
            pub fn orbit<const N: usize>(p: [T; N]) -> [T; 3] {
                let (x, y, z, vx, vy, vz) = (p[0], p[1], p[2], p[3], p[4], p[5]);
                let r2 = x * x + y * y + z * z;
                let r = r2.sqrt();
                let r3 = r2 * r;
                let r5 = r3 * r2;
                let zr = z * z / r2 * 5.0;
                let mut g = r3.powi(-1) * (-MU);
                let mut k = r5.powi(-1) * KJ2;
                let mut v = (vx * vx + vy * vy + vz * vz).sqrt() * (-1e-9);
                if N >= 15 {
                    g = g * p[9];
                    k = k * p[10];
                    v = v * p[11];
                }
                let mut a = [
                    x * g + x * k * (zr - 1.0) + vx * v,
                    y * g + y * k * (zr - 1.0) + vy * v,
                    z * g + z * k * (zr - 3.0) + vz * v,
                ];
                if N >= 9 {
                    let ri = r.powi(-1);
                    let s = r2.powi(-1) * 4.9e7;
                    let h = [y * vz - z * vy, z * vx - x * vz, x * vy - y * vx];
                    let hi = (h[0] * h[0] + h[1] * h[1] + h[2] * h[2]).sqrt().powi(-1);
                    let u = [x * ri, y * ri, z * ri];
                    let n = [h[0] * hi, h[1] * hi, h[2] * hi];
                    let t = [
                        n[1] * u[2] - n[2] * u[1],
                        n[2] * u[0] - n[0] * u[2],
                        n[0] * u[1] - n[1] * u[0],
                    ];
                    let (b1, b2, b3) = (p[6] * s, p[7] * s, p[8] * s);
                    for q in 0..3 {
                        a[q] = a[q] + u[q] * b1 + t[q] * b2 + n[q] * b3;
                    }
                }
                if N >= 15 {
                    for q in 0..3 {
                        a[q] = a[q] + p[12 + q];
                    }
                }
                a
            }

            /// Sum of squared residuals of damped sinusoids, amplitude, rate
            /// and angular frequency per mode, at eight times.
            #[inline(always)]
            pub fn fit<const N: usize>(p: [T; N]) -> [T; 1] {
                let mut c = p[0] * 0.0;
                for i in 0..8 {
                    let t = 0.2 + 0.35 * i as f64;
                    let mut y = p[0] * 0.0 - 0.3;
                    for k in 0..N / 3 {
                        y = y + p[3 * k] * (p[3 * k + 1] * (-t)).exp() * (p[3 * k + 2] * t).sin();
                    }
                    c = c + y * y * 0.5;
                }
                [c]
            }

            /// Rosenbrock polynomial.
            #[inline(always)]
            pub fn rosen<const N: usize>(p: [T; N]) -> [T; 1] {
                let mut c = p[0] * 0.0;
                for i in 0..N - 1 {
                    let a = p[i + 1] - p[i] * p[i];
                    let b = p[i] * (-1.0) + 1.0;
                    c = c + a * a * 100.0 + b * b;
                }
                [c]
            }
        }
    };
}

workload_bodies!(plain, f64, []);
