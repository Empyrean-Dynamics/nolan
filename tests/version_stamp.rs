//! Tests of the version stamp shared with `build.rs`.
//!
//! The logic lives at the crate root in `version_stamp.rs` and is textually
//! included here, so the build script and these tests run the same code. The
//! tests of what a checkout says make throwaway git repositories in a
//! temporary directory. What cargo does with the script's output is tested in
//! `tests/version_stamp_build.rs`.
#![allow(dead_code)]

include!("../version_stamp.rs");

#[path = "common/stamp_repository.rs"]
mod stamp_repository;

use std::ffi::OsStr;
use std::path::{Path, PathBuf};

use stamp_repository::Repository;

const COMMIT: &str = "614009f3a2c1";

/// A directory with sources and a `.git` entry that git cannot read.
fn broken_checkout(repository: &Repository) -> PathBuf {
    let broken = repository.root().join("broken");
    std::fs::create_dir_all(broken.join("src")).unwrap();
    std::fs::write(broken.join(".git"), "not a git directory\n").unwrap();
    broken
}

/// A directory with sources and no `.git` entry, outside any repository.
fn source_archive(repository: &Repository) -> PathBuf {
    let plain = repository.root().join("archive");
    std::fs::create_dir_all(plain.join("src")).unwrap();
    plain
}

fn script_inputs() -> Vec<PathBuf> {
    SCRIPT_INPUTS.iter().map(PathBuf::from).collect()
}

fn canonical(directory: &Path, paths: &[PathBuf]) -> Vec<PathBuf> {
    paths
        .iter()
        .map(|p| {
            directory
                .join(p)
                .canonicalize()
                .unwrap_or_else(|_| panic!("{} is listed but does not exist", p.display()))
        })
        .collect()
}

// ---- What a build reports ----

#[test]
fn a_release_reports_the_manifest_verbatim() {
    // Neither a commit nor a modified tree changes what a release says.
    assert_eq!(stamp_version("1.16.0", None, false), "1.16.0");
    assert_eq!(stamp_version("1.16.0", Some(COMMIT), true), "1.16.0");
}

#[test]
fn a_candidate_reports_the_manifest_verbatim() {
    assert_eq!(stamp_version("1.16.0-rc.0", None, false), "1.16.0-rc.0");
    assert_eq!(
        stamp_version("1.16.0-rc.3", Some(COMMIT), true),
        "1.16.0-rc.3"
    );
}

#[test]
fn a_development_build_carries_its_commit() {
    assert_eq!(
        stamp_version("1.16.0-dev", Some(COMMIT), false),
        "1.16.0-dev+614009f3a2c1"
    );
}

#[test]
fn a_modified_development_build_says_so() {
    assert_eq!(
        stamp_version("1.16.0-dev", Some(COMMIT), true),
        "1.16.0-dev+614009f3a2c1.dirty"
    );
}

#[test]
fn a_development_build_without_a_commit_is_the_bare_manifest() {
    assert_eq!(stamp_version("1.16.0-dev", None, false), "1.16.0-dev");
    // Without a commit there is nothing the modified flag could qualify.
    assert_eq!(stamp_version("1.16.0-dev", None, true), "1.16.0-dev");
}

#[test]
fn the_number_is_the_manifest_s_in_every_form() {
    for manifest in ["0.1.0", "1.16.0", "1.16.1-dev", "1.17.0-dev", "2.0.0-rc.0"] {
        for commit in [None, Some(COMMIT)] {
            for modified in [false, true] {
                let stamp = stamp_version(manifest, commit, modified);
                let number = stamp.split('+').next().unwrap();
                assert_eq!(number, manifest, "{stamp} does not report {manifest}");
                // What follows the plus sign is build metadata as Semantic
                // Versioning 2.0.0 spells it: dot-separated identifiers of
                // ASCII letters, digits and hyphens, none of them empty.
                if let Some(metadata) = stamp.split_once('+').map(|(_, m)| m) {
                    for identifier in metadata.split('.') {
                        assert!(
                            !identifier.is_empty()
                                && identifier
                                    .bytes()
                                    .all(|b| b.is_ascii_alphanumeric() || b == b'-'),
                            "{stamp} carries malformed build metadata"
                        );
                    }
                }
            }
        }
    }
}

