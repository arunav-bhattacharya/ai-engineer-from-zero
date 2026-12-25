#!/usr/bin/env bash
# .github/ci/checks.sh: the checks of the root CI. Each one also runs on your Mac.
#
#   .github/ci/checks.sh CHECK [BASE]
#
# CHECK is one of: json order lessons quiz js lock lint tests smoke whitespace all
# BASE is the commit to compare with, for "lessons" and "whitespace" (default HEAD~1).
# No check needs a key, a model, the network after uv sync, or a deployment.
set -euo pipefail
ROOT="$(cd "$(dirname "$0")/../.." && pwd)"
cd "$ROOT"
CHECK="${1:-}"; BASE="${2:-HEAD~1}"

# Compare with the point where this branch left BASE, so changes on BASE itself do not count.
base_ok() { git rev-parse --verify -q "$BASE^{commit}" >/dev/null && BASE="$(git merge-base "$BASE" HEAD)"; }

run() {
  case "$1" in
    json)  python3 .github/ci/course_check.py json ;;
    order) python3 .github/ci/course_check.py order ;;
    lessons)
      # Lint each lesson whose content changed since BASE.
      base_ok || { echo "lessons: no commit $BASE, so no lesson to compare"; return 0; }
      ids=$(git diff --name-only "$BASE" -- redo/content | sed -n 's#^redo/content/\([^.]*\)\..*json$#\1#p' | sort -u)
      [ -n "$ids" ] || { echo "lessons: no lesson changed since $BASE"; return 0; }
      fail=0
      for lid in $ids; do
        [ -f "redo/content/$lid.json" ] || { echo "lessons: $lid was removed"; continue; }
        python3 redo/pipeline/lint.py "$lid" | tail -1 || fail=1
      done
      return $fail ;;
    quiz)
      # Invalid quiz items fail (no answer 0 to 3, not four distinct choices, a lesson id that names no lesson).
      # Key-length bias is a report: a rise above redo/pipeline/quiz_baseline.json only warns.
      python3 redo/pipeline/test_quizcheck.py && python3 redo/pipeline/quizcheck.py ;;
    js)
      # Read it as an ES module: "node --check worker/index.js" passes a broken file that has "export".
      node --input-type=module --check < worker/index.js && echo "js: worker/index.js parses" ;;
    lock)  (cd labs && uv lock --locked) && echo "lock: labs/uv.lock agrees with labs/pyproject.toml" ;;
    lint)  (cd labs && uv run --locked ruff check --select E9,F .) ;;
    tests) (cd labs && uv run --locked pytest tests ui evals -q -p no:cacheprovider) ;;
    smoke)
      # The real eval runner on the smoke cases, with recorded replies in place of the model.
      out="$(mktemp -d)"
      (cd labs && uv run --locked python -m evals.replay rag evals/recorded/smoke_replies.json \
         --set evals/smoke.jsonl --out "$out/smoke.jsonl") | tail -3 ;;
    whitespace)
      base_ok || BASE=HEAD
      git diff --check "$BASE" -- . ':!*.md' && echo "whitespace: no whitespace errors since ${BASE:0:8}" ;;
    *) echo "usage: $0 {json|order|lessons|quiz|js|lock|lint|tests|smoke|whitespace|all} [BASE]" >&2; return 2 ;;
  esac
}

if [ "$CHECK" = all ]; then
  failed=""
  for c in json order lessons quiz js lock lint tests smoke whitespace; do
    echo "== $c"; run "$c" || failed="$failed $c"
  done
  [ -z "$failed" ] || { echo "FAILED:$failed"; exit 1; }
  echo "all checks passed"
else
  run "$CHECK"
fi
