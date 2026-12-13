//! A throwaway git repository shaped like this crate's build inputs, for the
//! tests of the version stamp.
//!
//! Included by path from a test binary that has already included
//! `version_stamp.rs` at its root; it borrows that file's list of inherited
//! git variables so setup commands are as isolated as the code under test.

use std::path::{Path, PathBuf};
use std::process::Command;

use super::INHERITED_GIT_VARIABLES;

/// A committed repository in a temporary directory.
pub struct Repository {
    root: tempfile::TempDir,
    /// The working tree: `Cargo.toml`, `build.rs`, `version_stamp.rs`,
    /// `src/lib.rs`, and `README.md` (which is not a build input).
    pub path: PathBuf,
}

impl Repository {
    /// A repository with one commit.
    pub fn new() -> Self {
        Self::build(true, true)
    }

    /// The same, with reference logs switched off before the first commit,
    /// so the repository has no log of HEAD.
    pub fn without_reference_logs() -> Self {
        Self::build(false, true)
    }

    /// The same files in a repository that has no commit yet.
    pub fn without_a_commit() -> Self {
        Self::build(true, false)
    }

    fn build(reference_logs: bool, commit: bool) -> Self {
        let root = tempfile::tempdir().expect("a temporary directory");
        // Empty files and directories that stand in for the user's git
        // configuration and hook templates, so no setting of the machine
        // running the tests reaches these repositories.
        std::fs::write(root.path().join("gitconfig"), "").expect("write the empty configuration");
        std::fs::create_dir(root.path().join("template")).expect("create the empty template");
        let path = root.path().join("tree");
        std::fs::create_dir_all(path.join("src")).expect("create the tree");

        let repository = Self { root, path };
        let template = format!(
            "--template={}",
            repository.root.path().join("template").display()
        );
        repository.git(&["init", "--quiet", "--initial-branch=main", &template]);
        if !reference_logs {
            repository.git(&["config", "core.logAllRefUpdates", "false"]);
        }
        repository.write(
            "Cargo.toml",
            "[package]\nname = \"engine\"\nversion = \"1.0.0-dev\"\n",
        );
        repository.write("build.rs", "fn main() {}\n");
        repository.write("version_stamp.rs", "// stamp\n");
        repository.write("src/lib.rs", "// library\n");
        repository.write("README.md", "# engine\n");
        if commit {
            repository.commit("First commit");
        }
        repository
    }

    /// Run git in the working tree, or panic with its error output.
    pub fn git(&self, arguments: &[&str]) -> String {
        self.git_in(&self.path, arguments)
    }

    /// Run git in `directory` with this repository's isolated configuration.
    pub fn git_in(&self, directory: &Path, arguments: &[&str]) -> String {
        let mut command = Command::new("git");
        command
            .current_dir(directory)
            .env("GIT_CONFIG_GLOBAL", self.root.path().join("gitconfig"))
            .env("GIT_CONFIG_NOSYSTEM", "1")
            // The tests of what is watched are written for the files
            // format, whatever a later git makes its default.
            .env("GIT_DEFAULT_REF_FORMAT", "files")
            .args(["-c", "user.name=Stamp Test"])
            .args(["-c", "user.email=stamp@example.invalid"])
            .args(["-c", "commit.gpgsign=false"])
            .args(arguments);
        for variable in INHERITED_GIT_VARIABLES {
            command.env_remove(variable);
        }
        let output = command.output().expect("git is installed");
        assert!(
            output.status.success(),
            "git {arguments:?} failed in {}: {}",
            directory.display(),
            String::from_utf8_lossy(&output.stderr)
        );
        String::from_utf8_lossy(&output.stdout).trim().to_string()
    }

    /// Write `content` to `relative` in the working tree.
    pub fn write(&self, relative: &str, content: &str) {
        let file = self.path.join(relative);
        std::fs::create_dir_all(file.parent().expect("a parent directory"))
            .expect("create the parent directory");
        std::fs::write(file, content).expect("write the file");
    }

    /// Commit everything in the working tree.
    pub fn commit(&self, message: &str) {
        self.git(&["add", "--all"]);
        self.git(&["commit", "--quiet", "--message", message]);
    }

    /// The full hash of the checked-out commit of `directory`.
    pub fn head_of(&self, directory: &Path) -> String {
        self.git_in(directory, &["rev-parse", "HEAD"])
    }

    /// The directory that holds the working tree and its siblings.
    pub fn root(&self) -> &Path {
        self.root.path()
    }
}
