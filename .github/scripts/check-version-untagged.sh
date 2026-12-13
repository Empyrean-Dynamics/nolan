#!/usr/bin/env bash
# Fail when the manifest version names a tag that sits on another commit.
#
#   check-version-untagged.sh [<remote>]
#
# A tag is placed on a commit whose manifest already holds the tag's version,
# and the next commit moves the manifest on (to X.Y.Z-dev). A commit that
# still carries a tagged version would report itself as that candidate or
# release, so this check refuses it.
#
# The check is of HEAD and of the Cargo.toml checked out with it. <remote>
# defaults to origin and is asked for the tag, because a CI checkout carries
# none. On a pull request HEAD is the merge commit, which no tag is on, so a
# manifest that names an existing tag always fails there.
#
# Exit 0: no such tag, or the tag is on HEAD itself. Exit 1: the tag is on
# another commit. Exit 2: the remote or the manifest could not be read.
set -u
remote=${1:-origin}
top=$(git rev-parse --show-toplevel) || {
    echo "check-version-untagged: not in a git working tree" >&2
    exit 2
}
commit=$(git rev-parse --verify --quiet 'HEAD^{commit}') || {
    echo "check-version-untagged: HEAD names no commit" >&2
    exit 2
}
# The version of the [package] table.
version=$(awk '
    /^\[/ { in_package = ($0 == "[package]") }
    in_package && /^version[[:space:]]*=/ {
        if (match($0, /"[^"]+"/)) { print substr($0, RSTART + 1, RLENGTH - 2) }
        exit
    }' "$top/Cargo.toml")
if [ -z "$version" ]; then
    echo "check-version-untagged: no package version in $top/Cargo.toml" >&2
    exit 2
fi
tag="refs/tags/v${version}"
# Both the tag and, for an annotated tag, the commit it points at.
listing=$(git ls-remote --tags "$remote" "$tag" "${tag}^{}") || {
    echo "::error::could not ask ${remote} for ${tag}"
    exit 2
}
if [ -z "$listing" ]; then
    echo "OK: Cargo.toml says ${version} and v${version} is not tagged."
    exit 0
fi
tagged=$(printf '%s\n' "$listing" | awk -v t="${tag}^{}" '$2 == t { print $1 }')
[ -n "$tagged" ] || tagged=$(printf '%s\n' "$listing" | awk -v t="$tag" '$2 == t { print $1 }')
if [ "$tagged" = "$commit" ]; then
    echo "OK: v${version} is the tag of this commit."
    exit 0
fi
echo "::error::Cargo.toml says ${version}, and v${version} is already tagged on ${tagged:0:12}. The commit after a tag moves the manifest on to the next -dev version."
exit 1
