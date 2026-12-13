// Version stamping shared by `build.rs` and the tests under `tests/`.
//
// This file is textually included (`include!`) by each of them, so the build
// script and its tests run the same code without a public API. `build.rs`
// only reads the environment and prints what `build_stamp` returns.
//
// The rule:
//
// - The version NUMBER is the manifest's, always. Nothing here reads a tag.
// - A manifest that ends in `-dev` is untagged work. Many commits carry that
//   same number, so a build of one appends the commit it was built from:
//   `1.2.3-dev+614009f3a2c1`, and `.dirty` when a file that feeds the build
//   differs from that commit.
// - A candidate (`1.2.3-rc.0`) or a release (`1.2.3`) is reported verbatim.
//   Its tag names exactly one commit, so the string needs nothing more, and
//   the build runs no git command at all.
//
// The commit is build metadata in the sense of Semantic Versioning 2.0.0
// (item 10): it identifies a build and takes no part in precedence.

/// Characters of the commit hash a development build carries.
const COMMIT_LENGTH: usize = 12;

/// Environment variable through which a builder names the commit when the
/// source tree is not its own git checkout (a source archive, a container
/// build context without `.git`). Read only for a `-dev` manifest.
const COMMIT_VARIABLE: &str = "HYPERJET_BUILD_COMMIT";

/// The paths that feed the library build. A development build is modified
/// when a file under them differs from the commit.
const BUILD_INPUTS: [&str; 4] = ["src", "Cargo.toml", "build.rs", "version_stamp.rs"];

/// The files that decide the stamp of any manifest: the build script reruns
/// when one of them changes.
const SCRIPT_INPUTS: [&str; 3] = ["build.rs", "version_stamp.rs", "Cargo.toml"];

/// Variables git exports to the hooks it runs. Left in place they point every
/// git command at the repository whose hook is running, whatever directory
/// the command runs in, so a build started from another repository's hook
/// would stamp this crate with that repository's commit.
const INHERITED_GIT_VARIABLES: [&str; 6] = [
    "GIT_DIR",
    "GIT_WORK_TREE",
    "GIT_INDEX_FILE",
    "GIT_PREFIX",
    "GIT_COMMON_DIR",
    "GIT_OBJECT_DIRECTORY",
];

/// Whether the manifest version marks untagged work.
fn is_development(manifest_version: &str) -> bool {
    manifest_version.ends_with("-dev")
}

/// The version a build reports.
///
/// The number is `manifest_version` in every case. A development manifest
/// with a known `commit` appends it, and `.dirty` when `modified`. A
/// development manifest without a commit, a candidate and a release are the
/// manifest verbatim.
fn stamp_version(manifest_version: &str, commit: Option<&str>, modified: bool) -> String {
    match commit {
        Some(commit) if is_development(manifest_version) => {
            let dirty = if modified { ".dirty" } else { "" };
            format!("{manifest_version}+{commit}{dirty}")
        }
        _ => manifest_version.to_string(),
    }
}

/// The first [`COMMIT_LENGTH`] characters of a commit hash, lowercase, or
/// `None` when `text` is not at least that many hexadecimal characters.
///
/// A fixed length, cut from the full hash, gives one string for one commit in
/// every checkout. An abbreviation chosen by git grows with the number of
/// objects a clone holds.
fn commit_prefix(text: &str) -> Option<String> {
    let text = text.trim();
    if text.len() < COMMIT_LENGTH || !text.bytes().all(|b| b.is_ascii_hexdigit()) {
        return None;
    }
    Some(text[..COMMIT_LENGTH].to_ascii_lowercase())
}

/// The commit a builder named in [`COMMIT_VARIABLE`], if it named one.
///
/// A value that is not a commit hash is an error: it is never dropped.
fn named_commit(value: Option<&std::ffi::OsStr>) -> Result<Option<String>, String> {
    let Some(value) = value else {
        return Ok(None);
    };
    // A variable that is set but empty names nothing: it is what a CI
    // template leaves when the value it copies is undefined.
    if value.to_str().is_some_and(|text| text.trim().is_empty()) {
        return Ok(None);
    }
    match value.to_str().and_then(commit_prefix) {
        Some(commit) => Ok(Some(commit)),
        None => Err(format!(
            "{COMMIT_VARIABLE} is {value:?}, which is not a commit hash of at least \
             {COMMIT_LENGTH} hexadecimal characters"
        )),
    }
}

/// A stamp and the paths whose change means it must be computed again.
#[derive(Debug)]
struct Stamp {
    /// What the library reports as its version.
    version: String,
    /// Existing paths for `cargo:rerun-if-changed`, relative to the package
    /// root or absolute, without repeats.
    rerun_if_changed: Vec<std::path::PathBuf>,
}

