//! Measuring a cost's numerical resolution along a line.
//!
//! A cost evaluated through inexact numerics (an integrator, an iterative
//! inner solve) is a smooth function plus an irregular error. Near a
//! minimum the decreases a least-squares solver reaches for shrink until
//! they are no larger than that error, and from there on the comparison of
//! two cost values decides on noise. This module measures, at one base
//! point, how finely the cost can be resolved, so that a solver can stop by
//! name instead (see the cost-resolution section of the
//! [`lm`](super::lm) module).
//!
//! The measurement follows Moré & Wild (2011) in spirit: the noise of a
//! computed function is estimated from its values at a few points along a
//! line, with the smooth part removed by a low-order fit. Here the line is
//! the undamped Gauss-Newton step and the smooth part has a model.
//!
//! # The model and the defects
//!
//! Let \\(\mathbf{x}_B\\) be the base, \\(\mathbf{h}_{\text{GN}}\\) the
//! undamped Gauss-Newton step there, \\(F_B\\) the objective at the base and
//! \\(p_{\text{base}} = \mathbf{h}_{\text{GN}}^\top A\,\mathbf{h}_{\text{GN}}\\)
//! its predicted decrease. Along \\(\mathbf{x}_B + t\,\mathbf{h}_{\text{GN}}\\)
//! the Gauss-Newton model is
//! \\[
//!   m(t) = F_B - (2t - t^2)\,p_{\text{base}},
//! \\]
//! with slope \\(-2p_{\text{base}}\\) at the base. A probe returns
//! \\(F(t)\\), the objective at \\(\mathbf{x}_B + t\,\mathbf{h}_{\text{GN}}\\),
//! and its defect is \\(d(t) = F(t) - m(t)\\).
//!
//! # The ensemble
//!
//! One ensemble probes \\(t_j = j\tau\\) for \\(j = \pm 1, \dots, \pm 4\\)
//! ([`PROBES_PER_SIDE`] on each side of the base). The first scale is
//! \\[
//!   \tau_0 = \frac{1 - \sqrt{1 - P_T/p_{\text{base}}}}{4},
//! \\]
//! with \\(P_T\\) the decrease the solver was reaching for (the rejected
//! trial's predicted decrease), so that the OUTERMOST probe's model change
//! \\((2t - t^2)\,p_{\text{base}}\\) at \\(t = 4\tau_0\\) is exactly \\(P_T\\):
//! the measurement looks at the scale of decrease the solver failed to
//! resolve. It is computed as \\(r / \bigl(4(1 + \sqrt{1 - r})\bigr)\\),
//! \\(r = P_T/p_{\text{base}}\\), which is the same number without the
//! cancellation at small \\(r\\). Since \\(P_T \le p_{\text{base}}\\), the
//! outermost probe never passes the Gauss-Newton step (\\(4\tau_0 \le 1\\)).
//!
//! # The fit and its standard errors
//!
//! Each ensemble's defects are fitted by ordinary least squares,
//! \\(d = c + l\,t + q\,t^2\\). The constant \\(c\\) absorbs the base's own
//! error (every defect differences against the same \\(F_B\\)), \\(l\\) is
//! a slope the model does not have, and \\(q\\) a curvature it does not have.
//! In the scaled abscissa \\(u = t/\tau = j\\) the design matrix
//! \\(X\\) has rows \\((1, u_j, u_j^2)\\), and over the symmetric
//! \\(u_j \in \\{\pm 1, \dots, \pm 4\\}\\) the odd sums vanish:
//! \\[
//!   X^\top X = \begin{pmatrix} 8 & 0 & \Sigma_2 \\\\ 0 & \Sigma_2 & 0 \\\\
//!   \Sigma_2 & 0 & \Sigma_4 \end{pmatrix}, \qquad
//!   \Sigma_2 = \sum u_j^2 = 60, \quad \Sigma_4 = \sum u_j^4 = 708.
//! \\]
//! The slope decouples, \\((X^\top X)^{-1}_{uu} = 1/60\\); the
//! \\((c, q)\\) block has determinant \\(8 \cdot 708 - 60^2 = 2064\\) and
//! inverse \\(\frac{1}{2064}\begin{pmatrix} 708 & -60 \\\\ -60 & 8
//! \end{pmatrix}\\), so \\((X^\top X)^{-1}_{qq} = 8/2064 = 1/258\\). With
//! \\(\sigma^2 = \mathrm{RSS}/5\\) (eight probes, three coefficients) and
//! \\(l = l_u/\tau\\), \\(q = q_u/\tau^2\\):
//! \\[
//!   se_l = \frac{\sigma}{\tau\sqrt{60}}, \qquad
//!   se_q = \frac{\sigma}{\tau^2\sqrt{258}}, \qquad
//!   se_c = \sigma\sqrt{708/2064}.
//! \\]
//! A coefficient is significant when \\(|z| > \\) [`SIGNIFICANCE_Z`].
//!
//! # Classification
//!
//! 1. **Flat.** Every probe within [`FLAT_TOLERANCE_ULPS`] machine epsilons
//!    of \\(F_B\\) (relative): the cost does not move at this scale. The
//!    scale grows, at most [`MAX_SCALE_STEPS`] times, by 2 while the
//!    Gauss-Newton step stays reachable that way and by up to
//!    [`MAX_SCALE_GROWTH`] otherwise, never with the outermost probe beyond
//!    the step (\\(4\tau \le 1\\)). Flat with the outermost probe AT the step
//!    (\\(4\tau = 1\\)) gives [`ResolutionRegime::Flat`] with
//!    \\(\varepsilon = p_{\text{base}}/2\\): a noise floor by definition,
//!    since the cost cannot show even the full Gauss-Newton decrease. A flat
//!    run that cannot reach the step within the probe cap is
//!    [`FlatShortOfStep`]: it says nothing about the decreases beyond its
//!    reach, and gives no resolution.
//! 2. **Slope.** A slope defect must be seen in two ensembles that are not
//!    flat, at \\(\tau\\) and at \\(\tau/2\\), each passing three tests:
//!    - significance, \\(|l| > z^\ast se_l\\);
//!    - materiality, \\(|l| >\\) [`SLOPE_DEFECT_REL`]
//!      \\(\cdot\, 2p_{\text{base}}\\);
//!    - shape, \\(|l|\,\tau \ge \varepsilon_k\\), with
//!      \\(\varepsilon_k = \max(4\sigma_k, f)\\) and \\(f\\) the flat
//!      tolerance [`FLAT_TOLERANCE_ULPS`] \\(\cdot\,\epsilon_{\text{mach}}
//!      |F_B|\\): across one step of the ensemble the slope moves the cost
//!      by at least the ensemble's own resolution.
//!
//!    The scatter \\(\sigma_k\\) assumes independent errors. A structured
//!    error (a staircase, a kink, a cubic) is partly linear with small
//!    residuals, and errors bounded by \\(\varepsilon\\) can fake a slope
//!    \\(|l| \le \varepsilon/(3\tau)\\) in any shape; the shape test is what
//!    rejects them. When the \\(\tau\\) ensemble passes, the \\(\tau/2\\)
//!    ensemble is probed anew (a flat ensemble never confirms a slope), and
//!    when the cap leaves no room for it the outcome is [`SlopeUnresolved`].
//!    A slope that passes there too and persists
//!    (\\(|l_1 - l_2| \le z^\ast\sqrt{se_1^2 + se_2^2}\\)) is a
//!    [`GradientMismatch`]. Otherwise a slope that no longer passes the
//!    slope-defect check at \\(\tau/2\\) and shrinks at least fourfold
//!    (\\|l_2| \le |l_1|/4 + z^\ast\sqrt{se_1^2/16 + se_2^2}\\) is
//!    higher-order leakage (a defect \\(k\,t^{2m+1}\\) projects onto the
//!    slope as a multiple of \\(k\tau^{2m}\\), which halving \\(\tau\\)
//!    shrinks by \\(4^m\\); for the cubic, \\(l = 11.8\,k\tau^2\\)), and the
//!    \\(\tau/2\\) ensemble is classified in its place. Anything else, a
//!    flat \\(\tau/2\\) ensemble included, is [`SlopeUnresolved`]. The price
//!    of the shape test: a gradient wrong by a fraction \\(\delta\\) of the
//!    model's slope passes it at \\(\tau/2\\) only when
//!    \\(P_T \gtrsim 8\varepsilon/\delta\\).
//! 3. **Curvature.** \\(q\\) significant above both its fitted standard
//!    error and the base cost's ULP floor \\(f\\):
//!    [`ResolutionRegime::Curvature`] with
//!    \\(\text{ratio} = 1 + q/p_{\text{base}}\\), the cost's curvature along
//!    the step over the model's.
//! 4. **Noise** otherwise.
//!
//! Outside `Flat`, \\(\varepsilon = \max(\\)[`EPSILON_PER_SIGMA`]
//! \\(\cdot\,\sigma,\, f)\\), floored at the flat tolerance
//! \\(f = \\)[`FLAT_TOLERANCE_ULPS`] \\(\cdot\,\epsilon_{\text{mach}}|F_B|\\).
//!
//! At most [`PROBE_CAP`] probes: one ensemble and up to [`MAX_SCALE_STEPS`]
//! more, a slope's \\(\tau/2\\) ensemble included.
//!
//! # What this module does not do
//!
//! It never evaluates a problem: the caller's closure does, and every probe
//! is a full evaluation of the caller's objective at the probed point (on a
//! driver-owned prior, the caller adds it). It does not measure the noise
//! norm of the residuals (\\(s_e\\) in a cost resolution): the caller does,
//! from its own residuals.
//!
//! # References
//!
//! - Moré, J.J. & Wild, S.M. (2011), "Estimating Computational Noise",
//!   *SIAM J. Sci. Comput.* 33(3), 1292-1314.
//! - Student's \\(t\\) distribution, two-sided quantiles: any standard table
//!   (e.g. Abramowitz & Stegun 1964, Table 26.10).

/// Probes on each side of the base in one ensemble (\\(j = 1, \dots, 4\\)).
pub const PROBES_PER_SIDE: usize = 4;

/// Probes in one ensemble: both sides of the base, never the base itself
/// (the caller already holds \\(F_B\\)).
pub const PROBES_PER_ENSEMBLE: usize = 2 * PROBES_PER_SIDE;

/// Residual degrees of freedom of one ensemble's fit: eight probes, three
/// coefficients (\\(c\\), \\(l\\), \\(q\\)).
pub const RESIDUAL_DOF: usize = PROBES_PER_ENSEMBLE - 3;