#[test]
fn only_a_dev_suffix_marks_untagged_work() {
    assert!(is_development("1.16.0-dev"));
    for tagged in ["1.16.0", "1.16.0-rc.0", "1.16.0-rc.10", "1.16.0-device"] {
        assert!(!is_development(tagged), "{tagged} is not untagged work");
    }
}

// ---- The commit a build names ----

#[test]
fn a_commit_is_cut_to_twelve_lowercase_characters() {
    let full = "614009f3a2c1d4e5f60718293a4b5c6d7e8f9012";
    assert_eq!(commit_prefix(full).as_deref(), Some("614009f3a2c1"));
    assert_eq!(
        commit_prefix("614009F3A2C1\n").as_deref(),
        Some("614009f3a2c1")
    );
    assert_eq!(
        commit_prefix("  614009f3a2c1d4  ").as_deref(),
        Some("614009f3a2c1")
    );
}

#[test]
fn text_that_is_not_a_commit_hash_is_refused() {
    for text in [
        "",
        "614009f3a2c",
        "main",
        "614009f3a2cz",
        "v1.16.0-rc.0",
        "614009f 3a2c1d4",
    ] {
        assert_eq!(commit_prefix(text), None, "{text:?} was taken for a commit");
    }
}

#[test]
fn a_named_commit_is_a_hash_or_an_error() {
    assert_eq!(named_commit(None), Ok(None));
    assert_eq!(
        named_commit(Some(OsStr::new("614009F3A2C1D4E5"))),
        Ok(Some("614009f3a2c1".to_string()))
    );
    // Set but empty names nothing: a CI template leaves that when the
    // value it copies is undefined.
    assert_eq!(named_commit(Some(OsStr::new(""))), Ok(None));
    assert_eq!(named_commit(Some(OsStr::new("  \n"))), Ok(None));
    let long = "refs/heads/".repeat(12);
    for text in ["main", "614009f", long.as_str()] {
        let error = named_commit(Some(OsStr::new(text))).unwrap_err();
        assert!(
            error.contains("HYPERJET_BUILD_COMMIT") && error.contains(&format!("{text:?}")),
            "the error does not name the variable and its value: {error}"
        );
    }
}

#[cfg(unix)]
#[test]
fn a_named_value_that_is_not_text_is_an_error() {
    use std::os::unix::ffi::OsStrExt;
    // Twelve hexadecimal characters after two bytes that are not UTF-8.
    let value = OsStr::from_bytes(b"\xff\xfe614009f3a2c1");
    let error = named_commit(Some(value)).unwrap_err();
    assert!(error.contains("HYPERJET_BUILD_COMMIT"), "{error}");
}

// ---- The stamp of a build: manifest, checkout, named commit ----

#[test]
fn a_candidate_and_a_release_never_consult_git() {
    let repository = Repository::new();
    let broken = broken_checkout(&repository);
    // The same tree stops a development build, so git would have failed.
    assert!(build_stamp("1.16.0-dev", &broken, None).is_err());
    for manifest in ["1.16.0-rc.0", "1.16.0"] {
        // The variable is not read either, whatever it holds.
        for named in [None, Some(OsStr::new("not a commit"))] {
            let stamp = build_stamp(manifest, &broken, named).unwrap();
            assert_eq!(stamp.version, manifest);
            assert_eq!(stamp.rerun_if_changed, script_inputs());
        }
    }
}

#[test]
fn a_development_checkout_is_stamped_with_its_commit() {
    let repository = Repository::new();
    let head = repository.head_of(&repository.path);
    let stamp = build_stamp("1.16.0-dev", &repository.path, None).unwrap();
    assert_eq!(stamp.version, format!("1.16.0-dev+{}", &head[..12]));

    repository.write("src/lib.rs", "// library, edited\n");
    let stamp = build_stamp("1.16.0-dev", &repository.path, None).unwrap();
    assert_eq!(stamp.version, format!("1.16.0-dev+{}.dirty", &head[..12]));
}

