# hyperjet evidence

The instrument behind the accuracy, time and memory figures of hyperjet. It
compares hyperjet with num-dual 0.16.0, hyperdual 1.5.0 and central finite
differences on three workloads (`orbit` with 3 outputs, `fit` and `rosen` with
one) at 6, 9 and 15 inputs. The crate is not part of the published package and
has its own lock file; hyperjet itself keeps zero dependencies.

## What is measured

- **Accuracy** (`evidence accuracy`; the same on every run of one machine, while
  another mathematics library or compiler moves the last tenth of a digit). Every
  route at every order
  against `data/reference.bin`: 60-digit derivatives of 32 seeded points per case
  (seed 20261213), stored as double-doubles. Two errors, median and maximum
  over the points: the largest error over the entries of one order divided by
  the largest entry of that order, and the worst relative error of any single
  nonzero entry. For the first, every entry is multiplied by the typical size
  `s_i` of each input it is taken by (`data/points.json`): the inputs of `orbit`
  are in km, km/s and km/s^2, and without the scales the error of finite
  differences there is decided by the choice of units. Digits are minus the
  base-10 logarithm, capped at 15.9. Finite differences are central, every
  entry, steps 1e-1 to 1e-11, the step of input i being `h * max(|x_i|, s_i)`;
  the published figure takes the best step for each case and order.
