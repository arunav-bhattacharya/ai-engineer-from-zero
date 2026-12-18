#!/bin/bash
# Go live with checks: LID@SHA arguments (golive.sh rebuilds every page). usage: redo/pipeline/golive-checked.sh LID@SHA [LID@SHA...]
# Owner (2026-12-13): deploy first, then run every check and report; a failed check never holds the deploy, fixes go
# out in a later go-live. CHECK_FIRST=1 is the old order: dry run and checks first, stop before the go-live on a failure.
# CHECKS_ONLY=1 FULL=1 reruns the checks for live lessons without a go-live.
set -u
REPO=$(cd "$(dirname "$0")/../.." && pwd)
export PPTR=$REPO/.tools/node_modules/puppeteer-core
cd "$REPO" || exit 1
# the page checks open http://localhost:8767; without a server there they fail, or (phone check) pass with no page
# opened. Start one for this run when none answers, and stop only that one at the end.
if [ -z "${CHECK_BASE:-}" ] && ! curl -s -o /dev/null --max-time 2 http://localhost:8767/; then
  python3 redo/pipeline/serve.py web 8767 >/dev/null 2>&1 & SRV=$!; trap 'kill $SRV 2>/dev/null' EXIT
  for i in 1 2 3 4 5 6 7 8 9 10; do curl -s -o /dev/null --max-time 1 http://localhost:8767/ && break; sleep 1; done