#[test]
fn a_development_build_reruns_on_head_and_on_the_files_git_knows_of() {
    let repository = Repository::new();
    repository.write(".gitignore", "*.swp\n");
    repository.commit("Ignore swap files");
    // An editor's swap file, a file that is not a build input, and a source
    // file that is not committed yet.
    repository.write("src/.lib.rs.swp", "swap\n");
    repository.write("notes.txt", "notes\n");
    repository.write("src/added.rs", "// not committed\n");

    let stamp = build_stamp("1.16.0-dev", &repository.path, None).unwrap();
    let listed = &stamp.rerun_if_changed;
    let git_dir = repository.path.join(".git").canonicalize().unwrap();
    let expected: Vec<PathBuf> = [
        "build.rs",
        "version_stamp.rs",
        "Cargo.toml",
        ".git/HEAD",
        ".git/logs/HEAD",
        "src/added.rs",
        "src/lib.rs",
    ]
    .iter()
    .map(|p| repository.path.join(p).canonicalize().unwrap())
    .collect();
    let mut got = canonical(&repository.path, listed);
    let mut want = expected.clone();
    got.sort();
    want.sort();
    assert_eq!(got, want, "listed: {listed:?} (git directory {git_dir:?})");
    // No path twice: cargo would check it twice, and a repeat hides a miss.
    let mut unique = listed.clone();
    unique.sort();
    unique.dedup();
    assert_eq!(unique.len(), listed.len(), "{listed:?}");
    // The new source file marks the build modified; the swap file would not.
    assert!(stamp.version.ends_with(".dirty"));
    std::fs::remove_file(repository.path.join("src/added.rs")).unwrap();
    let stamp = build_stamp("1.16.0-dev", &repository.path, None).unwrap();
    assert!(!stamp.version.ends_with(".dirty"), "{}", stamp.version);
}

#[test]
fn a_deleted_source_is_a_modification_and_is_not_watched() {
    let repository = Repository::new();
    std::fs::remove_file(repository.path.join("src/lib.rs")).unwrap();
    let stamp = build_stamp("1.16.0-dev", &repository.path, None).unwrap();
    assert!(stamp.version.ends_with(".dirty"), "{}", stamp.version);
    // A path that does not exist would rerun the script on every build.
    for path in &stamp.rerun_if_changed {
        assert!(
            repository.path.join(path).exists(),
            "{} is listed but missing",
            path.display()
        );
    }
}

#[test]
fn a_tree_without_git_takes_the_commit_the_builder_names() {
    let repository = Repository::new();
    let archive = source_archive(&repository);
    let bare = build_stamp("1.16.0-dev", &archive, None).unwrap();
    assert_eq!(bare.version, "1.16.0-dev");
    assert_eq!(bare.rerun_if_changed, script_inputs());

    let named = build_stamp("1.16.0-dev", &archive, Some(OsStr::new("614009F3A2C1D4E5"))).unwrap();
    assert_eq!(named.version, "1.16.0-dev+614009f3a2c1");
    assert_eq!(named.rerun_if_changed, script_inputs());

    assert!(build_stamp("1.16.0-dev", &archive, Some(OsStr::new("main"))).is_err());
}

#[test]
fn a_named_commit_must_agree_with_the_checkout() {
    let repository = Repository::new();
    let head = repository.head_of(&repository.path);
    repository.write("src/lib.rs", "// library, edited\n");

    // The same commit, named in full: the checkout's stamp, modified flag
    // and all.
    let agreed = build_stamp("1.16.0-dev", &repository.path, Some(OsStr::new(&head))).unwrap();
    assert_eq!(agreed.version, format!("1.16.0-dev+{}.dirty", &head[..12]));

    let error = build_stamp(
        "1.16.0-dev",
        &repository.path,
        Some(OsStr::new("aaaaaaaaaaaaaaaa")),
    )
    .unwrap_err();
    assert!(
        error.contains("aaaaaaaaaaaa") && error.contains(&head[..12]),
        "the error does not name both commits: {error}"
    );
    // A value that is no hash is an error in a checkout as well.
    assert!(build_stamp("1.16.0-dev", &repository.path, Some(OsStr::new("main"))).is_err());
}

#[test]
fn a_checkout_git_cannot_read_stops_the_build_unless_the_commit_is_named() {
    let repository = Repository::new();
    let broken = broken_checkout(&repository);
    let error = build_stamp("1.16.0-dev", &broken, None).unwrap_err();
    assert!(
        error.contains("git") && error.contains("HYPERJET_BUILD_COMMIT"),
        "the error does not say what failed and the way out: {error}"
    );
    let named = build_stamp("1.16.0-dev", &broken, Some(OsStr::new(COMMIT))).unwrap();
    assert_eq!(named.version, "1.16.0-dev+614009f3a2c1");
}

