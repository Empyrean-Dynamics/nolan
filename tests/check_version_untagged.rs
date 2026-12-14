//! `.github/scripts/check-version-untagged.sh` against a throwaway remote.
//!
//! The lint job runs the script on every push. It fails a commit whose
//! manifest still carries a version that is tagged on another commit, which
//! is what makes the commit after a tag move the manifest on to `-dev`.
#![cfg(unix)]
#![allow(dead_code)]

include!("../version_stamp.rs");

#[path = "common/stamp_repository.rs"]
mod stamp_repository;

use std::path::Path;
use std::process::Command;

use stamp_repository::Repository;

/// Run the script in `repository` against `remote`: its exit code and output.
fn check(repository: &Repository, remote: &str) -> (i32, String) {
    let script = Path::new(env!("CARGO_MANIFEST_DIR"))
        .join(".github")
        .join("scripts")
        .join("check-version-untagged.sh");
    let mut command = Command::new("bash");
    command
        .current_dir(&repository.path)
        .arg(script)
        .arg(remote)
        .env_remove("GIT_DEFAULT_REF_FORMAT");
    for variable in INHERITED_GIT_VARIABLES {
        command.env_remove(variable);
    }
    let output = command.output().expect("bash runs");
    (
        output.status.code().expect("the script exits"),
        String::from_utf8_lossy(&output.stdout).into_owned()
            + &String::from_utf8_lossy(&output.stderr),
    )
}

fn set_version(repository: &Repository, version: &str) {
    repository.write(
        "Cargo.toml",
        &format!("[package]\nname = \"engine\"\nversion = \"{version}\"\n\n[dependencies]\nversion = \"9.9.9\"\n"),
    );
}

#[test]
fn a_manifest_that_is_tagged_on_another_commit_is_refused() {
    let repository = Repository::new();
    let remote = repository.root().join("remote.git");
    repository.git(&["init", "--quiet", "--bare", remote.to_str().unwrap()]);
    repository.git(&["remote", "add", "origin", remote.to_str().unwrap()]);

    // A candidate is cut and tagged with an annotated tag.
    set_version(&repository, "0.3.0-rc.0");
    repository.commit("Cut the candidate");
    repository.git(&["tag", "--annotate", "--message", "candidate", "v0.3.0-rc.0"]);
    repository.git(&["push", "--quiet", "origin", "main", "v0.3.0-rc.0"]);
    let (code, output) = check(&repository, "origin");
    assert_eq!(code, 0, "the tagged commit itself passes: {output}");

    // The next commit keeps the candidate's version: refused.
    repository.write("src/lib.rs", "// work after the tag\n");
    repository.commit("Work after the tag");
    let (code, output) = check(&repository, "origin");
    assert_eq!(code, 1, "{output}");
    assert!(
        output.contains("0.3.0-rc.0") && output.contains("already tagged"),
        "{output}"
    );

    // Moved on to the development version: passes.
    set_version(&repository, "0.3.0-dev");
    repository.commit("Reopen development");
    let (code, output) = check(&repository, "origin");
    assert_eq!(code, 0, "{output}");

    // The same with a lightweight tag on a release.
    set_version(&repository, "0.3.0");
    repository.commit("Cut the release");
    repository.git(&["tag", "v0.3.0"]);
    repository.git(&["push", "--quiet", "origin", "main", "v0.3.0"]);
    assert_eq!(check(&repository, "origin").0, 0);
    repository.write("src/lib.rs", "// work after the release\n");
    repository.commit("Work after the release");
    assert_eq!(check(&repository, "origin").0, 1);

    // A remote that cannot be asked is an error of its own, not a pass.
    let (code, output) = check(&repository, "nowhere");
    assert_eq!(code, 2, "{output}");
}
