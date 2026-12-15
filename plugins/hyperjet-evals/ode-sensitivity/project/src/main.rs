//! Lotka-Volterra predator-prey model integrated with fixed-step RK4.

/// Model parameters.
#[derive(Clone, Copy, Debug)]
pub struct Params {
    /// Prey growth rate.
    pub alpha: f64,
    /// Predation rate.
    pub beta: f64,
    /// Predator growth per prey eaten.
    pub delta: f64,
    /// Predator death rate.
    pub gamma: f64,
}

/// Right-hand side: state = [prey, predators].
fn rhs(s: [f64; 2], p: &Params) -> [f64; 2] {
    let [x, y] = s;
    [p.alpha * x - p.beta * x * y, p.delta * x * y - p.gamma * y]
}

/// Integrates from `s0` over `t_end` with `steps` RK4 steps and returns the final state.
pub fn integrate(s0: [f64; 2], p: &Params, t_end: f64, steps: usize) -> [f64; 2] {
    let dt = t_end / steps as f64;
    let mut s = s0;
    for _ in 0..steps {
        let k1 = rhs(s, p);
        let k2 = rhs([s[0] + 0.5 * dt * k1[0], s[1] + 0.5 * dt * k1[1]], p);
        let k3 = rhs([s[0] + 0.5 * dt * k2[0], s[1] + 0.5 * dt * k2[1]], p);
        let k4 = rhs([s[0] + dt * k3[0], s[1] + dt * k3[1]], p);
        for i in 0..2 {
            s[i] += dt / 6.0 * (k1[i] + 2.0 * k2[i] + 2.0 * k3[i] + k4[i]);
        }
    }
    s
}

fn main() {
    let p = Params {
        alpha: 1.1,
        beta: 0.4,
        delta: 0.1,
        gamma: 0.4,
    };
    let s = integrate([10.0, 5.0], &p, 20.0, 2000);
    println!("final state at t = 20: prey = {:.6}, predators = {:.6}", s[0], s[1]);
}