#[test]
fn a_repository_without_a_commit_is_watched_for_its_first() {
    let repository = Repository::without_a_commit();
    let stamp = build_stamp("1.16.0-dev", &repository.path, None).unwrap();
    assert_eq!(stamp.version, "1.16.0-dev");
    // The first commit writes the branch, so the build is stamped again.
    let git_dir = repository.path.join(".git").canonicalize().unwrap();
    let watched = canonical(&repository.path, &stamp.rerun_if_changed);
    assert!(watched.contains(&git_dir.join("HEAD")), "{watched:?}");
    assert!(
        watched.contains(&git_dir.join("refs").join("heads")),
        "{watched:?}"
    );
    // The builder may name a commit meanwhile.
    let named = build_stamp("1.16.0-dev", &repository.path, Some(OsStr::new(COMMIT))).unwrap();
    assert_eq!(named.version, "1.16.0-dev+614009f3a2c1");

    repository.commit("First commit");
    let head = repository.head_of(&repository.path);
    let stamp = build_stamp("1.16.0-dev", &repository.path, None).unwrap();
    assert_eq!(stamp.version, format!("1.16.0-dev+{}", &head[..12]));
}

// ---- What a checkout says ----

fn checkout_of(directory: &Path) -> Checkout {
    match read_tree(directory).expect("git reads the tree") {
        Tree::Checkout(checkout) => checkout,
        other => panic!("the tree is its own checkout, not {other:?}"),
    }
}

#[test]
fn a_checkout_reports_its_own_commit() {
    let repository = Repository::new();
    let checkout = checkout_of(&repository.path);
    assert_eq!(checkout.commit, repository.head_of(&repository.path)[..12]);
    assert!(!checkout.modified);

    repository.write("src/lib.rs", "// library, second commit\n");
    repository.commit("Second commit");
    let after = checkout_of(&repository.path);
    assert_ne!(after.commit, checkout.commit);
    assert_eq!(after.commit, repository.head_of(&repository.path)[..12]);
}

#[test]
fn an_edited_input_is_a_modification_until_it_is_reverted() {
    let repository = Repository::new();
    for input in ["src/lib.rs", "Cargo.toml", "build.rs", "version_stamp.rs"] {
        let original = std::fs::read_to_string(repository.path.join(input)).unwrap();
        repository.write(input, "// edited\n");
        assert!(
            checkout_of(&repository.path).modified,
            "an edit of {input} went unseen"
        );
        // A staged edit differs from the commit as much as an unstaged one.
        repository.git(&["add", input]);
        assert!(
            checkout_of(&repository.path).modified,
            "a staged edit of {input} went unseen"
        );
        repository.git(&["reset", "--quiet", "--", input]);
        repository.write(input, &original);
        assert!(
            !checkout_of(&repository.path).modified,
            "{input} still reads as modified after it was reverted"
        );
    }
}

#[test]
fn a_new_source_file_is_a_modification() {
    let repository = Repository::new();
    repository.write("src/added/mod.rs", "// not committed\n");
    assert!(checkout_of(&repository.path).modified);
}

#[test]
fn a_file_outside_the_build_inputs_is_not_a_modification() {
    let repository = Repository::new();
    // An edited file that does not feed the build, and the marker cargo
    // leaves in a git dependency's checkout.
    repository.write("README.md", "# engine, edited\n");
    repository.write(".cargo-ok", "");
    repository.write("notes/scratch.txt", "scratch\n");
    let checkout = checkout_of(&repository.path);
    assert!(!checkout.modified);
    assert_eq!(checkout.commit, repository.head_of(&repository.path)[..12]);
}

#[test]
fn a_tree_inside_another_repository_is_not_a_checkout() {
    let repository = Repository::new();
    // A copy of an engine's sources vendored into another project: git
    // answers there, but with the other project's commit.
    repository.write("vendor/engine/Cargo.toml", "[package]\n");
    repository.write("vendor/engine/src/lib.rs", "// vendored\n");
    repository.commit("Vendor an engine");
    let vendored = repository.path.join("vendor").join("engine");
    assert!(matches!(read_tree(&vendored).unwrap(), Tree::Plain));
    let stamp = build_stamp("1.16.0-dev", &vendored, None).unwrap();
    assert_eq!(stamp.version, "1.16.0-dev");
    // The enclosing repository itself still answers.
    assert!(matches!(
        read_tree(&repository.path).unwrap(),
        Tree::Checkout(_)
    ));
}

