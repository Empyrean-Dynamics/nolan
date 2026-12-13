//! The version stamp end to end: cargo builds a generated crate that carries
//! this repository's `build.rs` and `version_stamp.rs`, and the program it
//! builds prints the stamp.
//!
//! This is the test of what the unit tests cannot see: that the script hands
//! cargo the stamp and the rerun list, that cargo rebuilds when the stamp can
//! have changed and not otherwise, and that a candidate's build runs no git
//! command. git is reached through a wrapper that counts its calls.
#![cfg(unix)]
#![allow(dead_code)]

include!("../version_stamp.rs");

#[path = "common/stamp_repository.rs"]
mod stamp_repository;

use std::path::PathBuf;
use std::process::Command;

use stamp_repository::Repository;

struct Build {
    repository: Repository,
    wrapper: PathBuf,
    calls: PathBuf,
}

impl Build {
    /// A committed crate at a development version.
    fn new() -> Self {
        let build = Self::in_repository(Repository::new());
        build.repository.commit("The build script under test");
        build
    }

    /// The crate's files in `repository`, not committed.
    fn in_repository(repository: Repository) -> Self {
        repository.write("build.rs", include_str!("../build.rs"));
        repository.write("version_stamp.rs", include_str!("../version_stamp.rs"));
        repository.write(
            "src/main.rs",
            "fn main() {\n    println!(\"{}\", env!(\"HYPERJET_VERSION\"));\n}\n",
        );
        std::fs::remove_file(repository.path.join("src/lib.rs")).unwrap();
        repository.write(".gitignore", "Cargo.lock\n");
        let build = Self {
            wrapper: repository.root().join("wrapper"),
            calls: repository.root().join("git-calls"),
            repository,
        };
        build.set_version("1.0.0-dev");

        // A `git` that records each call and runs the real one.
        let real = Command::new("sh")
            .args(["-c", "command -v git"])
            .output()
            .expect("sh runs");
        let real = String::from_utf8_lossy(&real.stdout).trim().to_string();
        assert!(!real.is_empty(), "git is installed");
        std::fs::create_dir_all(&build.wrapper).unwrap();
        std::fs::write(&build.calls, "").unwrap();
        let script = format!(
            "#!/bin/sh\necho \"$*\" >> '{}'\nexec '{real}' \"$@\"\n",
            build.calls.display()
        );
        let wrapped = build.wrapper.join("git");
        std::fs::write(&wrapped, script).unwrap();
        use std::os::unix::fs::PermissionsExt;
        std::fs::set_permissions(&wrapped, std::fs::Permissions::from_mode(0o755)).unwrap();
        build
    }

    fn set_version(&self, version: &str) {
        self.repository.write(
            "Cargo.toml",
            &format!("[package]\nname = \"engine\"\nversion = \"{version}\"\nedition = \"2021\"\n"),
        );
    }

    fn head(&self) -> String {
        self.repository.head_of(&self.repository.path)[..12].to_string()
    }

    /// The cargo command that builds and runs the program.
    fn cargo(&self) -> Command {
        let path = std::env::var_os("PATH").unwrap_or_default();
        let mut paths = vec![self.wrapper.clone()];
        paths.extend(std::env::split_paths(&path));
        let cargo = std::env::var_os("CARGO").unwrap_or_else(|| "cargo".into());
        let mut command = Command::new(cargo);
        command
            .current_dir(&self.repository.path)
            .args(["run", "--offline", "--quiet"])
            .env("PATH", std::env::join_paths(paths).unwrap())
            .env("CARGO_TARGET_DIR", self.repository.root().join("target"))
            .env_remove(COMMIT_VARIABLE);
        for variable in INHERITED_GIT_VARIABLES {
            command.env_remove(variable);
        }
        command
    }

    /// Build and run the program: what it prints, and how many git commands
    /// the build ran.
    fn report(&self) -> (String, usize) {
        let before = std::fs::read_to_string(&self.calls)
            .unwrap()
            .lines()
            .count();
        let output = self.cargo().output().expect("cargo runs");
        assert!(
            output.status.success(),
            "the generated crate did not build: {}",
            String::from_utf8_lossy(&output.stderr)
        );
        let after = std::fs::read_to_string(&self.calls)
            .unwrap()
            .lines()
            .count();
        (
            String::from_utf8_lossy(&output.stdout).trim().to_string(),
            after - before,
        )
    }
}

