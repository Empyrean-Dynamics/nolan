//! The processor's clock, watched while timing.
//!
//! A processor changes its clock with the load and heat of the whole chip. On
//! an Apple M3 Max with a load average of two it moves between 2.7 and 4.05 GHz
//! about once a millisecond, and no load average shows it. A time is comparable
//! only with times taken at the same clock. [`Clock`] times a
//! chain of multiplications in which each waits for the one before, so that its
//! length in cycles is fixed and its speed is the clock's, and a repeat is kept
//! only when the chain ran at the full clock just before it and just after it.
//! Repeats are short for the same reason: a long one spans several changes.

use std::hint::black_box;
use std::time::{Duration, Instant};

/// The share of the full clock that counts as full.
pub const FLOOR: f64 = 0.98;
/// How far the median of a row may lie above its p10, as a share of the median.
/// A disturbance only ever makes a repeat slower, so undisturbed repeats sit at
/// the low end and the distance to the median shows how many were disturbed.
pub const MAX_ABOVE_P10: f64 = 0.10;
/// A call longer than this, in nanoseconds, outlasts most spells at the full
/// clock, and nothing can be probed inside it. Its row may lie up to
/// [`MAX_ABOVE_P10_LONG`] above p10, on the condition that another route of its
/// crate is quicker than its p10, so that it is never the one published.
pub const LONG_CALL_NS: f64 = 1e6;
pub const MAX_ABOVE_P10_LONG: f64 = 0.25;
/// How far the full clocks seen by two builds on one machine may differ.
pub const MAX_TOP_DIFFERENCE: f64 = 0.02;

/// Links of one probe: about 25 microseconds at 4 GHz.
const LINKS: u64 = 33_000;
/// How long the full clock is looked for.
const SEARCH: Duration = Duration::from_secs(3);

/// Links per nanosecond of one probe.
pub fn probe() -> f64 {
    let (k, c) = (black_box(0x5851_F42D_4C95_7F2D_u64), black_box(11));
    let mut x = black_box(1u64);
    let t = Instant::now();
    for _ in 0..LINKS {
        x = x.wrapping_mul(k).wrapping_add(c);
    }
    black_box(x);
    LINKS as f64 / t.elapsed().as_nanos().max(1) as f64
}

/// The second highest of a set of probes: one probe alone may be a fluke of the
/// timer.
pub fn top_of(probes: &[f64]) -> f64 {
    let mut v = probes.to_vec();
    v.sort_by(|a, b| b.partial_cmp(a).expect("a probe is a number"));
    v[1.min(v.len() - 1)]
}

/// What to do with a repeat, from the probes before and after it.
#[derive(Debug, PartialEq)]
pub enum Verdict {
    Keep,
    Discard,
    /// The clock is above the one taken for full, so the repeats kept so far
    /// were not at the full clock.
    AboveTop,
}

pub struct Clock {
    /// Links per nanosecond at the full clock.
    pub top: f64,
    /// Repeats thrown away.
    pub discarded: u64,
    /// How long one repeat is tried for before the run is given up.
    pub patience: Duration,
}

impl Clock {
    /// Find the full clock: the highest seen in a few seconds of work.
    pub fn find(patience: Duration) -> Clock {
        let start = Instant::now();
        let mut probes = vec![];
        while start.elapsed() < SEARCH {
            probes.push(probe());
        }
        Clock {
            top: top_of(&probes),
            discarded: 0,
            patience,
        }
    }

    pub fn judge(&self, before: f64, after: f64) -> Verdict {
        if before.min(after) > self.top * (1.0 + MAX_TOP_DIFFERENCE) {
            Verdict::AboveTop
        } else if before.min(after) >= self.top * FLOOR {
            Verdict::Keep
        } else {
            Verdict::Discard
        }
    }

    /// Run `f` until one run lies between two probes at the full clock, and
    /// return what that run returned.
    pub fn at_full<R>(&mut self, mut f: impl FnMut() -> R) -> Result<R, String> {
        self.at_full_with(probe, &mut f)
    }

    /// [`Clock::at_full`] with the probe given.
    pub fn at_full_with<R>(
        &mut self,
        mut probe: impl FnMut() -> f64,
        f: &mut impl FnMut() -> R,
    ) -> Result<R, String> {
        let start = Instant::now();
        loop {
            let before = probe();
            if before >= self.top * FLOOR {
                let r = f();
                match self.judge(before, probe()) {
                    Verdict::Keep => return Ok(r),
                    Verdict::AboveTop => {
                        return Err(
                            "the clock rose above the one taken for full at the start: run again"
                                .into(),
                        );
                    }
                    Verdict::Discard => self.discarded += 1,
                }
            }
            if start.elapsed() > self.patience {
                return Err(format!(
                    "refusing to measure: the processor did not hold its full clock through one repeat in {:.0} s",
                    self.patience.as_secs_f64()
                ));
            }
        }
    }
}
