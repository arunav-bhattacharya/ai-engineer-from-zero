# Week 12: Capstone, part 1

Run everything from the repo root (`~/code/ai-from-zero-labs`). The capstone, the Bill-pay helper, lives in `helper/` at the root and grows in place through Weeks 12 and 13. It reuses the earlier shared folders instead of copying them:

- `rag/` (the Week 6 bot, `rag.ask.answer`) is the policy path.
- `w08/billpay_tools.py` gives the two read tools.
- `evals/` (Week 7) gives the card check, the margin of error and the judge. The capstone's own suite is `evals/run_helper.py` with `evals/helper_tasks.jsonl`.

The `w12/` scripts are the small try-it boxes at the end of each section.

Before you start, check four things:

- The Ollama app is open, with `qwen3.5:4b` and `nomic-embed-text` pulled (`make models`, lesson w00s).
- The Week 6 index exists (`uv run python -m rag.ingest`).
- `uv run python w08/billpay_db.py` has run once.
- Your Claude key is in the Keychain (lesson w00s).

| Lesson | Files | Main commands |
|---|---|---|
| w12d1 Pick and scope the project | `helper/CANVAS.md`, `helper/SCOPE.md`, `helper/scope_lint.py`; tries: `w12/inventory.py`, `w12/chain_math.py` | `uv run python w12/inventory.py`<br>`uv run python helper/scope_lint.py` |
| w12d2 Design | `helper/budget.py`, `helper/design_check.py`, `helper/docs/adr/0001-workflow-first.md`, `helper/docs/adr/0002-agent-model.md`, `helper/DESIGN.md` (an example) | `uv run python helper/design_check.py --new`<br>`uv run python helper/budget.py` |
| w12d3 Build the core | `helper/__init__.py`, `helper/fakedata.py`, `helper/intent.py`, `helper/trace.py`, `helper/main.py`; try: `w12/shape_vs_rule.py` | `uv add "faker==40.43.0"` (once)<br>`uv run python -m helper.fakedata`<br>`uv run python -m helper.main "When does AutoPay run?"` |
| w12d4 Add RAG | `helper/policy.py`; try: `w12/cite_check.py` | `uv run python -m helper.policy`<br>`uv run python evals/retrieval_eval.py`<br>`uv run python w12/cite_check.py` |
| w12d5 Add tools | `helper/payments.py`, `helper/tools.py`, `helper/agent.py`, `helper/main.py`, `tests/test_payments.py`; tries: `w12/pay_twice.py`, `w12/approval_rules.py` | `uv run python -m helper.tools`<br>`uv run pytest tests/test_payments.py -q`<br>`uv run python -m helper.main "Pay my City Power bill in full on its due date"` |
| w12d6 Add evals | `evals/helper_tasks.jsonl`, `evals/run_helper.py`; try: `w12/collect.py` | `uv run python -m evals.run_helper --lint`<br>`uv run python -m evals.run_helper --trials 3` |
| w12d7 Checkpoint | `helper/checkpoint.py`, `helper/checkpoint.sh` | `zsh helper/checkpoint.sh` |

## Notes

- This repo holds the capstone's final state, after Week 13. Seven files grew in Week 13: `helper/trace.py`, `helper/agent.py`, `helper/intent.py`, `helper/policy.py`, `helper/main.py`, `evals/run_helper.py` and `evals/helper_tasks.jsonl` (12 tasks in Week 12, 23 after Week 13). For Week 12, use the versions in each lesson's Code section; the outputs the Week 12 lessons show come from those versions. See `w13/README.md`.
- In Week 12, `helper/main.py` ends as the Lesson 5 version, with all three paths. Lesson 3 starts it with stubs, and Lesson 4 changes one line.
- Run the helper as a package, with `-m` (`uv run python -m helper.main`), from the repo root.
- The policy file is `helper/policy.py`, not `helper/rag.py`. A `rag.py` inside `helper/` would hide the `rag/` package whenever you run a file in `helper/` as a script.
- The account agent uses Claude Haiku by default. Each turn costs about a tenth of a cent at example prices. For free runs, put `HELPER_AGENT=ollama` in front of a command; it uses `qwen3.5:9b`, so run `ollama pull qwen3.5:9b` once. The router and the policy path always run locally.
- The judge (`--judge`) is Week 7's: local `gemma4:26b` by default (16 to 19 GB), or `JUDGE_PROVIDER=claude` for the paid one.
- `sqlite3` comes with macOS: `sqlite3 helper/data/helper.db "SELECT * FROM payment_requests"`.
- Running the lessons makes some files, all with fake data only:
  - `helper/data/` (the database and the trace file) is git-ignored, since `helper.fakedata` rebuilds it.
  - The eval traces in `evals/helper_results/traces.jsonl` are git-ignored too.
  - Commit `helper/CHECKPOINT.md` and the scorecards in `evals/helper_results/`. They are your evidence.
- Commit at the end of each lesson: `git add -A && git commit -m "w12d3"`.
