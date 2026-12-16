//! The library writes nothing to the terminal and reads no environment
//! variable while it runs: a caller's output and a caller's results are the
//! caller's alone. Unit-test modules may print, so they are left out.
//!
//! The test reads the sources as `cargo fmt` lays them out, which the lint job
//! enforces: a unit-test module is a `#[cfg(test)]` line at the start of a line,
//! perhaps more attributes, then `mod <name> {`, and it ends at the first line
//! that starts with `}`. A module that never ends stops the test. Compile-time
//! macros (`env!`, `option_env!`) are not run-time reads and are allowed.

use std::fs;
use std::path::{Path, PathBuf};

fn rust_files(dir: &Path, found: &mut Vec<PathBuf>) {
    for entry in fs::read_dir(dir).unwrap() {
        let path = entry.unwrap().path();
        if path.is_dir() {
            rust_files(&path, found);
        } else if path.extension().is_some_and(|e| e == "rs") {
            found.push(path);
        }
    }
}

/// The numbered lines of `text` outside its unit-test modules and comments.
fn library_lines<'a>(path: &Path, text: &'a str) -> Vec<(usize, &'a str)> {
    let lines: Vec<&str> = text.lines().collect();
    let mut kept = Vec::new();
    let mut i = 0;
    while i < lines.len() {
        if lines[i] == "#[cfg(test)]" {
            let mut m = i + 1;
            while m < lines.len() && lines[m].starts_with("#[") {
                m += 1;
            }
            if m < lines.len() && lines[m].starts_with("mod ") && lines[m].ends_with('{') {
                let close = (m + 1..lines.len())
                    .find(|&j| lines[j].starts_with('}'))
                    .unwrap_or_else(|| {
                        panic!("{}:{}: test module never ends", path.display(), m + 1)
                    });
                i = close + 1;
                continue;
            }
        }
        if !lines[i].trim_start().starts_with("//") {
            kept.push((i + 1, lines[i]));
        }
        i += 1;
    }
    kept
}

/// Prints, writes to the terminal's streams, and anything from `std::env`.
const FORBIDDEN: [&str; 8] = [
    "println!",
    "print!",
    "eprintln!",
    "eprint!",
    "dbg!",
    "env::",
    "stderr",
    "stdout",
];

fn findings(path: &Path, text: &str) -> Vec<String> {
    let mut found = Vec::new();
    for (number, line) in library_lines(path, text) {
        if FORBIDDEN.iter().any(|word| line.contains(word)) {
            found.push(format!("{}:{number}: {}", path.display(), line.trim()));
        }
    }
    found
}

#[test]
fn library_code_prints_nothing_and_reads_no_environment() {
    let mut files = Vec::new();
    rust_files(
        &PathBuf::from(env!("CARGO_MANIFEST_DIR")).join("src"),
        &mut files,
    );
    assert!(files.len() > 10, "{files:?}");
    let found: Vec<String> = files
        .iter()
        .flat_map(|path| findings(path, &fs::read_to_string(path).unwrap()))
        .collect();
    assert!(found.is_empty(), "{}", found.join("\n"));
}

/// The scan itself: a print or read in library code is found, one in a
/// unit-test module is not (attributes may come between `#[cfg(test)]` and
/// the module), and library code after a test module is read again.
#[test]
fn the_scan_finds_a_print_outside_tests_only() {
    let text = "\
pub fn f() {
    eprintln!(\"library\");
}

#[cfg(test)]
#[allow(clippy::needless_range_loop)]
mod tests {
    #[test]
    fn t() {
        println!(\"test\");
    }
}

pub fn g() {
    // println!(\"a comment\");
    let _ = std::env::vars();
    let _ = writeln!(std::io::stderr(), \"x\");
}
";
    let found = findings(Path::new("x.rs"), text);
    assert_eq!(found.len(), 3, "{found:?}");
    assert!(found[0].starts_with("x.rs:2:"), "{found:?}");
    assert!(found[1].starts_with("x.rs:16:"), "{found:?}");
    assert!(found[2].starts_with("x.rs:17:"), "{found:?}");
}

#[test]
#[should_panic(expected = "test module never ends")]
fn a_test_module_that_never_ends_stops_the_scan() {
    findings(
        Path::new("x.rs"),
        "#[cfg(test)]\nmod tests {\n    fn t() {}\n",
    );
}
