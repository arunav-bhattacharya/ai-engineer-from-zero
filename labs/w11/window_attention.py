# w11/window_attention.py
"""Draw and count attention patterns: full causal, sliding window, dilated window, window plus sinks.
Run: uv run python w11/window_attention.py
     uv run python w11/window_attention.py --tokens 16 --window 6
"""
import sys

import numpy as np


def arg(name, default):
    """Read --name value from the command line, or use the default."""
    return type(default)(sys.argv[sys.argv.index(name) + 1]) if name in sys.argv else default


N = arg("--tokens", 12)          # tokens in the small drawing
W = arg("--window", 4)           # keys each query reads in a window layer
SINKS = 2                        # first tokens that every query also reads


def patterns(n, w):
    q, k = np.indices((n, n))                     # q: query position, k: key position
    causal = k <= q
    window = causal & (q - k < w)
    return {
        "full causal": causal,
        f"window {w}": window,
        f"dilated window {w}, gap 2": causal & ((q - k) % 2 == 0) & (q - k < 2 * w),
        f"window {w} + {SINKS} sinks": window | (causal & (k < SINKS)),
    }


for name, mask in patterns(N, W).items():
    print(f"{name}: {mask.sum()} query-key pairs")
    for row in mask:
        print("   " + " ".join("x" if cell else "." for cell in row))
    print()


def pairs_full(n):
    return n * (n + 1) // 2


def pairs_window(n, w):
    return n * w - w * (w - 1) // 2               # the first w - 1 rows are shorter


print("Pairs at real sizes, window 4,096:")
for n in (8_192, 32_768, 131_072):
    full, win = pairs_full(n), pairs_window(n, 4_096)
    print(f"  {n:7,} tokens: full {full:14,}  window {win:13,}  ({full / win:4.1f}x less work)")
print(f"\nReach: a window of {W} is the token itself and {W - 1} before it, so each layer goes {W - 1} tokens further back.")
print("Mistral 7B: 4,095 x 32 layers = 131,040 tokens, in theory.")
