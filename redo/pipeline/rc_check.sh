#!/usr/bin/env bash
# redo/pipeline/rc_check.sh: the release candidate check (Phase 6, task 6.6). Offline: no model, no key, no deploy.
# usage, from the main checkout: bash redo/pipeline/rc_check.sh [OUT_DIR]
#   RC_REMOTE=1 also lists the live site's deployments (read only), to prove that a rollback target exists.
# It runs every local check, builds the site pages into OUT_DIR, then runs the critical negative tests again on a
# clean copy of the committed labs. It writes OUT_DIR/RC_REPORT.md. Exit 0 only when every step passes.
set -u
REPO=$(cd "$(dirname "$0")/../.." && pwd); cd "$REPO" || exit 2
OUT=${1:-/tmp/afz-rc}; mkdir -p "$OUT"; OUT=$(cd "$OUT" && pwd)
PY=labs/.venv/bin/python
R="$OUT/RC_REPORT.md"; fails=0
printf '# Release candidate check\n\n- Commit `%s`, %s changed tracked files\n\n' "$(git rev-parse --short HEAD)" "$(git status --porcelain --untracked-files=no | wc -l | tr -d ' ')" > "$R"
step() {   # step NAME COMMAND...
  local name=$1; shift; local log="$OUT/$(echo "$name" | tr ' /:' '___').log" t0=$SECONDS
  bash -c "$*" > "$log" 2>&1; local code=$?
  local ok=PASS; [ $code -ne 0 ] && ok=FAIL && fails=$((fails + 1))
  printf -- '- %s %s: `%s`, exit %s, %s s\n' "$ok" "$name" "$*" "$code" $((SECONDS - t0)) >> "$R"
  grep -v '@\|ALLOWED' "$log" | grep -v '^\s*$' | tail -2 | sed 's/^/    - `/; s/$/`/' >> "$R"
  echo "$ok $name"
}
step "lab tests" "cd labs && .venv/bin/python -m pytest -q tests"
step "quiz items" "python3 redo/pipeline/quizcheck.py"
step "quiz checker tests" "python3 redo/pipeline/test_quizcheck.py"
step "routes: each need is in the route or in a summary" "python3 redo/pipeline/routes.py && python3 redo/pipeline/test_routes.py"
step "lesson code imports" "python3 redo/pipeline/importcheck.py"
step "README counts" "python3 redo/pipeline/timebudget.py --check-readme"
step "baseline: lessons, links, media, lint" "python3 redo/pipeline/baseline.py --fast > '$OUT/BASELINE.md' && ! grep -E 'Broken: [1-9]|Missing: [1-9]|cycles: [1-9]|Unknown ids: [1-9]|no record: [1-9]|no page: [1-9]' '$OUT/BASELINE.md' && grep -E 'lint.py LID. for all [0-9]+ lessons: ([02]) errors' '$OUT/BASELINE.md'"
step "short-life facts (warnings only, see the log)" "python3 redo/pipeline/facts.py"
step "root workflow" "test -f .github/workflows/checks.yml && grep -q pytest .github/workflows/checks.yml"
step "site pages build" "AFZ_OUT='$OUT/site' python3 redo/pipeline/sitepages.py && test -s '$OUT/site/route/index.html' && test -s '$OUT/site/route/agents/index.html' && test -s '$OUT/site/404.html' && test -s '$OUT/site/lmstudio/index.html'"
step "recovery drill" "cd labs && .venv/bin/python -m helper.drill"
step "review from a clean copy, with negative tests" "cd labs && REVIEW_CLEAN=1 TRANSFER_IMPL=helper.transfer.answer bash helper/review/review.sh '$OUT/review' helper/review/examples/strong.json"
step "negative: payments without bill_changed fail the transfer cases" "cd labs && ! .venv/bin/python -m helper.transfer.grade"
if [ "${RC_REMOTE:-0}" = 1 ]; then
  W=$(grep -m1 '^WRANGLER=' redo/pipeline/golive.sh | cut -d= -f2)
  step "rollback target: earlier deployments exist" "n=\$($W deployments list 2>&1 | grep -c Created); echo \"\$n deployment lines\"; [ \"\$n\" -ge 2 ]"
fi
printf '\nSteps failed: %s. Logs in `%s`.\n' "$fails" "$OUT" >> "$R"
echo "report: $R ($fails failed)"
exit $(( fails > 0 ))
