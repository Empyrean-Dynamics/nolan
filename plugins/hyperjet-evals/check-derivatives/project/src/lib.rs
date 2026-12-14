//! Energy of three particles in the plane joined to each other and to fixed
//! anchors by linear springs, with its gradient and Hessian for a Newton solver.
//!
//! Coordinates q = [x0, y0, x1, y1, x2, y2].

/// A spring of stiffness `k` and rest length `rest` between particles `i` and `j`.
pub struct Spring {
    pub i: usize,
    pub j: usize,
    pub k: f64,
    pub rest: f64,
}

/// A spring tying particle `i` to a fixed anchor point.
pub struct Anchor {
    pub i: usize,
    pub at: [f64; 2],
    pub k: f64,
    pub rest: f64,
}

pub struct Network {
    pub springs: Vec<Spring>,
    pub anchors: Vec<Anchor>,
}

fn pos(q: &[f64; 6], i: usize) -> [f64; 2] {
    [q[2 * i], q[2 * i + 1]]
}

/// Energy of one spring between points a and b, its gradient with respect to a,
/// and its 2x2 Hessian block with respect to a.
fn spring_terms(a: [f64; 2], b: [f64; 2], k: f64, rest: f64) -> (f64, [f64; 2], [[f64; 2]; 2]) {
    let d = [a[0] - b[0], a[1] - b[1]];
    let r = (d[0] * d[0] + d[1] * d[1]).sqrt();
    let stretch = r - rest;
    let energy = 0.5 * k * stretch * stretch;
    let grad = [k * stretch * d[0] / r, k * stretch * d[1] / r];
    let u = [d[0] / r, d[1] / r];
    let mut block = [[0.0; 2]; 2];
    for (m, row) in block.iter_mut().enumerate() {
        for (n, entry) in row.iter_mut().enumerate() {
            let identity = if m == n { 1.0 } else { 0.0 };
            *entry = k * ((1.0 - rest / r) * identity + (rest / r) * u[m] * u[n]);
        }
    }
    (energy, grad, block)
}

impl Network {
    pub fn energy(&self, q: &[f64; 6]) -> f64 {
        let mut e = 0.0;
        for s in &self.springs {
            e += spring_terms(pos(q, s.i), pos(q, s.j), s.k, s.rest).0;
        }
        for a in &self.anchors {
            e += spring_terms(pos(q, a.i), a.at, a.k, a.rest).0;
        }
        e
    }

    pub fn gradient(&self, q: &[f64; 6]) -> [f64; 6] {
        let mut g = [0.0; 6];
        for s in &self.springs {
            let (_, gs, _) = spring_terms(pos(q, s.i), pos(q, s.j), s.k, s.rest);
            for c in 0..2 {
                g[2 * s.i + c] += gs[c];
                g[2 * s.j + c] -= gs[c];
            }
        }
        for a in &self.anchors {
            let (_, ga, _) = spring_terms(pos(q, a.i), a.at, a.k, a.rest);
            for c in 0..2 {
                g[2 * a.i + c] += ga[c];
            }
        }
        g
    }

    pub fn hessian(&self, q: &[f64; 6]) -> [[f64; 6]; 6] {
        let mut h = [[0.0; 6]; 6];
        for s in &self.springs {
            let (_, _, b) = spring_terms(pos(q, s.i), pos(q, s.j), s.k, s.rest);
            for m in 0..2 {
                for n in 0..2 {
                    h[2 * s.i + m][2 * s.i + n] += b[m][n];
                    h[2 * s.j + m][2 * s.j + n] += b[m][n];
                    h[2 * s.i + m][2 * s.j + n] += b[m][n];
                    h[2 * s.j + m][2 * s.i + n] += b[m][n];
                }
            }
        }
        for a in &self.anchors {
            let (_, _, b) = spring_terms(pos(q, a.i), a.at, a.k, a.rest);
            for m in 0..2 {
                for n in 0..2 {
                    h[2 * a.i + m][2 * a.i + n] += b[m][n];
                }
            }
        }
        h
    }
}

/// The network the solver uses: a triangle of springs, each corner anchored.
pub fn example() -> Network {
    Network {
        springs: vec![
            Spring { i: 0, j: 1, k: 10.0, rest: 1.0 },
            Spring { i: 1, j: 2, k: 12.0, rest: 1.2 },
            Spring { i: 2, j: 0, k: 8.0, rest: 0.9 },
        ],
        anchors: vec![
            Anchor { i: 0, at: [0.0, 0.0], k: 5.0, rest: 0.2 },
            Anchor { i: 1, at: [1.5, 0.0], k: 5.0, rest: 0.2 },
            Anchor { i: 2, at: [0.7, 1.4], k: 5.0, rest: 0.2 },
        ],
    }
}
