//! Extended Kalman filter for a vehicle with a constant turn rate and velocity
//! (CTRV) motion model, observed by a radar measuring range, bearing and range rate.

use nalgebra::{SMatrix, SVector};

/// State: [px, py, v, yaw, yaw_rate] in m, m, m/s, rad, rad/s.
pub type State = SVector<f64, 5>;
/// Measurement: [range, bearing, range_rate] in m, rad, m/s.
pub type Meas = SVector<f64, 3>;
pub type Cov = SMatrix<f64, 5, 5>;

/// CTRV motion over a time step `dt`.
pub fn motion(x: &State, dt: f64) -> State {
    let (px, py, v, yaw, w) = (x[0], x[1], x[2], x[3], x[4]);
    if w.abs() > 1e-6 {
        State::new(
            px + v / w * ((yaw + w * dt).sin() - yaw.sin()),
            py + v / w * (yaw.cos() - (yaw + w * dt).cos()),
            v,
            yaw + w * dt,
            w,
        )
    } else {
        State::new(px + v * yaw.cos() * dt, py + v * yaw.sin() * dt, v, yaw, w)
    }
}

/// Radar measurement of a state.
pub fn measure(x: &State) -> Meas {
    let (px, py, v, yaw) = (x[0], x[1], x[2], x[3]);
    let rho = (px * px + py * py).sqrt();
    let phi = py.atan2(px);
    let rho_dot = (px * yaw.cos() * v + py * yaw.sin() * v) / rho;
    Meas::new(rho, phi, rho_dot)
}

/// Jacobian of [`motion`] with respect to the state.
pub fn motion_jacobian(x: &State, dt: f64) -> Cov {
    todo!()
}

/// Jacobian of [`measure`] with respect to the state.
pub fn measurement_jacobian(x: &State) -> SMatrix<f64, 3, 5> {
    todo!()
}

pub struct Ekf {
    pub x: State,
    pub p: Cov,
    pub q: Cov,
    pub r: SMatrix<f64, 3, 3>,
}

impl Ekf {
    pub fn predict(&mut self, dt: f64) {
        let f = motion_jacobian(&self.x, dt);
        self.x = motion(&self.x, dt);
        self.p = f * self.p * f.transpose() + self.q;
    }

    pub fn update(&mut self, z: &Meas) {
        let h = measurement_jacobian(&self.x);
        let mut y = z - measure(&self.x);
        y[1] = (y[1] + std::f64::consts::PI).rem_euclid(2.0 * std::f64::consts::PI)
            - std::f64::consts::PI;
        let s = h * self.p * h.transpose() + self.r;
        let k = self.p * h.transpose() * s.try_inverse().expect("innovation covariance is singular");
        self.x += k * y;
        self.p = (Cov::identity() - k * h) * self.p;
    }
}
