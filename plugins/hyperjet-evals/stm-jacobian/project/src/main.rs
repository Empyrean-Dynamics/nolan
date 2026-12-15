//! Propagates a low Earth orbit under two-body gravity plus the J2 oblateness term.

/// Earth's gravitational parameter, km^3/s^2.
const MU: f64 = 398_600.4418;
/// Earth's J2 coefficient.
const J2: f64 = 1.082_626_68e-3;
/// Earth's equatorial radius, km.
const R_EQ: f64 = 6378.137;

/// Time derivative of the state [x, y, z, vx, vy, vz] (km, km/s).
pub fn deriv(state: &[f64; 6]) -> [f64; 6] {
    let [x, y, z, vx, vy, vz] = *state;
    let r2 = x * x + y * y + z * z;
    let r = r2.sqrt();
    let r3 = r2 * r;
    let k = 1.5 * J2 * MU * R_EQ * R_EQ / (r2 * r3);
    let zr2 = 5.0 * z * z / r2;
    let ax = -MU * x / r3 + k * x * (zr2 - 1.0);
    let ay = -MU * y / r3 + k * y * (zr2 - 1.0);
    let az = -MU * z / r3 + k * z * (zr2 - 3.0);
    [vx, vy, vz, ax, ay, az]
}

fn axpy(a: &[f64; 6], s: f64, b: &[f64; 6]) -> [f64; 6] {
    std::array::from_fn(|i| a[i] + s * b[i])
}

/// One classical Runge-Kutta step.
fn rk4_step(state: &[f64; 6], dt: f64) -> [f64; 6] {
    let k1 = deriv(state);
    let k2 = deriv(&axpy(state, 0.5 * dt, &k1));
    let k3 = deriv(&axpy(state, 0.5 * dt, &k2));
    let k4 = deriv(&axpy(state, dt, &k3));
    std::array::from_fn(|i| state[i] + dt / 6.0 * (k1[i] + 2.0 * k2[i] + 2.0 * k3[i] + k4[i]))
}

fn main() {
    // A 700 km circular orbit at 98 degrees inclination.
    let r0 = R_EQ + 700.0;
    let v0 = (MU / r0).sqrt();
    let inc = 98.0_f64.to_radians();
    let mut state = [r0, 0.0, 0.0, 0.0, v0 * inc.cos(), v0 * inc.sin()];
    let period = 2.0 * std::f64::consts::PI * (r0.powi(3) / MU).sqrt();
    let steps = 1000;
    let dt = period / steps as f64;
    for _ in 0..steps {
        state = rk4_step(&state, dt);
    }
    println!("state after one period: {state:?}");
}
