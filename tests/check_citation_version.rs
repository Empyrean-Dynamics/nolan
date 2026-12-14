//! `.github/scripts/check-citation-version.sh` on throwaway file pairs.
//!
//! The lint job runs the script on every push. `CITATION.cff` cites the last
//! tagged version: the manifest version on the commit that is tagged, and
//! the previous tag while the manifest reads `X.Y.Z-dev`.
#![cfg(unix)]

use std::path::Path;
use std::process::Command;

/// Run the script on a directory holding the two versions: its exit code.
fn check(manifest: Option<&str>, citation: Option<&str>) -> (i32, String) {
    check_written(
        manifest,
        citation.map(|version| format!("version: {version}\n")),
    )
}

/// The same, with the citation's `version:` line given as written.
fn check_written(manifest: Option<&str>, citation_line: Option<String>) -> (i32, String) {
    let directory = tempfile::tempdir().expect("a temporary directory");
    if let Some(version) = manifest {
        let text = format!(
            "[package]\nname = \"engine\"\nversion = \"{version}\"\n\n[dependencies]\nversion = \"9.9.9\"\n"
        );
        std::fs::write(directory.path().join("Cargo.toml"), text).unwrap();
    }
    if let Some(line) = citation_line {
        let text = format!("cff-version: 1.2.0\ntitle: engine\n{line}date-released: 2026-01-01\n");
        std::fs::write(directory.path().join("CITATION.cff"), text).unwrap();
    }
    let script = Path::new(env!("CARGO_MANIFEST_DIR"))
        .join(".github")
        .join("scripts")
        .join("check-citation-version.sh");
    let output = Command::new("bash")
        .arg(script)
        .arg(directory.path())
        .output()
        .expect("bash runs");
    (
        output.status.code().expect("the script exits"),
        String::from_utf8_lossy(&output.stdout).into_owned()
            + &String::from_utf8_lossy(&output.stderr),
    )
}

#[test]
fn the_citation_follows_the_last_tag() {
    // (manifest, citation, exit code)
    let cases = [
        // Untagged work cites the last release, or the last candidate.
        ("1.16.0-dev", "1.15.0", 0),
        ("1.16.0-dev", "1.16.0-rc.0", 0),
        // It does not cite the release that is not out, nor itself.
        ("1.16.0-dev", "1.16.0", 1),
        ("1.16.0-dev", "1.16.0-dev", 1),
        ("1.16.0-dev", "1.15.0-dev", 1),
        // Nor a version above the one in progress, by any component.
        ("1.16.0-dev", "1.16.1", 1),
        ("1.16.0-dev", "1.17.0", 1),
        ("1.16.0-dev", "2.0.0", 1),
        ("1.9.0-dev", "1.10.0", 1),
        ("1.10.0-dev", "1.9.3", 0),
        ("1.14.0-dev", "1.15.0", 1),
        ("1.16.0-dev", "1.17.0-rc.0", 1),
        // The commit that is tagged cites its own version.
        ("1.16.0-rc.0", "1.16.0-rc.0", 0),
        ("1.16.0-rc.0", "1.15.0", 1),
        ("1.16.0-rc.1", "1.16.0-rc.0", 1),
        ("1.16.0", "1.16.0", 0),
        ("1.16.0", "1.16.0-rc.1", 1),
        ("1.16.0", "1.15.0", 1),
    ];
    for (manifest, citation, expected) in cases {
        let (code, output) = check(Some(manifest), Some(citation));
        assert_eq!(
            code, expected,
            "manifest {manifest}, citation {citation}: {output}"
        );
    }
}

#[test]
fn a_quoted_value_and_a_carriage_return_read_as_the_bare_version() {
    // (manifest, the citation's line as written, exit code)
    let cases = [
        ("1.16.0", "version: \"1.16.0\"\n", 0),
        ("1.16.0", "version: '1.16.0'\n", 0),
        ("1.16.0", "version: 1.16.0\r\n", 0),
        ("1.16.0", "version: \"1.16.0\"  # the release\n", 0),
        ("1.16.0", "version: \"1.15.0\"\n", 1),
        // Quoting does not hide the release that is not out.
        ("1.16.0-dev", "version: \"1.16.0\"\n", 1),
        ("1.16.0-dev", "version: '1.16.0'\n", 1),
        ("1.16.0-dev", "version: 1.16.0\r\n", 1),
        ("1.16.0-dev", "version: \"1.15.0\"\r\n", 0),
    ];
    for (manifest, line, expected) in cases {
        let (code, output) = check_written(Some(manifest), Some(line.to_string()));
        assert_eq!(
            code, expected,
            "manifest {manifest}, citation {line:?}: {output}"
        );
    }
}

#[test]
fn a_manifest_with_carriage_returns_is_read() {
    let directory = tempfile::tempdir().expect("a temporary directory");
    std::fs::write(
        directory.path().join("Cargo.toml"),
        "[package]\r\nname = \"engine\"\r\nversion = \"1.16.0\"\r\n",
    )
    .unwrap();
    std::fs::write(directory.path().join("CITATION.cff"), "version: 1.16.0\r\n").unwrap();
    let script = Path::new(env!("CARGO_MANIFEST_DIR"))
        .join(".github")
        .join("scripts")
        .join("check-citation-version.sh");
    let output = Command::new("bash")
        .arg(script)
        .arg(directory.path())
        .output()
        .expect("bash runs");
    assert_eq!(
        output.status.code(),
        Some(0),
        "{}{}",
        String::from_utf8_lossy(&output.stdout),
        String::from_utf8_lossy(&output.stderr)
    );
}

#[test]
fn a_version_that_cannot_be_read_is_an_error_of_its_own() {
    assert_eq!(check(None, Some("1.15.0")).0, 2);
    assert_eq!(check(Some("1.16.0-dev"), None).0, 2);
}

#[test]
fn this_repository_s_citation_passes() {
    let script = Path::new(env!("CARGO_MANIFEST_DIR"))
        .join(".github")
        .join("scripts")
        .join("check-citation-version.sh");
    let output = Command::new("bash")
        .arg(script)
        .output()
        .expect("bash runs");
    assert!(
        output.status.success(),
        "{}{}",
        String::from_utf8_lossy(&output.stdout),
        String::from_utf8_lossy(&output.stderr)
    );
}
