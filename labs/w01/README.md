# Week 1: Quick tour

One-off scripts for the seven tour lessons. Run everything from the repo root (`~/code/ai-from-zero-labs`).
The model scripts need the Ollama app running with `qwen3.5:4b` and `nomic-embed-text` pulled (`make models`).
They pass `reasoning_effort="none"`, because qwen3.5 thinks before it answers by default.

| Lesson | Files | Run |
|---|---|---|
| w01d1 What an AI engineer does | `ad_mapper.py`, `ads/*.txt`, `triage.py`, `exact_vs_check.py`, `fit_check.py` | `uv run python w01/ad_mapper.py` (no model needed) |
| w01d2 How an LLM writes text | `toy_writer.py`, `next_number.py` | `uv run python w01/toy_writer.py` (no model needed) |
| w01d3 Calling a model from code | `first_call.py`, `two_turns.py`, `context_check.py` | `uv run python w01/context_check.py` |
| w01d4 RAG in one picture | `rag_mini.py`, `embed_peek.py` | `uv run python w01/rag_mini.py` |
| w01d5 Agents in one picture | `agent.py`, `agent_toy.py`, `workflow_toy.py`, `step_errors.py` | `uv run python w01/agent_toy.py` |
| w01d6 Evals in one picture | `eval_toy.py`, `cases.jsonl`, `count_rounds.py`, `pass_math.py`, `.github/workflows/eval-toy.yml` | `uv run python w01/eval_toy.py` |
| w01d7 Production | `traced_call.py`, `injection_demo.py`, `cost_calc.py`, `ttft.py`, `test_mask.py` | `uv run python w01/traced_call.py`, `uv run pytest w01/test_mask.py` |

Notes:

- `context_check.py` prints the window and the tokens read for the chat model and for the embedding model. The embedding model has a window of 2,048 tokens, and Ollama cuts a longer text with no error. If `ollama ps` shows CONTEXT 4096 for the chat model, raise it with the slider in Ollama's Settings, or `launchctl setenv OLLAMA_CONTEXT_LENGTH 32768` and restart the app.
- `traced_call.py` writes to `w01/traces/calls.jsonl`. Git ignores `traces/`.
- You write `w01/chat.py` (w01d3 task) and `w01/NOTES.md` yourself.
- All data here is fake. Commit at the end of each lesson: `git add -A && git commit -m "w01d3"`.
