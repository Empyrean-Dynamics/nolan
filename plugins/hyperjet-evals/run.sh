#!/usr/bin/env bash
# Run this suite against the plugin in ../hyperjet.
#
# `claude plugin eval` reads cases only from inside a plugin root, and the
# suite lives beside plugins/hyperjet so that the folder submitted to the
# plugin directory holds only the skill, its manifest, its icon and its README.
# This assembles both in a temporary folder, runs the harness there and writes
# the results to results/<UTC timestamp>/ beside this script, unless
# --output-dir is given. Every argument passes through to the harness.
#
# The temporary folder's name says nothing about the project: an agent can see
# its own paths, and in the arm without the plugin a path that names the crate
# would give the answer away.
#
# Rust: the harness's sandbox cannot read the operator's ~/.rustup, so each
# case gets a scaffold, which runs before the agent starts and places the
# installed stable toolchain in the run's own home the way rustup-init does.
# The sandbox refuses writes under ~/.cargo, so the crate cache goes to
# ~/.local/share/cargo.
set -euo pipefail

suite="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
plugin="$(cd "$suite/../hyperjet" && pwd)"
toolchain="$(rustc +stable --print sysroot)"
rustup="$(command -v rustup)"
work="$(mktemp -d "${TMPDIR:-/tmp}/run.XXXXXX")"
trap 'rm -rf "$work"' EXIT

cp -R "$plugin" "$work/plugin"
mkdir "$work/plugin/evals"
for prompt in "$suite"/*/prompt.md; do
  case_dir="$(dirname "$prompt")"
  name="$(basename "$case_dir")"
  target="$work/plugin/evals/$name"
  cp -R "$case_dir" "$target"
  printf 'schema_version: "1.1"\nname: %s\ncontext:\n  scaffold_script: scaffold.sh\n' "$name" > "$target/case.yaml"
  {
    printf '#!/usr/bin/env bash\nset -euo pipefail\ntoolchain=%q\nrustup=%q\n' "$toolchain" "$rustup"
    cat <<'SCAFFOLD'
name="$(basename "$toolchain")"
home="$HOME/.rustup/toolchains/$name"
mkdir -p "$home/share" "$HOME/.cargo/bin" "$HOME/.local/share/cargo"
# A copy-on-write clone where the file system has one, a plain copy elsewhere.
clone() { cp -c -R "$1" "$2" 2>/dev/null || cp -R "$1" "$2"; }
for entry in "$toolchain"/*; do
  [ "$(basename "$entry")" = share ] || clone "$entry" "$home/"
done
for entry in "$toolchain"/share/*; do
  [ "$(basename "$entry")" = doc ] || clone "$entry" "$home/share/"
done
printf 'version = "12"\ndefault_toolchain = "%s"\nprofile = "default"\n\n[overrides]\n' "$name" > "$HOME/.rustup/settings.toml"
clone "$rustup" "$HOME/.cargo/bin/rustup"
for tool in cargo cargo-clippy cargo-fmt clippy-driver rustc rustdoc rustfmt; do
  ln -s rustup "$HOME/.cargo/bin/$tool"
done
for rc in .profile .bashrc .zshenv; do
  printf 'export CARGO_HOME="$HOME/.local/share/cargo"\nexport PATH="$HOME/.cargo/bin:$PATH"\n' >> "$HOME/$rc"
done
here="$(dirname "$0")"
[ ! -d "$here/project" ] || cp -R "$here/project/." ./
SCAFFOLD
  } > "$target/scaffold.sh"
  chmod +x "$target/scaffold.sh"
done

out=""
for arg in "$@"; do
  case "$arg" in
    --output-dir | --output-dir=*) out="given" ;;
  esac
done
arguments=("$@")
if [ -z "$out" ]; then
  results="$suite/results/$(date -u +%Y%m%dT%H%M%SZ)"
  mkdir -p "$results"
  arguments=(--output-dir "$results" "$@")
fi

# The operator's ~/.cargo/bin stays off PATH: what is installed there is the
# operator's, and an agent lists it.
cd "$work"
PATH="$HOME/.local/bin:/opt/homebrew/bin:/usr/local/bin:/usr/bin:/bin:/usr/sbin:/sbin" \
  claude plugin eval "$work/plugin" "${arguments[@]}"
