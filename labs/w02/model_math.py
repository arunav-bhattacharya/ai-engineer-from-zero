# w02/model_math.py
# Back-of-envelope numbers for one model: memory to load it, compute per token,
# whether it fits a 32 GB Mac, and what training cost.
# Another model:  uv run python w02/model_math.py w02/<config>.json <total params> <active params>
import json
import sys
from pathlib import Path

# A trimmed copy of the public gpt-oss-120b config.json (read October 2026).
SAMPLE_CONFIG = {
    "num_hidden_layers": 36,
    "hidden_size": 2880,
    "num_attention_heads": 64,
    "num_key_value_heads": 8,
    "head_dim": 64,
    "num_local_experts": 128,
    "num_experts_per_tok": 4,
}
# Parameter counts come from the model card, because config.json does not list them.
TOTAL_PARAMS = float(sys.argv[2]) if len(sys.argv) > 2 else 117e9
ACTIVE_PARAMS = float(sys.argv[3]) if len(sys.argv) > 3 else 5.1e9   # used per token (mixture of experts)
CONTEXT = 32_768       # tokens you plan to keep in the context window
BYTES_PER_PARAM = {"16-bit": 2, "8-bit": 1, "4-bit": 0.5}
GPU_GB = 26.8          # 25 GiB: what macOS lets the GPU use on the 32 GB test Mac (other Macs differ)

# Llama 3 405B, from its paper: a dense model, so every parameter is active.
LLAMA_PARAMS, LLAMA_TOKENS, LLAMA_REPORTED_FLOPS = 405e9, 15.6e12, 3.8e25
ACHIEVED_FLOPS_PER_GPU = 400e12   # the paper reports 380 to 430 TFLOPs per H100
GPUS = 16_000

cfg = json.loads(Path(sys.argv[1]).read_text()) if len(sys.argv) > 1 else SAMPLE_CONFIG
cfg = cfg.get("text_config", cfg)   # some families nest the language model settings
layers = cfg["num_hidden_layers"]
heads = cfg["num_attention_heads"]
kv_heads = cfg.get("num_key_value_heads", heads)
head_dim = cfg.get("head_dim", cfg["hidden_size"] // heads)
experts = cfg.get("num_local_experts", cfg.get("num_experts", 1))
used = cfg.get("num_experts_per_tok", 1)

print("1. Memory for the weights (parameters x bytes per parameter)")
for name, b in BYTES_PER_PARAM.items():
    print(f"   {name:7}: {TOTAL_PARAMS * b / 1e9:6.1f} GB")

# Each token stores one key and one value vector per layer per KV head.
kv_bytes_per_token = 2 * layers * kv_heads * head_dim * 2   # 2 bytes each at 16-bit
kv_gb = kv_bytes_per_token * CONTEXT / 1e9
print(f"\n2. KV cache: {kv_bytes_per_token / 1024:.0f} KB per token, "
      f"{kv_gb:.1f} GB for {CONTEXT:,} tokens (upper bound)")

print(f"\n3. Experts: {used} of {experts} run for each token")
print(f"   compute per generated token ~ 2 x active = {2 * ACTIVE_PARAMS / 1e9:.0f} GFLOPs")
print(f"   a dense model of the same total size: {2 * TOTAL_PARAMS / 1e9:.0f} GFLOPs")

need = TOTAL_PARAMS * 0.5 / 1e9 + kv_gb
print(f"\n4. On a 32 GB Mac: 4-bit weights + KV cache = {need:.1f} GB, GPU share about {GPU_GB:.0f} GB "
      f"-> {'fits' if need < GPU_GB else 'does not fit'}")

print("\n5. Training compute check on Llama 3 405B (6 x parameters x tokens)")
estimate = 6 * LLAMA_PARAMS * LLAMA_TOKENS
print(f"   estimate {estimate:.2e} FLOPs, paper reports {LLAMA_REPORTED_FLOPS:.1e}")
print(f"   Chinchilla rule of about 20 tokens per parameter: {20 * LLAMA_PARAMS / 1e12:.1f}T tokens")
print(f"   actual: {LLAMA_TOKENS / 1e12:.1f}T tokens, {LLAMA_TOKENS / LLAMA_PARAMS:.0f} per parameter")
gpu_days = estimate / ACHIEVED_FLOPS_PER_GPU / 86_400
print(f"   about {gpu_days / 1e6:.1f} million GPU-days, or {gpu_days / GPUS:.0f} days on {GPUS:,} GPUs")
