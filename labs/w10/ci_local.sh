# w10/ci_local.sh: the pull-request steps of .github/workflows/ci.yml, run on your Mac first.
# Run from the repo root with the Ollama app open: zsh w10/ci_local.sh
set -e                                   # stop at the first failing fast check, like CI does
uv sync --locked
uv run ruff check --select E9,F .
uv run pytest tests ui evals -q
uv run python evals/lint_testset.py
uv run python rag/ingest.py
set +e                                   # the gate runs even if the smoke eval fails, as in CI
uv run python evals/run_evals.py --set evals/smoke.jsonl; smoke=$?
uv run python evals/gate.py; gate=$?
if [ "$smoke" -eq 0 ] && [ "$gate" -eq 0 ]; then echo "All CI steps passed locally."; else echo "CI would fail."; exit 1; fi
