# Week 11: Open models and fine-tuning

Run everything from the repo root (`~/code/ai-from-zero-labs`). You need the Ollama app running with
`qwen3.5:4b` (`make models`) and `llm.py` from w03d1. All data here is fake.

Add this section's libraries once:

```zsh
uv add "mlx-lm[train]"          # w11d2 and w11d5: run and fine-tune on the Apple GPU
brew install ffmpeg             # w11d6: decodes audio for mlx-whisper (Pillow and mlx-whisper are in pyproject.toml)
```

| Lesson | Files | Commands |
|---|---|---|
| w11d1 Open vs closed | `w11/side_by_side.py`, `w11/license_flags.py`, `w11/cost_shape.py` | `PROVIDERS=ollama uv run python w11/side_by_side.py`<br>`uv run python w11/license_flags.py qwen3.5:4b` |
| w11d2 Running locally | `w11/quant_steps.py`, `w11/mem_math.py`, `w11/ollama_native.py`, `w11/quant_groups.py`, `w11/moe_router.py` | `uv run python w11/quant_steps.py` (no model needed)<br>`uv run python w11/mem_math.py`<br>`NUM_CTX=8192 uv run python w11/ollama_native.py`<br>`uv run python w11/moe_router.py` (no model needed) |
| w11d3 When to fine-tune | `w11/push_steps.py`, `ft_data/make_intents.py`, `w11/baseline.py`, `w11/fact_or_habit.py`, `w11/prompt_cost.py`, `w11/merge_toy.py`, `w11/leak_check.py`, `w11/dpo_by_hand.py` | `uv run python w11/push_steps.py` (no model needed)<br>`uv run python ft_data/make_intents.py`<br>`uv run python w11/baseline.py`<br>`uv run python w11/dpo_by_hand.py` (no model needed) |
| w11d4 LoRA | `w11/lora_steps.py`, `w11/lora_toy.py`, `w11/train_memory.py`, `w11/merge_cost.py`, `w11/peft_sizes.py`, `w11/lora_count.py` | `uv run python w11/lora_steps.py` (no model needed)<br>`uv run python w11/lora_toy.py`<br>`uv run python w11/lora_count.py` |
| w11d5 Build: small fine-tune | `w11/loss_steps.py`, `w11/intent_lora.yaml`, `w11/eval_adapter.py`, `w11/eval_served.py`, `w11/Modelfile`, `w11/fine_tune.sh`; fallback: `w11/colab/train_lora.py` | `uv run python w11/loss_steps.py` (no model needed)<br>`uv run mlx_lm.lora -c w11/intent_lora.yaml --train`<br>`uv run python w11/eval_adapter.py`<br>`SERVER=mlx uv run python w11/eval_served.py` |
| w11d6 Images and audio | `w11/image_tokens.py`, `w11/make_bill.py`, `w11/read_bill.py`, `w11/transcribe.py`, `w11/voice_turn.py`, `w11/digit_size.py` | `uv run python w11/digit_size.py` (no model needed)<br>`uv run python w11/read_bill.py w11/bill.png`<br>`uv run python w11/transcribe.py w11/call.wav`<br>`uv run python w11/voice_turn.py w11/call.wav --quiet` |
| w11d7 Review (rebuild) | `w11/rebuild.py`, `w11/check_rebuild.py`, `w11/rebuild_reference.py`; try: `w11/fit_steps.py` | `uv run python w11/fit_steps.py` (no model needed)<br>`uv run python w11/check_rebuild.py` (add `--strict` to fail until all seven pass) |
| w11d8 Inference optimization | `w11/trip_steps.py`, `w11/ttft_local.py`, `w11/fake_server.py`, `w11/bench_stream.py`, `w11/batching_sim.py`, `w11/spec_speedup.py` | `uv run python w11/trip_steps.py` (no model needed)<br>`uv run python w11/fake_server.py` (one tab)<br>`uv run python w11/bench_stream.py` (another tab) |
| w11d9 Dataset engineering | `ft_data/make_logs.py`, `ft_data/scrub.py`, `ft_data/near_dupes.py`, `ft_data/pipeline.py`, `ft_data/learning_curve.py`, `w11/inspect_set.py`, `w11/kappa.py`, `w11/synth_rows.py`, `w11/show_dupes.py` | `uv run python ft_data/make_logs.py`<br>`uv run python ft_data/pipeline.py`<br>`uv run python ft_data/learning_curve.py` |
| w11d10 KV cache blocks and FlashAttention | `w11/cache_and_tiles.py`, `w11/kv_calc.py`, `w11/block_table.py`, `w11/flash_tiles.py` | `uv run python w11/cache_and_tiles.py`<br>`uv run python w11/kv_calc.py`<br>`uv run python w11/block_table.py --block 32`<br>`uv run python w11/flash_tiles.py --tile 256` |
| w11d11 Long context without quadratic cost | `w11/window_attention.py`, `w11/window_memory.py`, `w11/long_context_kv.py`, `w11/recall_test.py`, `w11/tiny_windows.py` | `uv run python w11/window_memory.py`<br>`uv run python w11/window_attention.py --tokens 16 --window 6`<br>`uv run python w11/long_context_kv.py w11/gemma3.json`<br>`uv run python w11/tiny_windows.py` |
| w11d12 A voice agent loop | `w11/voice_values.py`, `w11/voice_speech.py`, `w11/voice_errors.py`, `w11/voice_interrupt.py`, `w11/voice_loop.py`; data: `w11/voice_heard.jsonl` | `uv run python w11/voice_errors.py` (no model needed)<br>`uv run python w11/voice_loop.py` (you type the words of the caller)<br>`uv run --with faster-whisper==1.2.1 python w11/voice_loop.py --voice` |

- mlx-whisper brings torch (about 566 MB in `.venv`). Its model `mlx-community/whisper-large-v3-turbo` (1.6 GB) downloads to `~/.cache/huggingface/hub` on the first run.
- `ft_data/` ships the w11d3 set (`train.jsonl` 192 rows, `valid.jsonl` and `test.jsonl` 48 each), in the chat format mlx-lm reads.
- The base model `mlx-community/Qwen3.5-2B-4bit` (about 1.7 GB) downloads to `~/.cache/huggingface/hub` on first use.
- `adapters/` and `models/` are git-ignored. A fused model is about 4 GB.
- Linux (the dev container) or Windows with WSL: mlx-lm needs Apple silicon, so w11d5 uses `w11/colab/train_lora.py` (TRL and PEFT) there. On the CPU of the dev container: `DATA=ft_data BASE_MODEL=Qwen/Qwen3-0.6B MAX_STEPS=10 TEST_ROWS=8 uv run --with trl --with peft --with datasets --with transformers python w11/colab/train_lora.py`. It downloads the libraries and the base model (about 1.5 GB) on the first run. The course did not measure this CPU run or a Linux GPU run. The other w11 scripts that need no model, such as `w11/lora_toy.py`, run the same on Linux.
- `llm.py` passes `max_tokens` to Claude only, so on Ollama the scripts keep replies short with the prompt.
- `w11/voice_heard.jsonl` holds 288 recorded transcripts of synthetic macOS voices (48 calls, three kinds of line, two Whisper sizes). `voice_errors.py --record` makes it again.
- `uv run --with faster-whisper==1.2.1` gives the speech package to one command and does not change `pyproject.toml`. The model `base.en` (about 148 MB) downloads on first use.