/// The two-sided \\(10^{-3}\\) quantile of Student's \\(t\\) with
/// [`RESIDUAL_DOF`] = 5 degrees of freedom, \\(t_{5,\,0.9995} = 6.869\\):
/// a fitted coefficient is significant when its \\(|z|\\) exceeds this. On
/// Gaussian noise alone each coefficient reads significant once in a
/// thousand ensembles.
pub const SIGNIFICANCE_Z: f64 = 6.869;

/// A slope defect matters when \\(|l|\\) exceeds this fraction of the
/// model's own slope magnitude \\(2p_{\text{base}}\\): a gradient wrong by
/// more than 10% at the base.
pub const SLOPE_DEFECT_REL: f64 = 0.1;

/// How much a higher-order slope leak shrinks when \\(\tau\\) halves, at
/// least: a defect \\(k\,t^{2m+1}\\) projects onto the slope as a multiple
/// of \\(k\tau^{2m}\\), so halving \\(\tau\\) divides it by \\(4^m \ge 4\\).
pub const LEAKAGE_SHRINK: f64 = 4.0;

/// The most times a flat ensemble's scale grows.
pub const MAX_SCALE_STEPS: usize = 3;

/// The largest factor one growth step applies. The scale doubles while the
/// Gauss-Newton step (\\(4\tau = 1\\)) stays reachable in the steps left at
/// this factor, and grows by this factor otherwise. Three steps of 4 reach
/// the step from any \\(\tau_0 \ge 1/256\\), that is from
/// \\(P_T \gtrsim p_{\text{base}}/32\\).
pub const MAX_SCALE_GROWTH: f64 = 4.0;

/// The most probes one measurement asks for: an ensemble and up to
/// [`MAX_SCALE_STEPS`] more. A slope's \\(\tau/2\\) ensemble counts against
/// the same cap; when it does not fit, the slope is unresolved.
pub const PROBE_CAP: usize = (1 + MAX_SCALE_STEPS) * PROBES_PER_ENSEMBLE;

/// An ensemble is flat when every \\(|F_j - F_B|\\) is within this many
/// machine epsilons of \\(|F_B|\\): two evaluations that agree to a few
/// rounding errors of the cost's own magnitude show no change at all.
pub const FLAT_TOLERANCE_ULPS: f64 = 4.0;

/// \\(\varepsilon = 4\sigma\\) outside the flat regime: two cost values are
/// ordered only when they differ by more than \\(2\varepsilon = 8\sigma\\),
/// and the difference of two independent errors of standard deviation
/// \\(\sigma\\) exceeds that (a \\(5.7\\)-sigma event for Gaussian errors)
/// essentially never.
pub const EPSILON_PER_SIGMA: f64 = 4.0;

/// \\(P_T\\) may always exceed \\(p_{\text{base}}\\) by at least this many
/// units in the last place of \\(p_{\text{base}}\\): the subnormal / zero-cost
/// floor of [`trial_excess_tolerance`].
pub const TRIAL_EXCESS_ULPS: u64 = 4;

/// Half-norm rounding budget (in units of \\(\epsilon_{\text{mach}}\\)) for
/// comparing a damped trial's predicted decrease \\(P_T\\) against the
/// undamped \\(p_{\text{base}}\\) at base cost \\(F_B\\)
/// ([`trial_excess_tolerance`]).
///
/// Both \\(p_{\text{base}}\\) and \\(P_T\\) are squared model norms
/// \\(\lVert A\delta\rVert^2\\) formed by distinct factorizations or
/// backward/forward passes over up to \\(O(10^4)\\) rows and gaps whose total
/// squared residual + forcing norm is \\(|F_B|\\). Differencing or projecting
/// quantities of norm \\(\sqrt{|F_B|}\\) to extract a step of norm
/// \\(\sqrt{p_{\text{base}}}\\) perturbs the half-norm by up to
/// \\(\eta(\sqrt{p_{\text{base}}} + \sqrt{|F_B|})\\) with
/// \\(\eta = 64\,\epsilon_{\text{mach}}\\), giving a Cauchy-Schwarz excess
/// bound \\(2\eta\sqrt{p_{\text{base}}\,|F_B|} + O(\eta\,p_{\text{base}} +
/// \eta^2 |F_B|)\\) when \\(p_{\text{base}} \ll |F_B|\\) while staying
/// strictly small relative to \\(p_{\text{base}}\\) whenever the step itself
/// lies above floating-point noise of \\(\sqrt{|F_B|}\\).
pub const TRIAL_EXCESS_AMP_EPS: f64 = 64.0;

/// Maximum floating-point excess \\(P_T - p_{\text{base}} \ge 0\\) above which
/// \\(P_T > p_{\text{base}}\\) is refused as non-descent rather than read as
/// rounding equality at \\(\mu \to 0\\).
#[inline]
pub fn trial_excess_tolerance(cost_base: f64, p_base: f64) -> f64 {
    let root_p = p_base.max(0.0).sqrt();
    let root_c = cost_base.abs().sqrt();
    let delta_amp = (TRIAL_EXCESS_AMP_EPS * f64::EPSILON) * (root_p + root_c);
    2.0 * root_p * delta_amp + delta_amp * delta_amp
}

/// Whether a positive finite trial predicted decrease `p_trial` exceeds a
/// positive finite `p_base` at `cost_base` beyond floating-point rounding
/// ([`TRIAL_EXCESS_ULPS`] ULPs of `p_base` and
/// [`trial_excess_tolerance`]).
#[inline]
pub fn trial_above_base(cost_base: f64, p_base: f64, p_trial: f64) -> bool {
    if p_trial <= p_base {
        return false;
    }
    if p_trial.to_bits() - p_base.to_bits() <= TRIAL_EXCESS_ULPS {
        return false;
    }
    p_trial - p_base > trial_excess_tolerance(cost_base, p_base)
}

// The significance quantile above is the 5-degree-of-freedom one.
const _: () = assert!(RESIDUAL_DOF == 5);

/// One ensemble's least-squares fit of its defects,
/// \\(d = c + l\,t + q\,t^2\\), with the standard errors derived in the
/// [module documentation](self).
#[derive(Clone, Copy, Debug, PartialEq)]
pub struct DefectFit {
    /// The scale \\(\tau\\): the ensemble probed \\(t = j\tau\\),
    /// \\(j = \pm 1, \dots, \pm 4\\).
    pub tau: f64,
    /// \\(c\\), the defects' common offset (the base's own error).
    pub c: f64,
    /// \\(l\\), the slope the model does not have, per unit \\(t\\).
    pub l: f64,
    /// \\(q\\), the curvature the model does not have, per unit \\(t^2\\).
    pub q: f64,
    /// \\(\sigma = \sqrt{\mathrm{RSS}/5}\\), the defects' scatter about the
    /// fit.
    pub sigma: f64,
    /// Standard error of \\(c\\), \\(\sigma\sqrt{708/2064}\\).
    pub se_c: f64,
    /// Standard error of \\(l\\), \\(\sigma/(\tau\sqrt{60})\\).
    pub se_l: f64,
    /// Standard error of \\(q\\), \\(\sigma/(\tau^2\sqrt{258})\\).
    pub se_q: f64,
}

impl DefectFit {
    /// Whether this ensemble shows a slope defect: significant, larger than
    /// [`SLOPE_DEFECT_REL`] of the model's slope \\(2p_{\text{base}}\\), and
    /// of a linear shape, \\(|l|\,\tau \ge \max(4\sigma, f)\\) with \\(f\\)
    /// the flat tolerance `floor`.
    fn slope_defect(&self, p_base: f64, floor: f64) -> bool {
        let epsilon_k = (EPSILON_PER_SIGMA * self.sigma).max(floor);
        self.l.abs() / SIGNIFICANCE_Z > self.se_l
            && self.l.abs() > (2.0 * SLOPE_DEFECT_REL) * p_base
            && self.l.abs() * self.tau >= epsilon_k
    }

    /// Whether the curvature is significant above both its fitted standard
    /// error and the base cost's ULP floor `floor`: a quadratic term whose
    /// span over the ensemble (`(4 * tau)^2 * |q|`) sits inside `floor` is
    /// indistinguishable from rounding of `cost_base` even if accidental
    /// zero scatter makes `se_q == 0`.
    fn curvature_significant(&self, floor: f64) -> bool {
        // Compute |q| * tau^2 without overflowing intermediate products on
        // extreme scales.
        let q_u_abs = (self.q.abs() * self.tau) * self.tau;
        if floor == 0.0 {
            self.q != 0.0 && self.q.abs() / SIGNIFICANCE_Z > self.se_q
        } else {
            // Closed-form det / n = (8 * 708 - 60^2) / 8 = 258 for u = ±1..±4.
            // Span over the ensemble is (4 * tau)^2 * |q| = 16 * q_u_abs;
            // effective se_q * tau^2 = max(sigma, floor / 4) / sqrt(258).
            let span_factor = (PROBES_PER_SIDE * PROBES_PER_SIDE) as f64;
            let sigma_eff = self.sigma.max(floor / EPSILON_PER_SIGMA);
            q_u_abs > floor / span_factor && q_u_abs / SIGNIFICANCE_Z > sigma_eff / 258.0_f64.sqrt()
        }
    }
}

/// Pure IEEE-754 scaled Euclidean norm \\(\sqrt{a^2 + b^2}\\) without
/// overflow on large finite inputs.
#[inline]
fn scaled_hypot(a: f64, b: f64) -> f64 {
    let a = a.abs();
    let b = b.abs();
    let (hi, lo) = if a >= b { (a, b) } else { (b, a) };
    if hi == 0.0 {
        0.0
    } else {
        let r = lo / hi;
        hi * (1.0 + r * r).sqrt()
    }
}

/// What the cost does at the measured scale.
#[derive(Clone, Copy, Debug, PartialEq)]
pub enum ResolutionRegime {
    /// The cost did not move at any probed scale, up to the Gauss-Newton
    /// step: \\(\varepsilon = p_{\text{base}}/2\\), a noise floor by
    /// definition.
    Flat,
    /// The defects are scatter about the model: no significant slope or
    /// curvature.
    Noise,
    /// The cost's curvature along the step differs significantly from the
    /// model's.
    Curvature {
        /// \\(1 + q/p_{\text{base}}\\): the cost's curvature along the step
        /// over the model's (1 when the model is right).
        ratio: f64,
    },
}

