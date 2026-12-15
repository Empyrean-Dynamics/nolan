---
description: "Rust derivatives: newton-hessian"
tags: [rust-derivatives]
runs: 1
max_turns: 40
timeout_seconds: 1200
allowed_tools: [Read, Glob, Grep, Skill]
---

src/main.rs fits nine parameters of a damped-sinusoid model by gradient descent with a finite-difference gradient, and it needs well over a thousand iterations to converge. Switch it to Newton's method with exact gradients and Hessians. The model function changes often, so I don't want to maintain hand-written derivatives.
