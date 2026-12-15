<!-- evidence:start -->
Correct decimal digits of the derivatives against symbolic derivatives evaluated at 60 digits, relative to the largest one of each order once every entry is multiplied by the typical sizes of its inputs. A single entry much smaller than the largest can have fewer. Three functions (an orbital acceleration, a damped-sinusoid fit, a Rosenbrock polynomial) with 6, 9 and 15 inputs make nine cases of 32 points; a cell is the median over the cases.

| Digits correct | First order | Second order | Third order |
|---|---|---|---|
| hyperjet | 15.5 | 15.3 | 15.1 |
| num-dual | 15.5 | 15.3 | 15.1 |
| hyperdual | 15.5 | - | - |
| finite differences, the best step for each case | 10.0 | 7.7 | 6.0 |

Time and peak stack of one call that returns the value and every derivative up to the order (the stack includes the returned arrays), on one thread at the processor's full clock, built with plain `cargo build --release`; medians over the nine cases. Each crate runs its quickest route; for num-dual at third order that is HyperHyperDual64 seeded per entry.

Fixture CPU A (Fixture OS 1, aarch64):

| Time, peak stack | First order | Second order | Third order |
|---|---|---|---|
| hyperjet | 281 ns, 9.0 kB | 2.3 µs, 18.1 kB | 8.5 µs, 27.1 kB |
| num-dual | 563 ns, 9.1 kB | 5.4 µs, 18.1 kB | 19.8 µs, 27.2 kB |
| hyperdual | 169 ns, 9.1 kB | - | - |

Fixture CPU B (Fixture OS 1, x86_64):

| Time, peak stack | First order | Second order | Third order |
|---|---|---|---|
| hyperjet | 365 ns, 9.0 kB | 2.9 µs, 18.1 kB | 11.0 µs, 27.1 kB |
| num-dual | 732 ns, 9.1 kB | 7.0 µs, 18.1 kB | 25.8 µs, 27.2 kB |
| hyperdual | 220 ns, 9.1 kB | - | - |

Known limits: a first-order call with 15 inputs takes 611 ns with hyperjet and 367 ns with hyperdual on the Fixture CPU A, 794 ns with hyperjet and 478 ns with hyperdual on the Fixture CPU B; the third-order call that needs the most stack takes 45.1 kB with hyperjet and 45.2 kB with num-dual.

hyperjet 1.16.0, hyperdual 1.5.0, num-dual 0.16.0, rustc 1.93.1. The method, every case and the other build profiles: <https://github.com/Empyrean-Dynamics/nolan/tree/release/evidence>
<!-- evidence:end -->
