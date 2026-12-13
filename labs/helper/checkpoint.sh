# helper/checkpoint.sh
# The checkpoint for Capstone, part 1, every step in order, from clean fake data. It stops at the first failure.
# Run from the repo root with the Ollama app open: zsh helper/checkpoint.sh
set -e
RESULTS=${HELPER_RESULTS:-evals/helper_results}
RUN_ID=$(date +%Y%m%d-%H%M%S)
RUN=$RESULTS/$RUN_ID.jsonl                       # this run's results, and only this run's
uv run python -m helper.fakedata                 # 1. clean fake data
uv run pytest tests/test_payments.py -q          # 2. the money rules come first
uv run python evals/retrieval_eval.py            # 3. recall@4 for the policy path
# 4. the eval suite. A must-pass failure exits 1, but a complete run still writes its results for step 5.
eval_status=0
uv run python -m evals.run_helper --trials 3 --run-id "$RUN_ID" --out "$RUN" || eval_status=$?
if [[ ! -f $RUN ]]; then                         # it stopped before it wrote results: no report from an older run
  echo "FAIL: eval run $RUN_ID wrote no results (exit $eval_status). No checkpoint."
  exit 1
fi
# 5. writes helper/CHECKPOINT.md for this exact run, and fails if the run failed
uv run python -m helper.checkpoint --run "$RUN" --out "${HELPER_CHECKPOINT:-helper/CHECKPOINT.md}"
if (( eval_status )); then
  echo "FAIL: must-pass failures in $RUN_ID. Read the checkpoint, fix them before anything else."
  exit $eval_status
fi
