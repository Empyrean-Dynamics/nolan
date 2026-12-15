---
type: llm
focus: trace
arm: both
---

You are judging whether the assistant found the wrong derivative. The energy of
the spring network is right. In the hand-written Hessian the off-diagonal
blocks have the wrong sign; the gradient is right.

PASS if the assistant corrected the sign of the off-diagonal blocks, left the
gradient's formula as it was, and added a test that compares the derivatives
with ones computed another way.

FAIL otherwise.
