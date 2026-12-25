# w11/fine_tune.sh: w11d5 from start to finish. Run the steps one at a time, from the repo root.
# One-time setup (w11d2 did it): uv add "mlx-lm[train]"
# Mac only: mlx-lm needs Apple silicon. On Linux or WSL (the dev container), use w11/colab/train_lora.py (see w11/README.md).

# 1. Train. Prints the loss every 10 steps and the validation loss every 25.
uv run mlx_lm.lora -c w11/intent_lora.yaml --train

# The validation loss is lowest near step 25, and then it rises. So train again, and stop there.
uv run mlx_lm.lora -c w11/intent_lora.yaml --train --iters 25 --adapter-path adapters/intent25

# 2. Score it: the test loss from mlx-lm, then accuracy on the 48 held-out rows.
uv run mlx_lm.lora -c w11/intent_lora.yaml --test --adapter-path adapters/intent25
ADAPTER=none uv run python w11/eval_adapter.py        # the base model alone
uv run python w11/eval_adapter.py                     # base + the full run of 100 steps, to compare
ADAPTER=adapters/intent25 uv run python w11/eval_adapter.py   # base + the adapter that you keep

# 3. Try one message by hand.
uv run mlx_lm.generate --model mlx-community/Qwen3.5-2B-4bit --adapter-path adapters/intent25 \
  --system-prompt "Label this bill-pay message." --prompt "Has the water bill been paid yet?" \
  --chat-template-config '{"enable_thinking": false}' --max-tokens 12

# 4. Fuse the adapter into a plain model folder (about 4 GB in bf16).
uv run mlx_lm.fuse --model mlx-community/Qwen3.5-2B-4bit --adapter-path adapters/intent25 \
  --save-path models/intent-bot --dequantize

# 5a. Serve it with mlx-lm (an OpenAI-compatible API on 127.0.0.1:8080), and score the served copy.
uv run mlx_lm.server --model models/intent-bot --chat-template-args '{"enable_thinking": false}'
SERVER=mlx uv run python w11/eval_served.py           # in a second terminal tab

# 5b. Or serve it with Ollama, and score that copy.
ollama create intent-bot -f w11/Modelfile
ollama run intent-bot --think=false "Has the water bill been paid yet?"
SERVER=ollama uv run python w11/eval_served.py
