//! Holds the files a coding agent reads to the rules of the places that serve
//! them: the plugin folder, the two marketplace manifests and `context7.json`.
//! All of them are served from the `release` branch exactly as tagged, so a
//! mistake here reaches people and cannot be corrected on that tag.
//!
//! The examples inside the skill are compiled as doctests (`SkillDoctests` in
//! `src/lib.rs`), not here.

use serde_json::Value;
use std::fs;
use std::path::{Path, PathBuf};

const PLUGIN: &str = "plugins/hyperjet";
const SKILL: &str = "plugins/hyperjet/skills/hyperjet";

fn root() -> PathBuf {
    PathBuf::from(env!("CARGO_MANIFEST_DIR"))
}

fn read(path: &str) -> String {
    let path = root().join(path);
    fs::read_to_string(&path).unwrap_or_else(|e| panic!("cannot read {}: {e}", path.display()))
}

fn json(path: &str) -> Value {
    serde_json::from_str(&read(path)).unwrap_or_else(|e| panic!("{path} is not JSON: {e}"))
}

/// Every file under `dir`, links not followed, without the Finder's leftovers.
fn files(dir: &Path) -> Vec<PathBuf> {
    let mut found = Vec::new();
    for entry in fs::read_dir(dir).unwrap() {
        let entry = entry.unwrap();
        if entry.file_name() == ".DS_Store" {
            continue;
        }
        if entry.file_type().unwrap().is_dir() {
            found.extend(files(&entry.path()));
        } else {
            found.push(entry.path());
        }
    }
    found.sort();
    found
}

/// The plugin documents the crate of the same commit.
#[test]
fn plugin_version_is_the_crate_version() {
    let plugin = json("plugins/hyperjet/.claude-plugin/plugin.json");
    assert_eq!(
        plugin["version"],
        env!("CARGO_PKG_VERSION"),
        "plugin.json and Cargo.toml change together"
    );
}

#[test]
fn marketplace_serves_this_plugin_from_the_release_branch() {
    let marketplace = json(".claude-plugin/marketplace.json");
    let plugin = json("plugins/hyperjet/.claude-plugin/plugin.json");
    let entries = marketplace["plugins"].as_array().unwrap();
    assert_eq!(entries.len(), 1);
    let entry = &entries[0];
    assert_eq!(entry["source"]["ref"], "release");
    assert_eq!(entry["source"]["path"], PLUGIN);
    for key in [
        "name",
        "displayName",
        "description",
        "homepage",
        "repository",
        "license",
        "keywords",
    ] {
        assert_eq!(
            entry[key], plugin[key],
            "{key} differs between the manifests"
        );
    }
}

/// The portable manifest of Agent Plugins 1.0 (agent-plugins.org), which
/// GitHub Copilot reads, beside Claude's. Its schema admits no other fields,
/// and where both manifests exist that format takes this one as the
/// authority, so each field it shares must say what Claude's says.
#[test]
fn portable_manifest_says_what_the_claude_manifest_says() {
    let portable = json("plugins/hyperjet/plugin.json");
    let claude = json("plugins/hyperjet/.claude-plugin/plugin.json");
    assert_eq!(
        portable["$schema"],
        "https://agent-plugins.org/schemas/1.0.0/plugin.schema.json"
    );
    let shared = [
        "name",
        "version",
        "description",
        "author",
        "homepage",
        "repository",
        "license",
        "keywords",
    ];
    let mut fields: Vec<&str> = portable
        .as_object()
        .unwrap()
        .keys()
        .map(String::as_str)
        .collect();
    fields.sort_unstable();
    let mut expected = shared.to_vec();
    expected.push("$schema");
    expected.sort_unstable();
    assert_eq!(fields, expected, "fields of plugins/hyperjet/plugin.json");
    for key in shared {
        assert_eq!(
            portable[key], claude[key],
            "{key} differs between the manifests"
        );
    }
}

/// What Anthropic's plugin directory accepts from a publisher that is not a
/// verified organization: Markdown, text, JSON, YAML, images and a license;
/// nothing that starts with `#!`; UTF-8 without NUL bytes, at most 500 KiB of
/// text together; no symbolic links. The eval suite holds scripts, so it sits
/// beside the plugin.
#[test]
fn plugin_folder_holds_only_what_the_plugin_directory_accepts() {
    let mut text_bytes = 0;
    let all = files(&root().join(PLUGIN));
    assert!(all.len() >= 6, "{all:?}");
    for path in all {
        let meta = fs::symlink_metadata(&path).unwrap();
        assert!(
            !meta.file_type().is_symlink(),
            "symbolic link: {}",
            path.display()
        );
        let extension = path.extension().and_then(|e| e.to_str()).unwrap_or("");
        if ["png", "jpg", "jpeg", "gif", "webp", "ico"].contains(&extension) {
            continue;
        }
        assert!(
            ["md", "txt", "json", "yaml", "yml"].contains(&extension) || path.ends_with("LICENSE"),
            "file type: {}",
            path.display()
        );
        let data = fs::read(&path).unwrap();
        assert!(
            !data.starts_with(b"#!"),
            "starts with #!: {}",
            path.display()
        );
        assert!(!data.contains(&0), "NUL byte: {}", path.display());
        assert!(
            String::from_utf8(data.clone()).is_ok(),
            "not UTF-8: {}",
            path.display()
        );
        text_bytes += data.len();
    }
    assert!(text_bytes <= 500 * 1024, "{text_bytes} bytes of text");
    assert!(!root().join(PLUGIN).join("evals").exists());
}

