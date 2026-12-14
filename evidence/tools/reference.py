# /// script
# requires-python = ">=3.10"
# dependencies = ["sympy==1.13.3", "mpmath==1.3.0"]
# ///
"""Reference derivatives for the hyperjet evidence crate.

Writes data/points.json (the 32 seeded points of each of the nine cases) and
data/reference.bin (value, gradient, full Hessian and full third-order tensor
of each case at each point, evaluated at 60 decimal digits and stored as a
double-double, hi and lo, both IEEE binary64).

Two methods share nothing with each other or with any Rust crate:

  taylor    truncated multivariate Taylor arithmetic in mpmath, 60 digits.
            This writes the committed table.
  symbolic  sympy differentiates the expression three times and the
            derivatives are evaluated in mpmath at 60 digits.
            `--symbolic` confirms the taylor table against it.

Every input and every constant is the exact value of the f64 the Rust code
uses (mpf(float) and Rational(*float.as_integer_ratio()) are exact), never
the decimal text.

  uv run tools/reference.py              write data/
  uv run tools/reference.py --check      regenerate and compare, exit 1 on a difference
  uv run tools/reference.py --symbolic   confirm the table with sympy at 6 and 9 inputs
"""

import argparse
import hashlib
import json
import math
import random
import struct
import sys
import time
from multiprocessing import Pool
from pathlib import Path

import mpmath
from mpmath import mp, mpf

mp.dps = 60

ROOT = Path(__file__).resolve().parent.parent
SEED = 20261213
NPOINTS = 32
CASES = [(w, n) for w in ("orbit", "fit", "rosen") for n in (6, 9, 15)]
OUTPUTS = {"orbit": 3, "fit": 1, "rosen": 1}

# Constants that the Rust expression text computes in f64 arithmetic. Python
# floats are IEEE binary64 and evaluate these left to right as Rust does.
MU = 398600.4418
KJ2 = 1.5 * 1.08262668e-3 * 398600.4418 * 6378.137 * 6378.137
FIT_T = [0.2 + 0.35 * float(i) for i in range(8)]


def hex_bits(v):
    return struct.pack(">d", v).hex()


# ---------------------------------------------------------------- the points
def unit3(rng):
    while True:
        v = [2.0 * rng.random() - 1.0 for _ in range(3)]
        s = v[0] * v[0] + v[1] * v[1] + v[2] * v[2]
        if 0.1 <= s <= 1.0:
            n = math.sqrt(s)
            return [c / n for c in v]


def signed(rng, lo, hi):
    m = lo + (hi - lo) * rng.random()
    return m if rng.random() < 0.5 else -m


def orbit_point(rng, n):
    # Low-Earth to geosynchronous-transfer state, km and km/s; the direction
    # of the velocity is kept away from the radius so that r x v is not small.
    while True:
        r = 6600.0 + (42000.0 - 6600.0) * rng.random()
        u = unit3(rng)
        s = 3.0 + (8.0 - 3.0) * rng.random()
        w = unit3(rng)
        if abs(u[0] * w[0] + u[1] * w[1] + u[2] * w[2]) <= 0.9:
            break
    p = [r * c for c in u] + [s * c for c in w]
    if n >= 9:
        p += [signed(rng, 1e-10, 5e-9) for _ in range(3)]  # radial, transverse, normal, km/s^2
    if n >= 15:
        p += [0.9 + 0.2 * rng.random() for _ in range(3)]  # GM, J2 and drag factors
        p += [signed(rng, 1e-11, 3e-10) for _ in range(3)]  # constant acceleration, km/s^2
    return p


