# w11/kv_calc.py
"""KV cache bytes per token, read from a model config.
Run: uv run python w11/kv_calc.py                        (built-in configs)
     uv run python w11/kv_calc.py w11/mistral.json       (any Hugging Face config.json)
"""
import json
import sys

CONFIGS = {   # fields copied from each model's config.json on Hugging Face
    "Llama 3.1 8B": {"num_hidden_layers": 32, "num_attention_heads": 32, "num_key_value_heads": 8, "hidden_size": 4096},
    "Llama 3.1 70B": {"num_hidden_layers": 80, "num_attention_heads": 64, "num_key_value_heads": 8, "hidden_size": 8192},
    "OPT 13B": {"num_hidden_layers": 40, "num_attention_heads": 40, "num_key_value_heads": 40, "hidden_size": 5120},
}
BYTES = 2                        # bf16 or fp16
CONTEXTS = [8_192, 32_768, 131_072]


def per_token(c):
    """Bytes of keys and values that one token adds, with GQA and with one KV head per query head."""
    c = c.get("text_config", c)  # some configs nest the language model
    heads = c["num_attention_heads"]
    kv_heads = c.get("num_key_value_heads", heads)
    head_dim = c.get("head_dim") or c["hidden_size"] // heads
    layers = c["num_hidden_layers"]
    return 2 * layers * kv_heads * head_dim * BYTES, 2 * layers * heads * head_dim * BYTES


def show(name, c):
    kv, full = per_token(c)
    sizes = "  ".join(f"{n // 1024}k: {kv * n / 2**30:5.1f} GiB" for n in CONTEXTS)
    print(f"{name:13} {kv / 1024:5.0f} KiB/token   one KV head per query head: {full / 1024:5.0f} KiB ({full // kv}x)")
    print(f"{'':13} one request at {sizes}")


if len(sys.argv) > 1:
    show(sys.argv[1].split("/")[-1], json.load(open(sys.argv[1])))
else:
    for name, c in CONFIGS.items():
        show(name, c)
