# Bill-pay helper

An assistant for Acme BillPay, a fake bill-payment product. It answers policy questions with cited sources, looks up a user's bills, and prepares payments that a person must approve. **All data is fake**: seeded names, made-up policy docs and test card endings.

![A payment waits for approval, then runs once](demo/demo.gif)

- Two-minute walkthrough: TODO add your video link
- Live demo: TODO add your Cloud Run URL (ask me for the passcode; the first request after a quiet spell can take a few seconds while an instance starts)

## Results

<!-- results:start -->
Run `uv run python helper/readme_check.py` to fill this in from your newest eval run.
<!-- results:end -->

Small suite, so read these as rough: with about 20 tasks, one task moves pass^3 by about 5 points. The must-pass tasks are the ones that move money.

## How it works

![Architecture: router, RAG path, account agent, approval](docs/architecture.png)

1. Guards run first: a size cap, a rate limit and card masking, all in code.
2. A small model labels the message: policy, account or other.
3. Policy: hybrid search over the docs, an answer that cites chunk ids, the ids checked in code, or a refusal.
4. Account: a screen on the local model, then a small tool loop. Its only write tool *requests* a payment.
5. Payments: code checks amount, date and owner. A person approves. The executor runs it exactly once.
6. Every turn is a trace: one span per guard, model call, retrieval and tool call.

## Run it

You need git, [uv](https://docs.astral.sh/uv/) and [Ollama](https://ollama.com). The helper lives in the `helper/` folder of a larger course repo, because it reuses code from earlier weeks (`rag/`, `evals/`, `llm.py`).

```zsh
git clone https://github.com/YOUR-NAME/ai-from-zero-labs && cd ai-from-zero-labs
uv sync                                         # Python 3.13 and the locked libraries
ollama pull qwen3.5:4b && ollama pull nomic-embed-text
cp .envrc.example .envrc && direnv allow        # reads ANTHROPIC_API_KEY from the macOS Keychain
uv run python -m rag.make_docs && uv run python -m rag.more_docs   # the fake policy docs
uv run python -m rag.ingest                     # the search index over the policy docs
uv run python -m helper.fakedata                # fake users and bills in helper/data/helper.db
uv run python -m helper.main "When does AutoPay run?"
uv run python -m evals.run_helper --trials 3    # the eval suite, three trials per task
```

Not on a Mac? Skip the direnv line and set `ANTHROPIC_API_KEY` in your shell's environment instead.

### Run the eval on one provider

Two settings pick the models. `HELPER_AGENT` and `HELPER_MODEL` pick the account agent and its input screen. `LLM_MODEL` picks the local model for the router and the policy answers (`llm.py`, Ollama by default). The search index always uses Ollama's `nomic-embed-text`, so every run needs Ollama, and a run with no key is free. Run every command from the repo root, after the setup above. Keep each key in the macOS Keychain (`security add-generic-password -a "$USER" -s NAME -U -w`) and read it into the shell for the run. Never write a key in a file in the repo.

| Provider | What you need | The run |
|---|---|---|
| Ollama (default: free, local) | the Ollama app and `ollama pull qwen3.5:9b` | `LLM_MODEL=qwen3.5:9b uv run python -m evals.run_helper --trials 3` |
| Claude (your choice) | `ANTHROPIC_API_KEY`, from console.anthropic.com | `HELPER_AGENT=claude uv run python -m evals.run_helper --trials 3` |
| OpenAI | `OPENAI_API_KEY`, from platform.openai.com | `HELPER_AGENT=openai HELPER_MODEL=MODEL uv run python -m evals.run_helper --trials 3` |
| Google Gemini | `GEMINI_API_KEY`, from aistudio.google.com | `HELPER_AGENT=google HELPER_MODEL=MODEL uv run python -m evals.run_helper --trials 3` |

- For OpenAI and Gemini, replace `MODEL` with a model id from the provider's own model list. Then add the model and its price per million tokens to `PRICES` in `helper/budget.py`. The spend cap refuses a paid model with no price, and the run shows "budget" for every turn until you add it.
- Gemini runs through Google's OpenAI-compatible endpoint (`https://generativelanguage.googleapis.com/v1beta/openai/`). Google calls that support beta, so check a failed call against their compatibility page first.
- Without `HELPER_MODEL`, an Ollama agent uses `qwen3.5:9b`. Without `LLM_MODEL`, the router and the policy answers use `qwen3.5:4b`. Set both models when you compare runs, or the router stays on the small model.
- The result goes to `evals/helper_results/`. A run counts for a release only when it is whole, on a clean tree, with no must-pass failure (`evals/runcheck.py`).

Tested from a clean clone on TODO add the date.

## Guardrails

| Layer | Runs on | False positives on the eval set | Catches |
|---|---|---|---|
| Size cap and rate limit | every turn, code | TODO | not measured |
| Card masking with a Luhn check | every turn, code | TODO (the order-number task) | TODO |
| Screen on the local model (rules screen-v2) | account turns | TODO from `uv run python -m evals.guard_fp` | TODO |
| Approval and money rules in code | every payment | none by design | every payment waits |

Guardrails lower the risk. They do not stop prompt injection. The approval step and the limits in code do.

## Design decisions

- [ADR 0001: workflow first, with one small agent](docs/adr/0001-workflow-first.md)
- Failure log: [FAILURES.md](FAILURES.md)

## Known limitations

- A demo on fake data. It is not built for real payments, real cards or real customers.
- English only, and a handful of short policy docs.
- The router picks one label, so a message that asks and acts at once takes one path.
- Answer quality depends on the models; the numbers above are for the providers listed.
- The demo has one shared fake user and no real login.

## Next steps

- Error analysis on real (consented) conversations, not only my own test messages.
- A held-out set of eval tasks that I never look at while tuning prompts.
- A cost and latency dashboard with alerts.
