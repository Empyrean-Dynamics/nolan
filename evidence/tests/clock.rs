//! The clock check can refuse: each verdict is provoked with invented probes.

use evidence::clock::{Clock, Verdict, probe, top_of};
use std::time::Duration;

fn clock(top: f64) -> Clock {
    Clock {
        top,
        discarded: 0,
        patience: Duration::from_millis(50),
    }
}

#[test]
fn a_repeat_is_kept_only_between_two_probes_at_the_full_clock() {
    let c = clock(1.35);
    assert_eq!(c.judge(1.35, 1.34), Verdict::Keep);
    assert_eq!(c.judge(1.35, 1.05), Verdict::Discard);
    assert_eq!(c.judge(1.05, 1.35), Verdict::Discard);
    assert_eq!(c.judge(1.45, 1.45), Verdict::AboveTop);
}

#[test]
fn a_repeat_during_which_the_clock_fell_is_repeated_and_counted() {
    let mut c = clock(1.0);
    // Before and after: low (not started), full then low (thrown away), full
    // then full (kept).
    let mut probes = [0.7, 1.0, 0.7, 1.0, 1.0].into_iter();
    let mut runs = 0;
    let got = c
        .at_full_with(|| probes.next().unwrap(), &mut || {
            runs += 1;
            runs
        })
        .unwrap();
    assert_eq!((got, runs, c.discarded), (2, 2, 1));
    assert!(probes.next().is_none(), "every probe was used");
}

#[test]
fn a_clock_that_never_settles_stops_the_run() {
    let mut c = clock(1.0);
    let e = c.at_full_with(|| 0.7, &mut || ()).unwrap_err();
    assert!(e.contains("did not hold its full clock"), "{e}");
    assert_eq!(c.discarded, 0, "nothing is run below the full clock");
}

#[test]
fn a_clock_above_the_one_taken_for_full_stops_the_run() {
    let mut c = clock(1.0);
    let e = c.at_full_with(|| 1.3, &mut || ()).unwrap_err();
    assert!(e.contains("rose above"), "{e}");
}

#[test]
fn one_fluke_of_the_timer_is_not_the_full_clock() {
    assert_eq!(top_of(&[1.0, 9.0, 1.3, 1.2]), 1.3);
    assert_eq!(top_of(&[1.0]), 1.0);
}

#[test]
fn the_chain_is_not_optimised_away() {
    // Three cycles a link on the processors in use, so between 0.2 and 3 links
    // a nanosecond in any build that runs the chain.
    let p = top_of(&(0..50).map(|_| probe()).collect::<Vec<_>>());
    assert!((0.05..3.0).contains(&p), "{p} links per ns");
}
