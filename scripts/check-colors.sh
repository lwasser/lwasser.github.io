#!/usr/bin/env bash
# Flag colors hardcoded in theme SCSS. Colors belong in
# [params.theme.colors] in hugo.toml and are used as var(--color-*).
# _variables.scss and shadows are skipped (shadows use $shadow-* vars).
# Usage: scripts/check-colors.sh
set -uo pipefail

cd "$(dirname "$0")/.."
CSS_DIR="themes/law-hugo-clean/assets/css"

pattern='#[0-9a-fA-F]{3,8}\b|rgba?\(|hsla?\('
pattern="$pattern"'|:\s*(white|black|red|blue|green|orange|gray|grey)\s*;'

hits=$(grep -rnE "$pattern" "$CSS_DIR" --include='*.scss' \
  | grep -v '_variables.scss' \
  | grep -vE 'box-shadow|text-shadow' \
  | grep -vE '^\S+:\s*(//|/\*|\*)')

if [ -n "$hits" ]; then
  echo "$hits"
  echo
  echo "FAIL: $(echo "$hits" | wc -l | tr -d ' ') hardcoded colors."
  echo "Move each to hugo.toml and use var(--color-*)."
  exit 1
fi
echo "PASS: no hardcoded colors in $CSS_DIR"