- **Speed** (`evidence speed`). One thread, crates interleaved in one process,
  101 repeats of at least 0.3 ms, median, p10 and p90 per call, under the four
  profiles of `Cargo.toml`: `release` (cargo's default, unmodified), `cgu1`
  (`codegen-units = 1`), `lto` (`lto = "fat"`) and `lto-cgu1` (both). A driver
  builds and runs each, then merges. The run refuses to start when the 1-minute
  load average is over `--max-load` (default 2.0; the driver waits up to five
  minutes for the load of its own builds to fall) or `src/` has uncommitted
  changes (`--allow-dirty` writes `results/<version>.dirty.json`, which nothing
  reads). Load before and after is recorded.
- **Clock.** A processor changes its clock with the load and heat of the whole
  chip: on an M3 Max with a load average of two, between 2.7 and 4.05 GHz about
  once a millisecond. So a chain of dependent multiplications, whose speed is
  the clock's, is timed just before and just after every repeat, and the repeat
  counts only when both ran at 98% of the full clock or more. The run stops if
  one repeat cannot be had in two minutes. `clock` in the results file has the
  full clock seen and the repeats kept and thrown away; `verify` refuses a row
  whose median is more than 10% above its p10. A call longer than 1 ms (the
  nested num-dual route at 15 inputs takes about 3 ms) outlasts most spells at
  the full clock and cannot be probed inside, so its time can read high: `verify`
  allows it 25%, and only while another route of its crate is quicker than its
  p10, which keeps it out of the tables.
- **Memory** (`evidence memory`). Peak stack of one call on a thread whose stack
  is a painted buffer, and heap bytes requested by one call (counting
  allocator), per route, under every profile.
- **Routes.** hyperjet `differentiate{1,2,3}_vec`. num-dual: `gradient`,
  `hessian`, and at third order `third_partial_derivative_vec` per entry,
  `HyperHyperDual64` seeded by hand, `DualSVec64` nested in `Dual2SVec`; the
  hand-seeded routes of orders one and two are timed as well. hyperdual: first
  order only, `Hyperdual::from_slice`. The quickest route of a crate is the one
  published and is named; all are kept in the file.

Timed at the first point of each case. Peak stack includes the frame of the
caller, which holds the returned arrays: (1 + n + n² + n³)·m·8 bytes at third
order for every crate, 86.8 kB for the orbit at 15 inputs.

## Rerun on a machine

```
cd evidence
cargo test --release                       # accuracy, probe, renderer, rules; seconds once built
uv run tools/reference.py --check          # the table regenerates identically
uv run tools/reference.py --symbolic --points 32 --only orbit6,orbit9,orbit15,fit6,fit9,fit15,rosen6,rosen9,rosen15
cargo run --release -- accuracy --write
cargo run --release -- speed               # all four profiles
cargo run --release -- memory
cargo run --release -- verify
cargo run --release -- render              # writes the block into the README and the skill
```

The published times and stack readings come from one machine, an Apple M3 Max.
No x86-64 machine has been measured, and the crates can compare differently
there. On a second machine run `speed` and `memory` from the same commit:
the rows merge into `results/X.Y.Z.json` and the run refuses when the `src/`
tree, the lock file or the reference differ. A quiet machine is the reader's to
provide; nothing in the file records a host name or a user.

## The reference

`tools/reference.py` (sympy 1.13.3, mpmath 1.3.0, run with `uv run`) evaluates
at 60 digits with inputs and constants taken as the exact binary64 values the
Rust code uses. Table: 2.87 MB, `HJREF001` header, then per case, point and
derivative a little-endian (hi, lo) pair, packed in hyperjet's order. The
committed table is made by truncated Taylor arithmetic in mpmath; `--symbolic`
differentiates the same expression text with sympy three times and confirms all
entries at all 32 points of all nine cases to 5e-33 of the largest entry (the
resolution of a double-double). `--check` regenerates the table and compares it
byte for byte. The points are inside a low-Earth to transfer orbit state
(radius 6600 to 42000 km, speed 3 to 8 km/s), accelerations of 1e-10 to 5e-9
km/s^2, factors of 0.9 to 1.1, damped sinusoids with amplitude 0.2 to 1.5, rate
0.05 to 0.5 and angular frequency 1 to 14, and Rosenbrock inputs in [-1.5, 1.5].

## The results file

`results/X.Y.Z.json` (an untagged `X.Y.Z-dev` build writes the file of the
release it leads to), schema `hyperjet-evidence/1`: `provenance` (hyperjet
version as `hyperjet::version()` reports it, commit, `src_tree` =
`git rev-parse HEAD:src`, crate versions, `lockfile_sha256` without hyperjet's
own entry, `reference_sha256` over points and table), `platforms` (CPU, OS, arch, rustc, threads, load),
`profiles`, `accuracy`, `finite_differences`, `speed`, `baseline` (plain f64
evaluation), `clock`, `memory` (stack bytes or `null`, the probe floor, heap bytes) and
`calibration`. Ratios and sentences are never stored.

Measure once the last change to `src/` is committed and before the commit that
sets the release's version: the file then names a `-dev` build, and what ties it
to the release is `src_tree`, the hash of the sources. While the manifest reads
`-dev` any file is allowed. At a release the tests demand `results/X.Y.Z.json`
with this commit's `src_tree`, sound by `evidence verify`, and with times and
stack readings from at least one machine, every machine in the file in all four
profiles. `evidence render` writes the block between `<!-- evidence:start -->`
and `<!-- evidence:end -->` in `../README.md` and in the coding-agent skill from
the newest file; `render --check` and a test hold both to it.

`Cargo.lock` names hyperjet's version, so a change of the crate's version needs
`cargo update -p hyperjet` here; continuous integration builds with `--locked`.

## Four faults and how each is excluded

1. **Kernels timed inline move with the code around them.** Every timed kernel
   is defined by the `kernel!` macro as an `#[inline(never)]` function and is
   called through a `black_box`ed function pointer. A test counts that n timed
   calls run the kernel n times and reads the macro.
2. **Routes that return different things are not comparable.** Every route
   returns the value, gradient, full Hessian (order 2 and 3) and full cube
   (order 3) as the same plain nested f64 arrays, and `check_kernel` compares
   every entry, every permutation, with the reference at all 32 points before
   the first timing; a mismatch of 1e-9 of the largest entry stops the run. Tests
   corrupt one entry, and zero one permutation, and see both caught.
3. **Quickest route.** All three num-dual third-order routes are timed and kept in
   the file. The quickest is published, and the tables name it.
4. **The stack probe cannot see the first bytes.** The probe paints the stack,
   calls and reads in one function, so that a thread's own start and exit, which
   use more than a kilobyte on Linux, stay out of the reading. Every run
   calibrates against frames of 64 bytes to 1 MiB, records the floor (what an
   empty function reads), stops if frames of 512 bytes and more are not read
   back within 64 bytes, and reports a reading at or under the floor as `null`
   beside the floor, never as 0.