/// A classified measurement.
#[derive(Clone, Copy, Debug, PartialEq)]
pub struct ResolutionMeasurement {
    /// What the cost does at the final scale.
    pub regime: ResolutionRegime,
    /// \\(\varepsilon\\): \\(p_{\text{base}}/2\\) when flat, else
    /// \\(\max(\\)[`EPSILON_PER_SIGMA`] \\(\cdot\,\sigma,\, f)\\) of the
    /// final fit, where \\(f\\) is the flat tolerance
    /// [`FLAT_TOLERANCE_ULPS`] \\(\cdot\,\epsilon_{\text{mach}}|F_B|\\). Two
    /// cost values are taken as ordered only when they differ by more than
    /// \\(2\varepsilon\\).
    pub epsilon: f64,
    /// The final ensemble's fit: its \\(\tau\\), \\(\sigma\\), coefficients
    /// and standard errors.
    pub fit: DefectFit,
    /// Probe calls made.
    pub probes: usize,
}

/// The cost's slope along the step disagrees with the model's at two
/// scales: the gradient the model was built from is not the cost's.
///
/// Not a resolution, not a step defect, and not a refusal. The caller gets
/// no \\(\varepsilon\\) from it and must answer the solver's resolution
/// question with none (in the [`lm`](super::lm) driver, `Ok(None)` from
/// the hook), so no noise floor is certified at this base and the solve
/// ends by its other stops. The caller records the mismatch, with both
/// slopes and the standard error, beside that stop.
#[derive(Clone, Copy, Debug, PartialEq)]
pub struct GradientMismatch {
    /// The model's slope at the base, \\(-2p_{\text{base}}\\).
    pub predicted: f64,
    /// The cost's measured slope at the base, \\(-2p_{\text{base}} + l\\),
    /// from the coarser fit.
    pub measured: f64,
    /// The standard error of `measured` (the coarser fit's \\(se_l\\)).
    pub standard_error: f64,
    /// The fit at \\(\tau\\).
    pub coarse: DefectFit,
    /// The fit at \\(\tau/2\\).
    pub fine: DefectFit,
    /// Probe calls made.
    pub probes: usize,
}

/// A slope defect at \\(\tau\\) that the \\(\tau/2\\) ensemble neither
/// confirms nor shows to be a higher-order leak, or that the probe cap left
/// no room to look at again: the measurement cannot say what the cost does,
/// and no resolution is claimed. As for a [`GradientMismatch`], the caller
/// answers with none and records it.
#[derive(Clone, Copy, Debug, PartialEq)]
pub struct SlopeUnresolved {
    /// The fit at \\(\tau\\).
    pub coarse: DefectFit,
    /// The fit at \\(\tau/2\\); `None` when the cap left no room to probe it.
    pub fine: Option<DefectFit>,
    /// Probe calls made.
    pub probes: usize,
}

/// Every ensemble was flat, and the run could not reach the Gauss-Newton
/// step within the probe cap: the cost did not move out to \\(|t| =\\)
/// `reach`, which says nothing about the decreases beyond it. No resolution
/// is claimed; as for a [`GradientMismatch`], the caller answers with none
/// and records it.
#[derive(Clone, Copy, Debug, PartialEq)]
pub struct FlatShortOfStep {
    /// The outermost probe of the last (flat) ensemble, \\(4\tau < 1\\), as a
    /// fraction of the Gauss-Newton step.
    pub reach: f64,
    /// The last ensemble's fit.
    pub fit: DefectFit,
    /// Probe calls made.
    pub probes: usize,
}

/// What [`measure_resolution`] concluded.
///
/// Exhaustive on purpose: only `Measured` carries a resolution. Each of the
/// others gives the caller none, to be recorded beside whatever stop the
/// solve then reaches.
#[derive(Clone, Copy, Debug, PartialEq)]
pub enum ResolutionOutcome {
    /// A regime and its \\(\varepsilon\\).
    Measured(ResolutionMeasurement),
    /// The cost's slope is not the model's.
    GradientMismatch(GradientMismatch),
    /// A slope the two scales do not explain.
    SlopeUnresolved(SlopeUnresolved),
    /// Flat as far as the probes could reach, short of the step.
    FlatShortOfStep(FlatShortOfStep),
}

impl ResolutionOutcome {
    /// Probe calls made, whatever the outcome.
    pub fn probes(&self) -> usize {
        match self {
            Self::Measured(m) => m.probes,
            Self::GradientMismatch(g) => g.probes,
            Self::SlopeUnresolved(s) => s.probes,
            Self::FlatShortOfStep(f) => f.probes,
        }
    }
}

/// An input [`measure_resolution`] refuses, or a probe that failed. Each
/// carries the offending value.
#[derive(Debug)]
pub enum ResolutionMeasurementError<E> {
    /// \\(F_B\\) was NaN or infinite.
    BaseCost {
        /// Offending value.
        value: f64,
    },
    /// \\(p_{\text{base}}\\) was NaN, infinite, or not positive: there is
    /// no step to probe along.
    BaseDecrease {
        /// Offending value.
        value: f64,
    },
    /// \\(P_T\\) was NaN, infinite, or not positive.
    TrialDecrease {
        /// Offending value.
        value: f64,
    },
    /// \\(P_T\\) exceeds \\(p_{\text{base}}\\) beyond floating-point rounding
    /// ([`trial_above_base`]).
    TrialAboveBase {
        /// \\(P_T\\).
        p_trial: f64,
        /// \\(p_{\text{base}}\\).
        p_base: f64,
    },
    /// \\(P_T / p_{\text{base}}\\) is so small that the probe scale
    /// \\(\tau\\) or its square at \\(\tau/2\\) underflows `f64`, so finite
    /// non-zero probes or quadratic coefficients cannot be formed.
    ScaleUnderflow {
        /// \\(P_T\\).
        p_trial: f64,
        /// \\(p_{\text{base}}\\).
        p_base: f64,
    },
    /// A fitted coefficient, standard error, or classification quantity
    /// overflowed finite `f64` at scale \\(\tau\\) (for example when
    /// dividing large defects by \\(\tau^2\\) for tiny \\(\tau\\)).
    FitOverflow {
        /// The probe scale \\(\tau\\) at which overflow occurred.
        tau: f64,
    },
    /// A probe returned NaN or an infinity.
    NonFiniteProbe {
        /// Where.
        t: f64,
        /// What it returned.
        value: f64,
    },
    /// A probe failed; the closure's own error, unflattened.
    Probe {
        /// Where.
        t: f64,
        /// The closure's error.
        source: E,
    },
}

impl<E: std::fmt::Display> std::fmt::Display for ResolutionMeasurementError<E> {
    fn fmt(&self, f: &mut std::fmt::Formatter<'_>) -> std::fmt::Result {
        match self {
            Self::BaseCost { value } => write!(f, "base cost F_B = {value} is not finite"),
            Self::BaseDecrease { value } => write!(
                f,
                "base predicted decrease p_base = {value} is not a finite positive number"
            ),
            Self::TrialDecrease { value } => write!(
                f,
                "trial predicted decrease P_T = {value} is not a finite positive number"
            ),
            Self::TrialAboveBase { p_trial, p_base } => write!(
                f,
                "trial predicted decrease P_T = {p_trial} exceeds the base's p_base = {p_base} \
                 beyond rounding tolerance (excess {:e})",
                p_trial - p_base
            ),
            Self::ScaleUnderflow { p_trial, p_base } => write!(
                f,
                "ratio P_T / p_base ({p_trial:e} / {p_base:e}) underflows quadratic probe scale"
            ),
            Self::FitOverflow { tau } => {
                write!(f, "defect fit at scale tau = {tau:e} overflowed finite f64")
            }
            Self::NonFiniteProbe { t, value } => {
                write!(f, "probe at t = {t} returned {value}")
            }
            Self::Probe { t, source } => write!(f, "probe at t = {t} failed: {source}"),
        }
    }
}

impl<E: std::error::Error + 'static> std::error::Error for ResolutionMeasurementError<E> {
    fn source(&self) -> Option<&(dyn std::error::Error + 'static)> {
        match self {
            Self::Probe { source, .. } => Some(source),
            _ => None,
        }
    }
}

