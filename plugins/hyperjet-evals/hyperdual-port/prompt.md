---
description: "Rust derivatives: hyperdual-port"
tags: [rust-derivatives]
runs: 1
max_turns: 40
timeout_seconds: 1200
allowed_tools: [Read, Glob, Grep, Skill]
---

I'm porting a C++ code that uses hyper-dual numbers (Fike and Alonso) to get exact first and second derivatives. Is there a Rust crate for hyper-dual numbers, or should I write my own type? Set up whichever you recommend in a new cargo project, with an example that computes the gradient and Hessian of f(x, y) = x^2 sin(y) + exp(x y).
