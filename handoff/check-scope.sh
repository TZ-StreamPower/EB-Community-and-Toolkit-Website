#!/usr/bin/env bash
set -euo pipefail
base=${1:-origin/main}
if (( $# )); then shift; fi
branch=$(git branch --show-current)
case "$branch" in
  codex/*) writer=codex ;;
  claude/*) writer=claude ;;
  *) echo "Expected a codex/ or claude/ branch" >&2; exit 2 ;;
esac
if [[ -n $(git status --porcelain) ]]; then
  echo "Commit scoped changes or isolate pending work first" >&2
  exit 2
fi
tmp=$(mktemp -d)
trap 'rm -rf "$tmp"' EXIT
git diff --no-renames --name-only -z "$base...HEAD" > "$tmp/mine"
failed=0
while IFS= read -r -d '' path; do
  case "$writer:$path" in
    codex:docs/peer-review-*|codex:docs/EB-Toolkit-Review-*|codex:docs/codex/*|codex:handoff/references/m6_2156_jugendstil-layout/*|codex:handoff/CLAUDE-TOOLKIT.md|codex:AGENTS.md|codex:CLAUDE.md|codex:handoff/check-scope.sh) ;;
    claude:src/*|claude:public/illustrations/*|claude:docs/claude/*) ;;
    *) echo "Outside scope: $path"; failed=1 ;;
  esac
done < "$tmp/mine"
for peer in "$@"; do
  git diff --no-renames --name-only -z "$base...$peer" > "$tmp/peer"
  while IFS= read -r -d '' path; do
    if grep -Fzxq -- "$path" "$tmp/peer"; then
      echo "Overlap with $peer: $path"
      failed=1
    fi
  done < "$tmp/mine"
done
exit "$failed"
