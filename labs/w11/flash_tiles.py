# w11/flash_tiles.py
"""FlashAttention's idea in numpy: the same attention, computed one tile of keys at a time.
Run: uv run python w11/flash_tiles.py
     uv run python w11/flash_tiles.py --tile 256
"""
import sys

import numpy as np


def arg(name, default):
    """Read --name value from the command line, or use the default."""
    return type(default)(sys.argv[sys.argv.index(name) + 1]) if name in sys.argv else default


N, D = 1_024, 64                 # tokens and head size
TILE = arg("--tile", 64)         # keys per tile
rng = np.random.default_rng(0)
Q, K, V = (rng.standard_normal((N, D)) for _ in range(3))


def naive(q, k, v):
    s = q @ k.T / np.sqrt(D)                       # N x N scores: the big matrix
    p = np.exp(s - s.max(axis=1, keepdims=True))
    return (p / p.sum(axis=1, keepdims=True)) @ v


def tiled(q, k, v):
    out = np.zeros_like(q)
    top = np.full(N, -np.inf)                      # the largest score so far, per row
    total = np.zeros(N)                            # the softmax sum so far, per row
    for start in range(0, N, TILE):
        s = q @ k[start:start + TILE].T / np.sqrt(D)   # N x TILE: one tile of scores
        new_top = np.maximum(top, s.max(axis=1))
        fix = np.exp(top - new_top)                # rescale the old sums to the new maximum
        p = np.exp(s - new_top[:, None])
        total = total * fix + p.sum(axis=1)
        out = out * fix[:, None] + p @ v[start:start + TILE]
        top = new_top
    return out / total[:, None]


diff = np.abs(naive(Q, K, V) - tiled(Q, K, V)).max()
print(f"{N} tokens, head size {D}, tiles of {TILE} keys")
print(f"Largest difference, naive vs tiled: {diff:.1e}. Same math, other order.")
print(f"Scores held at once: naive {N} x {N} = {N * N * 4 / 2**20:.2f} MiB, tiled {N} x {TILE} = {N * TILE * 4 / 2**20:.2f} MiB\n")
print("The naive score matrix for one head in one layer, in fp16:")
for n in (4_096, 32_768, 131_072):
    print(f"  {n:7,} tokens: {n * n * 2 / 2**20:9,.0f} MiB")
