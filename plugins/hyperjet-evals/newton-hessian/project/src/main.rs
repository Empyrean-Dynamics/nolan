//! Fits a sum of three damped sinusoids to a sampled signal.

const N_PARAMS: usize = 9;

/// The model: parameters are (amplitude, damping, angular frequency) for each of three modes.
fn model(p: &[f64; N_PARAMS], t: f64) -> f64 {
    let mut y = 0.0;
    for k in 0..3 {
        let (a, d, w) = (p[3 * k], p[3 * k + 1], p[3 * k + 2]);
        y += a * (-d * t).exp() * (w * t).sin();
    }
    y
}

/// Half the sum of squared residuals.
fn cost(p: &[f64; N_PARAMS], ts: &[f64], ys: &[f64]) -> f64 {
    ts.iter()
        .zip(ys)
        .map(|(&t, &y)| {
            let r = model(p, t) - y;
            0.5 * r * r
        })
        .sum()
}

/// Central finite-difference gradient of the cost.
fn numerical_gradient(p: &[f64; N_PARAMS], ts: &[f64], ys: &[f64]) -> [f64; N_PARAMS] {
    let h = 1e-6;
    std::array::from_fn(|i| {
        let mut up = *p;
        let mut down = *p;
        up[i] += h;
        down[i] -= h;
        (cost(&up, ts, ys) - cost(&down, ts, ys)) / (2.0 * h)
    })
}

fn main() {
    let truth = [1.0, 0.3, 2.0, 0.5, 0.1, 5.0, 0.25, 0.05, 11.0];
    let ts: Vec<f64> = (0..400).map(|i| i as f64 * 0.025).collect();
    let ys: Vec<f64> = ts.iter().map(|&t| model(&truth, t)).collect();

    let mut p = [0.9, 0.25, 2.1, 0.55, 0.12, 4.9, 0.2, 0.06, 11.1];
    let step = 1e-3;
    for iter in 0..5000 {
        let g = numerical_gradient(&p, &ts, &ys);
        for (pi, gi) in p.iter_mut().zip(g) {
            *pi -= step * gi;
        }
        if iter % 500 == 0 {
            println!("iter {iter}: cost = {:.6e}", cost(&p, &ts, &ys));
        }
    }
    println!("fitted parameters: {p:?}");
}
