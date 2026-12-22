#!/usr/bin/env bash
# Build the site with local Hugo and with Hugo 0.118.2 (the CI version).
# Fails on build errors; prints any WARN/ERROR lines.
# Usage: scripts/build.sh [--install-0118]
set -euo pipefail

cd "$(dirname "$0")/.."
CI_VERSION="0.118.2"
CI_DIR="$HOME/.cache/hugo-$CI_VERSION"
CI_HUGO="$CI_DIR/hugo"
status=0

run_build() {
  local label="$1" bin="$2" dest="$3"
  echo "== Build: $label ($("$bin" version | cut -d' ' -f2))"
  local log
  if ! log=$("$bin" --gc --minify -d "$dest" 2>&1); then
    echo "$log"
    echo "FAIL: $label build"
    status=1
    return
  fi
  local issues
  issues=$(echo "$log" | grep -E "WARN|ERROR" || true)
  if [ -n "$issues" ]; then
    echo "$issues"
    echo "PASS with warnings: $label"
  else
    echo "PASS: $label"
  fi
}

if [ "${1:-}" = "--install-0118" ] && [ ! -x "$CI_HUGO" ]; then
  mkdir -p "$CI_DIR"
  url="https://github.com/gohugoio/hugo/releases/download/v$CI_VERSION"
  url="$url/hugo_extended_${CI_VERSION}_darwin-universal.tar.gz"
  curl -sSL "$url" | tar -xz -C "$CI_DIR" hugo
fi

run_build "local" "$(command -v hugo)" "public"

if [ -x "$CI_HUGO" ]; then
  tmp=$(mktemp -d)
  run_build "CI $CI_VERSION" "$CI_HUGO" "$tmp"
  rm -rf "$tmp"
else
  echo "SKIP: Hugo $CI_VERSION not installed."
  echo "      Run scripts/build.sh --install-0118 to add it."
fi

exit $status
