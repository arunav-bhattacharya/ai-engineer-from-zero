# Week 7: Evals

Run everything from the repo root (`~/code/ai-from-zero-labs`). The eval kit lives in `evals/` at the root, and it tests the upgraded RAG bot in `rag/` through one adapter, `evals/bot.py`. The one-off try-it scripts for this section live here in `w07/`. Open the Ollama app first, with `qwen3.5:4b` and `nomic-embed-text` pulled (`make models`, lesson w00s).

| Lesson | Files | Main command |
|---|---|---|
| w07d1 Why gut feel fails | `evals/bot.py`, `evals/collect.py`; tries: `w07/exact_vs_fact.py`, `w07/capability.py`, `w07/promises.py` | `uv run python evals/collect.py` |
| w07d2 Error analysis | `evals/review.py`, `evals/tally.py`; tries: `w07/peek.py`, `w07/amounts.py`, `w07/pick_traces.py` | `uv run python evals/review.py` |
| w07d3 Building a test set | `evals/testset.jsonl`, `evals/synth.py`, `evals/lint_testset.py`; tries: `w07/luck_steps.py`, `w07/note_to_case.py`, `w07/margin.py` | `uv run python evals/lint_testset.py` |
| w07d4 Code checks | `evals/checks.py`, `evals/test_checks.py`, `evals/reference_scores.py`, `evals/pass_at_k.py`; tries: `w07/check_saved.py`, `w07/regex_traps.py`, `w07/guard_demo.py` | `uv run pytest evals -q` |
| w07d5 LLM as judge | `evals/judge.py`, `evals/label_judge.py`, `evals/calibrate.py`, `evals/pairwise.py`, `evals/arena.py`; tries: `w07/no_rule.py` (the judge with no rule, on the same 40 answers), `w07/judge_three.py`, `w07/alert_math.py`, `w07/length_bias.py` | `uv run python evals/calibrate.py evals/judge_dev.jsonl` |
| w07d6 Evaluating RAG | `evals/bot.py` (adds `search()`), `evals/retrieval_eval.py`, `evals/synth_retrieval.py`; tries: `w07/search_score_steps.py`, `w07/time_halves.py`, `w07/four_numbers.py`, `w07/claims.py`, `w07/quadrants.py` | `uv run python evals/retrieval_eval.py` |
| w07d7 Build: eval suite for your bot | `evals/testset.jsonl` (21 cases), `evals/run_evals.py`, `evals/report.py`, `evals/grid.py`, `evals/ci_local.sh`, `.github/workflows/evals.yml` (kept here as `w07/evals.yml`) | `uv run python evals/run_evals.py --trials 3` |

## Notes

- `evals/bot.py` needs the upgraded bot's modules in `rag/` (`ask.py`, `hybrid.py`, `acl.py`, `grounded.py`, `rerank.py`, `rewrite.py`) and a built index (`uv run python rag/ingest.py`).
- The judge is local by default, with no key: `ollama pull qwen3.5:9b` (about 8 GB). If memory is short, put `JUDGE_MODEL=qwen3.5:4b` in front of the command.
- `evals/judge_sample.jsonl` has 40 labeled answers (20 good, 20 with one fault), written for the course. Use it to measure a judge.
- Optional, with your own key: `JUDGE_PROVIDER=claude uv run python evals/judge.py` uses Claude Sonnet 5.5. Give the key to the shell session first: `read -s ANTHROPIC_API_KEY && export ANTHROPIC_API_KEY` (lesson w00s). If it is not set, the judge asks for it with hidden input.
- `uv run python evals/run_evals.py --judge` judges after every case is answered, so Ollama does not swap the bot and the judge on each case.
- CI: run `zsh evals/ci_local.sh` on your Mac first. It runs the pull-request steps of `.github/workflows/evals.yml` in the same order and stops at the first failure. The nightly CI run uses the Claude judge, because a standard GitHub runner has no GPU.
- `evals/grid.py` rerank rows need `sentence-transformers` (lesson w06d2).
- Generated files: `evals/outputs.jsonl`, `evals/labels.csv`, `evals/judge_*.jsonl`, `evals/judge_calibration.json`, `evals/synthetic_candidates.jsonl`, `evals/retrieval_synth.jsonl` and `evals/results/`. They hold fake data only.
- Commit at the end of each lesson: `git add -A && git commit -m "w07d1"`.

- This repo holds the final state. The `ci.yml` from w10d9 replaces `evals.yml`, so the w07d7 file is kept at `w07/evals.yml`. In w07d7, copy it to `.github/workflows/evals.yml`.
