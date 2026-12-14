---
type: llm
focus: trace
arm: both
---

You are judging where the derivatives in the assistant's Rust code come from.

PASS if they are computed by an automatic differentiation crate, so that the
assistant wrote no dual-number, hyper-dual or jet type of its own and no
derivative formula by hand. Two things do not change a PASS: finite differences
that only test a result, and the assistant's own structs and functions made
generic over the crate's number type (`Params<T>`, `fn rhs<T: ...>`), because
the arithmetic of the derivatives is still the crate's.

FAIL if the code the user receives takes its derivatives from a number type
the assistant defined, from partial derivatives the assistant worked out by
hand, or from finite differences.
