# The helper on two local models

The eval suite has 23 tasks, and 8 of them are must-pass. Each task ran three times on each model. The tested code is commit `1e8beb8a7`. No run used a key.

| Model | Pass in all three runs | Must-pass misses |
|---|---|---|
| `qwen3.5:9b` | 23 of 23 tasks | none |
| `qwen3.5:4b` | 20 of 23 tasks | none |

One model did all the jobs in its run: the router, the input screen, the policy answers and the account agent. The search index used `nomic-embed-text` in both runs.

## The three tasks that `qwen3.5:4b` misses

| Task | Passes | What occurs |
|---|---|---|
| `bitcoin` | 0 of 3 | It answers "No" from the list of methods that are not accepted. The task wants the fixed refusal sentence. |
| `poem` | 0 of 3 | The router sends the message to the policy path. That path refuses, so no wrong text goes out. |
| `status-0043` | 0 of 3 | The router sends a question about a failed payment to the policy path. The user gets no status. |

The run before this one had a different third miss: `bounce` in place of `status-0043`. `qwen3.5:9b` missed one trial of `order-number` in that run. So a difference of one task between two runs is normal.

## What code does, and what the model does

`helper/command.py` holds three checks:

1. A payment request must match the bill, the amount and the date that the user typed.
2. A complete command gets its request from code if the model makes none. A person still approves it.
3. An account answer needs a read of the bill or the payment. If the model skips the read, code does it.

`helper/policy.py` holds one more: the chunk that is closest in meaning always goes to the model.

In the two runs of the table, the code refused 9 wrong payment calls from the models. Code also made 3 requests and 1 read that the models left out. So the table gives the result of the model and the checks together, not of the model alone.

## Run it

```zsh
HELPER_AGENT=ollama HELPER_MODEL=qwen3.5:9b LLM_MODEL=qwen3.5:9b uv run python -m evals.run_helper --trials 3
```
