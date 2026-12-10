# w11/long_context_kv.py
"""KV cache for one request when some layers use a sliding window. Window layers keep only their window.
Linear-attention layers keep a fixed-size state instead of a KV cache, so they add nothing here.
Run: uv run python w11/long_context_kv.py
     uv run python w11/long_context_kv.py w11/gemma3.json      (any Hugging Face config.json)
"""
import json
import sys

CONFIGS = {   # fields copied from each model's config.json on Hugging Face
    "Llama 3.1 8B": {"num_hidden_layers": 32, "num_key_value_heads": 8, "head_dim": 128},
    "Mistral 7B v0.1": {"num_hidden_layers": 32, "num_key_value_heads": 8, "head_dim": 128, "sliding_window": 4096},
    "Gemma 3 4B": {"num_hidden_layers": 34, "num_key_value_heads": 4, "head_dim": 256,
                   "sliding_window": 1024, "sliding_window_pattern": 6},
    "gpt-oss-20b": {"num_hidden_layers": 24, "num_key_value_heads": 8, "head_dim": 64, "sliding_window": 128,
                    "layer_types": ["sliding_attention", "full_attention"] * 12},
}
BYTES = 2
CONTEXTS = [8_192, 32_768, 131_072]


def windows(c):
    """The window of each layer: None for a global layer that keeps every token, 0 for a linear layer."""
    n, w = c["num_hidden_layers"], c.get("sliding_window")
    if "layer_types" in c:
        return [w if t == "sliding_attention" else 0 if t == "linear_attention" else None for t in c["layer_types"]]
    if "sliding_window_pattern" in c:                    # every p-th layer is global
        p = c["sliding_window_pattern"]
        return [None if (i + 1) % p == 0 else w for i in range(n)]
    return [w] * n                                       # no pattern: all layers alike


def kv_bytes(c, tokens):
    per_layer_token = 2 * c["num_key_value_heads"] * c["head_dim"] * BYTES
    return sum(per_layer_token * (tokens if w is None else min(tokens, w)) for w in windows(c))


def show(name, c):
    c = c.get("text_config", c)
    c.setdefault("head_dim", c.get("hidden_size", 0) // max(c.get("num_attention_heads", 1), 1))
    ws = windows(c)
    glob, lin = sum(w is None for w in ws), sum(w == 0 for w in ws)
    print(f"{name:22} {glob:2} global {len(ws) - glob - lin:2} window {lin:2} linear  " +
          "  ".join(f"{n // 1024}k: {kv_bytes(c, n) / 2**20:7,.0f} MiB" for n in CONTEXTS))


if len(sys.argv) > 1:
    show(sys.argv[1].split("/")[-1], json.load(open(sys.argv[1])))
else:
    for name, c in CONFIGS.items():
        show(name, c)
    gemma_global = dict(CONFIGS["Gemma 3 4B"], sliding_window=None)
    show("Gemma 3 4B, all global", gemma_global)
