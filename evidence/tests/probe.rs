//! The stack probe: known frames, the floor, and proof that a bad probe is refused.

use evidence::probe::*;

#[test]
fn calibration_returns_known_frame_sizes_within_the_stated_margin() {
    let mut p = Probe::new();
    let c = Calibration::run(&mut p);
    c.verify().unwrap_or_else(|e| panic!("{e}"));
    for &(k, got) in &c.known {
        println!("frame {k}: read {got:?}");
        if k >= RESOLVED_FROM {
            let g = got.expect("a resolved frame is seen");
            assert!(g >= k && g <= k + MARGIN, "{k} read as {g}");
        }
    }
    // Low enough to see a first-order call, which needs several hundred bytes,
    // on every platform.
    assert!(c.floor() < RESOLVED_FROM, "floor {}", c.floor());
}

#[test]
fn a_function_under_the_floor_reads_as_null_never_as_zero() {
    let mut p = Probe::new();
    let c = Calibration::run(&mut p);
    fn empty() {
        std::hint::black_box(1u64);
    }
    let pointer: fn() = std::hint::black_box(empty);
    assert_eq!(c.net(p.raw(pointer)), None);
    // The smallest known frames hide under the floor too.
    assert!(
        c.known.iter().any(|&(_, g)| g.is_none()),
        "no known frame was under the floor"
    );
    // And a frame above it is a number.
    assert!(c.net(p.raw(known_frame::<4096>)).is_some());
}

#[test]
fn a_probe_that_misreads_known_frames_is_refused() {
    let mut p = Probe::new();
    let mut c = Calibration::run(&mut p);
    c.known.iter_mut().find(|k| k.0 == 4096).unwrap().1 = Some(3000);
    assert!(c.verify().is_err());
    c.known.iter_mut().find(|k| k.0 == 4096).unwrap().1 = None;
    assert!(c.verify().is_err());
}

#[test]
fn the_probe_reads_a_deeper_frame_as_deeper() {
    let mut p = Probe::new();
    let a = p.raw(known_frame::<4096>);
    let b = p.raw(known_frame::<65536>);
    assert!(b > a + 60000, "{a} then {b}");
    // The region is repainted between readings: a shallow call after a deep one.
    assert!(p.raw(known_frame::<4096>) < a + 64);
}
