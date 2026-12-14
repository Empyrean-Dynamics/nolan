//! Type-erased handles on the timed kernels.
//!
//! A kernel is one route of one crate at one derivative order for one case.
//! It is a plain `fn(&[f64; N]) -> O` marked `#[inline(never)]` (see the
//! `kernel!` macro) and every call from the timing loop goes through a
//! `black_box`ed function pointer, so that the optimiser can neither inline
//! the call nor move work across it.

use std::hint::black_box;
use std::ops::Range;
use std::time::Instant;

/// Which route was run, for the results file.
#[derive(Clone, Debug)]
pub struct Meta {
    pub workload: &'static str,
    pub n: usize,
    pub m: usize,
    /// 0 is the plain f64 evaluation, 1 to 3 are derivative orders.
    pub order: u8,
    pub krate: &'static str,
    pub route: &'static str,
    /// Whether the crate's documentation names this route.
    pub documented: bool,
}

pub type FlatFn = Box<dyn Fn(&[f64]) -> Vec<f64>>;
pub type TimeFn = Box<dyn Fn(&[f64], u64) -> f64>;
pub type OnceFn = Box<dyn Fn(&[f64])>;

pub struct Kernel {
    pub meta: Meta,
    /// One call, flattened in the dense layout of [`segment`], on a thread with
    /// a large stack.
    pub flat: FlatFn,
    /// `reps` calls; returns elapsed seconds.
    pub time: TimeFn,
    /// One call, for the stack probe and the heap count.
    pub once: OnceFn,
}

/// Defines a timed kernel: never inlined, so that what is timed does not
/// change with the code around it.
#[macro_export]
macro_rules! kernel {
    ($name:ident, $O:ty, $N:tt, $x:ident, $body:expr) => {
        #[inline(never)]
        fn $name($x: &[f64; $N]) -> $O {
            $body
        }
    };
}

/// Run `f` on one thread with a large stack: the nested dual numbers at
/// fifteen inputs need about 2 MB, more or less with the compiler, which is all
/// that a thread has by default. Still one thread at a time.
pub fn on_big_thread<R: Send>(f: impl FnOnce() -> R + Send) -> R {
    std::thread::scope(|s| {
        std::thread::Builder::new()
            .stack_size(1 << 30)
            .spawn_scoped(s, f)
            .expect("spawn")
            .join()
            .unwrap_or_else(|panic| std::panic::resume_unwind(panic))
    })
}

impl Kernel {
    pub fn new<const N: usize, O: Flat + 'static>(meta: Meta, f: fn(&[f64; N]) -> O) -> Kernel {
        let fp = black_box(f);
        let order = meta.order;
        let flat = move |x: &[f64]| black_box(fp)(x.try_into().unwrap()).flat();
        Kernel {
            meta,
            // The plain evaluation carries no derivatives and fits anywhere, and
            // the finite differences call it many times.
            flat: Box::new(move |x| match order {
                0 => flat(x),
                _ => on_big_thread(|| flat(x)),
            }),
            time: Box::new(move |x, reps| {
                let x: &[f64; N] = x.try_into().unwrap();
                let t0 = Instant::now();
                for _ in 0..reps {
                    let r = black_box(fp)(black_box(x));
                    black_box(&r);
                }
                t0.elapsed().as_secs_f64()
            }),
            once: Box::new(move |x| {
                let r = black_box(fp)(black_box(x.try_into().unwrap()));
                black_box(&r);
            }),
        }
    }
}

/// The ranges of the flat layout `[value | gradient | Hessian | cube]`, each
/// output after the other within a block, dense (every permutation present).
/// `order` 0 is the value.
pub fn segment(m: usize, n: usize, order: u8) -> Range<usize> {
    let sizes = [m, m * n, m * n * n, m * n * n * n];
    let start: usize = sizes[..order as usize].iter().sum();
    start..start + sizes[order as usize]
}

/// The outputs of a route, as plain nested arrays.
pub trait Flat {
    fn flat(&self) -> Vec<f64>;
}

impl<const M: usize> Flat for [f64; M] {
    fn flat(&self) -> Vec<f64> {
        self.to_vec()
    }
}

impl<const M: usize, const N: usize> Flat for ([f64; M], [[f64; N]; M]) {
    fn flat(&self) -> Vec<f64> {
        let mut v = self.0.to_vec();
        v.extend(self.1.iter().flatten());
        v
    }
}

impl<const M: usize, const N: usize> Flat for ([f64; M], [[f64; N]; M], [[[f64; N]; N]; M]) {
    fn flat(&self) -> Vec<f64> {
        let mut v = (self.0, self.1).flat();
        v.extend(self.2.iter().flatten().flatten());
        v
    }
}

impl<const M: usize, const N: usize> Flat
    for (
        [f64; M],
        [[f64; N]; M],
        [[[f64; N]; N]; M],
        [[[[f64; N]; N]; N]; M],
    )
{
    fn flat(&self) -> Vec<f64> {
        let mut v = (self.0, self.1, self.2).flat();
        v.extend(self.3.iter().flatten().flatten().flatten());
        v
    }
}