fi
ARGS=("$@"); NEW=(); for a in "$@"; do NEW+=("${a%@*}"); done
[ ${#NEW[@]} -gt 0 ] || { echo "usage: redo/pipeline/golive-checked.sh LID@SHA..."; exit 1; }

ps -axo command | grep -qE '^bash redo/pipeline/golive.sh' && { echo "STOP: another golive is running"; exit 1; }

# check first: a failed check leaves the dry run's files in the main checkout: put them back before stopping
stop() { echo "STOP: $1"; git restore --staged --worktree --source=HEAD -- redo/content redo/videos redo/site redo/sample web 2>/dev/null; git clean -fdq -- redo/content redo/videos redo/site redo/sample web; exit 1; }


LASTGL=$(git log -1 --format=%H --grep='^Go live' --grep='^Rebuild every live page' HEAD)  # a rebuild phone-checks every page too
FAILS=0
if [ "${CHECK_FIRST:-0}" = 1 ]; then fail() { stop "$1"; }; else fail() { echo "CHECK FAILED: $1"; FAILS=$((FAILS+1)); }; fi

run_checks() {
LIVE=$(ls redo/sample | grep -E '^(w[0-9]+(d[0-9]+|s)?|pyd[0-9]+)$')
echo "live pages: $(echo "$LIVE" | wc -l | tr -d ' ')"

# Check only what can have changed since the last go-live (FULL=1 checks every given lesson):
# - the diagram engine (bundle.js, library.js, style.js measure) changed: every given lesson's diagrams
# - otherwise: the lessons whose own content, scene or video changed, plus a spread of samples. A CSS or font change
#   moves every lesson the same way, so the samples catch it; the phone check below still opens every page then.
if [ "${FULL:-0}" = 1 ] || [ -z "$LASTGL" ] || ! git diff --quiet "$LASTGL" HEAD -- redo/site/bundle.js redo/site/library.js redo/site/style.js; then
  CHK=("${NEW[@]}"); echo "== diagram checks: every given lesson (${#CHK[@]})"
else
  CHK=(); for L in "${NEW[@]}"; do
    # a lesson that was not live at the last go-live is new, even when its files merged before that go-live
    if ! git cat-file -e "$LASTGL:redo/sample/$L/index.html" 2>/dev/null || ! git diff --quiet "$LASTGL" HEAD -- "redo/content/$L.json" "redo/content/$L.tour.json" "redo/content/$L.narration.json" "redo/site/scenes/$L.js" "redo/site/figs/$L.js" $(ls redo/content/videos/$L-*.json redo/videos/$L-* 2>/dev/null); then CHK+=("$L"); fi
  done
  for L in w00 w00s w03d1 w07d1 w11d1 w14d7; do [[ " ${NEW[*]} " == *" $L "* && " ${CHK[*]:-} " != *" $L "* ]] && CHK+=("$L"); done
  echo "== diagram checks: ${#CHK[@]} lessons (changed since ${LASTGL:0:8}, plus samples): ${CHK[*]:-}"
fi

[ ${#CHK[@]} -gt 0 ] || CHK=(w00)   # bash 3.2 and set -u: an empty array is an error, so keep one sample
echo "== text check"
T=$(node redo/pipeline/textcheck.js "${CHK[@]}" 2>&1 | tail -n 400); echo "$T"
[ "$(echo "$T" | grep -c 'all text inside$')" = ${#CHK[@]} ] || fail "text check"
echo "== figure check (flat figures, redo/site/figs)"
F=$(node redo/pipeline/figcheck.js "${CHK[@]}" 2>&1); FRC=$?; echo "$F" | tail -n 60
[ $FRC = 0 ] || fail "figure check"

# every live page only when the frame or the page builder changed since the last go-live (or FULL=1)
if [ "${FULL:-0}" = 1 ] || [ -z "$LASTGL" ] || ! git diff --quiet "$LASTGL" HEAD -- redo/site redo/pipeline/golive.sh redo/pipeline/lesson.py redo/pipeline/landing.py; then
  PC=$LIVE; echo "== phone check (every live page: the frame or builder changed)"
else
  PC="${NEW[*]} w00 w00s"; echo "== phone check (new lessons and two samples: the frame is unchanged since ${LASTGL:0:8})"
fi
P=$(node redo/pipeline/phonecheck.js $PC 2>&1); echo "$P" | grep -v ' fits ' | head -20
echo "fits: $(echo "$P" | grep -c ' fits ')"
echo "$P" | grep -q OVERFLOW && fail "phone overflow"

echo "== bounds"
B=$(node redo/pipeline/bounds.js "${CHK[@]}" 2>&1 | tail -n 400); echo "$B"
[ "$(echo "$B" | grep -c ' all inside$')" = ${#CHK[@]} ] || fail "bounds"
# The diagram check (owner rule): only diagrams that were created or changed. A lesson's diagram changed when its scene
# or its tour (the beats the scene draws) changed, or it was never live; when the drawing code (bundle.js, library.js)
# changed, every diagram changed with it.
if [ "${FULL:-0}" = 1 ] || [ -z "$LASTGL" ] || ! git diff --quiet "$LASTGL" HEAD -- redo/site/bundle.js redo/site/library.js; then DCHK=("${NEW[@]}")
else DCHK=(); for L in "${NEW[@]}"; do
  if ! git cat-file -e "$LASTGL:redo/sample/$L/index.html" 2>/dev/null || ! git diff --quiet "$LASTGL" HEAD -- "redo/site/scenes/$L.js" "redo/content/$L.tour.json"; then DCHK+=("$L"); fi
done; fi
if [ ${#DCHK[@]} -gt 0 ]; then
  echo "== diagrams created or changed (${#DCHK[@]}): arrowheads, lines, label spacing on every beat"
  H=$(node redo/pipeline/diagcheck.js "${DCHK[@]}" 2>&1 | tail -n 400); echo "$H"
  [ "$(echo "$H" | grep -c ' diagrams clean$')" = ${#DCHK[@]} ] || fail "diagram check"
else echo "== no diagram was created or changed: diagram check skipped"; fi

echo "== dashes in the new lessons' text"
# count real en and em dashes (U+2013, U+2014); a byte grep in this locale also matches other characters that start with byte e2
D=$(python3 -c 'import sys; print(sum(open(f, encoding="utf-8").read().count(c) for f in sys.argv[1:] for c in "\u2013\u2014"))' $(for L in "${NEW[@]}"; do ls redo/content/$L.json redo/content/$L.narration.json redo/content/$L.tour.json 2>/dev/null; done))
echo "dashes: $D"; [ "$D" = 0 ] || fail "dashes"

echo "== short-life facts (labs/facts.json; a warning, never a failure)"
python3 redo/pipeline/facts.py 2>&1 | tail -n 40

echo "== frame words on built pages (no Week N, Day N or Check yourself outside lesson text)"
python3 - <<'EOF'
import re, pathlib, html
bad = []
for p in sorted(pathlib.Path('web/lessons').glob('*/index.html')):
    t = p.read_text()
    for pat in (r'class="crumb[^"]*"[^>]*>[^<]*Week \d', r'>Day \d+<', r'Check yourself', r'older page'):
        if re.search(pat, t): bad.append((p.parent.name, pat))
print('frame word problems:', bad[:10] or 'none')
EOF
}

do_golive() {
echo "== reset the working tree to HEAD before the real go-live"
ps -axo command | grep -qE '^bash redo/pipeline/golive.sh' && { echo "STOP: another golive is running"; return 1; }
git restore --staged --worktree --source=HEAD -- redo/content redo/videos redo/site redo/sample web || { echo "STOP: the reset failed (disk full?)"; return 1; }
git clean -fdq -- redo/content redo/videos redo/site redo/sample web
[ -z "$(git status --porcelain -- redo/content redo/videos redo/site redo/sample web)" ] || { echo "STOP: the tree is not clean after the reset (disk full?)"; return 1; }
[ "$(df -k / | awk 'NR==2 {print int($4/1048576)}')" -ge 4 ] || { echo "STOP: under 4 GiB free before the real go-live"; return 1; }

echo "== go live"
bash redo/pipeline/golive.sh "${ARGS[@]}" 2>&1 | grep -v '@\|ALLOWED' | grep -vE '^built and published' | tail -12
[ "${PIPESTATUS[0]}" = 0 ] || { echo "STOP: golive failed"; return 1; }
git log --oneline -3
sleep 20

echo "== live checks"
U=https://ai-engineer-from-zero.ai-arunav.workers.dev
for u in / /lessons/w00s/ /lessons/w01d1/ /lessons/search.json /videos/ /diagrams/ /redo/w01d1/ $(for L in "${NEW[@]}"; do echo /lessons/$L/; done); do   # /redo/: 301
  printf '%-16s %s\n' "$u" "$(curl -s -o /dev/null -w '%{http_code}' "$U$u")"; done
curl -s "$U/" | grep -o 'Start with section 1' | head -1

echo "== Mac 2"
ssh mac2 'cd ~/workspace/claude-code/ai-engineer-from-zero 2>/dev/null || cd ~/ai-engineer-from-zero; git fetch -q origin && git merge --ff-only -q origin/main && git log --oneline -1' 2>&1 | grep -v 'Updating files' | sed -E 's/[0-9]{1,3}(\.[0-9]{1,3}){3}/<ip>/g; s/[A-Za-z0-9-]+\.local/<host>/g'
echo "== done"
}

if [ "${CHECKS_ONLY:-0}" = 1 ]; then
  echo "== checks only (no go-live)"
  run_checks
  echo "== checks done: $FAILS failed"
elif [ "${CHECK_FIRST:-0}" = 1 ]; then
  echo "== dry run"
  bash redo/pipeline/golive.sh --dry "${ARGS[@]}" 2>&1 | grep -v '@\|ALLOWED' | grep -vE '^built and published' | tail -12
  [ "${PIPESTATUS[0]}" = 0 ] || stop "dry run failed"
  run_checks
  do_golive || exit 1
else
  do_golive || exit 1
  echo "== checks after the go-live (they report; fixes go out in a later go-live)"
  run_checks
  echo "== checks done: $FAILS failed"
fi
