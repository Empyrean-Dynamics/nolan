---
description: "Rust derivatives: jet-transport"
tags: [rust-derivatives]
runs: 1
max_turns: 40
timeout_seconds: 1200
allowed_tools: [Read, Glob, Grep, Skill]
---

I want to map an initial orbit uncertainty forward without Monte Carlo by jet transport: a Taylor expansion of the flow, to second order in the six initial conditions. Set up a Rust cargo project that propagates a Keplerian orbit for one period and returns the first- and second-order derivatives of the final state with respect to the initial state.
