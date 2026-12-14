//! The version stamp inside another repository's hook.
//!
//! git exports `GIT_DIR`, `GIT_INDEX_FILE` and related variables to the
//! hooks it runs. A build started from such a hook (a lint step in another
//! project's pre-commit hook, say) inherits them, and every git command it
//! runs then answers for the repository whose hook is running, whatever
//! directory the command runs in. This test sets those variables for the
//! whole process, which is why it is alone in its binary.
#![allow(dead_code)]

include!("../version_stamp.rs");

#[path = "common/stamp_repository.rs"]
mod stamp_repository;

use stamp_repository::Repository;

#[test]
fn a_hook_s_git_variables_do_not_redirect_the_stamp() {
    let engine = Repository::new();
    let other = Repository::new();
    // Give the other repository a different commit and a different index.
    other.write("src/lib.rs", "// another project\n");
    other.write("src/extra.rs", "// a file the engine does not have\n");
    other.commit("Another project's commit");
    let engine_commit = engine.head_of(&engine.path);
    let other_commit = other.head_of(&other.path);
    assert_ne!(engine_commit, other_commit);

    let other_git = other.path.join(".git");
    let values = [
        ("GIT_DIR", other_git.clone()),
        ("GIT_WORK_TREE", other.path.clone()),
        ("GIT_INDEX_FILE", other_git.join("index")),
        ("GIT_PREFIX", "src/".into()),
        ("GIT_COMMON_DIR", other_git.clone()),
        ("GIT_OBJECT_DIRECTORY", other_git.join("objects")),
    ];
    // Each variable alone, then all of them together.
    for set in (0..values.len())
        .map(|i| vec![i])
        .chain([(0..values.len()).collect()])
    {
        for (name, _) in &values {
            // SAFETY: this is the only test in its binary, so no other thread
            // reads or writes the environment.
            unsafe { std::env::remove_var(name) };
        }
        let mut names = Vec::new();
        for &i in &set {
            // SAFETY: as above.
            unsafe { std::env::set_var(values[i].0, &values[i].1) };
            names.push(values[i].0);
        }
        let checkout = match read_tree(&engine.path) {
            Ok(Tree::Checkout(checkout)) => checkout,
            other => panic!("with {names:?} set the engine read as {other:?}"),
        };
        assert_eq!(checkout.commit, engine_commit[..12], "with {names:?} set");
        assert!(
            !checkout.modified,
            "with {names:?} set the engine's clean tree reads as modified"
        );
    }
    for (name, _) in &values {
        // SAFETY: as above.
        unsafe { std::env::remove_var(name) };
    }
}
