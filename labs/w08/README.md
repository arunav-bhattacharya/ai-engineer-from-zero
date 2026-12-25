# Week 8: Tools and agents

Run everything from the repo root (`~/code/ai-from-zero-labs`). Start the Ollama app first. Setup (uv, Ollama, direnv) is in lesson w00s. No key is needed; a paid API is optional, with a key typed into the shell session (lesson w00s). One-off scripts live in `w08/`; the two shared projects of this section live at the root: `rag_agent/` (w08d8) and `lg/` (w08d9).

| Lesson | Files | Main command |
|---|---|---|
| w08d1 Tool calling | `w08/bills.py`, `tool_ollama.py`, `tool_claude.py`, `tool_openai.py`; tries: `call_by_hand.py`, `lost_result.py`, `force_tool.py`; test: `tests/test_tool_calls.py`. All formats run on the local model | `uv run python w08/tool_ollama.py "What do I owe on BILL-1001 and BILL-1002?"` |
| w08d2 Writing good tools | `w08/good_tools.py`; tries: `raw_or_task.py`, `tool_picker.py`, `invent_id.py`, `error_retry.py`, `tool_tokens.py`; test: `tests/test_good_tools.py` | `uv run python w08/tool_picker.py --swap` |
| w08d3 The agent loop | `w08/agent_loop.py`, `agent_loop_local.py` (the OpenAI format); tries: `early_stop.py`, `long_chain.py`; test: `tests/test_agent_loop.py`. All run on the local model | `uv run python w08/agent_loop.py --trace` |
| w08d4 Workflow or agent? | `w08/fixed_workflow.py`; tries: `test_waiver_rule.py`, `count_calls.py` | `uv run pytest -q w08/test_waiver_rule.py` |
| w08d5 Agent patterns | `w08/patterns.py`, `evaluator_optimizer.py`, `plan_check.py`; tries: `parallel_time.py`, `orchestrator.py`, `check_by_hand.py` | `uv run python w08/plan_check.py` |
| w08d6 Memory | `w08/memory.py`, `memory_paths.py`, `threads.py`; tries: `no_memory.py`, `filter_test.py` | `uv run python w08/threads.py T-1001 "When does AutoPay run?"` |
| w08d10 Forget for real | `memory/store.py`, `memory/cases.py`, `evals/memory_cases.jsonl`; starter: `w08/memory_starter.py`; test: `tests/test_memory_store.py` (no key) | `uv run python -m memory.cases --store w08.memory_starter` |
| w08d7 Build: 3-tool agent | `w08/billpay_db.py`, `billpay_tools.py`, `billpay_agent.py` (Claude), `billpay_agent_local.py` (Ollama) | `uv run python w08/billpay_db.py && uv run python w08/billpay_agent_local.py` |
| w08d8 Agentic RAG | `rag_agent/tools.py`, `agent.py`, `compare.py`; tries: `w08/router_check.py`, `w08/gate_check.py` | `LLM_MODEL=qwen3.5:9b uv run python -m rag_agent.agent "My payment PAY-0043 failed. Will you retry it?"` |
| w08d9 LangGraph hands-on | `lg/graph.py`, `lg/run.py`, `lg/approve_check.py`; try: `w08/stream_state.py` | `uv run python -m lg.run --sqlite --thread t1` |
| w08d11 Tools from an OpenAPI file (optional) | `w08/billpay_api.json`, `openapi_tools.py`, `load_handlers.py`, `handlers/`, `tool_notes.py`, `openapi_agent.py`; measure: `openapi_choice.py`; test: `tests/test_openapi_tools.py`. All run on the local model | `uv run python w08/openapi_tools.py` |
| w08d12 Harness engineering: the code around the agent loop (optional) | `w08/harness.py`; fault test: `fault_grid.py`; test: `tests/test_harness.py`. All run on the local model | `uv run python w08/harness.py` (`--hang get_payment_status` for a tool that never answers; `--steps 1`, then `--resume`). Then `uv run python w08/fault_grid.py` |
| w08d13 Know when a repair loop is stuck (optional) | `w08/loop_progress.py`; test: `tests/test_loop_progress.py`. The default fixer is a script, so each run gives the same result; `--ollama` asks the local model | `uv run python w08/loop_progress.py` (`--ollama` for the local model, `--approve Anna` to let a person approve the blocked run) |
| w08d14 Harness, loop and graph: build an agent in order (optional) | `w08/run_contract.py`, `verifier_grid.py` (both import `agent_loop.py`); tests: `tests/test_run_contract.py`, `tests/test_verifier_grid.py`. A seeded simulator by default; `--ollama` uses the local model | `uv run python w08/run_contract.py --runs 20` (`--inputs PAY-0042 PAY-0099` for a blocked run), then `uv run python w08/verifier_grid.py` (`--ollama --misses` for the local judge) |

## Notes

- Free first. Every script runs on Ollama unless its name or the lesson says Claude or OpenAI. `llm.py` turns off qwen3.5's thinking for local calls; the files that call Ollama directly do the same (`"think": False` on `/api/chat`, `reasoning_effort="none"` on `/v1`).
- Local models: `qwen3.5:4b` for the small scripts, `qwen3.5:9b` for the bill-pay agent and the LangGraph agent (about 7 GB, fine on a 32 GB Mac). Pull it with `ollama pull qwen3.5:9b`. For long LangGraph threads, raise Ollama's context length in the app's settings.
- A paid API is your choice, with your own key in the shell (`LLM_PROVIDER=claude`). No script saves or prints the key. `rag_agent/` runs on the local model through `llm.py`, like the bill-pay agent, so `uv run python -m rag_agent.compare` is free. `w08/tool_tokens.py` uses Claude's token counter, which is free.
- `w08/billpay.db`, `memory.db` and `threads.db` sit next to the scripts and are git-ignored. Reset the bill-pay data any time with `uv run python w08/billpay_db.py`. `rag_agent/` and `lg/` use the same `w08/billpay.db` through `from w08 import billpay_tools`.
- `rag_agent/` needs the index from the RAG basics and Better RAG sections (`uv run python -m rag.ingest`) and the `evals/` suite from the Evals section for the compare script.
- LangGraph: `langgraph`, `langgraph-checkpoint-sqlite` and `langchain-openai` are in the main project (tested with langgraph 1.3.3). `lg/graph.py` gives the router and the checker the model of the agent node through `LLM_MODEL`, unless you set it. The Claude version needs `langchain-anthropic`, which pins `anthropic<2`, so it runs from `envs/langchain`, made in w06d8: `uv add --project envs/langchain langgraph langgraph-checkpoint-sqlite`, then `LG_PROVIDER=claude uv run --project envs/langchain python -m lg.run`.
- `lg/threads.db` and `lg/trace.jsonl` are git-ignored. Look inside any of the databases with macOS's built-in `sqlite3`, for example `sqlite3 lg/threads.db "SELECT thread_id, COUNT(*) FROM checkpoints GROUP BY thread_id"`.
- Commit at the end of each lesson: `git add -A && git commit -m "w08d1"`.
