#!/usr/bin/env bash
# helper/review/review.sh: run the capstone from a clean copy and write a test report (Phase 6, task 6.1).
# It calls no model and needs no key: the demo turn is offline, and the eval suite runs on recorded replies, which
# proves the graders and the money rules, not the model. A live run is a separate step (see helper/review/REVIEW.md).
# usage, from the repo root of a submission (a clone or an unzipped copy):
#   bash helper/review/review.sh [OUT_DIR] [SUBMISSION.json]
#   REVIEW_CLEAN=1 bash helper/review/review.sh OUT      first copy the committed files (git archive) to OUT/copy
#   TRANSFER_IMPL=helper.transfer.answer ...             grade the worked answer instead of helper/payments.py
set -u
ROOT=$(cd "$(dirname "$0")/../.." && pwd)
SRC_COMMIT=$(git -C "$ROOT" rev-parse --short HEAD 2>/dev/null || echo "no git")
OUT=${1:-$ROOT/helper/review/out}
SUB=${2:-}
mkdir -p "$OUT"; OUT=$(cd "$OUT" && pwd)
if [ "${REVIEW_CLEAN:-0}" = 1 ]; then
  rm -rf "$OUT/copy" && mkdir -p "$OUT/copy"
  top=$(git -C "$ROOT" rev-parse --show-toplevel)
  prefix=$(git -C "$ROOT" rev-parse --show-prefix)
  (cd "$top" && git archive HEAD "${prefix:-.}") | tar -x -C "$OUT/copy"
  ROOT="$OUT/copy/${prefix}"
fi
cd "$ROOT" || exit 2
REPORT="$OUT/REVIEW_REPORT.md"
fails=0
{
  echo "# Review report"
  echo
  echo "- Folder: \`$(basename "$ROOT")\`, source commit \`$SRC_COMMIT\`, clean copy of the committed files: $([ "${REVIEW_CLEAN:-0}" = 1 ] && echo yes || echo no)"
  echo "- uv: \`$(uv --version 2>/dev/null || echo missing)\`"
  echo
} > "$REPORT"
step() {   # step NAME EXPECT(0|1) COMMAND...
  local name=$1 want=$2; shift 2
  local log="$OUT/$(echo "$name" | tr ' /' '__').log" t0=$SECONDS
  "$@" > "$log" 2>&1; local code=$?
  local ok=PASS; { [ "$want" = 0 ] && [ $code -ne 0 ]; } || { [ "$want" = 1 ] && [ $code -eq 0 ]; } && ok=FAIL && fails=$((fails + 1))
  printf -- "- %s %s: \`%s\`, exit %s (want %s), %s s\n" "$ok" "$name" "$*" "$code" "$( [ "$want" = 0 ] && echo 0 || echo 'not 0')" $((SECONDS - t0)) >> "$REPORT"
  grep -v '@' "$log" | grep -v '^\s*$' | tail -2 | sed 's/^/    - `/; s/$/`/' >> "$REPORT"
  echo "$ok $name"
}
export HELPER_DB="$OUT/helper.db"
step "locked setup" 0 uv sync --locked
step "fake data" 0 uv run python -m helper.fakedata
step "demo turn, offline" 0 env HELPER_OFFLINE=1 uv run python -m helper.main "What do I owe this month?"
step "money rules" 0 uv run python -m pytest -q tests/test_payments.py
skip() { echo "- SKIP $1: $2" >> "$REPORT"; echo "SKIP $1"; }
if [ -f evals/replay.py ] && [ -f evals/recorded/helper_replies.json ]; then
step "graders on recorded replies" 0 uv run python -m evals.replay helper evals/recorded/helper_replies.json --trials 3 --run-id review --out "$OUT/replay.jsonl"
else
  skip "graders on recorded replies" "no evals/replay.py or recorded replies in this repo (the course labs have them); the live run checks the graders"
fi
step "rollback drill" 0 uv run python -m helper.drill --save "$OUT/drill"
step "unseen transfer cases" 0 uv run python -m helper.transfer.grade --impl "${TRANSFER_IMPL:-helper.payments}" --save "$OUT/transfer.json"
if [ -f evals/replay.py ] && [ -f evals/recorded/helper_replies.json ]; then
python3 - "$OUT/replies-wrong.json" <<'PY'
import json, sys
doc = json.load(open("evals/recorded/helper_replies.json"))
doc["replies"]["Pay $40 to Metro Water on its due date"]["calls"][0]["amount"] = 4100   # pays $41, not $40
json.dump(doc, open(sys.argv[1], "w"))
PY
step "negative: a wrong payment fails the graders" 1 uv run python -m evals.replay helper "$OUT/replies-wrong.json" --trials 3 --run-id review-wrong --out "$OUT/replay-wrong.jsonl"
else
  skip "negative: a wrong payment fails the graders" "needs the recorded replies"
fi
step "negative: the weak example fails the rubric" 1 uv run python helper/review/rubric.py helper/review/examples/weak.json
if [ -n "$SUB" ]; then
  step "rubric" 0 uv run python helper/review/rubric.py "$SUB"
fi
{
  echo
  echo "Steps failed: $fails. Logs: \`$OUT\`."
  echo "Not covered here: a live eval run (needs a key or Ollama; the rubric reads its scorecard), the hosted deploy, and the demo video."
} >> "$REPORT"
echo "report: $REPORT ($fails failed)"
exit $(( fails > 0 ))
