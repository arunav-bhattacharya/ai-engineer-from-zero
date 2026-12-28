# Week 13: Capstone, part 2

Run everything from the repo root (`~/code/ai-from-zero-labs`). This section finishes the Bill-pay helper in `helper/`: tracing, guardrails, a Cloud Run deploy, the README, the demo, the eval fixes and the release. The `w13/` scripts are the small try-it boxes at the end of each lesson part.

This section edits five files from Capstone, part 1 in place (`helper/trace.py`, `helper/agent.py`, `helper/intent.py`, `helper/policy.py` and `helper/main.py`), plus the eval runner `evals/run_helper.py` and its task file `evals/helper_tasks.jsonl`. This repo holds their final state, from the end of this section:

| File | Final state here | Earlier steps |
|---|---|---|
| `helper/trace.py`, `helper/agent.py` | w13d1 | w12d3 and w12d5 |
| `helper/main.py` | w13d2 (guardrails) | the w13d1 version is in that lesson's Code section |
| `helper/intent.py`, `helper/policy.py` | w13d6, and they also hold the w13d1 task's spans (a solution: try the task first) | w12d3 and w12d4 |
| `evals/run_helper.py` | w13d2 (the `expect` loop and the rate-limit reset) | w12d6 |
| `evals/helper_tasks.jsonl` | w13d6 (all 23 tasks) | w12d6 has the first 12; w13d2 changes two and adds three |

`w13/samples/FAILURES.md` shows the failure log from the course's offline run.

Before you start, check four things:

- The Ollama app is open, with `qwen3.5:4b` and `nomic-embed-text` pulled (`make models`, lesson w00s).
- The helper from Capstone, part 1 works: `zsh helper/checkpoint.sh` runs to the end.
- `make up` is running, for Phoenix in w13d1.
- Optional, only for the paid path: your Claude or OpenAI key is in the shell session, typed with `read -s` (lesson w00s). No key is stored in a file.

| Lesson | Files | Main commands |
|---|---|---|
| w13d1 Tracing | `helper/trace.py`, `helper/trace_view.py`, `helper/agent.py`, `helper/main.py`; try: `w13/span_demo.py` | `HELPER_TRACE=w13/demo_traces.jsonl uv run python w13/span_demo.py`<br>`uv run python -m helper.main "How much do I owe Metro Water?"`<br>`uv run python -m helper.trace_view --problems`<br>`HELPER_OTLP=http://localhost:6006/v1/traces uv run python -m helper.main "..."` |
| w13d2 Guardrails | `helper/guard.py`, `helper/main.py`, `evals/guard_fp.py`, `evals/run_helper.py`, `evals/helper_tasks.jsonl`; try: `w13/fp_math.py` | `uv run python -m evals.guard_fp`<br>`uv run python -m evals.run_helper --trials 3` |
| w13d8 Threat model | `helper/THREATS.md`, `evals/helper_attacks.jsonl`, `helper/attacks.py`; starter: `w13/threats/tools_starter.py` | `uv run python -m helper.attacks --tools w13.threats.tools_starter`<br>`uv run python -m helper.attacks` |
| w13d3 Deploy | `helper/api.py`, `helper/Dockerfile`, `helper/Dockerfile.dockerignore`, `helper/requirements.txt`, `helper/smoke.py`, `helper/gcp_setup.sh`, `helper/deploy.sh`; tries: `w13/score_scale.py`, `w13/layer_steps.py` (no Docker needed), `w13/old_key.sh`, `w13/free_tier.py` | `HELPER_DEMO_KEY=letmein uv run uvicorn helper.api:app --host 127.0.0.1 --port 8080`<br>`docker buildx build --platform linux/amd64 -f helper/Dockerfile --secret id=openai,env=OPENAI_API_KEY -t bill-pay-helper:amd64 --load .`<br>`zsh helper/gcp_setup.sh` (once), then `zsh helper/deploy.sh` |
| w13d4 Write the README | `helper/README.md` (template), `helper/readme_check.py` | `uv run python helper/readme_check.py`<br>`git clone ~/code/ai-from-zero-labs /tmp/review` |
| w13d5 Demo notes | `helper/demo/demo.tape`, `helper/demo/preflight.py` | `brew install vhs` (once), then `vhs helper/demo/demo.tape`<br>`uv run python helper/demo/preflight.py helper/demo/demo.gif` |
| w13d6 Fix what evals found | `evals/compare.py`, `helper/policy.py`, `evals/helper_tasks.jsonl` (23 tasks) | `HELPER_REPAIRS=0 uv run python -m evals.run_helper --only late-fee --trials 6`<br>`uv run python -m evals.compare` |
| w13d7 Ship it | `helper/ship_check.py`; try: `w13/resume_line.py` | `uv run python helper/ship_check.py`<br>`brew install gh` (once), then `gh release create v1.0.0 --generate-notes ...` |
| w13d9 Protect the hosted helper | `helper/identity.py`, `helper/protected.py`, `helper/protected_starter.py`, `helper/protected_check.py`, `helper/HOSTING.md`; try: `w13/token_steps.py` (a signature by hand); test: `tests/test_protected.py` | `uv run python w13/token_steps.py`<br>`uv run python -m helper.protected_check --impl helper.protected_starter` |

New tools in this section, each installed in its lesson: `gcloud-cli` (Homebrew cask, formerly `google-cloud-sdk`), `vhs` and `gh`. `hadolint` comes from w10d9 and `ffmpeg` from w11d6.

What was run, and how: everything in Python ran offline in a Linux sandbox, with a deterministic mock for Ollama, OpenAI and Claude (its numbers are the ones the lessons quote). The image was built and smoke tested with stand-in base images on amd64 Linux, Phoenix was a real local server, and the gcloud scripts were dry-run with stand-in `gcloud`, `docker` and `security` commands. Not run here: anything on macOS (Shift-Command-5, `say`, `pbcopy`, Rosetta builds), VHS, a real Cloud Run deploy, and GitHub releases.
