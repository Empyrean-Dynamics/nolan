include!("version_stamp.rs");

/// Hand the library the version it reports (`hyperjet::version()`).
///
/// The decision is `build_stamp`'s, in `version_stamp.rs`, where the tests
/// reach it. This script reads the environment, prints what it returns, and
/// stops the build on its errors.
fn main() {
    println!("cargo:rerun-if-env-changed={COMMIT_VARIABLE}");

    let manifest_version =
        std::env::var("CARGO_PKG_VERSION").expect("cargo sets CARGO_PKG_VERSION for build scripts");
    let directory = std::path::PathBuf::from(
        std::env::var_os("CARGO_MANIFEST_DIR")
            .expect("cargo sets CARGO_MANIFEST_DIR for build scripts"),
    );
    let named = std::env::var_os(COMMIT_VARIABLE);

    let stamp = build_stamp(&manifest_version, &directory, named.as_deref())
        .unwrap_or_else(|message| panic!("{message}"));

    for path in &stamp.rerun_if_changed {
        println!("cargo:rerun-if-changed={}", path.display());
    }
    // The library reads the stamp only when this script made it. The package
    // on crates.io ships without the script and reports its manifest version.
    println!("cargo:rustc-cfg=hyperjet_stamped");
    println!("cargo:rustc-env=HYPERJET_VERSION={}", stamp.version);
}
