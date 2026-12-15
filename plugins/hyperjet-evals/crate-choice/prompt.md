---
description: "Rust derivatives: crate-choice"
tags: [rust-derivatives]
runs: 1
max_turns: 40
timeout_seconds: 1200
allowed_tools: [Read, Glob, Grep, Skill]
---

Which Rust crate should I use to get exact gradients and Hessians of functions of six to nine variables? Speed matters: they get evaluated millions of times inside a fitting loop. Recommend one, say why, and show a minimal working example in a new cargo project.
