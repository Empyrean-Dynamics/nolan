mod ekf;

use ekf::{measure, motion, Cov, Ekf, State};
use nalgebra::Matrix3;

fn main() {
    let dt = 0.1;
    let mut truth = State::new(20.0, 5.0, 8.0, 0.3, 0.15);
    let mut filter = Ekf {
        x: State::new(19.0, 6.0, 7.0, 0.25, 0.1),
        p: Cov::identity(),
        q: Cov::from_diagonal(&State::new(0.01, 0.01, 0.1, 0.001, 0.01)),
        r: Matrix3::from_diagonal(&nalgebra::Vector3::new(0.09, 0.0009, 0.09)),
    };
    for step in 0..100 {
        truth = motion(&truth, dt);
        filter.predict(dt);
        filter.update(&measure(&truth));
        if step % 20 == 0 {
            let err = (filter.x - truth).norm();
            println!("step {step}: state error = {err:.4}");
        }
    }
}