#[test]
fn a_hollow_git_entry_inside_another_repository_is_an_error() {
    let repository = Repository::new();
    // An empty `.git` directory is no repository, so git answers for the
    // enclosing one. Its commit is not this tree's.
    repository.write("vendor/engine/src/lib.rs", "// vendored\n");
    let vendored = repository.path.join("vendor").join("engine");
    std::fs::create_dir(vendored.join(".git")).unwrap();
    let error = read_tree(&vendored).unwrap_err();
    assert!(error.contains("working tree"), "{error}");
    assert!(build_stamp("1.16.0-dev", &vendored, None).is_err());
}

#[test]
fn reading_a_checkout_writes_nothing_to_it() {
    let repository = Repository::new();
    // Make the index stale without changing a byte of the tree: a status
    // query that is allowed to would now refresh the index and write it.
    let source = repository.path.join("src").join("lib.rs");
    let earlier = std::time::SystemTime::UNIX_EPOCH + std::time::Duration::from_secs(946_684_800);
    std::fs::File::options()
        .write(true)
        .open(&source)
        .unwrap()
        .set_modified(earlier)
        .unwrap();
    let index = repository.path.join(".git").join("index");
    let before = std::fs::read(&index).unwrap();
    let checkout = checkout_of(&repository.path);
    assert!(!checkout.modified);
    assert_eq!(
        std::fs::read(&index).unwrap(),
        before,
        "the status query rewrote the index"
    );
}

#[test]
fn a_directory_outside_any_repository_is_not_a_checkout() {
    let repository = Repository::new();
    assert!(matches!(
        read_tree(&source_archive(&repository)).unwrap(),
        Tree::Plain
    ));
}

#[cfg(unix)]
#[test]
fn a_git_entry_that_leads_nowhere_is_an_error() {
    let repository = Repository::new();
    let tree = repository.root().join("dangling");
    std::fs::create_dir_all(tree.join("src")).unwrap();
    std::os::unix::fs::symlink(repository.root().join("no-such-git"), tree.join(".git")).unwrap();
    assert!(read_tree(&tree).is_err());
    assert!(build_stamp("1.16.0-dev", &tree, None).is_err());
}

#[test]
fn a_head_that_names_no_commit_is_an_error() {
    // A branch file that holds no hash, a hash of an object that does not
    // exist, and a detached HEAD at such a hash. None is a repository
    // without a commit, and none is reported as the bare version.
    let missing = "0123456789abcdef0123456789abcdef01234567";
    let cases: [(&str, &str, String); 3] = [
        (
            "a branch file that holds no hash",
            "refs/heads/main",
            "not a hash\n".to_string(),
        ),
        (
            "a branch at a missing object",
            "refs/heads/main",
            format!("{missing}\n"),
        ),
        (
            "a detached HEAD at a missing object",
            "HEAD",
            format!("{missing}\n"),
        ),
    ];
    for (what, file, content) in cases {
        let repository = Repository::new();
        std::fs::write(repository.path.join(".git").join(file), content).unwrap();
        assert!(
            read_tree(&repository.path).is_err(),
            "{what} was read as a tree"
        );
        let error = build_stamp("1.16.0-dev", &repository.path, None).unwrap_err();
        assert!(error.contains("HYPERJET_BUILD_COMMIT"), "{what}: {error}");
    }
}

#[test]
fn a_linked_working_tree_reports_its_own_commit() {
    let repository = Repository::new();
    let linked = repository.root().join("linked");
    repository.git(&[
        "worktree",
        "add",
        "--quiet",
        "-b",
        "other",
        linked.to_str().unwrap(),
    ]);
    std::fs::write(
        linked.join("src").join("lib.rs"),
        "// library, on the other branch\n",
    )
    .unwrap();
    repository.git_in(&linked, &["add", "--all"]);
    repository.git_in(
        &linked,
        &[
            "commit",
            "--quiet",
            "--message",
            "Commit on the other branch",
        ],
    );

    let first = checkout_of(&repository.path);
    let second = checkout_of(&linked);
    assert_eq!(first.commit, repository.head_of(&repository.path)[..12]);
    assert_eq!(second.commit, repository.head_of(&linked)[..12]);
    assert_ne!(first.commit, second.commit);
    // Each watches its own HEAD, so a commit in one does not rebuild the other.
    assert_ne!(first.watch[0], second.watch[0]);
    assert!(!second.modified);
}

// ---- What is watched for a change of commit ----

