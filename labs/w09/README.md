# Week 9: Advanced agents

Run everything from the repo root (`~/code/ai-from-zero-labs`). Setup (uv, Ollama, direnv, the Temporal CLI) is in lesson w00s. No key is needed; a paid API is optional, with a key typed into the shell session (lesson w00s). Reset the fake bill-pay data any time with `uv run python w08/billpay_db.py`; every w09/ file reads it through `from w08 import billpay_tools`. One-off scripts live in `w09/`; the shared project this section starts lives at the root: `mas/` (w09d9 to w09d11).

| Lesson | Files | Main command |
|---|---|---|
| w09d1 What MCP is | `w09/late_fee_server.py`, `mcp_peek.py`; try: `count_pieces.py` (no model) | `uv add "mcp[cli]>=2.3,<3"` then `uv run python w09/mcp_peek.py` |
| w09d2 Build an MCP server | `w09/billpay_mcp.py`, `mcp_check.py`, `../.vscode/mcp.json`; try: `schema_peek.py` | `uv run python w09/mcp_check.py`, then `uv run mcp dev w09/billpay_mcp.py` |
| w09d3 Multi-agent setups | `w09/supervisor.py`; tries: `app.py`, `checker_try.py`, `cost_math.py` | `uv run python w09/supervisor.py` (and `... single`) |
| w09d4 Human approval steps | `w09/approvals.py`, `confirm_mcp.py`; tries: `prompt_gate.py`, `expire_try.py`, `story.py` | `uv run python w09/approvals.py` |
| w09d5 Durable agents with Temporal | `w09/activities.py`, `workflow.py`, `worker.py`, `start.py`; kill test: `crash_check.py`; replay by hand, with no server: `replay_steps.py`; tests: `tests/test_billpay_temporal.py`. All run on the local model | `temporal server start-dev --db-filename temporal.db`, then `uv run python w09/worker.py` and `uv run python w09/start.py` (`--ui` to approve from the CLI or the Web UI, `--wait 30` for a short wait). Stop the worker, then `uv run python w09/crash_check.py --tries 5`. Practice fault: `FAIL_FIRST_PAYMENT=1` on the worker |
| w09d6 Frameworks tour | `w09/langgraph_approval.py`; try: `sdk_peek.py` | `uv run python w09/langgraph_approval.py yes` |
| w09d7 Review: rebuild from memory | `w09/rebuild_test.py`, `rebuild_reference.py`; try: `tool_cost.py`; you write `w09/rebuild.py` | `uv run pytest w09/rebuild_test.py -q` |
| w09d8 CrewAI and Agent Framework | `w09/billpay_crew.py` (`envs/crewai`), `billpay_groupchat.py`, `autogen_legacy.py` | `uv run --project envs/crewai python -m w09.billpay_crew` |
| w09d9 Build a multi-agent system | `mas/__init__.py`, `state.py`, `coordinator.py`, `agents.py`, `graph.py`, `run.py`; try: `w09/peek_state.py` | `uv run python -m mas.run` |
| w09d10 Evaluating multi-agent systems | `mas/evals/` (`cases.jsonl`, `checks.py`, `test_checks.py`, `run_mas_evals.py`), `.github/workflows/mas-evals.yml`; tries: `w09/cases_table.py`, `blame_try.py` | `uv run pytest mas/evals -q`, then `uv run python -m mas.evals.run_mas_evals --only routing --trials 3` |
| w09d11 A2A with Google ADK | `w09/late_fee_agent.py` (`envs/adk`), `a2a_call.py`, `mas/help_a2a_server.py`, `mas/remote_help.py` | `uv run --project envs/adk uvicorn --app-dir w09 late_fee_agent:a2a_app --host 127.0.0.1 --port 8001` |
| w09d13 Do instructions and skills help | `w09/range_steps.py` (which true rates can give 5 of 18 by luck, no model); the lab is in `coder/` | `uv run python w09/range_steps.py` |
| w09d14 Check a plan before it runs | `w09/plan_rounds.py` (the order in rounds, no model); the lab is in `flow/` | `uv run python w09/plan_rounds.py` |
| w09d15 A code-review agent on a webhook (optional) | `w09/review_hook.py`, `review_hunks.py`, `review_model.py`, `review_activities.py`, `review_flow.py`, `review_worker.py`; false sender: `review_sender.py`; measure: `review_cases.py`, `review_eval.py`; by hand, with no model: `review_steps.py`; tests: `tests/test_review_agent.py`, `tests/test_review_flow.py` (with `--with temporalio`). All run on the local model | `uv run python w09/review_eval.py` |
| w09d16 Fix one branch, keep the rest (optional) | `w09/graph_repair.py`; test: `tests/test_graph_repair.py`. A fake model by default, so the counts are exact; `--ollama` uses the local model | `uv run python w09/graph_repair.py` (`--ollama` for qwen3.5:4b, `MODEL=qwen3.5:9b` to change it) |