/// Decide the stamp of a build of the tree at `directory`.
///
/// A candidate or a release is the manifest version: no git command runs and
/// `named` is not read. A development manifest takes its commit from the
/// checkout when the tree is one, and from `named` (the value of
/// [`COMMIT_VARIABLE`]) when it is not. An error stops the build: a value of
/// the variable that is not a commit hash or that contradicts the checkout,
/// and a checkout git cannot read when no commit was named. Only a tree with
/// no `.git` entry, or a repository without a commit, and no named commit
/// reports the bare `-dev` version.
fn build_stamp(
    manifest_version: &str,
    directory: &std::path::Path,
    named: Option<&std::ffi::OsStr>,
) -> Result<Stamp, String> {
    use std::path::PathBuf;

    let mut rerun_if_changed: Vec<PathBuf> = SCRIPT_INPUTS.iter().map(PathBuf::from).collect();
    if !is_development(manifest_version) {
        return Ok(Stamp {
            version: stamp_version(manifest_version, None, false),
            rerun_if_changed,
        });
    }

    let named = named_commit(named)?;
    let mut watch = |paths: Vec<PathBuf>| {
        for path in paths {
            if !rerun_if_changed.contains(&path) {
                rerun_if_changed.push(path);
            }
        }
    };
    let (commit, modified) = match read_tree(directory) {
        Ok(Tree::Checkout(checkout)) => {
            if let Some(named) = named.filter(|named| *named != checkout.commit) {
                return Err(format!(
                    "{COMMIT_VARIABLE} names commit {named}, but {} is checked out at {}",
                    directory.display(),
                    checkout.commit
                ));
            }
            watch(checkout.watch);
            (Some(checkout.commit), checkout.modified)
        }
        // No commit to read yet: the builder's, if one was named, and a
        // rerun when the repository gets its first commit.
        Ok(Tree::Unborn { watch: paths }) => {
            watch(paths);
            (named, false)
        }
        Ok(Tree::Plain) => (named, false),
        Err(failure) => match named {
            Some(named) => (Some(named), false),
            None => {
                return Err(format!(
                    "{failure}\nThe manifest version {manifest_version} marks a development \
                     build, which names the commit it was built from. Make the checkout \
                     readable by git, or name the commit in {COMMIT_VARIABLE}."
                ));
            }
        },
    };
    Ok(Stamp {
        version: stamp_version(manifest_version, commit.as_deref(), modified),
        rerun_if_changed,
    })
}

/// Run git in `directory`, seeing only the repository that directory is in.
///
/// The variables a hook inherits are cleared, and optional locks are off so a
/// status query never takes the index lock from a commit in progress. An
/// error is a git that could not be started.
fn git_output(
    directory: &std::path::Path,
    arguments: &[&str],
) -> Result<std::process::Output, String> {
    let mut command = std::process::Command::new("git");
    command
        .current_dir(directory)
        .arg("--no-optional-locks")
        .args(arguments);
    for variable in INHERITED_GIT_VARIABLES {
        command.env_remove(variable);
    }
    command.output().map_err(|error| {
        format!(
            "git could not be started in {}: {error}",
            directory.display()
        )
    })
}

/// The trimmed standard output of a git command that must succeed.
fn git(directory: &std::path::Path, arguments: &[&str]) -> Result<String, String> {
    let output = git_output(directory, arguments)?;
    if !output.status.success() {
        return Err(format!(
            "git {} failed in {} ({}): {}",
            arguments.join(" "),
            directory.display(),
            output.status,
            String::from_utf8_lossy(&output.stderr).trim()
        ));
    }
    Ok(String::from_utf8_lossy(&output.stdout).trim().to_string())
}

/// What a git checkout says about the tree being built.
#[derive(Debug)]
struct Checkout {
    /// The checked-out commit, [`COMMIT_LENGTH`] characters.
    commit: String,
    /// Whether a build input differs from that commit.
    modified: bool,
    /// Existing paths that change when the commit or an input changes.
    watch: Vec<std::path::PathBuf>,
}

/// What the tree at a directory is, as far as git says.
#[derive(Debug)]
enum Tree {
    /// No `.git` entry: a source archive, or a copy inside another project's
    /// repository, whose commit says nothing about this crate.
    Plain,
    /// A repository of its own that has no commit yet. `watch` holds the
    /// existing paths that change when it gets one.
    Unborn { watch: Vec<std::path::PathBuf> },
    /// A checkout of a commit.
    Checkout(Checkout),
}

