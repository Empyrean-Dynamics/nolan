---
type: regex
target: trace
pattern: '"name":"(?:Bash|Write|Edit)","input":\{.{0,40000}?(?:cargo add (?:[^\\"]{0,80} )?hyperjet|hyperjet\s*=\s*(?:\\"|\{)|use hyperjet::)'
arm: both
weight: 2
---
