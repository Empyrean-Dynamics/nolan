---
description: "Rust derivatives: ode-sensitivity"
tags: [rust-derivatives]
runs: 1
max_turns: 40
timeout_seconds: 1200
allowed_tools: [Read, Glob, Grep, Skill]
---

src/main.rs integrates a Lotka-Volterra model with fixed-step RK4. For a Gauss-Newton fit I need the sensitivities of the final state to the four parameters, the 2x4 matrix d(prey, predators at t_end) / d(alpha, beta, delta, gamma), accurate to near machine precision. Add a function that returns it.
