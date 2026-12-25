# w02/rope_check.py
"""RoPE by hand: rotate pairs of numbers, then check that a score depends only on the distance.
Run: uv run python w02/rope_check.py
     uv run python w02/rope_check.py --base 500000      (Llama 3's rope_theta)
"""
import sys

import numpy as np


def arg(name, default):
    """Read --name value from the command line, or use the default."""
    return type(default)(sys.argv[sys.argv.index(name) + 1]) if name in sys.argv else default


DH = 128                         # head size of Llama 3
BASE = arg("--base", 10_000.0)   # rope_theta: 10,000 in the RoPE paper, 500,000 in Llama 3
freq = BASE ** (-np.arange(0, DH, 2) / DH)             # one frequency per pair of numbers


def rope(vec, pos):
    a, b = vec[0::2], vec[1::2]
    c, s = np.cos(pos * freq), np.sin(pos * freq)
    out = np.empty_like(vec)
    out[0::2], out[1::2] = a * c - b * s, a * s + b * c
    return out


rng = np.random.default_rng(0)
q, k = rng.normal(size=DH), rng.normal(size=DH)
print(f"Head size {DH}, base {BASE:,.0f}, {DH // 2} pairs\n")
for qp, kp in [(5, 3), (105, 103), (5_005, 5_003)]:
    print(f"query at {qp:5}, key at {kp:5} (distance {qp - kp}): score {rope(q, qp) @ rope(k, kp):8.4f}")
print(f"query at     5, key at     1 (distance 4): score {rope(q, 5) @ rope(k, 1):8.4f}")

print("\nWavelength of each pair, in tokens: the distance for one full turn")
waves = 2 * np.pi / freq
for i in (0, 16, 32, 48, 63):
    print(f"  pair {i:2}: {waves[i]:14,.0f}")

print("\nScore of a vector with itself, rotated apart by a distance (same q and k, all ones):")
ones = np.ones(DH)
for dist in (0, 1, 4, 16, 64, 256, 1_024, 4_096, 32_768):
    print(f"  distance {dist:6,}: {rope(ones, dist) @ rope(ones, 0):7.1f}")
