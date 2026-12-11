#!/bin/bash
# Go live with checks: LID@SHA arguments (golive.sh rebuilds every page). usage: redo/pipeline/golive-checked.sh LID@SHA [LID@SHA...]
# Stops before the real go-live if the dry run or any check fails.
set -u
REPO=$(cd "$(dirname "$0")/../.." && pwd)
export PPTR=$REPO/.tools/node_modules/puppeteer-core
cd "$REPO" || exit 1
ARGS=("$@"); NEW=(); for a in "$@"; do NEW+=("${a%@*}"); done
[ ${#NEW[@]} -gt 0 ] || { echo "usage: redo/pipeline/golive-checked.sh LID@SHA..."; exit 1; }

ps -axo command | grep -qE '^bash redo/pipeline/golive.sh' && { echo "STOP: another golive is running"; exit 1; }

# a failed check leaves the dry run's files in the main checkout: put them back before stopping
stop() { echo "STOP: $1"; git restore --staged --worktree --source=HEAD -- redo/content redo/videos redo/site redo/sample web 2>/dev/null; git clean -fdq -- redo/content redo/videos redo/site redo/sample web; exit 1; }

echo "== dry run"
bash redo/pipeline/golive.sh --dry "${ARGS[@]}" 2>&1 | grep -v '@\|ALLOWED' | grep -vE '^built and published' | tail -12
[ "${PIPESTATUS[0]}" = 0 ] || stop "dry run failed"
LIVE=$(ls web/redo | grep -E '^(w[0-9]+(d[0-9]+|s)?|pyd[0-9]+)$')
echo "live pages: $(echo "$LIVE" | wc -l | tr -d ' ')"

echo "== text check (new lessons and a sample)"
T=$(node redo/pipeline/textcheck.js "${NEW[@]}" 2>&1 | tail -n 400); echo "$T"
[ "$(echo "$T" | grep -c 'all text inside$')" = ${#NEW[@]} ] || stop "text check"

# every live page only when the frame or the page builder changed since the last go-live (or FULL=1)
LASTGL=$(git log -1 --format=%H --grep='^Go live' --grep='^Rebuild every live page' HEAD)  # a rebuild phone-checks every page too
if [ "${FULL:-0}" = 1 ] || [ -z "$LASTGL" ] || ! git diff --quiet "$LASTGL" HEAD -- redo/site redo/pipeline/golive.sh redo/pipeline/lesson.py redo/pipeline/landing.py; then
  PC=$LIVE; echo "== phone check (every live page: the frame or builder changed)"
else
  PC="${NEW[*]} w00 w00s"; echo "== phone check (new lessons and two samples: the frame is unchanged since ${LASTGL:0:8})"
fi
P=$(node redo/pipeline/phonecheck.js $PC 2>&1); echo "$P" | grep -v ' fits ' | head -20
echo "fits: $(echo "$P" | grep -c ' fits ')"
echo "$P" | grep -q OVERFLOW && stop "phone overflow"

echo "== bounds (new lessons)"
B=$(node redo/pipeline/bounds.js "${NEW[@]}" 2>&1 | tail -n 400); echo "$B"
[ "$(echo "$B" | grep -c ' all inside$')" = ${#NEW[@]} ] || stop "bounds"

echo "== dashes in the new lessons' text"
# count real en and em dashes (U+2013, U+2014); a byte grep in this locale also matches other characters that start with byte e2
D=$(python3 -c 'import sys; print(sum(open(f, encoding="utf-8").read().count(c) for f in sys.argv[1:] for c in "\u2013\u2014"))' $(for L in "${NEW[@]}"; do ls redo/content/$L.json redo/content/$L.narration.json redo/content/$L.tour.json 2>/dev/null; done))
echo "dashes: $D"; [ "$D" = 0 ] || stop "dashes"

echo "== frame words on built pages (no Week N, Day N or Check yourself outside lesson text)"
python3 - <<'EOF'
import re, pathlib, html
bad = []
for p in sorted(pathlib.Path('web/redo').glob('*/index.html')):
    t = p.read_text()
    for pat in (r'class="crumb[^"]*"[^>]*>[^<]*Week \d', r'>Day \d+<', r'Check yourself', r'older page'):
        if re.search(pat, t): bad.append((p.parent.name, pat))
print('frame word problems:', bad[:10] or 'none')
EOF

echo "== reset the working tree to HEAD before the real go-live"
ps -axo command | grep -qE '^bash redo/pipeline/golive.sh' && { echo "STOP: another golive is running"; exit 1; }
git restore --staged --worktree --source=HEAD -- redo/content redo/videos redo/site redo/sample web || { echo "STOP: the reset failed (disk full?)"; exit 1; }
git clean -fdq -- redo/content redo/videos redo/site redo/sample web
[ -z "$(git status --porcelain -- redo/content redo/videos redo/site redo/sample web)" ] || { echo "STOP: the tree is not clean after the reset (disk full?)"; exit 1; }
[ "$(df -k / | awk 'NR==2 {print int($4/1048576)}')" -ge 4 ] || { echo "STOP: under 4 GiB free before the real go-live"; exit 1; }

echo "== go live"
bash redo/pipeline/golive.sh "${ARGS[@]}" 2>&1 | grep -v '@\|ALLOWED' | grep -vE '^built and published' | tail -12
[ "${PIPESTATUS[0]}" = 0 ] || { echo "STOP: golive failed"; exit 1; }
git log --oneline -3
sleep 20

echo "== live checks"
U=https://ai-engineer-from-zero.ai-arunav.workers.dev
for u in / /login /redo/w00s/ /api/track $(for L in "${NEW[@]}"; do echo /redo/$L/; done); do
  printf '%-16s %s\n' "$u" "$(curl -s -o /dev/null -w '%{http_code}' "$U$u")"; done
curl -s "$U/" | grep -o 'Start with section 1' | head -1
curl -s "$U/login" | grep -o 'For invited learners' | head -1

echo "== Mac 2"
ssh mac2 'cd ~/workspace/claude-code/ai-engineer-from-zero 2>/dev/null || cd ~/ai-engineer-from-zero; git fetch -q origin && git merge --ff-only -q origin/main && git log --oneline -1' 2>&1 | grep -v 'Updating files' | sed -E 's/[0-9]{1,3}(\.[0-9]{1,3}){3}/<ip>/g; s/[A-Za-z0-9-]+\.local/<host>/g'
echo "== done"
