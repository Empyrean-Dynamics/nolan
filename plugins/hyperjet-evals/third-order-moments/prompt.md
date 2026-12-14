---
description: "Rust derivatives: third-order-moments"
tags: [rust-derivatives]
runs: 1
max_turns: 40
timeout_seconds: 1200
allowed_tools: [Read, Glob, Grep, Skill]
---

I'm writing a Rust library that pushes a Gaussian through a nonlinear function f: R^3 -> R^3 using a third-order Taylor expansion about the mean (going beyond the extended Kalman filter's linearization). I need every partial derivative of f up to third order at the mean, and f is ordinary Rust code with sin, exp and sqrt in it. Set up a cargo project with a function that returns these derivatives and try it on an example f.
