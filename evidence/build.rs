//! Facts about the build that the binary cannot see for itself: the profile
//! directory it was built into, the compiler, and the pinned crate versions.

use std::path::Path;
use std::process::Command;

fn main() {
    println!("cargo:rerun-if-changed=Cargo.lock");
    println!("cargo:rerun-if-changed=build.rs");

    // Cargo tells a build script only the profile that a custom one inherits
    // from. Its name is the directory above `build` in OUT_DIR, which is
    // <profile>/build/<package>-<hash>/out, and <profile>/build/<package>/<hash>/out
    // since the layout changed between cargo 1.93 and 1.100.
    let out = std::env::var("OUT_DIR").expect("OUT_DIR");
    let profile = Path::new(&out)
        .ancestors()
        .find(|p| p.file_name().is_some_and(|n| n == "build"))
        .and_then(|build| build.parent())
        .and_then(|p| p.file_name())
        .and_then(|s| s.to_str())
        .expect("a profile directory above build/ in OUT_DIR");
    println!("cargo:rustc-env=EVIDENCE_PROFILE={profile}");

    let rustc = std::env::var("RUSTC").unwrap_or_else(|_| "rustc".into());
    let v = Command::new(rustc).arg("-V").output().expect("rustc -V");
    let v = String::from_utf8_lossy(&v.stdout);
    let v = v.split_whitespace().nth(1).unwrap_or("unknown");
    println!("cargo:rustc-env=EVIDENCE_RUSTC={v}");

    println!(
        "cargo:rustc-env=EVIDENCE_RUSTFLAGS={}",
        std::env::var("CARGO_ENCODED_RUSTFLAGS")
            .unwrap_or_default()
            .replace('\x1f', " ")
    );

    let lock = std::fs::read_to_string("Cargo.lock").expect("Cargo.lock is committed");
    for (name, var) in [
        ("num-dual", "EVIDENCE_NUM_DUAL"),
        ("hyperdual", "EVIDENCE_HYPERDUAL"),
    ] {
        let key = format!("name = \"{name}\"\nversion = \"");
        let at = lock
            .find(&key)
            .unwrap_or_else(|| panic!("{name} in Cargo.lock"))
            + key.len();
        let version = &lock[at..at + lock[at..].find('"').unwrap()];
        println!("cargo:rustc-env={var}={version}");
    }
}