#[test]
fn plugin_icon_is_a_square_png_the_directory_accepts() {
    let plugin = json("plugins/hyperjet/.claude-plugin/plugin.json");
    let data = fs::read(root().join(PLUGIN).join(plugin["icon"].as_str().unwrap())).unwrap();
    assert!(data.starts_with(b"\x89PNG\r\n\x1a\n") && &data[12..16] == b"IHDR");
    let side = |at: usize| u32::from_be_bytes(data[at..at + 4].try_into().unwrap());
    assert_eq!(side(16), side(20));
    assert!((512..=2048).contains(&side(16)), "{} px", side(16));
    assert!(data.len() < 2 * 1024 * 1024);
}

/// The limits of the skill format: a name equal to its folder, a description
/// of at most 1024 characters, and a body short enough to load whole.
#[test]
fn skill_head_is_valid_and_its_references_exist() {
    let skill = read(&format!("{SKILL}/SKILL.md"));
    let mut parts = skill.splitn(3, "---\n");
    assert_eq!(parts.next(), Some(""));
    let head = parts.next().unwrap();
    let body = parts.next().unwrap();
    let field = |name: &str| {
        head.lines()
            .find_map(|l| l.strip_prefix(name)?.strip_prefix(": "))
            .unwrap_or_else(|| panic!("no {name}"))
            .trim_matches('"')
    };
    assert_eq!(field("name"), "hyperjet");
    let description = field("description").chars().count();
    assert!(
        (1..=1024).contains(&description),
        "{description} characters"
    );
    assert!(body.lines().count() <= 500);
    let references: Vec<_> = files(&root().join(SKILL).join("references"));
    assert!(!references.is_empty());
    for path in references {
        let name = format!("references/{}", path.file_name().unwrap().to_str().unwrap());
        assert!(
            body.contains(&format!("`{name}`")),
            "{name} is never named in SKILL.md"
        );
    }
}

/// Public copy names the product `hyperjet`; the repository's name appears in
/// links and where the two are told apart. No em dashes.
#[test]
fn agent_files_follow_the_copy_rules() {
    let mut texts: Vec<_> = files(&root().join(PLUGIN))
        .into_iter()
        .filter(|p| p.extension().is_some_and(|e| e != "png"))
        .collect();
    texts.push(root().join("context7.json"));
    texts.push(root().join(".claude-plugin/marketplace.json"));
    // The front pages of crates.io and docs.rs.
    texts.push(root().join("README.md"));
    texts.push(root().join("src/lib.rs"));
    for path in texts {
        let text = fs::read_to_string(&path).unwrap();
        assert!(!text.contains('\u{2014}'), "em dash in {}", path.display());
        assert!(
            !text.contains("tree/main/plugins"),
            "{} links to main",
            path.display()
        );
    }
}

/// Other agents look for skills in these two places.
#[test]
fn skill_links_for_other_agents_resolve() {
    for link in [".agents/skills/hyperjet", ".claude/skills/hyperjet"] {
        let target = fs::canonicalize(root().join(link))
            .unwrap_or_else(|e| panic!("{link} does not resolve: {e}"));
        assert_eq!(target, fs::canonicalize(root().join(SKILL)).unwrap());
    }
}

/// Context7 takes at most 50 rules of at most 255 characters and drops a
/// longer one without a word.
#[test]
fn context7_rules_fit_its_limits() {
    let file = json("context7.json");
    assert_eq!(file["branch"], "release");
    let rules = file["rules"].as_array().unwrap();
    assert!((1..=50).contains(&rules.len()));
    for rule in rules {
        let rule = rule.as_str().unwrap();
        let length = rule.chars().count();
        assert!(length <= 255, "{length} characters: {rule}");
    }
    for folder in file["folders"].as_array().unwrap() {
        assert!(root().join(folder.as_str().unwrap()).is_dir(), "{folder}");
    }
}

/// The suite runs against the plugin beside it, every case is graded, and no
/// prompt gives the crate's name away.
#[test]
fn eval_suite_is_complete_and_names_nothing() {
    let suite = root().join("plugins/hyperjet-evals");
    let mut cases = 0;
    for entry in fs::read_dir(&suite).unwrap() {
        let case = entry.unwrap().path();
        let Ok(prompt) = fs::read_to_string(case.join("prompt.md")) else {
            continue;
        };
        cases += 1;
        let mut seen = vec![prompt];
        if case.join("project").is_dir() {
            let project = files(&case.join("project"));
            seen.extend(project.iter().map(|p| fs::read_to_string(p).unwrap()));
        }
        for text in seen {
            let text = text.to_lowercase();
            for name in ["hyperjet", "nolan", "empyrean"] {
                assert!(!text.contains(name), "{} names {name}", case.display());
            }
        }
        assert!(
            !files(&case.join("graders")).is_empty(),
            "{}",
            case.display()
        );
    }
    assert_eq!(cases, 10);
}