/// Measure a cost's numerical resolution at a base point along its
/// undamped Gauss-Newton step; the method is in the
/// [module documentation](self).
///
/// # Arguments
///
/// * `cost_base`: \\(F_B\\), the objective at the base, exactly as `probe`
///   computes it elsewhere (a driver-owned prior included or excluded alike).
/// * `p_base`: \\(p_{\text{base}} > 0\\), the undamped Gauss-Newton
///   predicted decrease at the base.
/// * `p_trial`: \\(P_T > 0\\), the decrease the solver was reaching for (the
///   rejected trial's predicted decrease), at most \\(p_{\text{base}}\\).
/// * `probe`: \\(t \mapsto F(\mathbf{x}_B + t\,\mathbf{h}_{\text{GN}})\\).
///   Called at most [`PROBE_CAP`] times, never at \\(t = 0\\), always with
///   \\(|t| \le 1\\).
///
/// # Errors
///
/// An input that cannot be judged is refused by name
/// ([`ResolutionMeasurementError`]); so is a probe value that is not
/// finite. A probe's own error is returned as
/// [`Probe`](ResolutionMeasurementError::Probe), with where it failed.
pub fn measure_resolution<E, F>(
    cost_base: f64,
    p_base: f64,
    p_trial: f64,
    mut probe: F,
) -> Result<ResolutionOutcome, ResolutionMeasurementError<E>>
where
    F: FnMut(f64) -> Result<f64, E>,
{
    if !cost_base.is_finite() {
        return Err(ResolutionMeasurementError::BaseCost { value: cost_base });
    }
    if !(p_base.is_finite() && p_base > 0.0) {
        return Err(ResolutionMeasurementError::BaseDecrease { value: p_base });
    }
    if !(p_trial.is_finite() && p_trial > 0.0) {
        return Err(ResolutionMeasurementError::TrialDecrease { value: p_trial });
    }
    // A lightly damped trial formed by a distinct factorization or pass over
    // O(K) rows/gaps at base cost F_B can exceed p_base by Cauchy-Schwarz
    // rounding of sqrt(|F_B|) projected onto sqrt(p_base); read that rounding
    // band as equality (r = 1) while still refusing genuine non-descent.
    let ratio = if p_trial > p_base {
        if trial_above_base(cost_base, p_base, p_trial) {
            return Err(ResolutionMeasurementError::TrialAboveBase { p_trial, p_base });
        }
        1.0
    } else {
        p_trial / p_base
    };
    // (1 - sqrt(1 - r)) / 4, without the cancellation at small r.
    let mut tau = ratio / (4.0 * (1.0 + (1.0 - ratio).sqrt()));
    // Guard both tau == 0 and subnormal/zero (tau/2)^2 so probe(0.0) is never
    // called and DefectFit::{l, q, se_l, se_q} stay finite on both coarse and
    // fine ensembles without dividing by subnormals.
    let half_tau = 0.5 * tau;
    if !(tau > 0.0 && half_tau * half_tau >= f64::MIN_POSITIVE) {
        return Err(ResolutionMeasurementError::ScaleUnderflow { p_trial, p_base });
    }

    let floor = FLAT_TOLERANCE_ULPS * f64::EPSILON * cost_base.abs();
    let mut probes = 0usize;
    let mut steps = 0usize;
    loop {
        let ensemble = Ensemble::probe(tau, cost_base, p_base, &mut probe, &mut probes)?;
        if ensemble.flat {
            let reach = PROBES_PER_SIDE as f64 * tau;
            if reach >= 1.0 {
                return Ok(ResolutionOutcome::Measured(
                    ensemble.classify(p_base, floor, probes)?,
                ));
            }
            if steps == MAX_SCALE_STEPS {
                return Ok(ResolutionOutcome::FlatShortOfStep(FlatShortOfStep {
                    reach,
                    fit: ensemble.fit,
                    probes,
                }));
            }
            tau = grow_scale(tau, MAX_SCALE_STEPS - steps);
            steps += 1;
            continue;
        }
        let coarse = ensemble.fit;
        if !coarse.slope_defect(p_base, floor) {
            return Ok(ResolutionOutcome::Measured(
                ensemble.classify(p_base, floor, probes)?,
            ));
        }
        // A slope defect at this scale: look again, anew, at half of it.
        if probes + PROBES_PER_ENSEMBLE > PROBE_CAP {
            return Ok(ResolutionOutcome::SlopeUnresolved(SlopeUnresolved {
                coarse,
                fine: None,
                probes,
            }));
        }
        let fine_ensemble = Ensemble::probe(0.5 * tau, cost_base, p_base, &mut probe, &mut probes)?;
        debug_assert!(probes <= PROBE_CAP);
        let fine = fine_ensemble.fit;
        if fine_ensemble.flat {
            // A flat ensemble never confirms a slope, nor explains one away.
            return Ok(ResolutionOutcome::SlopeUnresolved(SlopeUnresolved {
                coarse,
                fine: Some(fine),
                probes,
            }));
        }
        let joint = scaled_hypot(coarse.se_l, fine.se_l);
        if fine.slope_defect(p_base, floor)
            && (coarse.l / SIGNIFICANCE_Z - fine.l / SIGNIFICANCE_Z).abs() <= joint
        {
            let predicted = -2.0 * p_base;
            let measured = predicted + coarse.l;
            if !(predicted.is_finite() && measured.is_finite()) {
                return Err(ResolutionMeasurementError::FitOverflow { tau: coarse.tau });
            }
            return Ok(ResolutionOutcome::GradientMismatch(GradientMismatch {
                predicted,
                measured,
                standard_error: coarse.se_l,
                coarse,
                fine,
                probes,
            }));
        }
        let leak_se = coarse.se_l / LEAKAGE_SHRINK;
        let leak_joint = scaled_hypot(leak_se, fine.se_l);
        if !fine.slope_defect(p_base, floor)
            && (fine.l.abs() - coarse.l.abs() / LEAKAGE_SHRINK) / SIGNIFICANCE_Z <= leak_joint
        {
            return Ok(ResolutionOutcome::Measured(
                fine_ensemble.classify(p_base, floor, probes)?,
            ));
        }
        return Ok(ResolutionOutcome::SlopeUnresolved(SlopeUnresolved {
            coarse,
            fine: Some(fine),
            probes,
        }));
    }
}

/// The next scale of a flat run with `steps_left` growth steps left, this
/// one included: doubled when the Gauss-Newton step (\\(4\tau = 1\\)) stays
/// reachable from there at [`MAX_SCALE_GROWTH`] per remaining step, else
/// grown by that factor; never past \\(\tau = 1/4\\). The factors are powers
/// of two, so every scale but a clamped last one is exactly
/// \\(2^k\tau_0\\).
fn grow_scale(tau: f64, steps_left: usize) -> f64 {
    let mut reach = PROBES_PER_SIDE as f64 * 2.0 * tau;
    for _ in 1..steps_left {
        reach *= MAX_SCALE_GROWTH;
    }
    let factor = if reach >= 1.0 { 2.0 } else { MAX_SCALE_GROWTH };
    (factor * tau).min(1.0 / PROBES_PER_SIDE as f64)
}

/// One ensemble: whether it was flat, and its fit.
#[derive(Clone, Copy, Debug)]
struct Ensemble {
    flat: bool,
    fit: DefectFit,
}

impl Ensemble {
    /// Probe \\(t = j\tau\\), \\(j = \pm 1, \dots, \pm 4\\) (in the order
    /// \\(+1, -1, +2, -2, \dots\\)), form the defects and fit them.
    fn probe<E, F>(
        tau: f64,
        cost_base: f64,
        p_base: f64,
        probe: &mut F,
        probes: &mut usize,
    ) -> Result<Self, ResolutionMeasurementError<E>>
    where
        F: FnMut(f64) -> Result<f64, E>,
    {
        let flat_tolerance = FLAT_TOLERANCE_ULPS * f64::EPSILON * cost_base.abs();
        let mut u = [0.0_f64; PROBES_PER_ENSEMBLE];
        let mut d = [0.0_f64; PROBES_PER_ENSEMBLE];
        let mut flat = true;
        for k in 0..PROBES_PER_ENSEMBLE {
            let j = (k / 2 + 1) as f64;
            let side = if k % 2 == 0 { 1.0 } else { -1.0 };
            let t = side * j * tau;
            *probes += 1;
            let value =
                probe(t).map_err(|source| ResolutionMeasurementError::Probe { t, source })?;
            if !value.is_finite() {
                return Err(ResolutionMeasurementError::NonFiniteProbe { t, value });
            }
            let change = value - cost_base;
            // F(t) - m(t), with m(t) = F_B - t (2 - t) p_base.
            let defect = change + t * (2.0 - t) * p_base;
            if !(change.is_finite() && defect.is_finite()) {
                return Err(ResolutionMeasurementError::NonFiniteProbe { t, value });
            }
            flat &= change.abs() <= flat_tolerance;
            u[k] = side * j;
            d[k] = defect;
        }
        let fit =
            fit_defects(tau, &u, &d).ok_or(ResolutionMeasurementError::FitOverflow { tau })?;
        Ok(Self { flat, fit })
    }

    /// The regime this ensemble shows, given it is not a slope defect (a
    /// flat ensemble is classified only at the full step).
    fn classify<E>(
        &self,
        p_base: f64,
        floor: f64,
        probes: usize,
    ) -> Result<ResolutionMeasurement, ResolutionMeasurementError<E>> {
        let (regime, epsilon) = if self.flat {
            (ResolutionRegime::Flat, 0.5 * p_base)
        } else if self.fit.curvature_significant(floor) {
            let ratio = 1.0 + self.fit.q / p_base;
            if !ratio.is_finite() {
                return Err(ResolutionMeasurementError::FitOverflow { tau: self.fit.tau });
            }
            (
                ResolutionRegime::Curvature { ratio },
                (EPSILON_PER_SIGMA * self.fit.sigma).max(floor),
            )
        } else {
            (
                ResolutionRegime::Noise,
                (EPSILON_PER_SIGMA * self.fit.sigma).max(floor),
            )
        };
        if !epsilon.is_finite() {
            return Err(ResolutionMeasurementError::FitOverflow { tau: self.fit.tau });
        }
        Ok(ResolutionMeasurement {
            regime,
            epsilon,
            fit: self.fit,
            probes,
        })
    }
}

/// Ordinary least squares \\(d = c + l_u u + q_u u^2\\) over the symmetric
/// abscissae \\(u_j = \pm 1, \dots, \pm 4\\), by the closed form of the
/// module documentation, then rescaled to \\(t = u\tau\\).
///
/// Normalizes `d` by its peak magnitude before accumulating normal sums and
/// squaring residuals so large finite defects (e.g. \\(10^{160}\\)) never
/// overflow `rss` to infinity. Returns `None` if rescaling by \\(\tau\\) or
/// \\(\tau^2\\) overflows finite `f64`.
fn fit_defects(
    tau: f64,
    u: &[f64; PROBES_PER_ENSEMBLE],
    d: &[f64; PROBES_PER_ENSEMBLE],
) -> Option<DefectFit> {
    let d_scale = d.iter().map(|v| v.abs()).fold(0.0_f64, f64::max);
    if d_scale == 0.0 {
        return Some(DefectFit {
            tau,
            c: 0.0,
            l: 0.0,
            q: 0.0,
            sigma: 0.0,
            se_c: 0.0,
            se_l: 0.0,
            se_q: 0.0,
        });
    }
    let n = PROBES_PER_ENSEMBLE as f64;
    let (mut s2, mut s4) = (0.0_f64, 0.0_f64);
    let (mut sd, mut sud, mut su2d) = (0.0_f64, 0.0_f64, 0.0_f64);
    let mut ds = [0.0_f64; PROBES_PER_ENSEMBLE];
    for k in 0..PROBES_PER_ENSEMBLE {
        let uu = u[k] * u[k];
        let dk = d[k] / d_scale;
        ds[k] = dk;
        s2 += uu;
        s4 += uu * uu;
        sd += dk;
        sud += u[k] * dk;
        su2d += uu * dk;
    }
    // The odd sums vanish on the symmetric abscissae: the slope decouples
    // and (c, q) solve a 2 x 2 system with determinant n s4 - s2^2.
    let det = n * s4 - s2 * s2;
    let l_u_s = sud / s2;
    let c_s = (s4 * sd - s2 * su2d) / det;
    let q_u_s = (n * su2d - s2 * sd) / det;
    let mut rss_s = 0.0_f64;
    for k in 0..PROBES_PER_ENSEMBLE {
        let r = ds[k] - (c_s + l_u_s * u[k] + q_u_s * u[k] * u[k]);
        rss_s += r * r;
    }
    let sigma_s = (rss_s / RESIDUAL_DOF as f64).sqrt();
    let sigma = sigma_s * d_scale;
    let c = c_s * d_scale;
    let l = (l_u_s * d_scale) / tau;
    let q = (q_u_s * d_scale) / (tau * tau);
    let se_c = sigma * (s4 / det).sqrt();
    let se_l = sigma / (tau * s2.sqrt());
    let se_q = sigma / (tau * tau * (det / n).sqrt());
    if !(c.is_finite()
        && l.is_finite()
        && q.is_finite()
        && sigma.is_finite()
        && (EPSILON_PER_SIGMA * sigma).is_finite()
        && se_c.is_finite()
        && se_l.is_finite()
        && se_q.is_finite())
    {
        return None;
    }
    Some(DefectFit {
        tau,
        c,
        l,
        q,
        sigma,
        se_c,
        se_l,
        se_q,
    })
}

