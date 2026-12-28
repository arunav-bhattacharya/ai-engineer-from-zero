# Week 10: Production

Run everything from the repo root (`~/code/ai-from-zero-labs`). You need the Ollama app running with
`qwen3.5:4b` and `nomic-embed-text` (`make models`), `llm.py` (from the Calling models from code section), the RAG bot in `rag/` (from the RAG basics and Better RAG
sections, index built with `uv run python rag/ingest.py`) and the eval suite in `evals/` (from the Evals section). All data here is fake.

Add the libraries for this section once:

```zsh
uv add fastapi uvicorn "streamlit>=1.66" opentelemetry-sdk opentelemetry-exporter-otlp-proto-http
make up                         # Phoenix at http://localhost:6006 (and Postgres)
ollama pull qwen3.5:9b          # the large local tier of w10d5, about 7 GB
brew install actionlint hadolint
```

| Lesson | Files | Commands |
|---|---|---|
| w10d1 Tracing | `w10/tracer.py`, `w10/trace_demo.py`, `w10/trace_view.py`, `w10/otel_trace.py`, `w10/monitor.py`, `w10/trace_tree.py` (the tree by hand, no model) | `uv run python w10/trace_tree.py`<br>`uv run python w10/trace_demo.py`<br>`uv run python w10/trace_view.py`<br>`uv run python w10/otel_trace.py` (then open http://localhost:6006)<br>`uv run python w10/monitor.py` |
| w10d2 Guardrails | `w10/guards.py`, `w10/guard_timing.py`, `w10/guard_fp.py`, `w10/guard_count.py` (two calculations, no model) | `uv run python w10/guard_count.py`<br>`uv run python w10/guards.py`<br>`uv run python w10/guard_timing.py`<br>`uv run python w10/guard_fp.py` |
| w10d3 Prompt injection | `w10/tool_gate.py`, `w10/leak_guard.py`, `w10/inject_test.py`, `w10/rule_of_two.py` | `echo y \| uv run python w10/tool_gate.py`<br>`uv run python w10/inject_test.py`<br>`uv run python w10/leak_guard.py` |
| w10d4 PII and privacy | `w10/pii.py`, `w10/safe_chat.py`, `w10/redact.py`, `w10/luhn_steps.py` (the check by hand) | `uv run python w10/luhn_steps.py`<br>`uv run python w10/pii.py`<br>`uv run python w10/safe_chat.py`<br>`echo 'card 4111 1111 1111 1111' \| uv run python w10/redact.py` |
| w10d5 Cost and routing | `w10/router.py`, `w10/cost_report.py`, `w10/price_models.py`, `w10/price_steps.py` (the price of one question by hand) | `uv run python w10/price_steps.py`<br>`uv run python w10/router.py` (`BIG=claude` for Sonnet)<br>`uv run python w10/cost_report.py`<br>`uv run python w10/price_models.py` |
| w10d6 Serving behind an API | `w10/app_lesson6.py` (the `w10/app.py` of w10d6), `w10/client.py`, `w10/cut_proxy.py`, `w10/retry_count.py`, `w10/Dockerfile`, `w10/Dockerfile.dockerignore`, `w10/requirements.txt`, `w10/kotlin/TickResource.kt` | `uv run uvicorn w10.app_lesson6:app --host 127.0.0.1 --port 8000`<br>`uv run python w10/client.py "When does AutoPay run?"`<br>`uv run uvicorn w10.cut_proxy:app --host 127.0.0.1 --port 8002`<br>`uv run python w10/retry_count.py` |
| w10d7 Review (rebuild) | `w10/rebuild.py`, `w10/rebuild_tries.py`, `w10/recall_w8.py`, `tests/test_rebuild.py` | `uv run python w10/rebuild.py` (`REAL=1` for your local model)<br>`uv run python -m w10.rebuild_tries --tries 20`<br>`uv run python w10/recall_w8.py` |
| w10d8 Chat UI | `w10/app.py` (w10d8 version), `ui/app.py`, `ui/test_ui.py` | `uv run uvicorn w10.app:app --host 127.0.0.1 --port 8000`<br>`uv run streamlit run ui/app.py --server.address 127.0.0.1`<br>`uv run pytest ui -q` |
| w10d9 CI/CD | `.github/workflows/ci.yml`, `.github/workflows/deploy.yml`, `evals/gate.py`, `tests/test_app.py`, `w10/smoke.py`, `w10/ci_local.sh`, `w10/flip_results.py`, `w10/gate_luck.py` (sixteen pairs of runs, no model) | `uv run python w10/gate_luck.py`<br>`zsh w10/ci_local.sh`<br>`uv run python evals/gate.py`<br>`actionlint`<br>`docker buildx build --platform linux/amd64 -f w10/Dockerfile -t billpay-bot:amd64 --load .` |
| w10d10 User feedback | `feedback/make_fake_logs.py`, `feedback/signals.py`, `feedback/bias_check.py` | `uv run python feedback/make_fake_logs.py`<br>`uv run python feedback/signals.py feedback/fake`<br>`uv run python feedback/bias_check.py` |
| w10d13 Prompt experiments | `promptlab/cases.py`, `promptlab/standin.py`, `promptlab/experiment.py`, `w10/prompt_luck.py` (how often luck wins, no model); test: `tests/test_promptlab.py` | `uv run python -m promptlab.experiment`<br>`uv run python w10/prompt_luck.py` |
| w10d14 Guards and audit rules (optional) | `w10/guard_compare.py`, `evals/guard_cases.jsonl`, `w10/erase_request.py`, `w10/audit_log.py`, `w10/chain_steps.py` (the chain by hand, no model), `tests/test_guard_audit.py` | `uv run python -m w10.guard_compare rules 4b exact` (add `9b`, or `--show`)<br>`uv run python -m w10.guard_compare --one "your message"`<br>`uv run python -m w10.erase_request`<br>`uv run python -m w10.audit_log`<br>`uv run python w10/chain_steps.py` |
| w10d15 Cost per successful task (optional) | `w10/cost_per_success.py`, `w10/ollama_usage.py`; test: `tests/test_cost_per_success.py`. All run on the local model | `uv run python w10/ollama_usage.py`<br>`uv run python w10/cost_per_success.py` (`--one` for one run, call by call) |

- Logs and traces go next to the code: `w10/traces.jsonl`, `w10/guard_log.jsonl`, `w10/chat_log.jsonl`,
  `w10/feedback.jsonl`, `w10/events.jsonl`. They are fake and safe to delete.
- `w10/app.py` here is the w10d8 version. The first version, from w10d6, is `w10/app_lesson6.py`
  (`uv run uvicorn w10.app_lesson6:app --host 127.0.0.1 --port 8000`).
- `w10/Dockerfile` is the w10d9 version. Build it from the repo root with `-f w10/Dockerfile`, so
  `w10/Dockerfile.dockerignore` keeps `.venv`, keys and logs out of the image. Cloud Run needs `linux/amd64`, and
  a plain build on Apple Silicon makes `arm64`, so add `--platform linux/amd64` for anything you deploy.
- The `ci.yml` from w10d9 replaces the `.github/workflows/evals.yml` from w07d7 (this repo keeps the old one at `w07/evals.yml`): delete that file when you add `ci.yml`, or
  the suite runs twice. The nightly job uses the paid Claude judge (`JUDGE_PROVIDER=claude`), because the local
  `qwen3.5:9b` judge is slow on a GitHub runner with no GPU.
- `w10/kotlin/TickResource.kt` belongs in `~/code/hello-kotlin/src/main/kotlin/org/acme/` (the Quarkus app from
  the "Set up your Mac" lesson), not in this Python repo.
- Commit at the end of each lesson: `git add -A && git commit -m "w10d1"`.
