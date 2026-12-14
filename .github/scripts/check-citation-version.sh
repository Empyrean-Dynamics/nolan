#!/usr/bin/env bash
# Fail when CITATION.cff cites a version it should not.
#
#   check-citation-version.sh [<directory>]
#
# The citation names a version someone can obtain, so it moves only on the
# commit that is tagged:
# - Cargo.toml at a candidate (X.Y.Z-rc.N) or a release (X.Y.Z): CITATION.cff
#   `version:` must equal it. The release workflow runs this same script on
#   the tag, so what passes here passes there.
# - Cargo.toml at untagged work (X.Y.Z-dev): the citation stays at the last
#   tag. It must not cite a development version, a version above X.Y.Z, nor
#   X.Y.Z itself, which is not released yet. A candidate of X.Y.Z is the last
#   tag once one is cut.
#
# What it cannot see: whether the cited version was in fact tagged, and
# whether `date-released:` is that tag's date.
#
# <directory> holds Cargo.toml and CITATION.cff and defaults to the root of
# the repository this script is in. Values may be quoted, and lines may end
# in a carriage return.
#
# Exit 0: the citation is right. Exit 1: it is not. Exit 2: a version could
# not be read.
set -u
here=$(cd "$(dirname "$0")" && pwd)
directory=${1:-$here/../..}
# The version of the [package] table.
manifest=$(tr -d '\r' < "$directory/Cargo.toml" 2>/dev/null | awk '
    /^\[/ { in_package = ($0 == "[package]") }
    in_package && /^version[[:space:]]*=/ {
        if (match($0, /"[^"]+"/)) { print substr($0, RSTART + 1, RLENGTH - 2) }
        exit
    }')
citation=$(awk '
    /^version:/ {
        value = $0
        sub(/^version:[[:space:]]*/, "", value)
        sub(/[[:space:]]*(#.*)?$/, "", value)
        gsub(/^["\047]|["\047]$/, "", value)
        print value
        exit
    }' "$directory/CITATION.cff" 2>/dev/null)
if [ -z "$manifest" ] || [ -z "$citation" ]; then
    echo "check-citation-version: could not read Cargo.toml (${manifest:-none}) and CITATION.cff (${citation:-none}) in $directory" >&2
    exit 2
fi
case "$manifest" in
*-dev)
    number=${manifest%-dev}
    cited=${citation%%-*}
    # The lower of the two numbers, in version order.
    lower=$(printf '%s\n%s\n' "$number" "$cited" | sort -V | head -n 1)
    reason=""
    case "$citation" in
    *-dev) reason="a development version" ;;
    "$number") reason="the release that is not out yet" ;;
    "$number"-rc.*) ;;
    *) [ "$lower" = "$cited" ] && [ "$cited" != "$number" ] || reason="a version that is not below ${number}" ;;
    esac
    if [ -n "$reason" ]; then
        echo "::error::Cargo.toml is at ${manifest}, untagged work, and CITATION.cff cites ${citation}: ${reason}. The citation stays at the last tagged version until ${number} is cut."
        exit 1
    fi
    echo "OK: Cargo.toml is at ${manifest} and CITATION.cff cites ${citation}."
    ;;
*)
    if [ "$manifest" != "$citation" ]; then
        echo "::error::Cargo.toml is at ${manifest}, a version to be tagged, and CITATION.cff cites ${citation}. The commit that is tagged sets both."
        exit 1
    fi
    echo "OK: Cargo.toml and CITATION.cff are both at ${manifest}."
    ;;
esac
exit 0