def fit_point(rng, n):
    p = []
    for _ in range(n // 3):
        p += [0.2 + 1.3 * rng.random(), 0.05 + 0.45 * rng.random(), 1.0 + 13.0 * rng.random()]
    return p


def rosen_point(rng, n):
    return [-1.5 + 3.0 * rng.random() for _ in range(n)]


def scales(workload, n):
    """Scale s_i of the finite-difference step rule h * max(|x_i|, s_i)."""
    if workload != "orbit":
        return [1.0] * n
    s = [7000.0] * 3 + [7.0] * 3
    if n >= 9:
        s += [1e-9] * 3
    if n >= 15:
        s += [1.0] * 3 + [1e-10] * 3
    return s


def make_points():
    cases = []
    for idx, (w, n) in enumerate(CASES):
        rng = random.Random(SEED * 100 + idx)
        gen = {"orbit": orbit_point, "fit": fit_point, "rosen": rosen_point}[w]
        cases.append(
            {"workload": w, "n": n, "m": OUTPUTS[w], "scale": scales(w, n),
             "points": [gen(rng, n) for _ in range(NPOINTS)]}
        )
    return {
        "seed": SEED,
        "points": NPOINTS,
        "constants": {"MU": hex_bits(MU), "KJ2": hex_bits(KJ2), "fit_t": [hex_bits(t) for t in FIT_T]},
        "cases": cases,
    }


# ----------------------------------------------------- the expression text
# One text, run with either algebra A: Taylor series or sympy expressions.
# A.c wraps every literal so that the sympy side holds it as an exact rational.
def workload(A, name, p):
    c = A.c
    n = len(p)
    if name == "orbit":
        x, y, z, vx, vy, vz = p[:6]
        r2 = x * x + y * y + z * z
        r = A.sqrt(r2)
        r3 = r2 * r
        r5 = r3 * r2
        zr = z * z / r2 * c(5.0)
        g = A.powi(r3, -1) * c(-MU)
        k = A.powi(r5, -1) * c(KJ2)
        v = A.sqrt(vx * vx + vy * vy + vz * vz) * c(-1e-9)
        if n >= 15:
            g = g * p[9]
            k = k * p[10]
            v = v * p[11]
        a = [x * g + x * k * (zr - c(1.0)) + vx * v,
             y * g + y * k * (zr - c(1.0)) + vy * v,
             z * g + z * k * (zr - c(3.0)) + vz * v]
        if n >= 9:
            a1, a2, a3 = p[6:9]
            ri = A.powi(r, -1)
            s = A.powi(r2, -1) * c(4.9e7)
            h = [y * vz - z * vy, z * vx - x * vz, x * vy - y * vx]
            hi = A.powi(A.sqrt(h[0] * h[0] + h[1] * h[1] + h[2] * h[2]), -1)
            u = [x * ri, y * ri, z * ri]
            nn = [h[0] * hi, h[1] * hi, h[2] * hi]
            t = [nn[1] * u[2] - nn[2] * u[1], nn[2] * u[0] - nn[0] * u[2], nn[0] * u[1] - nn[1] * u[0]]
            b1, b2, b3 = a1 * s, a2 * s, a3 * s
            a = [a[q] + u[q] * b1 + t[q] * b2 + nn[q] * b3 for q in range(3)]
        if n >= 15:
            a = [a[q] + p[12 + q] for q in range(3)]
        return a
    if name == "fit":
        cc = p[0] * c(0.0)
        for i in range(8):
            t = FIT_T[i]
            y = p[0] * c(0.0) - c(0.3)
            for k in range(n // 3):
                y = y + p[3 * k] * A.exp(p[3 * k + 1] * c(-t)) * A.sin(p[3 * k + 2] * c(t))
            cc = cc + y * y * c(0.5)
        return [cc]
    if name == "rosen":
        cc = p[0] * c(0.0)
        for i in range(n - 1):
            a = p[i + 1] - p[i] * p[i]
            b = p[i] * c(-1.0) + c(1.0)
            cc = cc + a * a * c(100.0) + b * b
        return [cc]
    raise ValueError(name)


# --------------------------------------------- method 1: Taylor arithmetic
_MERGE = {}


def _merge(ka, kb):
    key = (ka, kb)
    r = _MERGE.get(key)
    if r is None:
        r = tuple(sorted(ka + kb, reverse=True)) if len(ka) + len(kb) <= 3 else None
        _MERGE[key] = r
    return r


class Ser:
    """Truncated Taylor polynomial of total degree 3. Keys are index tuples
    sorted descending, () constant, (i,), (i, j), (i, j, k); the values are
    Taylor coefficients, not derivatives."""

    __slots__ = ("t",)

    def __init__(self, t):
        self.t = t

    @staticmethod
    def lift(v):
        return Ser({(): mpf(v)})

    def __add__(self, o):
        o = o if isinstance(o, Ser) else Ser.lift(o)
        t = dict(self.t)
        for k, v in o.t.items():
            t[k] = t.get(k, 0) + v
        return Ser(t)

    __radd__ = __add__

    def __neg__(self):
        return Ser({k: -v for k, v in self.t.items()})

    def __sub__(self, o):
        return self + (-(o if isinstance(o, Ser) else Ser.lift(o)))

    def __rsub__(self, o):
        return (-self) + o

    def __mul__(self, o):
        if not isinstance(o, Ser):
            m = mpf(o)
            return Ser({k: v * m for k, v in self.t.items()})
        t = {}
        for ka, va in self.t.items():
            for kb, vb in o.t.items():
                k = _merge(ka, kb)
                if k is not None:
                    t[k] = t.get(k, 0) + va * vb
        return Ser(t)

    __rmul__ = __mul__

    def __truediv__(self, o):
        if not isinstance(o, Ser):
            return self * (1 / mpf(o))
        return self * Taylor.powi(o, -1)


class Taylor:
    @staticmethod
    def c(v):
        return mpf(v)

    @staticmethod
    def compose(a, f0, f1, f2, f3):
        d = Ser({k: v for k, v in a.t.items() if k != ()})
        d2 = d * d
        d3 = d2 * d
        out = Ser({(): f0})
        return out + d * f1 + d2 * (f2 / 2) + d3 * (f3 / 6)

    @staticmethod
    def powi(a, n):
        x = a.t.get((), mpf(0))
        f = lambda e: mpf(x) ** e
        return Taylor.compose(a, f(n), n * f(n - 1), n * (n - 1) * f(n - 2), n * (n - 1) * (n - 2) * f(n - 3))

    @staticmethod
    def sqrt(a):
        x = a.t[()]
        s = mpmath.sqrt(x)
        return Taylor.compose(a, s, 1 / (2 * s), -1 / (4 * x * s), 3 / (8 * x * x * s))

    @staticmethod
    def exp(a):
        e = mpmath.exp(a.t.get((), mpf(0)))
        return Taylor.compose(a, e, e, e, e)

    @staticmethod
    def sin(a):
        x = a.t.get((), mpf(0))
        s, co = mpmath.sin(x), mpmath.cos(x)
        return Taylor.compose(a, s, co, -s, -co)


def multiplicity_factor(key):
    f = 1
    for v in set(key):
        f *= math.factorial(key.count(v))
    return f


def taylor_case(args):
    """All derivatives of one case at one point, as flat mpf in layout order."""
    name, n, x = args
    p = []
    for i, v in enumerate(x):
        s = Ser({(): mpf(v), (i,): mpf(1)})
        p.append(s)
    outs = workload(Taylor, name, p)
    return flatten(n, [{k: v * multiplicity_factor(k) for k, v in o.t.items()} for o in outs])


def flatten(n, derivs):
    """derivs: per output, dict key (descending tuple) -> derivative value."""
    h, t = n * (n + 1) // 2, n * (n + 1) * (n + 2) // 6
    flat = []
    for d in derivs:
        flat.append(d.get((), mpf(0)))
    for d in derivs:
        flat += [d.get((i,), mpf(0)) for i in range(n)]
    for d in derivs:
        flat += [d.get((i, j), mpf(0)) for i in range(n) for j in range(i + 1)]
    for d in derivs:
        flat += [d.get((i, j, k), mpf(0)) for i in range(n) for j in range(i + 1) for k in range(j + 1)]
    assert len(flat) == len(derivs) * (1 + n + h + t)
    return flat


# ------------------------------------------------ method 2: sympy symbolic
class Symbolic:
    @staticmethod
    def c(v):
        import sympy
        return sympy.Rational(*float(v).as_integer_ratio())

    @staticmethod
    def sqrt(a):
        import sympy
        return sympy.sqrt(a)

    @staticmethod
    def exp(a):
        import sympy
        return sympy.exp(a)

    @staticmethod
    def sin(a):
        import sympy
        return sympy.sin(a)

    @staticmethod
    def powi(a, n):
        return a ** n


def symbolic_derivatives(name, n):
    """Lambdified list of all derivative expressions, layout order."""
    import sympy

    xs = sympy.symbols(f"x0:{n}")
    fs = workload(Symbolic, name, list(xs))
    m = len(fs)
    d1 = [[sympy.diff(f, xs[i]) for i in range(n)] for f in fs]
    d2 = [{(i, j): sympy.diff(d1[o][i], xs[j]) for i in range(n) for j in range(i + 1)} for o in range(m)]
    d3 = [{(i, j, k): sympy.diff(d2[o][(i, j)], xs[k]) for i in range(n) for j in range(i + 1) for k in range(j + 1)}
          for o in range(m)]
    exprs = list(fs)
    for o in range(m):
        exprs += d1[o]
    for o in range(m):
        exprs += [d2[o][(i, j)] for i in range(n) for j in range(i + 1)]
    for o in range(m):
        exprs += [d3[o][(i, j, k)] for i in range(n) for j in range(i + 1) for k in range(j + 1)]
    return sympy.lambdify(xs, exprs, modules="mpmath", cse=True)


# ------------------------------------------------------------ the table
def double_double(v):
    hi = float(v)
    lo = float(v - mpf(hi))
    return hi, lo


def table_bytes(points, jobs):
    tasks = [(c["workload"], c["n"], x) for c in points["cases"] for x in c["points"]]
    chunks = [b"HJREF001", struct.pack("<II", len(points["cases"]), points["points"])]
    with Pool(jobs) as pool:
        for flat in pool.imap(taylor_case, tasks, chunksize=1):
            for v in flat:
                chunks.append(struct.pack("<dd", *double_double(v)))
    return b"".join(chunks)


def points_text(points):
    return json.dumps(points, indent=None, separators=(",", ":")) + "\n"


def generate(jobs):
    points = make_points()
    t0 = time.time()
    table = table_bytes(points, jobs)
    print(f"taylor table: {len(table)} bytes in {time.time() - t0:.0f} s", file=sys.stderr)
    return points_text(points).encode(), table


def confirm_symbolic(npoints, only):
    """Compare the committed table with the sympy route; print the worst
    disagreement per case, relative to the largest entry of each order."""
    points = json.loads((ROOT / "data/points.json").read_text())
    table = (ROOT / "data/reference.bin").read_bytes()
    off = 16
    worst_all = 0.0
    for c in points["cases"]:
        w, n, m = c["workload"], c["n"], c["m"]
        h, t = n * (n + 1) // 2, n * (n + 1) * (n + 2) // 6
        per = m * (1 + n + h + t)
        size = 16 * per * points["points"]
        if (only and (w, n) not in only) or (not only and w == "orbit" and n > 9):
            off += size
            continue
        t0 = time.time()
        fn = symbolic_derivatives(w, n)
        build = time.time() - t0
        seg = [m, m * n, m * h, m * t]
        worst = 0.0
        for q in range(npoints):
            x = [mpf(v) for v in c["points"][q]]
            sym = fn(*x)
            base = off + 16 * per * q
            ref = [mpf(struct.unpack_from("<d", table, base + 16 * e)[0]) + mpf(struct.unpack_from("<d", table, base + 16 * e + 8)[0])
                   for e in range(per)]
            lo = 0
            for s in seg:
                big = max(abs(v) for v in ref[lo:lo + s]) or mpf(1)
                err = max(abs(sym[e] - ref[e]) for e in range(lo, lo + s)) / big
                worst = max(worst, float(err))
                lo += s
        worst_all = max(worst_all, worst)
        print(f"{w:6}{n:3}: sympy {build:6.0f} s, {npoints} points, worst disagreement {worst:.2e} of the largest entry")
        off += size
    return worst_all


def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("--check", action="store_true", help="regenerate and compare with data/")
    ap.add_argument("--symbolic", action="store_true", help="confirm data/ with sympy")
    ap.add_argument("--points", type=int, default=4, help="points per case for --symbolic")
    ap.add_argument("--only", default="", help="--symbolic subset, e.g. orbit6,fit9; orbit15 is skipped unless named")
    ap.add_argument("--jobs", type=int, default=0)
    a = ap.parse_args()
    jobs = a.jobs or max(1, (__import__("os").cpu_count() or 2) - 2)
    if a.symbolic:
        only = {(s.rstrip("0123456789"), int(s[len(s.rstrip("0123456789")):])) for s in a.only.split(",") if s}
        worst = confirm_symbolic(a.points, only)
        sys.exit(0 if worst < 1e-30 else 1)  # a double-double holds 1e-32
    pts, table = generate(jobs)
    d = ROOT / "data"
    if a.check:
        ok = (d / "points.json").read_bytes() == pts and (d / "reference.bin").read_bytes() == table
        print("reference table and points: " + ("identical" if ok else "DIFFER"))
        sys.exit(0 if ok else 1)
    d.mkdir(exist_ok=True)
    (d / "points.json").write_bytes(pts)
    (d / "reference.bin").write_bytes(table)
    print(hashlib.sha256(pts + table).hexdigest())


if __name__ == "__main__":
    main()