/// Seeded test noise shared by this module's tests and the solver's.
#[cfg(test)]
pub(crate) mod testing {
    /// SplitMix64 finalizer.
    pub(crate) fn splitmix(mut z: u64) -> u64 {
        z = z.wrapping_add(0x9e37_79b9_7f4a_7c15);
        z = (z ^ (z >> 30)).wrapping_mul(0xbf58_476d_1ce4_e5b9);
        z = (z ^ (z >> 27)).wrapping_mul(0x94d0_49bb_1331_11eb);
        z ^ (z >> 31)
    }

    /// A standard normal deviate that is a fixed function of `(seed, x)`:
    /// the same point always draws the same value, as a deterministic but
    /// irregular numerical error does.
    pub(crate) fn seeded_normal<const N: usize>(seed: u64, x: &[f64; N]) -> f64 {
        let mut h = splitmix(seed);
        for v in x {
            h = splitmix(h ^ v.to_bits());
        }
        let g = splitmix(h);
        let scale = 1.0 / (1u64 << 53) as f64;
        let u1 = ((h >> 11) as f64 + 1.0) * scale; // (0, 1]
        let u2 = (g >> 11) as f64 * scale; // [0, 1)
        (-2.0 * u1.ln()).sqrt() * (2.0 * std::f64::consts::PI * u2).cos()
    }
}

#[cfg(test)]
mod tests {
    use super::testing::seeded_normal;
    use super::*;
    use std::convert::Infallible;

    /// The model \\(m(t) = F_B - (2t - t^2)\,p\\) along the step.
    fn model(f_b: f64, p: f64, t: f64) -> f64 {
        f_b - (2.0 * t - t * t) * p
    }

    fn ok(v: f64) -> Result<f64, Infallible> {
        Ok(v)
    }

    fn measured(outcome: ResolutionOutcome) -> ResolutionMeasurement {
        match outcome {
            ResolutionOutcome::Measured(m) => m,
            other => panic!("expected a measurement, got {other:?}"),
        }
    }

    /// The closed-form fit and its standard errors equal a direct solve of
    /// the normal equations \\(X^\top X\beta = X^\top d\\) in \\(t\\) with
    /// \\(\mathrm{se}_k = \sigma\sqrt{[(X^\top X)^{-1}]_{kk}}\\), on arbitrary
    /// defects at several scales.
    #[test]
    fn fit_standard_errors_match_a_direct_solve() {
        for (seed, tau) in [(1u64, 0.25), (2, 0.07), (3, 1.3e-3), (4, 2.0e-6)] {
            let mut u = [0.0; PROBES_PER_ENSEMBLE];
            let mut d = [0.0; PROBES_PER_ENSEMBLE];
            for k in 0..PROBES_PER_ENSEMBLE {
                let j = (k / 2 + 1) as f64;
                u[k] = if k % 2 == 0 { j } else { -j };
                d[k] = 0.3 + 2.0 * u[k] - 0.7 * u[k] * u[k] + seeded_normal(seed, &[k as f64]);
            }
            let fit = fit_defects(tau, &u, &d).expect("normal test scale fits");

            // Direct: X rows (1, t, t^2), t = u tau.
            let mut xtx = [[0.0_f64; 3]; 3];
            let mut xtd = [0.0_f64; 3];
            for k in 0..PROBES_PER_ENSEMBLE {
                let t = u[k] * tau;
                let row = [1.0, t, t * t];
                for a in 0..3 {
                    xtd[a] += row[a] * d[k];
                    for b in 0..3 {
                        xtx[a][b] += row[a] * row[b];
                    }
                }
            }
            let m = xtx;
            let det = m[0][0] * (m[1][1] * m[2][2] - m[1][2] * m[2][1])
                - m[0][1] * (m[1][0] * m[2][2] - m[1][2] * m[2][0])
                + m[0][2] * (m[1][0] * m[2][1] - m[1][1] * m[2][0]);
            let mut inv = [[0.0_f64; 3]; 3];
            // The adjugate: inv[a][b] is the (b, a) cofactor over det.
            for (a, inv_row) in inv.iter_mut().enumerate() {
                for (b, slot) in inv_row.iter_mut().enumerate() {
                    let (r0, r1) = match b {
                        0 => (1, 2),
                        1 => (0, 2),
                        _ => (0, 1),
                    };
                    let (c0, c1) = match a {
                        0 => (1, 2),
                        1 => (0, 2),
                        _ => (0, 1),
                    };
                    let minor = m[r0][c0] * m[r1][c1] - m[r0][c1] * m[r1][c0];
                    let sign = if (a + b) % 2 == 0 { 1.0 } else { -1.0 };
                    *slot = sign * minor / det;
                }
            }
            let mut beta = [0.0_f64; 3];
            for a in 0..3 {
                for b in 0..3 {
                    beta[a] += inv[a][b] * xtd[b];
                }
            }
            let mut rss = 0.0;
            for k in 0..PROBES_PER_ENSEMBLE {
                let t = u[k] * tau;
                let r = d[k] - (beta[0] + beta[1] * t + beta[2] * t * t);
                rss += r * r;
            }
            let sigma = (rss / 5.0).sqrt();
            let close = |a: f64, b: f64, what: &str| {
                assert!(
                    (a - b).abs() <= 1e-7 * b.abs().max(1e-300),
                    "tau {tau}: {what}: closed form {a:e} vs direct {b:e}"
                );
            };
            close(fit.c, beta[0], "c");
            close(fit.l, beta[1], "l");
            close(fit.q, beta[2], "q");
            close(fit.sigma, sigma, "sigma");
            close(fit.se_c, sigma * inv[0][0].sqrt(), "se_c");
            close(fit.se_l, sigma * inv[1][1].sqrt(), "se_l");
            close(fit.se_q, sigma * inv[2][2].sqrt(), "se_q");
            // The documented closed forms.
            close(
                fit.se_l,
                sigma / (tau * 60f64.sqrt()),
                "se_l = sigma / (tau sqrt 60)",
            );
            close(
                fit.se_q,
                sigma / (tau * tau * 258f64.sqrt()),
                "se_q = sigma / (tau^2 sqrt 258)",
            );
        }
    }