## Libraries and environments

- Main project, added when a lesson first needs them: `uv add "mcp[cli]>=2.3,<3"` (d1), `uv add "temporalio>=1.38"` (d5), `uv add "agent-framework-core>=1.23" agent-framework-openai agent-framework-orchestrations` (d8), `uv add "a2a-sdk[http-server]>=1.2.3"` (d11). LangGraph and its SQLite checkpointer came in w08d9.
- `envs/crewai` (d8): `uv init --bare --no-workspace --name env-crewai envs/crewai`, then `uv add --project envs/crewai "crewai==1.15.30"`. CrewAI needs `openai<3` and `mcp<2`. Run its file as a module from the root so it can import `w08`.
- `envs/adk` (d6 and d11): `uv init --bare --no-workspace --name env-adk envs/adk`, then `uv add --project envs/adk "google-adk[a2a]==2.13.0" "litellm>=1.106" mcp`. ADK pins `opentelemetry-sdk<=1.44`; LiteLLM needs `openai<3` and imports `mcp`.
- AutoGen 0.7 (d8) is for reading old code only: `uv run --with "autogen-agentchat==0.7.5" --with "autogen-ext[openai]==0.7.5" python w09/autogen_legacy.py` changes nothing in `pyproject.toml`. The same trick peeks at the agent SDKs in d6.

## Tools outside Python

- MCP Inspector (d1, d2, d4, d7): a Node app. `brew install node` once (Inspector 2.12.0 needs Node 22.19 or newer). Web UI: `uv run mcp dev w09/<server>.py` opens `http://127.0.0.1:6274`. Scripts: `npx @modelcontextprotocol/inspector --cli uv run python w09/billpay_mcp.py --method tools/list`.
- Claude Desktop (d2): `brew install --cask claude`. Config: `~/Library/Application Support/Claude/claude_desktop_config.json` (Claude menu, Settings, Developer, Edit Config). Use `/opt/homebrew/bin/uv run --directory <repo> python w09/billpay_mcp.py`, then quit with Cmd+Q and reopen. Logs: `~/Library/Logs/Claude/mcp-server-billpay.log`.
- VS Code (d2): `.vscode/mcp.json` at the repo root; run MCP: List Servers and start `billpay`.
- Temporal (d5): `brew install temporal` (lesson w00s). UI at `http://localhost:8233`. `temporal workflow show --workflow-id <id>` and `temporal workflow update execute --workflow-id <id> --name decide --input '<json>'`.

## Models and cost

- Free on Ollama (`qwen3.5:4b`, thinking turned off as in `llm.py`): d3, the d4 prompt gate, d8 and the d11 ADK agent. Try `qwen3.5:9b` if the small model will not call a tool.
- Paid, small: d5 uses Claude Sonnet (about three calls per run; `BILLPAY_MODEL=claude-haiku-5-5` costs less). `mas/` uses Claude Haiku for the coordinator and billing, and the help agent of rag_agent/ uses Sonnet unless you set `RAG_AGENT_MODEL=claude-haiku-5-5`. The d10 routing gate is 36 Haiku calls with `--trials 3`.
- The d10 `--judge` flag uses the judge of evals/judge.py: local `qwen3.5:9b` by default (`ollama pull qwen3.5:9b`), or `JUDGE_PROVIDER=claude` for the paid one.

## Notes

- Local data is git-ignored: `w09/approvals.db`, `w09/audit.jsonl`, `w09/pending.log`, `mas/mas_checkpoints.db`, `mas/evals/results/`, `w09/reviews/`, `w09/review_repo/`, `w09/crash_logs/`, and `temporal.db`.
- Ports: MCP over HTTP 8000, ADK agent 8001, help agent 8002, Inspector 6274, Temporal 7233 and 8233, the review hook 8020. All bind to 127.0.0.1.
- Commit at the end of each lesson: `git add -A && git commit -m "w09d1"`.