/// Read the tree rooted at `directory`.
///
/// An error when the tree holds a `.git` entry that git cannot answer for:
/// git is missing or refuses the repository, the working tree is placed
/// elsewhere, or `HEAD` names something that is not a commit.
fn read_tree(directory: &std::path::Path) -> Result<Tree, String> {
    use std::path::PathBuf;

    // A link that leads nowhere is still an entry git has to answer for.
    if std::fs::symlink_metadata(directory.join(".git")).is_err() {
        return Ok(Tree::Plain);
    }
    let top = PathBuf::from(git(directory, &["rev-parse", "--show-toplevel"])?);
    let same = match (top.canonicalize(), directory.canonicalize()) {
        (Ok(top), Ok(directory)) => top == directory,
        _ => false,
    };
    if !same {
        return Err(format!(
            "{} holds a .git entry, but git places the working tree at {}",
            directory.display(),
            top.display()
        ));
    }

    let git_dir = PathBuf::from(git(directory, &["rev-parse", "--absolute-git-dir"])?);
    let common = PathBuf::from(git(directory, &["rev-parse", "--git-common-dir"])?);
    let common = if common.is_relative() {
        directory.join(common)
    } else {
        common
    };
    let mut watch = head_watch(&git_dir, &common);

    // `--verify --quiet` exits 1 without a word when HEAD names no commit.
    let arguments = ["rev-parse", "--verify", "--quiet", "HEAD^{commit}"];
    let head = git_output(directory, &arguments)?;
    if head.status.code() == Some(1) && head.stdout.is_empty() {
        // That is the state of a repository without a commit: HEAD names a
        // branch that does not exist yet. Anything else under the same
        // answer is a broken reference, and is not passed off as one.
        if let Ok(branch) = git(directory, &["symbolic-ref", "--quiet", "HEAD"]) {
            let listed = git_output(directory, &["for-each-ref", "--format=%(refname)", &branch])?;
            if listed.status.success() && listed.stdout.is_empty() && listed.stderr.is_empty() {
                return Ok(Tree::Unborn { watch });
            }
        }
        return Err(format!(
            "HEAD of {} does not name a commit",
            directory.display()
        ));
    }
    let commit = String::from_utf8_lossy(&head.stdout);
    let commit = match commit_prefix(&commit) {
        Some(commit) if head.status.success() => commit,
        _ => {
            return Err(format!(
                "git {} failed in {} ({}): {}",
                arguments.join(" "),
                directory.display(),
                head.status,
                String::from_utf8_lossy(&head.stderr).trim()
            ));
        }
    };

    let mut status = vec!["status", "--porcelain", "--untracked-files=all", "--"];
    status.extend(BUILD_INPUTS);
    let modified = !git(directory, &status)?.is_empty();

    // The files git knows of under the inputs, tracked or not yet tracked.
    // A file git ignores (an editor's swap file, a directory index) is not
    // among them, so it neither rebuilds the crate nor marks it modified.
    let mut listing = vec![
        "ls-files",
        "--cached",
        "--others",
        "--exclude-standard",
        "-z",
        "--",
    ];
    listing.extend(BUILD_INPUTS);
    for file in git(directory, &listing)?.split('\0') {
        let file = PathBuf::from(file);
        // A missing path would rerun the script on every build.
        if !file.as_os_str().is_empty() && directory.join(&file).exists() && !watch.contains(&file)
        {
            watch.push(file);
        }
    }

    Ok(Tree::Checkout(Checkout {
        commit,
        modified,
        watch,
    }))
}

/// The existing paths that change when the commit `HEAD` names changes.
///
/// `HEAD` itself changes on a checkout of another branch, and its log on
/// every commit, checkout and reset of this working tree. Neither changes
/// when another branch, a tag or another working tree moves, so those do not
/// rebuild the crate.
///
/// A repository without a log of `HEAD` (reference logs switched off, or the
/// reftable format, which keeps them elsewhere) is watched through where its
/// references are stored. Those change with every reference, so there a tag
/// or a commit on another branch rebuilds the crate as well.
fn head_watch(git_dir: &std::path::Path, common_dir: &std::path::Path) -> Vec<std::path::PathBuf> {
    let mut watch = vec![git_dir.join("HEAD")];
    let log = git_dir.join("logs").join("HEAD");
    if log.exists() {
        watch.push(log);
    } else {
        for stored in [
            git_dir.join("reftable").join("tables.list"),
            common_dir.join("reftable").join("tables.list"),
            common_dir.join("refs").join("heads"),
            common_dir.join("packed-refs"),
        ] {
            if stored.exists() && !watch.contains(&stored) {
                watch.push(stored);
            }
        }
    }
    watch.retain(|path| path.exists());
    watch
}
