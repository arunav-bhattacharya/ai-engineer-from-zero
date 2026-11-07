# w11/mem_math.py
# Rough memory needed to run a model locally: weights + KV cache.
# Leave room for macOS and your other apps: by default the GPU can use about two thirds to three quarters of a Mac's memory.
PARAMS_B = 8.0                           # billions of parameters
LAYERS, KV_HEADS, HEAD_DIM = 32, 8, 128  # an example 8B shape; read yours from the model's config.json
CONTEXT = 32_768                         # tokens per request (num_ctx)
PARALLEL = 1                             # requests at once (OLLAMA_NUM_PARALLEL)
KV_BYTES = 2                             # f16 cache; q8_0 is about 1, q4_0 about 0.5
BITS = {"bf16": 16, "q8_0": 8.5, "q4_K_M": 4.89}   # bits per weight, from llama.cpp's table


def weights_gb(bits):
    return PARAMS_B * 1e9 * bits / 8 / 1e9


def kv_cache_gb(context, parallel):
    per_token = 2 * LAYERS * KV_HEADS * HEAD_DIM * KV_BYTES   # 2 = one K and one V per layer
    return per_token * context * parallel / 1e9


kv = kv_cache_gb(CONTEXT, PARALLEL)
print(f"KV cache: {kv:.1f} GB for {CONTEXT:,} tokens x {PARALLEL} request(s)")
for name, bits in BITS.items():
    w = weights_gb(bits)
    print(f"{name:7} weights {w:5.1f} GB   weights + cache {w + kv:5.1f} GB")
for ctx in (4_096, 32_768, 131_072):
    print(f"context {ctx:>7,}: cache {kv_cache_gb(ctx, PARALLEL):5.1f} GB per request")
