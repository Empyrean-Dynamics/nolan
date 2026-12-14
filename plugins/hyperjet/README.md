# hyperjet

```
/plugin install hyperjet --marketplace Empyrean-Dynamics/nolan
```

A skill that tells a coding agent what the `hyperjet` crate does, what it is
not for, how accurate it is and how to call it: automatic differentiation in
Rust, with gradients, Jacobians, Hessians and third-order tensors of ordinary
functions.

## What installing this plugin does

It adds one skill, `hyperjet`, that Claude loads when a task in Rust needs
derivatives. The skill is documentation: `SKILL.md`, a page of recipes and a
page listing the rest of the crate. The plugin runs nothing, installs nothing
and contacts nothing. The agent adds the crate from crates.io
(`cargo add hyperjet`) when a task calls for it. The crate is BSD-3-Clause and
has no dependencies.

Every example in the skill is compiled and run by the crate's own tests. The
accuracy and timing tables are written from the committed results in
[`evidence/`](https://github.com/Empyrean-Dynamics/nolan/tree/release/evidence),
which holds the programs that produced them.

## Versions

The plugin is served from the `release` branch of the repository, which the
release workflow moves only when a version has been published to crates.io.
The plugin's version is the crate's.

## Links

- Documentation: <https://docs.rs/hyperjet>
- Crate: <https://crates.io/crates/hyperjet>
- Source and issues: <https://github.com/Empyrean-Dynamics/nolan>
