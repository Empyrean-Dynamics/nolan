//! The nine cases and every route of every crate, compiled from the one
//! expression text of `workloads.rs`.
//!
//! Every route at order k returns the value, the gradient, the full Hessian
//! (k >= 2) and the full third-order cube (k = 3), as the same plain nested
//! f64 arrays, so that what is timed is comparable and what is returned can be
//! compared with the reference before anything is timed.

use crate::kernel::{Kernel, Meta};
use crate::workload_bodies;
use nalgebra::SVector;
use num_dual::{Dual2SVec, Dual2SVec64, DualSVec64, HyperHyperDual64};

pub struct Case {
    pub workload: &'static str,
    pub n: usize,
    pub m: usize,
    /// Plain f64 evaluation first (order 0), then every route.
    pub kernels: Vec<Kernel>,
}

impl Case {
    pub fn label(&self) -> String {
        format!("{} {}", self.workload, self.n)
    }
}

fn arr<T: Copy, const N: usize>(v: &SVector<T, N>) -> [T; N] {
    std::array::from_fn(|i| v[i])
}

workload_bodies!(hhd, num_dual::HyperHyperDual64, [use num_dual::DualNum;]);

macro_rules! routes {
    ($N:tt, $H:tt, $T:tt, $D:tt, $wl:ident, $M:tt) => {
        pub mod $wl {
            #![allow(clippy::type_complexity, clippy::needless_range_loop)]
            use super::*;
            use crate::kernel;
            use nalgebra::Const;
            use num_dual::Derivative;

            type O1 = ([f64; $M], [[f64; $N]; $M]);
            type O2 = ([f64; $M], [[f64; $N]; $M], [[[f64; $N]; $N]; $M]);
            type O3 = (
                [f64; $M],
                [[f64; $N]; $M],
                [[[f64; $N]; $N]; $M],
                [[[[f64; $N]; $N]; $N]; $M],
            );
            type D3 = Dual2SVec<DualSVec64<$N>, $N>;

            kernel!(k_plain, [f64; $M], $N, x, plain::$wl::<$N>(*x));

            kernel!(
                k_hj1,
                O1,
                $N,
                x,
                hyperjet::differentiate::differentiate1_vec::<$N, $M, _>(*x, |p| hj1::$wl::<$N>(p))
            );
            kernel!(
                k_hj2,
                O2,
                $N,
                x,
                hyperjet::differentiate::differentiate2_vec::<$N, $H, $M, _>(
                    *x,
                    |p| hj2::$wl::<$N>(p)
                )
            );
            kernel!(
                k_hj3,
                O3,
                $N,
                x,
                hyperjet::differentiate::differentiate3_vec::<$N, $H, $T, $M, _>(*x, |p| {
                    hj3::$wl::<$N>(p)
                })
            );

            kernel!(k_nd1_doc, O1, $N, x, {
                let y =
                    num_dual::gradient(|p| nd1::$wl::<$N>(arr(&p)), &SVector::<f64, $N>::from(*x));
                let mut r: O1 = ([0.0; $M], [[0.0; $N]; $M]);
                for o in 0..$M {
                    r.0[o] = y[o].0;
                    for i in 0..$N {
                        r.1[o][i] = y[o].1[i];
                    }
                }
                r
            });
            kernel!(k_nd1_seed, O1, $N, x, {
                let mut p: [DualSVec64<$N>; $N] = x.map(DualSVec64::<$N>::from_re);
                for i in 0..$N {
                    p[i].eps = Derivative::derivative_generic(Const::<$N>, Const::<1>, i);
                }
                let y = nd1::$wl::<$N>(p);
                let mut r: O1 = ([0.0; $M], [[0.0; $N]; $M]);
                for o in 0..$M {
                    r.0[o] = y[o].re;
                    let g = y[o].eps.unwrap_generic(Const::<$N>, Const::<1>);
                    for i in 0..$N {
                        r.1[o][i] = g[i];
                    }
                }
                r
            });
            kernel!(k_hd1, O1, $N, x, {
                let p: [hyperdual::Hyperdual<f64, $D>; $N] = std::array::from_fn(|i| {
                    let mut s = [0.0; $D];
                    s[0] = x[i];
                    s[i + 1] = 1.0;
                    hyperdual::Hyperdual::from_slice(&s)
                });
                let y = hd1::$wl::<$N>(p);
                let mut r: O1 = ([0.0; $M], [[0.0; $N]; $M]);
                for o in 0..$M {
                    r.0[o] = y[o][0];
                    for i in 0..$N {
                        r.1[o][i] = y[o][i + 1];
                    }
                }
                r
            });

            kernel!(k_nd2_doc, O2, $N, x, {
                let y =
                    num_dual::hessian(|p| nd2::$wl::<$N>(arr(&p)), &SVector::<f64, $N>::from(*x));
                let mut r: O2 = ([0.0; $M], [[0.0; $N]; $M], [[[0.0; $N]; $N]; $M]);
                for o in 0..$M {
                    r.0[o] = y[o].0;
                    for i in 0..$N {
                        r.1[o][i] = y[o].1[i];
                        for j in 0..$N {
                            r.2[o][i][j] = y[o].2[(i, j)];
                        }
                    }
                }
                r
            });
            kernel!(k_nd2_seed, O2, $N, x, {
                let mut p: [Dual2SVec64<$N>; $N] = x.map(Dual2SVec64::<$N>::from_re);
                for i in 0..$N {
                    p[i].v1 = Derivative::derivative_generic(Const::<1>, Const::<$N>, i);
                }
                let y = nd2::$wl::<$N>(p);
                let mut r: O2 = ([0.0; $M], [[0.0; $N]; $M], [[[0.0; $N]; $N]; $M]);
                for o in 0..$M {
                    r.0[o] = y[o].re;
                    let g = y[o].v1.unwrap_generic(Const::<1>, Const::<$N>);
                    let h = y[o].v2.unwrap_generic(Const::<$N>, Const::<$N>);
                    for i in 0..$N {
                        r.1[o][i] = g[i];
                        for j in 0..$N {
                            r.2[o][i][j] = h[(i, j)];
                        }
                    }
                }
                r
            });

            fn put3(r: &mut O3, o: usize, i: usize, j: usize, k: usize, t: f64) {
                r.3[o][i][j][k] = t;
                r.3[o][i][k][j] = t;
                r.3[o][j][i][k] = t;
                r.3[o][j][k][i] = t;
                r.3[o][k][i][j] = t;
                r.3[o][k][j][i] = t;
            }
            fn put2(r: &mut O3, o: usize, i: usize, j: usize, h: f64) {
                r.2[o][i][j] = h;
                r.2[o][j][i] = h;
            }

            kernel!(k_nd3_doc, O3, $N, x, {
                let mut r: O3 = (
                    [0.0; $M],
                    [[0.0; $N]; $M],
                    [[[0.0; $N]; $N]; $M],
                    [[[[0.0; $N]; $N]; $N]; $M],
                );
                for i in 0..$N {
                    for j in 0..=i {
                        for k in 0..=j {
                            let y = num_dual::third_partial_derivative_vec(
                                |p: &[HyperHyperDual64]| {
                                    hhd::$wl::<$N>(<[HyperHyperDual64; $N]>::try_from(p).unwrap())
                                },
                                &x[..],
                                i,
                                j,
                                k,
                            );
                            for o in 0..$M {
                                let (re, d1, _, _, d12, _, _, d123) = y[o];
                                put3(&mut r, o, i, j, k, d123);
                                if k == 0 {
                                    put2(&mut r, o, i, j, d12);
                                    if j == 0 {
                                        r.1[o][i] = d1;
                                        r.0[o] = re;
                                    }
                                }
                            }
                        }
                    }
                }
                r
            });
            kernel!(k_nd3_seed, O3, $N, x, {
                let mut r: O3 = (
                    [0.0; $M],
                    [[0.0; $N]; $M],
                    [[[0.0; $N]; $N]; $M],
                    [[[[0.0; $N]; $N]; $N]; $M],
                );
                for i in 0..$N {
                    for j in 0..=i {
                        for k in 0..=j {
                            let mut p: [HyperHyperDual64; $N] = x.map(HyperHyperDual64::from_re);
                            p[i].eps1 = 1.0;
                            p[j].eps2 = 1.0;
                            p[k].eps3 = 1.0;
                            let y = hhd::$wl::<$N>(p);
                            for o in 0..$M {
                                put3(&mut r, o, i, j, k, y[o].eps1eps2eps3);
                                if k == 0 {
                                    put2(&mut r, o, i, j, y[o].eps1eps2);
                                    if j == 0 {
                                        r.1[o][i] = y[o].eps1;
                                        r.0[o] = y[o].re;
                                    }
                                }
                            }
                        }
                    }
                }
                r
            });
            kernel!(k_nd3_nested, O3, $N, x, {
                let p: [D3; $N] = std::array::from_fn(|i| {
                    let mut inner = DualSVec64::<$N>::from_re(x[i]);
                    inner.eps = Derivative::derivative_generic(Const::<$N>, Const::<1>, i);
                    let mut s = D3::from_re(inner);
                    s.v1 = Derivative::derivative_generic(Const::<1>, Const::<$N>, i);
                    s
                });
                let y = nd3n::$wl::<$N>(p);
                let mut r: O3 = (
                    [0.0; $M],
                    [[0.0; $N]; $M],
                    [[[0.0; $N]; $N]; $M],
                    [[[[0.0; $N]; $N]; $N]; $M],
                );
                for o in 0..$M {
                    r.0[o] = y[o].re.re;
                    let g = y[o].v1.unwrap_generic(Const::<1>, Const::<$N>);
                    let h = y[o].v2.unwrap_generic(Const::<$N>, Const::<$N>);
                    for i in 0..$N {
                        r.1[o][i] = g[i].re;
                        for j in 0..$N {
                            r.2[o][i][j] = h[(i, j)].re;
                            let e = h[(i, j)].eps.unwrap_generic(Const::<$N>, Const::<1>);
                            for k in 0..$N {
                                r.3[o][i][j][k] = e[k];
                            }
                        }
                    }
                }
                r
            });

            pub fn case() -> Case {
                let meta = |order, krate, route, documented| Meta {
                    workload: stringify!($wl),
                    n: $N,
                    m: $M,
                    order,
                    krate,
                    route,
                    documented,
                };
                Case {
                    workload: stringify!($wl),
                    n: $N,
                    m: $M,
                    kernels: vec![
                        Kernel::new(
                            meta(0, "f64", "plain f64 evaluation", true),
                            k_plain as fn(&[f64; $N]) -> [f64; $M],
                        ),
                        Kernel::new(
                            meta(1, "hyperjet", "differentiate1_vec", true),
                            k_hj1 as fn(&[f64; $N]) -> O1,
                        ),
                        Kernel::new(
                            meta(1, "num-dual", "gradient", true),
                            k_nd1_doc as fn(&[f64; $N]) -> O1,
                        ),
                        Kernel::new(
                            meta(1, "num-dual", "DualSVec64 seeded by hand", false),
                            k_nd1_seed as fn(&[f64; $N]) -> O1,
                        ),
                        Kernel::new(
                            meta(1, "hyperdual", "Hyperdual::from_slice", true),
                            k_hd1 as fn(&[f64; $N]) -> O1,
                        ),
                        Kernel::new(
                            meta(2, "hyperjet", "differentiate2_vec", true),
                            k_hj2 as fn(&[f64; $N]) -> O2,
                        ),
                        Kernel::new(
                            meta(2, "num-dual", "hessian", true),
                            k_nd2_doc as fn(&[f64; $N]) -> O2,
                        ),
                        Kernel::new(
                            meta(2, "num-dual", "Dual2SVec64 seeded by hand", false),
                            k_nd2_seed as fn(&[f64; $N]) -> O2,
                        ),
                        Kernel::new(
                            meta(3, "hyperjet", "differentiate3_vec", true),
                            k_hj3 as fn(&[f64; $N]) -> O3,
                        ),
                        Kernel::new(
                            meta(
                                3,
                                "num-dual",
                                "third_partial_derivative_vec per entry",
                                true,
                            ),
                            k_nd3_doc as fn(&[f64; $N]) -> O3,
                        ),
                        Kernel::new(
                            meta(3, "num-dual", "HyperHyperDual64 seeded per entry", false),
                            k_nd3_seed as fn(&[f64; $N]) -> O3,
                        ),
                        Kernel::new(
                            meta(3, "num-dual", "DualSVec64 nested in Dual2SVec", false),
                            k_nd3_nested as fn(&[f64; $N]) -> O3,
                        ),
                    ],
                }
            }
        }
    };
}

