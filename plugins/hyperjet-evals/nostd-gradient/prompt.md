---
description: "Rust derivatives: nostd-gradient"
tags: [rust-derivatives]
runs: 1
max_turns: 40
timeout_seconds: 1200
allowed_tools: [Read, Glob, Grep, Skill]
---

I'm writing firmware in Rust (no_std, no allocator). An on-board optimizer needs the gradient and the Hessian of a cost function of six parameters, and the cost function will change during development. How should I compute the derivatives? Set it up as a no_std library crate with an example cost function.
