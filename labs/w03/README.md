# Week 3: Calling models from code

Run everything from the repo root (`~/code/ai-from-zero-labs`). Lesson w03d1 creates `llm.py` at the root; every later section imports it with `from llm import chat, embed`. Start the Ollama app first. Setup (uv, Ollama, the containers) is in lesson w00s. You need no API key.

| Lesson | Files | Main command |
|---|---|---|
| w03d1 Setup and first API call | `llm.py` (repo root), `w03/first_call.py`, `w03/hello_all.py`; tries: `reminder.py`, `temperature_trap.py` | `uv run python w03/hello_all.py` |
| w03d2 Messages, roles, system prompt | `w03/roles_demo.py`, `w03/history_cost.py`, `w03/stop_reasons.py`; tries: `rule_test.py`, `system_place.py`, `fake_turns.py`, `system_split.py` | `uv run python w03/roles_demo.py` |
| w03d3 Streaming | `w03/stream_ollama.py`, `w03/stream_claude.py`, `w03/stream_openai.py`, `w03/fake_overload.py`; tries: `ttft_compare.py`, `test_stream.py` | `uv run python w03/stream_ollama.py` |
| w03d4 Structured JSON output | `w03/payment_schema.py`, `w03/extract_local.py`, `w03/extract_claude.py`, `w03/extract_openai.py`; tries: `json_by_hand.py`, `ollama_format.py`, `schema_check.py`, `business_rules.py` (test: `tests/test_business_rules.py`), `schema_block.py` (no model needed; test: `tests/test_schema_block.py`) | `uv run python w03/extract_openai.py` |
| w03d5 Errors, retries, rate limits | `w03/retry.py` (test: `tests/test_retry_loop.py`), `w03/fake_errors.py`; tries: `error_zoo.py`, `sdk_retries.py`, `token_bucket.py`, `two_tries.py`, `stacked_retries.py` | `uv run python w03/retry.py flaky` |
| w03d6 Cost, latency, caching | `w03/cost.py` (test: `tests/test_cost.py`), `w03/cache_demo.py`, `w03/batch_demo.py`; tries: `count_tokens.py`, `length_vs_time.py`, `cache_steps.py` (no model needed; test: `tests/test_cache_steps.py`) | `uv run python w03/cost.py` |
| w03d7 Build: CLI chat app | `w03/chat/` (`providers.py`, `chat_cli.py`; test: `tests/test_chat_loop.py`); try: `peek.py` | `uv run python w03/chat/chat_cli.py` |

## Notes

- Local first: every script runs on Ollama unless its name or the lesson says Claude or OpenAI. `first_call.py` uses the Claude SDK on the local model. `hello_all.py` skips a paid provider if its key is not in the shell. Switch `llm.py` for one run with `LLM_PROVIDER=claude uv run python w03/roles_demo.py`.
- A paid API is your choice. Set a spend limit in the Claude Console and the OpenAI dashboard before the first paid call. `llm.py` reads a key from your shell session, or asks for it with hidden input. No file holds a key, and no script prints one.
- A paid call is small: Claude Haiku 5.5 and `gpt-6-luna` cost $0.10 for input and $0.50 for output, for one million tokens (example prices from the pricing pages). So 1,024 output tokens cost about $0.0005. `w03/cost.py` does this math for your own counts.
- `llm.py` sends `reasoning_effort="none"` to Ollama, because `qwen3.5:4b` thinks before it answers by default. Pass `think=True` to `chat()` to let it think. `w03/stop_reasons.py` turns thinking on for its last call, on purpose.
- Failure drills with no key: `fake_overload.py` is a fake Messages API server on 127.0.0.1:8099 that breaks a stream after HTTP 200 (`OLLAMA_URL=http://127.0.0.1:8099 uv run python w03/stream_claude.py`, or the chat app of w03d7 with the same variable). Start it with `before` at the end, and it answers HTTP 529 before the stream. `fake_errors.py` gives each error status. `OLLAMA_URL=http://127.0.0.1:9` gives a connection error, and `LLM_MODEL=qwen9:404b` gives a 404 from Ollama. No drill uses a paid API.
- `w03/test_stream.py` runs with `uv run pytest -q w03/test_stream.py` and needs Ollama.
- The chat app's trace stretch writes `w03/chat/traces/turns.jsonl`; `traces/` is git-ignored.
- Commit at the end of each lesson: `git add -A && git commit -m "w03d1"`.
