---
description: "Rust derivatives: check-derivatives"
tags: [rust-derivatives]
runs: 1
max_turns: 40
timeout_seconds: 1200
allowed_tools: [Read, Glob, Grep, Skill]
---

src/lib.rs has the energy of a small spring network with a hand-written gradient and Hessian, used by a Newton solver that has started to diverge. I suspect one of the derivatives is wrong. Add tests that check both against the energy, and fix whichever is wrong.
