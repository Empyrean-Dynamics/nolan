//! The committed points and the reference table, embedded in the binary.
//!
//! `data/points.json`: the 32 seeded points of each case and the constants
//! the expression text computes in f64 arithmetic. `data/reference.bin`:
//! header `HJREF001`, case count and point count (u32 little endian), then for
//! each case, each point, every derivative as a double-double (hi, lo) of two
//! little-endian binary64: values of all outputs, gradients, Hessians packed
//! lower triangular and tensors packed, output after output. The packing is
//! hyperjet's order: Hessian index i(i+1)/2 + j for i >= j, tensor index
//! i(i+1)(i+2)/6 + j(j+1)/2 + k for i >= j >= k.

use crate::kernel::segment;
use serde::Deserialize;
use sha2::{Digest, Sha256};

pub static POINTS_JSON: &str = include_str!("../data/points.json");
pub static REFERENCE_BIN: &[u8] = include_bytes!("../data/reference.bin");
pub static CARGO_LOCK: &str = include_str!("../Cargo.lock");

#[derive(Deserialize)]
pub struct Constants {
    #[serde(rename = "MU")]
    pub mu: String,
    #[serde(rename = "KJ2")]
    pub kj2: String,
    pub fit_t: Vec<String>,
}

#[derive(Deserialize)]
pub struct CaseData {
    pub workload: String,
    pub n: usize,
    pub m: usize,
    pub scale: Vec<f64>,
    pub points: Vec<Vec<f64>>,
}

#[derive(Deserialize)]
pub struct Points {
    pub seed: u64,
    pub points: usize,
    pub constants: Constants,
    pub cases: Vec<CaseData>,
}

pub struct Reference {
    pub points: Points,
    /// Per case, per point, the packed (hi, lo) pairs.
    packed: Vec<Vec<Vec<(f64, f64)>>>,
}

pub fn packed_len(m: usize, n: usize) -> usize {
    m * (1 + n + n * (n + 1) / 2 + n * (n + 1) * (n + 2) / 6)
}

impl Reference {
    pub fn load() -> Reference {
        let points: Points = serde_json::from_str(POINTS_JSON).expect("data/points.json parses");
        let b = REFERENCE_BIN;
        assert_eq!(
            &b[..8],
            b"HJREF001",
            "data/reference.bin has the wrong header"
        );
        let ncases = u32::from_le_bytes(b[8..12].try_into().unwrap()) as usize;
        let npoints = u32::from_le_bytes(b[12..16].try_into().unwrap()) as usize;
        assert_eq!((ncases, npoints), (points.cases.len(), points.points));
        let mut off = 16;
        let mut packed = Vec::new();
        for c in &points.cases {
            let per = packed_len(c.m, c.n);
            let mut pts = Vec::new();
            for _ in 0..npoints {
                let mut v = Vec::with_capacity(per);
                for _ in 0..per {
                    let hi = f64::from_le_bytes(b[off..off + 8].try_into().unwrap());
                    let lo = f64::from_le_bytes(b[off + 8..off + 16].try_into().unwrap());
                    v.push((hi, lo));
                    off += 16;
                }
                pts.push(v);
            }
            packed.push(pts);
        }
        assert_eq!(off, b.len(), "data/reference.bin has trailing bytes");
        Reference { points, packed }
    }

    /// The reference of one case at one point in the dense layout of
    /// [`crate::kernel::segment`]: every permutation of every index filled.
    /// Returns the hi and lo parts.
    pub fn dense(&self, case: usize, point: usize) -> (Vec<f64>, Vec<f64>) {
        let c = &self.points.cases[case];
        let (m, n) = (c.m, c.n);
        let p = &self.packed[case][point];
        let h = n * (n + 1) / 2;
        let t = n * (n + 1) * (n + 2) / 6;
        let total = segment(m, n, 3).end;
        let (mut hi, mut lo) = (vec![0.0; total], vec![0.0; total]);
        let mut put = |at: usize, src: usize| {
            hi[at] = p[src].0;
            lo[at] = p[src].1;
        };
        let (g0, h0, t0) = (m, m + m * n, m + m * n + m * h);
        for o in 0..m {
            put(segment(m, n, 0).start + o, o);
            for i in 0..n {
                put(segment(m, n, 1).start + o * n + i, g0 + o * n + i);
                for j in 0..n {
                    let (a, b) = (i.max(j), i.min(j));
                    put(
                        segment(m, n, 2).start + (o * n + i) * n + j,
                        h0 + o * h + a * (a + 1) / 2 + b,
                    );
                    for k in 0..n {
                        let mut s = [i, j, k];
                        s.sort_unstable_by(|x, y| y.cmp(x));
                        let idx = s[0] * (s[0] + 1) * (s[0] + 2) / 6 + s[1] * (s[1] + 1) / 2 + s[2];
                        put(
                            segment(m, n, 3).start + ((o * n + i) * n + j) * n + k,
                            t0 + o * t + idx,
                        );
                    }
                }
            }
        }
        (hi, lo)
    }
}

pub fn hex(bytes: &[u8]) -> String {
    bytes.iter().map(|b| format!("{b:02x}")).collect()
}

/// Hash of the points and the table, in that order.
pub fn reference_sha256() -> String {
    let mut h = Sha256::new();
    h.update(POINTS_JSON.as_bytes());
    h.update(REFERENCE_BIN);
    hex(&h.finalize())
}

/// Hash of the lock file without hyperjet's own entry, whose version changes
/// when the release is cut while the compared crates stay as measured.
pub fn lockfile_sha256() -> String {
    lockfile_sha256_of(CARGO_LOCK)
}

pub fn lockfile_sha256_of(lock: &str) -> String {
    let others: Vec<&str> = lock
        .split("\n\n")
        .filter(|entry| !entry.contains("name = \"hyperjet\"\n"))
        .collect();
    hex(&Sha256::digest(others.join("\n\n").as_bytes()))
}
