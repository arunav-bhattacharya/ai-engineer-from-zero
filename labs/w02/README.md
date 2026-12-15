# Week 2: How LLMs work

Run everything from the repo root (`~/code/ai-from-zero-labs`). One-time setup for this section:

```zsh
uv add tiktoken                 # tokenizer for w02d1 and w02d7 (downloads its file on first use)
ollama list                     # should show qwen3.5:4b and nomic-embed-text (from the setup lesson)
```

Each script runs on the local Ollama app at `localhost:11434`, with no key and no cost. A paid API is your choice: put `LLM_PROVIDER=claude` or `LLM_PROVIDER=openai` before one command. If the shell has no key, the script asks for it with hidden input and does not save it.

| Lesson | Files in `w02/` | Main commands |
|---|---|---|
| w02d1 Tokens | `count_tokens.py`, `tiny_bpe.py`, `ollama_usage.py`, `claude_count.py`, `peek_tokens.py`, `cost_per_request.py` | `uv run python w02/count_tokens.py` and `uv run python w02/count_tokens.py cl100k_base` |
| w02d2 Next-token prediction and temperature | `toy_sampler.py`, `first_logprobs.py`, `logprobs_confidence.py`, `temperature_test.py`, `repeat_check.py`, `claude_no_temperature.py`, `sdk_knobs.py` | `uv run python w02/first_logprobs.py`, then `LLM_PROVIDER=openai uv run python w02/repeat_check.py` for the hosted check (your choice, with your own key) |
| w02d3 Context window | `history_growth.py`, `context_limit.py`, `context_cut.py`, `budget.py` | `uv run python w02/context_cut.py`, then `grep "truncating input prompt" ~/.ollama/logs/server.log` |
| w02d4 Embeddings | `similarity.py`, `pair_check.py`, `embed_one.py`, `bank_check.py`, `cosine_numpy.py`, `dupes.py` | `uv run python w02/similarity.py` |
| w02d5 Attention | `toy_attention.py`, `attention_numpy.py` | `uv run python w02/attention_numpy.py --time` |
| w02d6 Picking a model | `compare_models.py`, `pick_model.py`, `ifeval_mini.py`, `blind_vote.py`, `latency_p95.py` | `uv run python w02/compare_models.py`, then `uv run python w02/pick_model.py`. For a second local model: `ollama pull qwen3.5:9b` (7.6 GB) |
| w02d7 Review | `rebuild.py` (you fill it in), `check_rebuild.py`, `rebuild_reference.py` | `uv run python w02/check_rebuild.py` (add `--reference` to check the answer file) |
| w02d8 How models are trained | `model_math.py`, `raw_vs_chat.py`, `pushback.py` | `uv run python w02/model_math.py w02/gpt-oss-20b.json 21e9 3.6e9` after downloading the config |
| w02d9 One decoder block, with shapes | `decoder_block.py`, `shape_bugs.py` (you fix it), `rope_check.py` | `uv run python w02/decoder_block.py --tokens 5 --heads 4`<br>`uv run python w02/shape_bugs.py`<br>`uv run python w02/rope_check.py --base 500000` |

Notes:

- Ollama's default window on a 32 GB Mac is 4,096 tokens. `context_cut.py` sets `num_ctx` per request, so you do not need to restart anything to compare windows.
- The gpt-oss-20b config for w02d8: `curl -sL https://huggingface.co/openai/gpt-oss-20b/raw/main/config.json -o w02/gpt-oss-20b.json`.
- Commit at the end of each lesson: `git add -A && git commit -m "w02d1"`.
