//! `Jet2`'s product gives, bit for bit, what the textbook formula gives when
//! written out one Hessian entry at a time.

use hyperjet::jets::{Jet2, hess_idx};

struct Draw(u64);

impl Draw {
    /// Values of both signs over twelve decades.
    fn next(&mut self) -> f64 {
        self.0 ^= self.0 << 13;
        self.0 ^= self.0 >> 7;
        self.0 ^= self.0 << 17;
        let unit = (self.0 >> 12) as f64 / (1u64 << 52) as f64 * 2.0 - 1.0;
        unit * 10f64.powi((self.0 % 13) as i32 - 6)
    }

    fn jet<const N: usize, const H: usize>(&mut self) -> Jet2<N, H> {
        Jet2 {
            value: self.next(),
            grad: std::array::from_fn(|_| self.next()),
            hess: std::array::from_fn(|_| self.next()),
        }
    }
}

fn assert_same<const N: usize, const H: usize>(
    got: Jet2<N, H>,
    value: f64,
    grad: impl Fn(usize) -> f64,
    hess: impl Fn(usize, usize) -> f64,
) {
    assert_eq!(got.value.to_bits(), value.to_bits(), "value");
    for i in 0..N {
        assert_eq!(got.grad[i].to_bits(), grad(i).to_bits(), "gradient {i}");
        for j in 0..=i {
            assert_eq!(
                got.hess[hess_idx(i, j)].to_bits(),
                hess(i, j).to_bits(),
                "Hessian {i}, {j}"
            );
        }
    }
}

fn check<const N: usize, const H: usize>(draw: &mut Draw) {
    for _ in 0..2_000 {
        let (a, b): (Jet2<N, H>, Jet2<N, H>) = (draw.jet(), draw.jet());
        assert_same(
            a * b,
            a.value * b.value,
            |i| a.value * b.grad[i] + b.value * a.grad[i],
            |i, j| {
                let k = hess_idx(i, j);
                a.value * b.hess[k]
                    + b.value * a.hess[k]
                    + a.grad[i] * b.grad[j]
                    + a.grad[j] * b.grad[i]
            },
        );
    }
}

#[test]
fn product_matches_the_formula() {
    let mut draw = Draw(0x9E37_79B9_7F4A_7C15);
    check::<1, 1>(&mut draw);
    check::<2, 3>(&mut draw);
    check::<6, 21>(&mut draw);
    check::<9, 45>(&mut draw);
    check::<10, 55>(&mut draw);
    check::<17, 153>(&mut draw);
}
