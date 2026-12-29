# w11/quant_steps.py
"""Quantization by hand: one large weight, the memory of a chat, and the speed. The weights are made up.
Run: uv run python w11/quant_steps.py
"""
WEIGHTS = [0.12, -0.31, 0.05, 0.27]
LAYERS, NUMBERS, BYTES = 32, 8 * 128, 2      # an 8B shape: 1,024 numbers in a key, and the same in a value


def quantize(weights):
    """One scale for the list: the largest weight divided by seven. Then each weight as a small number."""
    step = max(map(abs, weights)) / 7
    return step, [round(w / step) for w in weights]


def bytes_per_token():
    return 2 * NUMBERS * BYTES * LAYERS      # 2 lists: key and value


def chat_gb(tokens):
    return tokens * bytes_per_token() / 1e9


def reads_per_second(memory_gb, file_gb):
    return memory_gb / file_gb


if __name__ == "__main__":
    for weights in (WEIGHTS, WEIGHTS + [3.1], [3.1]):
        step, small = quantize(weights)
        print(f"{weights}: step {step:.3f}, stored {small}, back {[round(s * step, 2) for s in small]}")
    print(f"0.12 / 0.44 = {0.12 / 0.44:.2f}   0.31 / 0.44 = {0.31 / 0.44:.2f}")
    print(f"one layer {2 * NUMBERS * BYTES:,} bytes, one token {bytes_per_token():,} bytes")
    for tokens in (4_096, 16_384, 32_768, 131_072):
        print(f"chat of {tokens:>7,} tokens: {chat_gb(tokens):4.1f} GB, with 4.9 GB of weights {chat_gb(tokens) + 4.9:4.1f} GB")
    for file_gb in (16, 5):
        print(f"memory 480 GB per second, file {file_gb} GB: read {reads_per_second(480, file_gb):.0f} times")