    /// Each input that cannot be judged is refused by name; \\(P_T\\) up to
    /// four ulps above \\(p_{\text{base}}\\) is read as equal (first scale
    /// \\(1/4\\)), five are refused; a probe's error passes through with
    /// where it happened; a non-finite probe value is refused.
    #[test]
    fn r0_inputs_that_cannot_be_judged_are_refused_by_name() {
        type E = ResolutionMeasurementError<Infallible>;
        let flat = |_: f64| ok(1.0);
        for bad in [f64::NAN, f64::INFINITY, f64::NEG_INFINITY] {
            assert!(matches!(
                measure_resolution(bad, 1.0, 0.5, flat),
                Err(E::BaseCost { .. })
            ));
        }
        for bad in [f64::NAN, f64::INFINITY, -1.0, 0.0] {
            assert!(matches!(
                measure_resolution(1.0, bad, 0.5, flat),
                Err(E::BaseDecrease { .. })
            ));
            assert!(matches!(
                measure_resolution(1.0, 1.0, bad, flat),
                Err(E::TrialDecrease { .. })
            ));
        }
        let p_base = 3.0_f64;
        let above = |n: u64| f64::from_bits(p_base.to_bits() + n);
        let mut first_t = None;
        let first = measure_resolution(10.0, p_base, above(TRIAL_EXCESS_ULPS), |t| {
            first_t.get_or_insert(t);
            ok(model(10.0, p_base, t))
        });
        assert!(first.is_ok(), "{first:?}");
        assert_eq!(first_t, Some(0.25), "P_T read as p_base: tau_0 = 1/4");
        let tol_at_10 = trial_excess_tolerance(10.0, p_base);
        let over_tol = p_base + 2.0 * tol_at_10;
        match measure_resolution(10.0, p_base, over_tol, flat) {
            Err(E::TrialAboveBase { p_trial, p_base: b }) => {
                assert_eq!((p_trial, b), (over_tol, p_base))
            }
            other => panic!("{other:?}"),
        }
        // Subnormal p_base at zero cost: the ULP floor still accepts up to
        // TRIAL_EXCESS_ULPS and refuses beyond it.
        let sub_p = f64::from_bits(100);
        assert!(!trial_above_base(
            0.0,
            sub_p,
            f64::from_bits(100 + TRIAL_EXCESS_ULPS)
        ));
        assert!(trial_above_base(
            0.0,
            sub_p,
            f64::from_bits(100 + TRIAL_EXCESS_ULPS + 1)
        ));
        // Real-arc 67P Split C2 regression: near-converged p_base << F_B where
        // Cauchy-Schwarz rounding across ~6,000 smoother nodes perturbed P_T
        // above p_base by 1.83e-17 (on 3.00e-8) and 4.30e-16 (on 1.30e-4) at
        // base cost F_B ~ 2.5e3, while a genuine non-descent overshoot even at
        // tiny p_base = 1e-14 << eps_mach * F_B is still refused.
        for (p_b, p_t) in [
            (3.000370543461113e-8_f64, 3.000370545289869e-8_f64),
            (1.301153988123258e-4_f64, 1.301153988127561e-4_f64),
        ] {
            let mut t0 = None;
            let res = measure_resolution(2500.0, p_b, p_t, |t| {
                t0.get_or_insert(t);
                ok(model(2500.0, p_b, t))
            });
            assert!(
                res.is_ok(),
                "67P C2 rounding case ({p_b:e}, {p_t:e}): {res:?}"
            );
            assert_eq!(t0, Some(0.25));
            // A genuine 1e-6 relative non-descent bug at the same (F_B, p_base)
            // must still be caught.
            let buggy = p_b * (1.0 + 1e-6);
            assert!(
                matches!(
                    measure_resolution(2500.0, p_b, buggy, flat),
                    Err(E::TrialAboveBase { .. })
                ),
                "1e-6 non-descent overshoot must still refuse at p_base = {p_b:e}"
            );
        }
        assert!(
            matches!(
                measure_resolution(2500.0, 1e-14, 1.001e-14, flat),
                Err(E::TrialAboveBase { .. })
            ),
            "0.1% overshoot at p_base = 1e-14 << eps * F_B must still refuse"
        );
        #[derive(Debug, PartialEq)]
        struct ProbeFailure(&'static str);
        impl std::fmt::Display for ProbeFailure {
            fn fmt(&self, f: &mut std::fmt::Formatter<'_>) -> std::fmt::Result {
                write!(f, "{}", self.0)
            }
        }
        impl std::error::Error for ProbeFailure {}
        let mut calls = 0;
        let err = measure_resolution(10.0, 1.0, 0.5, |t| {
            calls += 1;
            if calls == 3 {
                Err(ProbeFailure("integrator gave up"))
            } else {
                Ok(model(10.0, 1.0, t))
            }
        })
        .unwrap_err();
        match &err {
            ResolutionMeasurementError::Probe { t, source } => {
                assert!(*t > 0.0, "the third probe is j = +2: t = {t}");
                assert_eq!(*source, ProbeFailure("integrator gave up"));
            }
            other => panic!("{other:?}"),
        }
        assert_eq!(
            std::error::Error::source(&err).map(|s| s.to_string()),
            Some("integrator gave up".to_string())
        );
        match measure_resolution(10.0, 1.0, 0.5, |t| {
            ok(if t < 0.0 { f64::NAN } else { 10.0 })
        }) {
            Err(E::NonFiniteProbe { t, value }) => assert!(t < 0.0 && value.is_nan()),
            other => panic!("{other:?}"),
        }
    }

    /// One R1 measurement: Gaussian noise of standard deviation `sigma_n` on
    /// an exactly quadratic cost (the model itself), base included.
    /// `None` when the outcome is not a measurement.
    fn r1_epsilon_ratio(seed: u64, sigma_n: f64) -> Option<(f64, ResolutionRegime)> {
        let (f0, p) = (10.0, 1.0);
        let noisy = |t: f64| f0 - (2.0 * t - t * t) * p + sigma_n * seeded_normal(seed, &[t]);
        let f_b = noisy(0.0);
        let out = measure_resolution(f_b, p, 0.5 * p, |t| ok(noisy(t))).unwrap();
        match out {
            ResolutionOutcome::Measured(m) => Some((m.epsilon / sigma_n, m.regime)),
            _ => None,
        }
    }

    /// R1: on an exactly quadratic cost with Gaussian noise
    /// \\(\sigma_n\\), \\(\varepsilon/\sigma_n \in [1.5, 7]\\) for at least
    /// 0.93 of 400 seeds. With five residual degrees of freedom
    /// \\(\varepsilon/\sigma_n = 4\sqrt{\chi^2_5/5}\\), inside the bracket
    /// with probability about 0.974.
    #[test]
    fn r1_gaussian_noise_is_recovered_within_the_bracket() {
        let sigma_n = 1e-6;
        let seeds = 400u64;
        let (mut inside, mut noise, mut other) = (0u64, 0u64, 0u64);
        let (mut lo, mut hi) = (f64::INFINITY, 0.0_f64);
        for seed in 0..seeds {
            match r1_epsilon_ratio(seed, sigma_n) {
                Some((ratio, regime)) => {
                    lo = lo.min(ratio);
                    hi = hi.max(ratio);
                    if (1.5..=7.0).contains(&ratio) {
                        inside += 1;
                    }
                    if regime == ResolutionRegime::Noise {
                        noise += 1;
                    }
                }
                None => other += 1,
            }
        }
        let fraction = inside as f64 / seeds as f64;
        assert!(
            fraction >= 0.93,
            "eps/sigma_n in [1.5, 7] for only {fraction:.4} of {seeds} seeds \
             (noise {noise}, other {other}, range [{lo:.3}, {hi:.3}])"
        );
    }

    /// One R2 measurement: curvature `ratio` times the model's along the
    /// step, the smooth part scaled by `scale` (the base cost, the model's
    /// decrease and the trial's), Gaussian noise `sigma_n` unscaled.
    fn r2_measure(ratio: f64, scale: f64, seed: u64, sigma_n: f64) -> ResolutionMeasurement {
        let (f0, p) = (scale, scale);
        let cost =
            |t: f64| f0 - 2.0 * t * p + ratio * t * t * p + sigma_n * seeded_normal(seed, &[t]);
        measured(measure_resolution(cost(0.0), p, 0.5 * p, |t| ok(cost(t))).unwrap())
    }

    /// R2: a cost whose curvature along the step is 2.5 times the model's
    /// reads `Curvature` with the ratio within 3 standard errors of 2.5, and
    /// \\(\varepsilon\\) does not change when the smooth cost is scaled
    /// (the curvature is fitted, not counted as noise).
    #[test]
    fn r2_a_curvature_defect_is_measured_and_not_counted_as_noise() {
        let sigma_n = 1e-4;
        let seed = 11;
        let m = r2_measure(2.5, 1.0, seed, sigma_n);
        let ResolutionRegime::Curvature { ratio } = m.regime else {
            panic!("{:?}", m.regime)
        };
        let se_ratio = m.fit.se_q / 1.0;
        assert!(
            (ratio - 2.5).abs() <= 3.0 * se_ratio,
            "ratio {ratio} vs 2.5, se {se_ratio:e}"
        );
        for scale in [1e-2, 1e3] {
            let s = r2_measure(2.5, scale, seed, sigma_n);
            assert!(
                matches!(s.regime, ResolutionRegime::Curvature { .. }),
                "{:?}",
                s.regime
            );
            assert!(
                (s.epsilon / m.epsilon - 1.0).abs() <= 1e-6,
                "scale {scale}: eps {:e} vs {:e}",
                s.epsilon,
                m.epsilon
            );
        }
        // Verify across seeds that most fits recover the ratio within 3 se.
        let within = (0..400u64)
            .filter(|&sd| {
                let m = r2_measure(2.5, 1.0, sd, sigma_n);
                matches!(m.regime, ResolutionRegime::Curvature { ratio } if (ratio - 2.5).abs() <= 3.0 * m.fit.se_q)
            })
            .count();
        assert!(within >= 360, "within 3 se for only {within} of 400 seeds");
    }

    /// R3: a wrong gradient (the cost's slope along the step half the
    /// model's, as from a Jacobian column scaled by 0.5) is a gradient
    /// mismatch carrying both slopes, never a resolution.
    #[test]
    fn r3_a_wrong_gradient_is_a_gradient_mismatch() {
        let (f0, p, sigma_n) = (10.0, 1.0, 1e-6);
        for seed in 0..20u64 {
            let cost = |t: f64| f0 - t * p + t * t * p + sigma_n * seeded_normal(seed, &[t]);
            let out = measure_resolution(cost(0.0), p, 0.5 * p, |t| ok(cost(t))).unwrap();
            let ResolutionOutcome::GradientMismatch(g) = out else {
                panic!("seed {seed}: {out:?}")
            };
            assert_eq!(g.predicted, -2.0 * p);
            assert!(
                (g.measured - (-p)).abs() <= 6.0 * g.standard_error,
                "seed {seed}: measured {} se {:e}",
                g.measured,
                g.standard_error
            );
            assert_eq!(g.probes, 2 * PROBES_PER_ENSEMBLE);
        }
    }

    /// A cubic term only is not a gradient mismatch; a regime is
    /// delivered. (Over the symmetric ensemble a cubic \\(k t^3\\) leaks
    /// \\(l = 11.8\,k\tau^2\\) into the slope with \\(z_l = 11.8/2.18 = 5.41\\)
    /// at every \\(\tau\\) and \\(k\\), below [`SIGNIFICANCE_Z`].)
    #[test]
    fn r4_a_cubic_term_alone_is_not_a_gradient_mismatch() {
        let (f0, p) = (10.0, 1.0);
        for k in [10.0, -3.0, 1e3] {
            let cost = |t: f64| model(f0, p, t) + k * t * t * t;
            let out = measure_resolution(f0, p, 0.5 * p, |t| ok(cost(t))).unwrap();
            let m = measured(out);
            let z = m.fit.l / m.fit.se_l;
            assert!((z.abs() - 5.41).abs() < 0.01, "z_l = {z}");
        }
    }

    /// The \\(\tau/2\\) confirmation, driven by a closure whose second
    /// ensemble differs from what the first implied: a slope defect at
    /// \\(\tau\\) that shrinks fourfold at \\(\tau/2\\) to below the
    /// material threshold is leakage and the fine fit is adopted; one that
    /// still carries a material slope defect at \\(\tau/2\\) or merely
    /// halves is unresolved. Neither is a gradient mismatch.
    #[test]
    fn r4b_the_half_scale_confirmation_decides_the_slope() {
        let (f0, p, sigma_n) = (10.0, 1.0, 1e-6);
        let run = |coarse_slope: f64, shrink: f64| {
            let mut calls = 0usize;
            let out =
                measure_resolution(f0, p, 0.5 * p, |t| {
                    calls += 1;
                    let slope = if calls <= PROBES_PER_ENSEMBLE {
                        coarse_slope
                    } else {
                        coarse_slope / shrink
                    };
                    ok(model(f0, p, t)
                        + slope * p * t
                        + sigma_n * seeded_normal(3, &[t, calls as f64]))
                })
                .unwrap();
            (out, calls)
        };
        // Coarse slope 0.6 p (> 0.2 p) shrinks 4x to 0.15 p (< 0.2 p): clean
        // leakage, fine fit adopted.
        let (out, calls) = run(0.6, 4.0);
        let m = measured(out);
        assert_eq!(calls, 2 * PROBES_PER_ENSEMBLE);
        assert_eq!(m.probes, calls);
        let first_tau = 0.5 / (4.0 * (1.0 + 0.5_f64.sqrt()));
        assert_eq!(m.fit.tau, 0.5 * first_tau, "the fine fit was adopted");

        // Coarse slope 1.0 p shrinks 4x to 0.25 p, which is STILL a material
        // slope defect (> 0.2 p): must stay SlopeUnresolved, never adopted.
        let (out, calls) = run(1.0, 4.0);
        assert_eq!(calls, 2 * PROBES_PER_ENSEMBLE);
        assert!(
            matches!(out, ResolutionOutcome::SlopeUnresolved(s) if s.fine.is_some()),
            "a fine ensemble that still carries a material slope defect must stay unresolved: \
             {out:?}"
        );

        // Coarse slope 1.0 p halves to 0.5 p: unresolved.
        let (out, _) = run(1.0, 2.0);
        assert!(
            matches!(out, ResolutionOutcome::SlopeUnresolved(s) if s.fine.is_some()),
            "{out:?}"
        );
    }

    /// One R5 measurement: a cost whose smooth part is the model, quantized
    /// to `quantum`, with the smooth base at `offset` quanta from the
    /// centre of its bin.
    fn r5_measure(offset: f64, quantum: f64, p_base: f64, p_trial: f64) -> ResolutionOutcome {
        let s0 = 1000.0 * quantum + offset * quantum;
        let cost = |t: f64| quantum * ((s0 - (2.0 * t - t * t) * p_base) / quantum).round();
        measure_resolution(cost(0.0), p_base, p_trial, |t| ok(cost(t))).unwrap()
    }

    /// R5: a cost quantized to \\(Q\\) gives \\(\varepsilon \in [Q/2, 4Q]\\)
    /// at every position of the base in its bin, with
    /// \\(p_{\text{base}} = 20Q\\) and \\(P_T = 0.4Q\\): near the bin's centre
    /// the first ensemble is flat and the scale grows until the quanta
    /// show.
    #[test]
    fn r5_a_quantized_cost_is_resolved_to_its_quantum() {
        let (q, p_base, p_trial) = (1.0, 20.0, 0.4);
        let offsets = 64;
        let (mut lo, mut hi) = (f64::INFINITY, 0.0_f64);
        let (mut doubled, mut outside) = (0usize, Vec::new());
        for i in 0..offsets {
            let offset = -0.5 + (i as f64 + 0.5) / offsets as f64;
            match r5_measure(offset, q, p_base, p_trial) {
                ResolutionOutcome::Measured(m) => {
                    lo = lo.min(m.epsilon);
                    hi = hi.max(m.epsilon);
                    if m.probes > PROBES_PER_ENSEMBLE {
                        doubled += 1;
                    }
                    if !(0.5 * q..=4.0 * q).contains(&m.epsilon) {
                        outside.push((offset, m.epsilon, m.regime));
                    }
                }
                other => outside.push((offset, f64::NAN, {
                    let _ = other;
                    ResolutionRegime::Noise
                })),
            }
        }
        assert!(doubled > 0, "no offset exercised the doubling");
        assert!(
            outside.is_empty(),
            "eps outside [Q/2, 4Q] (range [{lo:.3}, {hi:.3}]): {outside:?}"
        );
    }

    /// The cap: the worst case (three flat ensembles, then a slope at the
    /// fourth) asks for exactly [`PROBE_CAP`] = 32 probes, and a counting
    /// closure never sees more; the slope's \\(\tau/2\\) ensemble does not
    /// fit, so the slope is unresolved. The cost is \\(F_B - t/16\\) at
    /// \\(F_B = 2^{40}\\), where four ulps of \\(F_B\\) (\\(2^{-10}\\)) hide the
    /// change out to \\(|t| \approx 0.0156\\): flat at the three scales
    /// \\(\tau_0 \approx 1.25 \times 10^{-4}\\), \\(4\tau_0\\), \\(16\tau_0\\),
    /// not at \\(64\tau_0\\).
    #[test]
    fn the_probe_cap_is_never_exceeded() {
        let (f_b, p, p_trial) = (2f64.powi(40), 1.0, 1e-3);
        let mut calls = 0usize;
        let out = measure_resolution(f_b, p, p_trial, |t| {
            calls += 1;
            ok(f_b - t / 16.0)
        })
        .unwrap();
        assert_eq!(out.probes(), calls);
        assert!(calls <= PROBE_CAP, "{calls} probe calls");
        let ResolutionOutcome::SlopeUnresolved(s) = out else {
            panic!("{out:?}")
        };
        assert_eq!(calls, PROBE_CAP, "the worst case reaches the cap");
        assert_eq!(s.fine, None, "no room for the tau/2 ensemble");
        let first_tau = 1e-3 / (4.0 * (1.0 + 0.999_f64.sqrt()));
        assert_eq!(s.coarse.tau, 64.0 * first_tau);
    }

    /// Flat is declared only with the outermost probe at the step: a cost
    /// that does not move, at \\(P_T = 0.05\,p_{\text{base}}\\), grows its
    /// scale fourfold three times and ends `Flat` at \\(\tau = 1/4\\) with
    /// [`PROBE_CAP`] probes; at \\(P_T = 0.4\,p_{\text{base}}\\) it doubles
    /// there.
    #[test]
    fn flat_is_declared_only_at_the_full_step() {
        let (f_b, p) = (10.0, 1.0);
        for (p_trial, probes) in [
            (0.05, PROBE_CAP),
            (0.4, PROBE_CAP),
            (1.0, PROBES_PER_ENSEMBLE),
        ] {
            let out = measure_resolution(f_b, p, p_trial, |_| ok(f_b)).unwrap();
            let m = measured(out);
            assert_eq!(m.regime, ResolutionRegime::Flat, "P_T {p_trial}");
            assert_eq!(
                m.fit.tau, 0.25,
                "P_T {p_trial}: the outermost probe at the step"
            );
            assert_eq!(m.epsilon, 0.5 * p);
            assert_eq!(m.probes, probes, "P_T {p_trial}");
        }
    }

    /// The shape ratio \\(|l|\tau/(4\sigma)\\) and \\(z_l\\) of structured
    /// defects over one ensemble, from the fit itself: a cubic, an odd kink
    /// \\(t|t|\\), and a single jump between neighbouring probes (the largest
    /// ratio over the seven positions). Each is below 1, so the shape test
    /// rejects it at any amplitude and scale.
    #[test]
    fn structured_defects_fail_the_shape_test() {
        let tau = 0.05;
        let u: [f64; PROBES_PER_ENSEMBLE] = [1.0, -1.0, 2.0, -2.0, 3.0, -3.0, 4.0, -4.0];
        let ratio = |defect: &dyn Fn(f64) -> f64| {
            let d = u.map(|v| defect(v * tau));
            let fit = fit_defects(tau, &u, &d).expect("normal test scale fits");
            (
                fit.l.abs() * fit.tau / (EPSILON_PER_SIGMA * fit.sigma),
                fit.l / fit.se_l,
            )
        };
        let (cubic, _z_cubic) = ratio(&|t| 7.0 * t * t * t);
        let (kink, _z_kink) = ratio(&|t| 7.0 * t * t.abs());
        let mut jump = 0.0_f64;
        for edge in [-3.5, -2.5, -1.5, 0.0, 1.5, 2.5, 3.5] {
            let (r, _z) = ratio(&|t| if t > edge * tau { 7.0 } else { 0.0 });
            if r > jump {
                jump = r;
            }
        }
        assert!(cubic < 1.0 && kink < 1.0 && jump < 1.0);
    }

    /// An odd kink \\(k\,t|t|\\) on the model is not a gradient mismatch. Its
    /// slope projection \\(l = (10/3)\,k\tau\\) is significant at every scale
    /// (\\(z_l = 8.98\\)), material here, and persists at \\(\tau/2\\) within
    /// \\(z^\ast\\): only the shape test (ratio 0.29) rejects it.
    #[test]
    fn odd_kink_is_not_a_gradient_mismatch() {
        let (f0, p) = (10.0, 1.0);
        for k in [3.0, 10.0, 30.0] {
            let cost = |t: f64| model(f0, p, t) + k * t * t.abs();
            let out = measure_resolution(f0, p, 0.4 * p, |t| ok(cost(t))).unwrap();
            let m = measured(out);
            let z = m.fit.l / m.fit.se_l;
            assert!(z.abs() > SIGNIFICANCE_Z, "z_l = {z}");
            assert!(
                m.fit.l.abs() > SLOPE_DEFECT_REL * 2.0 * p,
                "l = {}",
                m.fit.l
            );
        }
    }

    /// A wrong gradient is found once the probes resolve the slope it adds,
    /// and not before: the cost \\(Q\,\mathrm{round}((s_0 - 2s\,p\,t +
    /// p\,t^2)/Q)\\), a gradient scaled by \\(s\\) (\\(\delta = 1 - s\\)),
    /// with \\(p_{\text{base}} = 1000Q\\) and \\(\varepsilon = Q\\), at
    /// 16 positions of the base in its bin. At \\(P_T = 40\varepsilon/\delta\\)
    /// it is a mismatch whose measured slope is within 3 se of the cost's;
    /// at \\(P_T = 2\varepsilon\\) and at \\(P_T = 2\varepsilon/\delta\\) it is
    /// none.
    #[test]
    fn wrong_gradient_is_found() {
        let (q, p) = (1.0, 1000.0);
        let eps = q;
        let offsets = 16;
        for scale in [0.5, 0.85] {
            let delta = 1.0 - scale;
            let run = |p_trial: f64, offset: f64| {
                let s0 = 1e5 * q + offset * q;
                let cost = |t: f64| q * ((s0 - scale * 2.0 * p * t + p * t * t) / q).round();
                measure_resolution(cost(0.0), p, p_trial, |t| ok(cost(t))).unwrap()
            };
            let truth = -2.0 * scale * p;
            let (mut missed, mut zs, mut faint) = (Vec::new(), Vec::new(), Vec::new());
            for i in 0..offsets {
                let offset = -0.5 + (i as f64 + 0.5) / offsets as f64;
                match run(40.0 * eps / delta, offset) {
                    ResolutionOutcome::GradientMismatch(g) => {
                        zs.push((offset, (g.measured - truth) / g.standard_error));
                    }
                    other => missed.push((offset, other)),
                }
                for p_trial in [2.0 * eps, 2.0 * eps / delta] {
                    let out = run(p_trial, offset);
                    if matches!(out, ResolutionOutcome::GradientMismatch(_)) {
                        faint.push((p_trial, offset, out));
                    }
                }
            }
            let over = zs.iter().filter(|(_, z)| z.abs() > 3.0).count();
            assert!(missed.is_empty(), "scale {scale}: {missed:?}");
            assert_eq!(over, 0, "scale {scale}: {zs:?}");
            assert!(faint.is_empty(), "scale {scale}: {faint:?}");
        }
    }

    /// A cost whose gradient is exact, quantized to \\(Q\\), is never a
    /// gradient mismatch across 64 positions of the base in its bin,
    /// \\(p_{\text{base}}/Q \in \{0.5, 2, 8, 20\}\\) and
    /// \\(P_T/p_{\text{base}} \in \{1, 0.4, 0.05\}\\).
    #[test]
    fn quantized_cost_grid_is_never_a_gradient_mismatch() {
        let q = 1.0;
        let offsets = 64;
        let mut mismatches = Vec::new();
        for p_over_q in [0.5, 2.0, 8.0, 20.0] {
            let p_base = p_over_q * q;
            for pt_over_p in [1.0, 0.4, 0.05] {
                let p_trial = pt_over_p * p_base;
                for i in 0..offsets {
                    let offset = -0.5 + (i as f64 + 0.5) / offsets as f64;
                    let s0 = 1000.0 * q + offset * q;
                    let cost = |t: f64| q * ((s0 - (2.0 * t - t * t) * p_base) / q).round();
                    let f_b = cost(0.0);
                    let out = measure_resolution(f_b, p_base, p_trial, |t| ok(cost(t))).unwrap();
                    if let ResolutionOutcome::GradientMismatch(g) = out {
                        mismatches.push((p_over_q, pt_over_p, offset, g.measured));
                    }
                }
            }
        }
        assert!(mismatches.is_empty(), "{mismatches:?}");
    }

    /// A flat run that stops short of the Gauss-Newton step certifies no
    /// noise floor: the quantized model at \\(p_{\text{base}} = 20Q\\),
    /// \\(P_T = 0.05Q\\) across 64 offsets, and a constant cost at
    /// \\(P_T = 10^{-3} p_{\text{base}}\\).
    #[test]
    fn a_flat_run_short_of_the_step_is_no_noise_floor() {
        use crate::optimization::lm::{CostResolution, ResolutionVerdict, resolution_verdict};
        let b = crate::optimization::lm::LMConfig::default().min_relative_decrease;
        let floor_of = |out: &ResolutionOutcome, p_base: f64, p_trial: f64| match out {
            ResolutionOutcome::Measured(m) => resolution_verdict(
                p_base,
                p_trial,
                b,
                &CostResolution {
                    epsilon: m.epsilon,
                    s_e: 0.0,
                },
            )
            .unwrap(),
            _ => ResolutionVerdict::Resolvable,
        };
        let (q, p_base, p_trial) = (1.0, 20.0, 0.05);
        let offsets = 64;
        for i in 0..offsets {
            let offset = -0.5 + (i as f64 + 0.5) / offsets as f64;
            let s0 = 1000.0 * q + offset * q;
            let cost = |t: f64| q * ((s0 - (2.0 * t - t * t) * p_base) / q).round();
            let out = measure_resolution(cost(0.0), p_base, p_trial, |t| ok(cost(t))).unwrap();
            let verdict = floor_of(&out, p_base, p_trial);
            assert!(
                !matches!(verdict, ResolutionVerdict::NoiseFloor { .. }),
                "offset {offset}: {out:?}"
            );
        }

        let (f_b, p_base, p_trial) = (10.0, 1.0, 1e-3);
        let out = measure_resolution(f_b, p_base, p_trial, |_| ok(f_b)).unwrap();
        let ResolutionOutcome::FlatShortOfStep(short) = out else {
            panic!("{out:?}")
        };
        assert!(short.reach < 1.0, "reach {}", short.reach);
        assert_eq!(short.probes, PROBE_CAP);
        assert_eq!(
            floor_of(&out, p_base, p_trial),
            ResolutionVerdict::Resolvable
        );
    }

    /// An exact quadratic whose quadratic term \\(16\tau^2 p_{\text{base}}\\)
    /// is swallowed by `f64` rounding of `cost_base` (while the linear term
    /// moves the cost past the flat tolerance) must never register as
    /// `Curvature { ratio: 0.0 }` or report `epsilon = 0.0`.
    #[test]
    fn ulp_swallowed_quadratic_is_never_zero_curvature_or_zero_epsilon() {
        let f_b = 2.0_f64.powi(58);
        let p_base = 16384.0;
        // Target tau = 2^-8 => ratio = 8 * tau * (1 - 2 * tau).
        let tau_target = 2.0_f64.powi(-8);
        let ratio = 8.0 * tau_target * (1.0 - 2.0 * tau_target);
        let p_trial = ratio * p_base;
        let out = measure_resolution(f_b, p_base, p_trial, |t| ok(model(f_b, p_base, t))).unwrap();
        let m = measured(out);
        let floor = FLAT_TOLERANCE_ULPS * f64::EPSILON * f_b.abs();
        assert_eq!(
            m.regime,
            ResolutionRegime::Noise,
            "ULP-swallowed quadratic must not fire Curvature: {m:?}"
        );
        assert!(
            m.epsilon >= floor,
            "epsilon {:e} must be floored at the base ULP floor {:e}",
            m.epsilon,
            floor
        );
    }

    /// Extreme underflow in `p_trial / p_base` never calls `probe(0.0)` and
    /// never produces non-finite coefficients; large finite probe costs never
    /// overflow `rss` into `epsilon = inf` or `NaN`.
    #[test]
    fn extreme_scale_underflow_and_overflow_never_call_zero_or_emit_non_finite() {
        for (p_base, p_trial) in [(1e200_f64, 1e-200_f64), (1.0, 1e-160)] {
            let mut called_zero = false;
            let res = measure_resolution(10.0, p_base, p_trial, |t| {
                if t == 0.0 {
                    called_zero = true;
                }
                ok(10.0)
            });
            assert!(!called_zero, "probe(0.0) must never be called");
            assert!(
                matches!(res, Err(ResolutionMeasurementError::ScaleUnderflow { .. })),
                "({p_base:e}, {p_trial:e}) must refuse via ScaleUnderflow, got {res:?}"
            );
            let msg = res.unwrap_err().to_string();
            assert!(msg.contains("underflows"), "{msg}");
        }

        // Large finite probe values (~1e160) whose unnormalized squares would
        // overflow f64::MAX must still produce a finite measurement (no NaN/inf).
        let mut idx = 0usize;
        let out = measure_resolution(10.0, 1.0, 0.5, |t| {
            idx += 1;
            let sign = if idx.is_multiple_of(3) { 1.0 } else { -1.0 };
            ok(model(10.0, 1.0, t) + sign * 1e160)
        })
        .unwrap();
        match out {
            ResolutionOutcome::Measured(m) => {
                assert!(m.epsilon.is_finite() && m.epsilon > 0.0, "{m:?}");
                assert!(m.fit.sigma.is_finite() && m.fit.q.is_finite(), "{m:?}");
            }
            ResolutionOutcome::SlopeUnresolved(s) => {
                assert!(s.coarse.sigma.is_finite(), "{s:?}");
            }
            other => panic!("unexpected outcome on 1e160 noise: {other:?}"),
        }

        // Probe value whose difference from cost_base overflows f64::MAX is
        // refused cleanly as NonFiniteProbe.
        let res = measure_resolution(-f64::MAX / 2.0, 1.0, 0.5, |_| ok(f64::MAX));
        assert!(
            matches!(res, Err(ResolutionMeasurementError::NonFiniteProbe { .. })),
            "overflowing change must be refused as NonFiniteProbe, got {res:?}"
        );
    }

    /// When the coarse ensemble shows a slope defect and the half-scale
    /// confirmation ensemble is flat, the slope is left unresolved rather
    /// than confirmed or adopted.
    #[test]
    fn flat_fine_ensemble_leaves_slope_unresolved() {
        let (f0, p) = (10.0, 1.0);
        let mut calls = 0usize;
        let out = measure_resolution(f0, p, 0.5 * p, |t| {
            calls += 1;
            if calls <= PROBES_PER_ENSEMBLE {
                ok(model(f0, p, t) + 1.0 * p * t + 1e-6 * seeded_normal(9, &[t]))
            } else {
                ok(f0)
            }
        })
        .unwrap();
        assert_eq!(calls, 2 * PROBES_PER_ENSEMBLE);
        assert!(
            matches!(out, ResolutionOutcome::SlopeUnresolved(s) if s.fine.is_some()),
            "flat fine ensemble must yield SlopeUnresolved with fine fit: {out:?}"
        );
    }

    /// Overflow in `q = q_u / tau^2` or `se_q` when `tau` is tiny and defects
    /// are non-zero is refused cleanly via `FitOverflow` instead of emitting
    /// `inf` inside `DefectFit`.
    #[test]
    fn extreme_tiny_tau_with_large_defect_returns_fit_overflow() {
        let res = measure_resolution(10.0, 1e10, 1e-140, |t| {
            ok(model(10.0, 1e10, t) + if t > 0.0 { 1e8 } else { -1e8 })
        });
        assert!(
            matches!(res, Err(ResolutionMeasurementError::FitOverflow { .. })),
            "overflowing defect fit must return FitOverflow, got {res:?}"
        );
        let msg = res.unwrap_err().to_string();
        assert!(msg.contains("overflowed"), "{msg}");
    }

    /// Extreme base cost (`1e250`) at small `tau` (`1e-36`) with real finite
    /// curvature (`q = 1e307`) must still classify `Curvature` without
    /// overflowing `se_q_floor * SIGNIFICANCE_Z`.
    #[test]
    fn extreme_scale_curvature_does_not_overflow_se_q_floor() {
        let f_b = 1e250_f64;
        let p_base = 1e250_f64;
        let tau_target = 1e-36_f64;
        let p_trial = 8.0 * tau_target * p_base;
        let q_true = 1e307_f64;
        let out = measure_resolution(f_b, p_base, p_trial, |t| {
            ok(model(f_b, p_base, t) + q_true * t * t)
        })
        .unwrap();
        let m = measured(out);
        assert!(
            matches!(m.regime, ResolutionRegime::Curvature { ratio } if ratio.is_finite()),
            "real finite curvature at extreme scale must classify Curvature: {m:?}"
        );
    }

    /// Large finite `se_l` (`~1e169`) whose naive square overflows `f64::MAX`
    /// must not collapse `joint` to `+inf` and fabricate a `GradientMismatch`
    /// when coarse and fine slopes strongly disagree.
    #[test]
    fn large_se_l_uses_scaled_hypot_and_avoids_false_gradient_mismatch() {
        let f_b = 1e180_f64;
        let p_base = 1e180_f64;
        let p_trial = 0.5 * p_base;
        let mut calls = 0usize;
        let out = measure_resolution(f_b, p_base, p_trial, |t| {
            calls += 1;
            let slope = if calls <= PROBES_PER_ENSEMBLE {
                10.0 * p_base
            } else {
                -10.0 * p_base
            };
            // Noise ~ 1e169 gives se_l ~ 1e169 whose square > f64::MAX while
            // coarse and fine slopes differ by 20 * 1e180 >> 6.869 * 1e169.
            let noise = 1e169 * seeded_normal(7, &[t, calls as f64]);
            ok(model(f_b, p_base, t) + slope * t + noise)
        })
        .unwrap();
        assert!(
            matches!(out, ResolutionOutcome::SlopeUnresolved(_)),
            "disagreeing slopes with se_l ~ 1e169 must be SlopeUnresolved, not GradientMismatch: {out:?}"
        );
    }
}