/// Make `files` (a trailing slash makes a directory) under `root`.
fn layout(root: &Path, files: &[&str]) {
    for file in files {
        let path = root.join(file);
        if file.ends_with('/') {
            std::fs::create_dir_all(&path).unwrap();
        } else {
            std::fs::create_dir_all(path.parent().unwrap()).unwrap();
            std::fs::write(&path, "").unwrap();
        }
    }
}

#[test]
fn head_and_its_log_are_watched_when_there_is_a_log() {
    let root = tempfile::tempdir().unwrap();
    let git_dir = root.path().join("git");
    layout(
        &git_dir,
        &["HEAD", "logs/HEAD", "refs/heads/", "packed-refs"],
    );
    assert_eq!(
        head_watch(&git_dir, &git_dir),
        vec![git_dir.join("HEAD"), git_dir.join("logs").join("HEAD")]
    );
}

#[test]
fn without_a_log_the_stored_references_are_watched() {
    let root = tempfile::tempdir().unwrap();
    let git_dir = root.path().join("git");
    layout(&git_dir, &["HEAD", "refs/heads/", "packed-refs"]);
    assert_eq!(
        head_watch(&git_dir, &git_dir),
        vec![
            git_dir.join("HEAD"),
            git_dir.join("refs").join("heads"),
            git_dir.join("packed-refs")
        ]
    );
    // Before the first pack there is no packed file, and nothing is listed
    // that does not exist.
    std::fs::remove_file(git_dir.join("packed-refs")).unwrap();
    assert_eq!(
        head_watch(&git_dir, &git_dir),
        vec![git_dir.join("HEAD"), git_dir.join("refs").join("heads")]
    );
}

#[test]
fn a_reftable_repository_is_watched_through_its_table_lists() {
    let root = tempfile::tempdir().unwrap();
    // A linked working tree of a reftable repository: its own table list
    // and the common one.
    let common = root.path().join("git");
    let git_dir = common.join("worktrees").join("linked");
    layout(&common, &["HEAD", "reftable/tables.list", "refs/heads"]);
    layout(&git_dir, &["HEAD", "reftable/tables.list"]);
    assert_eq!(
        head_watch(&git_dir, &common),
        vec![
            git_dir.join("HEAD"),
            git_dir.join("reftable").join("tables.list"),
            common.join("reftable").join("tables.list"),
            common.join("refs").join("heads"),
        ]
    );
}

#[test]
fn a_real_checkout_is_watched_through_head_and_its_log() {
    let repository = Repository::new();
    let git_dir = repository.path.join(".git").canonicalize().unwrap();
    let watch = checkout_of(&repository.path).watch;
    assert_eq!(
        canonical(&repository.path, &watch[..2]),
        vec![git_dir.join("HEAD"), git_dir.join("logs").join("HEAD")]
    );
}

#[test]
fn a_real_checkout_without_a_log_is_watched_through_its_branches() {
    let repository = Repository::without_reference_logs();
    let git_dir = repository.path.join(".git").canonicalize().unwrap();
    assert!(!git_dir.join("logs").join("HEAD").exists());
    let watch = canonical(&repository.path, &checkout_of(&repository.path).watch);
    assert!(watch.contains(&git_dir.join("HEAD")));
    assert!(
        watch.contains(&git_dir.join("refs").join("heads")),
        "{watch:?}"
    );
}

// ---- What the library reports ----

#[test]
fn the_library_reports_the_stamp_it_was_built_with() {
    let manifest = env!("CARGO_PKG_VERSION");
    let reported = hyperjet::version();
    // The build script's stamp, as every target of this package received it.
    assert_eq!(reported, env!("HYPERJET_VERSION"));
    // The number is the manifest's whatever the state of the tree.
    let (number, metadata) = match reported.split_once('+') {
        Some((number, metadata)) => (number, Some(metadata)),
        None => (reported, None),
    };
    assert_eq!(number, manifest);
    // A candidate or a release is the manifest and nothing else.
    if let Some(metadata) = metadata {
        assert!(is_development(manifest), "{reported} names a commit");
        let commit = metadata.strip_suffix(".dirty").unwrap_or(metadata);
        assert_eq!(commit_prefix(commit).as_deref(), Some(commit), "{reported}");
    }
    // A checkout of this tree is a development build that names its commit.
    let directory = Path::new(env!("CARGO_MANIFEST_DIR"));
    if is_development(manifest) && directory.join(".git").exists() {
        assert!(
            metadata.is_some(),
            "{reported} names no commit in a checkout"
        );
    }
}
