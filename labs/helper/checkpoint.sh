# helper/checkpoint.sh
# The checkpoint for Capstone, part 1, every step in order, from clean fake data. It stops at the first failure.
# Run from the repo root with the Ollama app open: zsh helper/checkpoint.sh
set -e
uv run python -m helper.fakedata                 # 1. clean fake data
uv run pytest tests/test_payments.py -q          # 2. the money rules come first
uv run python evals/retrieval_eval.py            # 3. recall@4 for the policy path
# 4. the eval suite. A must-pass failure exits 1; the report below still gets written, so you can read it.
uv run python -m evals.run_helper --trials 3 || echo "Must-pass failures: fix them before anything else."
uv run python -m helper.checkpoint               # 5. writes helper/CHECKPOINT.md
