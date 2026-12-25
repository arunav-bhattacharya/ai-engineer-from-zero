# evals/ci_local.sh
# The pull-request steps of .github/workflows/evals.yml, run on your Mac first.
# Run from the repo root with the Ollama app open: zsh evals/ci_local.sh
set -e                                   # stop at the first failing step, like CI does
uv sync --locked
uv run pytest evals -q
uv run python evals/lint_testset.py
uv run python rag/ingest.py
uv run python evals/run_evals.py
echo "All CI steps passed locally."
