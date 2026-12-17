#!/bin/bash
# Make finished lessons live: take each lesson's files from a week-branch commit, rebuild every published page
# (so links and playlists between lessons stay right), publish, commit, push and deploy.
# Run it only in the main checkout: wrangler uploads all of web/, so a deploy from a worktree drops other lessons.
# usage: redo/pipeline/golive.sh COMMIT LID [LID...]     (COMMIT is the one a week session reported as ready)
#        redo/pipeline/golive.sh LID@COMMIT [LID@COMMIT...]   (lessons from several week branches in one go)
#        add --dry first to take the files and rebuild, with no commit, push or deploy
#        redo/pipeline/golive.sh --rebuild "WHY"   (no lesson files: music.py on every live lesson, which remakes
#        only the scores it must, then rebuild and publish every live page; for a pipeline change)
set -euo pipefail
cd "$(git rev-parse --show-toplevel)"
DRY=0; [ "${1:-}" = "--dry" ] && { DRY=1; shift; }
REBUILD=0; WHY=""; [ "${1:-}" = "--rebuild" ] && { REBUILD=1; WHY=${2:-a pipeline change}; shift $#; }
[ $REBUILD = 1 ] || case "$1" in *@*) SHA="";; *) SHA=$1; shift;; esac
PY=~/voice-samples/.venv/bin/python
WRANGLER=/Users/arunav/.npm/_npx/32026684e21afda6/node_modules/.bin/wrangler
[ "$(git rev-parse --git-common-dir)" = ".git" ] || { echo "run this in the main checkout"; exit 1; }

LIDS=(); SHAS=()
for a in "$@"; do case "$a" in *@*) LIDS+=("${a%@*}"); SHAS+=("${a#*@}");; *) LIDS+=("$a"); SHAS+=("$SHA");; esac; done

if [ $REBUILD = 0 ]; then
for i in "${!LIDS[@]}"; do
  L=${LIDS[$i]}; S=${SHAS[$i]}; BASE=$(git merge-base HEAD "$S")
  paths=$(git diff --name-only --diff-filter=AMR "$BASE" "$S" | grep -E "^redo/(content/$L[.]|content/videos/$L-|videos/$L-|site/scenes/$L[.]js$|site/figs/$L[.]js$|sample/$L/)" || true)
  ONMAIN=0; if [ -z "$paths" ] && git merge-base --is-ancestor "$S" HEAD; then ONMAIN=1; paths=$(git diff --name-only --diff-filter=AMR "$S^" "$S" | grep -E "^redo/(content/$L[.]|content/videos/$L-|videos/$L-|site/scenes/$L[.]js$|site/figs/$L[.]js$|sample/$L/)" || true); fi
  [ -n "$paths" ] || { echo "no files for $L in $S"; exit 1; }
  git show "$S:redo/sample/$L/media.json" >/dev/null 2>&1 || echo "$L has no sound in $S: it goes live with a silent tour"
  [ $ONMAIN = 1 ] || echo "$paths" | xargs git checkout "$S" --
  echo "took $L from $S: $(echo "$paths" | wc -l | tr -d ' ') files"
done

# library.js: a week may add objects; join its additions to ours with a 3-way merge (once per commit)
for S in $(printf '%s\n' "${SHAS[@]}" | sort -u); do
  BASE=$(git merge-base HEAD "$S")
  # skip it when their copy is one main already had: nothing new, and a merge would undo later fixes here
  T=$(git rev-parse "$S:redo/site/library.js")
  old=0; for c in $(git log --format=%H HEAD -- redo/site/library.js); do [ "$(git rev-parse "$c:redo/site/library.js" 2>/dev/null)" = "$T" ] && { old=1; break; }; done
  [ $old = 1 ] && { echo "library.js in $S: nothing new"; continue; }
  if ! git diff --quiet "$BASE" "$S" -- redo/site/library.js; then
    t=$(mktemp -d); git show "$BASE:redo/site/library.js" > "$t/base"; git show "$S:redo/site/library.js" > "$t/theirs"
    git merge-file redo/site/library.js "$t/base" "$t/theirs" || { echo "library.js merge conflict: fix it, then run again"; exit 1; }
    echo "merged library.js additions from $S"
  fi
done
fi

# a background score track for each new lesson video, which the page plays beside the voice (music.py skips up-to-date ones)
if [ $REBUILD = 1 ]; then $PY redo/pipeline/music.py $(ls redo/sample | grep -E '^(w[0-9]+(d[0-9]+|s)?|pyd[0-9]+)$')
else $PY redo/pipeline/music.py "${LIDS[@]}"; fi

python3 redo/pipeline/videoage.py   # the mark on each video that is older than its text (redo/site/videos_older.json)

# rebuild and publish every lesson that is live, plus the new ones. redo/sample is the one build folder (in git);
# publish hard-links it into web/lessons (ignored by git), so a lesson is live when redo/sample/LID is on main
live=$( (ls redo/sample; printf '%s\n' ${LIDS[@]+"${LIDS[@]}"}) | grep -E '^(w[0-9]+(d[0-9]+|s)?|pyd[0-9]+)$' | sort -u)
for L in $live; do
  $PY redo/pipeline/lesson.py "$L" build >/dev/null && $PY redo/pipeline/lesson.py "$L" publish >/dev/null && echo "built and published $L"
done

python3 redo/pipeline/live_index.py   # live.json: which lesson pages are live
python3 redo/pipeline/landing.py      # the landing page at /: its course map marks the live lessons
python3 redo/pipeline/search_index.py # the site search: web/lessons/search.json
python3 redo/pipeline/videospage.py   # the video playlist page at /videos/ (web/videos)
python3 redo/pipeline/diagramspage.py # the diagram playlist page at /diagrams/ and its stage files (web/diagrams)
python3 redo/pipeline/sitepages.py    # the short route, the glossary, the project review and the 404 page (web/route, web/glossary, web/review, web/404.html)

[ $DRY = 1 ] && { echo "dry run: nothing committed"; exit 0; }
git add redo/content redo/videos redo/site redo/sample web/videos web/diagrams web/home web/route web/glossary web/review web/404.html
# nothing staged: an earlier go-live or rebuild already carried these files, so there is nothing to commit or deploy
git diff --cached --quiet && { echo "nothing new: HEAD already has these files; no commit, push or deploy"; exit 0; }
MSG="Go live: ${LIDS[*]+${LIDS[*]}}"; [ $REBUILD = 1 ] && MSG="Rebuild every live page: $WHY"
git commit -q -m "$MSG

Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>"
git push -q origin HEAD
"$WRANGLER" deploy 2>&1 | grep -v '@\|ALLOWED' | grep -E 'Uploaded|Deployed|Version|rror' || true
echo "${MSG} ($(git log -1 --format=%h))"
