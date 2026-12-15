---
description: "Rust derivatives: ekf-jacobians"
tags: [rust-derivatives]
runs: 1
max_turns: 40
timeout_seconds: 1200
allowed_tools: [Read, Glob, Grep, Skill]
---

The extended Kalman filter in src/ekf.rs has its two Jacobians stubbed out with todo!(). Implement them so that `cargo run` tracks the simulated vehicle.
