//! The machine and the source tree a measurement was made on. Nothing here
//! records a host name, a user name or a path.

use std::path::Path;
use std::process::Command;

pub fn manifest_dir() -> &'static Path {
    Path::new(env!("CARGO_MANIFEST_DIR"))
}

/// The repository root: the hyperjet crate this evidence is for.
pub fn repo_root() -> &'static Path {
    manifest_dir()
        .parent()
        .expect("evidence/ sits inside the repository")
}

fn run(cmd: &str, args: &[&str]) -> Option<String> {
    let o = Command::new(cmd).args(args).output().ok()?;
    o.status
        .success()
        .then(|| String::from_utf8_lossy(&o.stdout).trim().to_string())
}

pub fn git(args: &[&str]) -> Option<String> {
    let root = repo_root().to_str()?;
    let mut a = vec!["-C", root];
    a.extend_from_slice(args);
    run("git", &a)
}

pub fn cpu() -> String {
    if cfg!(target_os = "macos")
        && let Some(s) = run("sysctl", &["-n", "machdep.cpu.brand_string"])
    {
        return s;
    }
    if let Ok(t) = std::fs::read_to_string("/proc/cpuinfo") {
        for l in t.lines() {
            if let Some(v) = l.strip_prefix("model name") {
                return v.trim_start_matches([' ', '\t', ':']).trim().to_string();
            }
        }
    }
    "unknown".into()
}

pub fn os() -> String {
    if cfg!(target_os = "macos")
        && let Some(v) = run("sw_vers", &["-productVersion"])
    {
        return format!("macOS {v}");
    }
    if let Ok(t) = std::fs::read_to_string("/etc/os-release") {
        for l in t.lines() {
            if let Some(v) = l.strip_prefix("PRETTY_NAME=") {
                return v.trim_matches('"').to_string();
            }
        }
    }
    std::env::consts::OS.into()
}

/// A short id from the CPU name: `apple-m3-max`.
pub fn default_platform_id() -> String {
    let mut id = String::new();
    for c in cpu().to_lowercase().chars() {
        if c.is_ascii_alphanumeric() {
            id.push(c);
        } else if !id.ends_with('-') && !id.is_empty() {
            id.push('-');
        }
    }
    id.trim_end_matches('-').to_string()
}

pub fn load1() -> f64 {
    let mut l = [0.0f64; 3];
    // SAFETY: getloadavg writes at most 3 doubles.
    let n = unsafe { libc::getloadavg(l.as_mut_ptr(), 3) };
    if n < 1 { f64::NAN } else { l[0] }
}

/// Current UTC time as `2026-12-13T20:52:00Z`.
pub fn utc_now() -> String {
    let secs = std::time::SystemTime::now()
        .duration_since(std::time::UNIX_EPOCH)
        .unwrap()
        .as_secs() as i64;
    let (days, rem) = (secs.div_euclid(86400), secs.rem_euclid(86400));
    // Civil from days (Howard Hinnant).
    let z = days + 719468;
    let era = z.div_euclid(146097);
    let doe = z.rem_euclid(146097);
    let yoe = (doe - doe / 1460 + doe / 36524 - doe / 146096) / 365;
    let y = yoe + era * 400;
    let doy = doe - (365 * yoe + yoe / 4 - yoe / 100);
    let mp = (5 * doy + 2) / 153;
    let d = doy - (153 * mp + 2) / 5 + 1;
    let m = if mp < 10 { mp + 3 } else { mp - 9 };
    let y = if m <= 2 { y + 1 } else { y };
    format!(
        "{y:04}-{m:02}-{d:02}T{:02}:{:02}:{:02}Z",
        rem / 3600,
        rem % 3600 / 60,
        rem % 60
    )
}

/// The version of the parent manifest, `1.16.0-dev`.
pub fn manifest_version() -> String {
    let t = std::fs::read_to_string(repo_root().join("Cargo.toml")).expect("the parent Cargo.toml");
    let mut in_package = false;
    for l in t.lines() {
        let l = l.trim();
        if l.starts_with('[') {
            in_package = l == "[package]";
        } else if in_package && let Some(v) = l.strip_prefix("version") {
            return v
                .trim_start_matches([' ', '='])
                .trim()
                .trim_matches('"')
                .to_string();
        }
    }
    panic!("no version in the parent Cargo.toml");
}

/// `git rev-parse HEAD:src`: the tree of the library sources.
pub fn src_tree() -> Option<String> {
    git(&["rev-parse", "HEAD:src"])
}

pub fn commit() -> Option<String> {
    git(&["rev-parse", "HEAD"])
}

/// `git rev-parse HEAD:evidence/src`: the tree of the measuring code.
pub fn evidence_tree() -> Option<String> {
    git(&["rev-parse", "HEAD:evidence/src"])
}

/// Whether what is measured or what measures differs from the commit: the
/// library sources and manifest, or anything of this crate but its results.
pub fn sources_dirty() -> bool {
    git(&[
        "status",
        "--porcelain",
        "--",
        "src",
        "Cargo.toml",
        "evidence",
        ":(exclude)evidence/results",
    ])
    .map(|s| !s.is_empty())
    .unwrap_or(true)
}