#[test]
fn cargo_rebuilds_the_stamp_when_it_can_have_changed_and_not_otherwise() {
    let build = Build::new();

    let (reported, calls) = build.report();
    assert_eq!(reported, format!("1.0.0-dev+{}", build.head()));
    assert!(calls > 0, "a development build reads the checkout");

    // Nothing changed: the script does not run again.
    assert_eq!(build.report(), (format!("1.0.0-dev+{}", build.head()), 0));

    // An edit, then its commit.
    let first = build.head();
    build.repository.write(
        "src/main.rs",
        "fn main() {\n    println!(\"{}\", env!(\"HYPERJET_VERSION\"));\n}\n// edited\n",
    );
    assert_eq!(build.report().0, format!("1.0.0-dev+{first}.dirty"));
    build.repository.commit("Commit the edit");
    assert_ne!(build.head(), first);
    assert_eq!(build.report().0, format!("1.0.0-dev+{}", build.head()));

    // A commit that changes no file still changes what is built from.
    build.repository.git(&[
        "commit",
        "--quiet",
        "--allow-empty",
        "--message",
        "An empty commit",
    ]);
    assert_eq!(build.report().0, format!("1.0.0-dev+{}", build.head()));

    // A tag, another branch and a pack of the references leave HEAD where it
    // is: no rerun, so no git command.
    build
        .repository
        .git(&["tag", "--annotate", "--message", "a tag", "v9.9.9"]);
    build.repository.git(&["branch", "elsewhere", "HEAD~1"]);
    build.repository.git(&["pack-refs", "--all"]);
    assert_eq!(build.report(), (format!("1.0.0-dev+{}", build.head()), 0));

    // A candidate: the manifest verbatim, and no git command although the
    // script ran again for the changed manifest.
    build.set_version("1.0.0-rc.0");
    build.repository.commit("Cut the candidate");
    assert_eq!(build.report(), ("1.0.0-rc.0".to_string(), 0));
    // A further commit does not even rerun it.
    build.repository.git(&[
        "commit",
        "--quiet",
        "--allow-empty",
        "--message",
        "After the candidate",
    ]);
    assert_eq!(build.report(), ("1.0.0-rc.0".to_string(), 0));

    // Back to untagged work: the commit is named again.
    build.set_version("1.0.0-dev");
    build.repository.commit("Reopen development");
    assert_eq!(build.report().0, format!("1.0.0-dev+{}", build.head()));

    // The builder's variable reaches the script: a value that is no commit
    // hash stops the build and the error names the variable.
    let refused = build
        .cargo()
        .env(COMMIT_VARIABLE, "main")
        .output()
        .expect("cargo runs");
    assert!(
        !refused.status.success(),
        "a build with a bad named commit passed"
    );
    assert!(
        String::from_utf8_lossy(&refused.stderr).contains(COMMIT_VARIABLE),
        "{}",
        String::from_utf8_lossy(&refused.stderr)
    );
    // And the build is whole again once it is unset.
    assert_eq!(build.report().0, format!("1.0.0-dev+{}", build.head()));
}

#[test]
fn the_first_commit_of_a_repository_refreshes_the_stamp() {
    // Built in a repository that has no commit yet, then committed: the
    // build must not keep the bare version it started with.
    let build = Build::in_repository(Repository::without_a_commit());
    assert_eq!(build.report().0, "1.0.0-dev");
    build.repository.commit("The first commit");
    assert_eq!(build.report().0, format!("1.0.0-dev+{}", build.head()));
}

#[test]
fn the_published_package_reports_its_manifest_whatever_the_environment() {
    // The package on crates.io ships no build script. This crate is built
    // the same way: the library's own `version()` and no script, with a
    // stamp variable set in the user's environment.
    let library = include_str!("../src/lib.rs");
    let start = library
        .find("pub fn version() -> &'static str {")
        .expect("the library has a version function");
    let end = start + library[start..].find("\n}\n").expect("the function ends") + 3;
    let build = Build::in_repository(Repository::new());
    std::fs::remove_file(build.repository.path.join("build.rs")).unwrap();
    build.repository.write("src/lib.rs", &library[start..end]);
    build.repository.write(
        "src/main.rs",
        "fn main() {\n    println!(\"{}\", engine::version());\n}\n",
    );
    for version in ["1.0.0", "1.0.0-rc.0"] {
        build.set_version(version);
        let output = build
            .cargo()
            .env("HYPERJET_VERSION", "9.9.9")
            .output()
            .expect("cargo runs");
        assert!(
            output.status.success(),
            "{}",
            String::from_utf8_lossy(&output.stderr)
        );
        assert_eq!(String::from_utf8_lossy(&output.stdout).trim(), version);
    }
}
