# w01/model_memory.py
# How much memory does a local model need? First the weights, then the KV cache.
# No model call: this is arithmetic, with example sizes.

# Config
GPU_GB = 26.8  # 25 GiB: what macOS lets the GPU use on the 32 GB test Mac; put your own value here
SIZES_B = [4, 8, 14, 70]  # model sizes, in billions of weights
BYTES_PER_WEIGHT = {"bf16": 2.0, "8-bit": 1.0, "4-bit": 0.5}  # real 4-bit files are a little bigger

# An example 8B shape, for the KV cache: the notes that the model keeps on every token it reads
LAYERS, KV_HEADS, HEAD_SIZE, BYTES_PER_VALUE = 32, 8, 128, 2


def weights_gb(size_b, bytes_per_weight):
    return size_b * bytes_per_weight  # 1 billion weights at 1 byte each is 1 GB


def kv_cache_gb(tokens):
    per_token = 2 * LAYERS * KV_HEADS * HEAD_SIZE * BYTES_PER_VALUE  # a key and a value, in every layer
    return tokens * per_token / 1e9


print(f"weights only, in GB ('fits' means under {GPU_GB} GB)")
print(f"{'model':>6}" + "".join(f"{name:>13}" for name in BYTES_PER_WEIGHT))
for size in SIZES_B:
    row = ""
    for bpw in BYTES_PER_WEIGHT.values():
        gb = weights_gb(size, bpw)
        row += f"{gb:7.1f} {'fits' if gb < GPU_GB else 'no':>5}"
    print(f"{str(size) + 'B':>6}" + row)

print("\nKV cache of the example 8B shape")
for tokens in [4_096, 32_768, 131_072]:
    print(f"{tokens:>8,} tokens: {kv_cache_gb(tokens):5.1f} GB")
