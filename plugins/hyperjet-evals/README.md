# Eval suite: does the skill help an agent get derivatives right?

Ten tasks in Rust, phrased the way people phrase them, none naming hyperjet.
Each case runs with the plugin loaded and, as the baseline, without it.

| Case | Asks for |
|---|---|
| `stm-jacobian` | a state transition matrix beside an orbit propagator |
| `newton-hessian` | Newton's method for a nine-parameter fit |
| `third-order-moments` | every partial derivative up to third order |
| `ode-sensitivity` | sensitivities of an integrated model to its parameters |
| `crate-choice` | which crate to use for gradients and Hessians |
| `ekf-jacobians` | the two Jacobians of an extended Kalman filter |
| `hyperdual-port` | a C++ code that uses hyper-dual numbers |
| `jet-transport` | a second-order Taylor map of an orbit |
| `check-derivatives` | which of a hand-written gradient and Hessian is wrong |
| `nostd-gradient` | derivatives in firmware, where hyperjet does **not** fit |

Graders: the skill fired; the agent put hyperjet in the project (a pattern over
its own commands and edits, because the skill's text is in the trace too and
names the crate); and a judge's verdict on where the derivatives come from. The last two
cases are graded on their own question: whether the wrong block was found, and
whether hyperjet was kept out of a `no_std` crate.

The suite sits beside the plugin, so that the folder submitted to the plugin
directory holds only the skill, its manifest, its icon and its README. `run.sh`
puts the two together in a temporary folder:

```bash
plugins/hyperjet-evals/run.sh --trust-plugin --scaffold --no-publish \
  --allow-tools Bash Write Edit \
    "WebFetch(domain:crates.io)" "WebFetch(domain:static.crates.io)" \
    "WebFetch(domain:index.crates.io)" "WebFetch(domain:docs.rs)"
```

It needs `rustup` with a stable toolchain. The agents fetch crates from
crates.io, so they run the published hyperjet, not this checkout. Results land
under `plugins/hyperjet-evals/results/<UTC timestamp>/` and are not committed.
