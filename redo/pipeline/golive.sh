#!/bin/bash
# Make finished lessons live: take each lesson's files from a week-branch commit, rebuild every published page
# (so links and playlists between lessons stay right), publish, commit, push and deploy.
# Run it only in the main checkout: wrangler uploads all of web/, so a deploy from a worktree drops other lessons.
# usage: redo/pipeline/golive.sh COMMIT LID [LID...]     (COMMIT is the one a week session reported as ready)
#        redo/pipeline/golive.sh --dry COMMIT LID ...    (take the files and rebuild, but no commit, push or deploy)
set -euo pipefail
cd "$(git rev-parse --show-toplevel)"
DRY=0; [ "${1:-}" = "--dry" ] && { DRY=1; shift; }
SHA=$1; shift
PY=~/voice-samples/.venv/bin/python
WRANGLER=/Users/arunav/.npm/_npx/32026684e21afda6/node_modules/.bin/wrangler
[ "$(git rev-parse --git-common-dir)" = ".git" ] || { echo "run this in the main checkout"; exit 1; }
BASE=$(git merge-base HEAD "$SHA")

for L in "$@"; do
  paths=$(git diff --name-only --diff-filter=AMR "$BASE" "$SHA" | grep -E "^redo/(content/$L[.]|content/videos/$L-|videos/$L-|site/scenes/$L[.]js$|sample/$L/)" || true)
  [ -n "$paths" ] || { echo "no files for $L in $SHA"; exit 1; }
  git show "$SHA:redo/sample/$L/media.json" >/dev/null 2>&1 || { echo "$L has no media.json in $SHA: not ready"; exit 1; }
  echo "$paths" | xargs git checkout "$SHA" --
  echo "took $L: $(echo "$paths" | wc -l | tr -d ' ') files"
done

# library.js: a week may add objects; join its additions to ours with a 3-way merge
if ! git diff --quiet "$BASE" "$SHA" -- redo/site/library.js; then
  t=$(mktemp -d); git show "$BASE:redo/site/library.js" > "$t/base"; git show "$SHA:redo/site/library.js" > "$t/theirs"
  git merge-file redo/site/library.js "$t/base" "$t/theirs" || { echo "library.js merge conflict: fix it, then run again"; exit 1; }
  echo "merged library.js additions"
fi

# rebuild and publish every lesson that is live, plus the new ones
live=$( (ls web/redo; printf '%s\n' "$@") | grep -E '^(w[0-9]+(d[0-9]+|s)?|pyd[0-9]+)$' | sort -u)
for L in $live; do
  $PY redo/pipeline/lesson.py "$L" build >/dev/null && $PY redo/pipeline/lesson.py "$L" publish >/dev/null && echo "built and published $L"
done

python3 redo/pipeline/live_index.py   # the main page sends live lessons to their redo page

[ $DRY = 1 ] && { echo "dry run: nothing committed"; exit 0; }
git add redo/content redo/videos redo/site redo/sample web/redo web/index.html
git commit -q -m "Go live: $*

Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>"
git push -q origin HEAD
"$WRANGLER" deploy 2>&1 | grep -v '@\|ALLOWED' | grep -E 'Uploaded|Deployed|Version|rror' || true
echo "live: $* ($(git log -1 --format=%h))"