macro_rules! family {
    ($mod:ident, $N:tt, $H:tt, $T:tt, $D:tt) => {
        mod $mod {
            use super::*;
            workload_bodies!(hj1, hyperjet::jets::Jet1<$N>, [use hyperjet::traits::DifferentiableMath;]);
            workload_bodies!(hj2, hyperjet::jets::Jet2<$N, $H>, [use hyperjet::traits::DifferentiableMath;]);
            workload_bodies!(hj3, hyperjet::jets::Jet3<$N, $H, $T>, [use hyperjet::traits::DifferentiableMath;]);
            workload_bodies!(nd1, num_dual::DualSVec64<$N>, [use num_dual::DualNum;]);
            workload_bodies!(nd2, num_dual::Dual2SVec64<$N>, [use num_dual::DualNum;]);
            workload_bodies!(nd3n, num_dual::Dual2SVec<num_dual::DualSVec64<$N>, $N>, [use num_dual::DualNum;]);
            workload_bodies!(hd1, hyperdual::Hyperdual<f64, $D>, [use num_traits::Float;]);
            routes!($N, $H, $T, $D, orbit, 3);
            routes!($N, $H, $T, $D, fit, 1);
            routes!($N, $H, $T, $D, rosen, 1);
        }
    };
}

use crate::workloads::plain;

family!(n6, 6, 21, 56, 7);
family!(n9, 9, 45, 165, 10);
family!(n15, 15, 120, 680, 16);

/// The nine cases in the order of the reference table: `orbit`, `fit`,
/// `rosen`, each at 6, 9 and 15 inputs.
pub fn all() -> Vec<Case> {
    vec![
        n6::orbit::case(),
        n9::orbit::case(),
        n15::orbit::case(),
        n6::fit::case(),
        n9::fit::case(),
        n15::fit::case(),
        n6::rosen::case(),
        n9::rosen::case(),
        n15::rosen::case(),
    ]
}
