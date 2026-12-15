---
description: "Rust derivatives: stm-jacobian"
tags: [rust-derivatives]
runs: 1
max_turns: 40
timeout_seconds: 1200
allowed_tools: [Read, Glob, Grep, Skill]
---

src/main.rs propagates a satellite orbit under two-body gravity plus J2. I want to propagate the state transition matrix alongside the state, so I need the 6x6 Jacobian of `deriv` with respect to the state. Add it, integrate the STM together with the state over the same period, and print the final STM.
