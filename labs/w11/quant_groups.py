# w11/quant_groups.py
"""4-bit quantization of one weight matrix: one scale for the whole tensor, or one scale per group.
Real weights have a few large outliers, so the script adds some. Then it sizes an 8B model.
Run: uv run python w11/quant_groups.py
     uv run python w11/quant_groups.py --outliers 0
"""
import sys

import numpy as np


def arg(name, default):
    """Read --name value from the command line, or use the default."""
    return type(default)(sys.argv[sys.argv.index(name) + 1]) if name in sys.argv else default


OUTLIERS = arg("--outliers", 20)                  # weights 25 times larger than usual
rng = np.random.default_rng(0)
w = rng.normal(0, 0.02, size=(1024, 1024))
spots = rng.choice(w.size, OUTLIERS, replace=False)
w.flat[spots] = rng.choice([-0.5, 0.5], OUTLIERS)
normal = np.ones(w.size, dtype=bool)
normal[spots] = False


def quantize(w, group):
    """Symmetric 4-bit: 15 levels from -7 to 7, and one 16-bit scale per group."""
    flat = w.reshape(-1, group)
    scale = np.abs(flat).max(axis=1, keepdims=True) / 7
    q = np.clip(np.round(flat / scale), -7, 7)
    return (q * scale).reshape(w.shape), q.reshape(-1), 4 + 16 / group


print(f"1,048,576 weights, {OUTLIERS} outliers, 4-bit levels\n")
for name, group in [("per tensor", w.size), ("group 128", 128), ("group 32", 32)]:
    back, q, bits = quantize(w, group)
    err = np.abs(back - w).reshape(-1)[normal].mean() / np.abs(w).reshape(-1)[normal].mean()
    zeros = (q[normal] == 0).mean()
    print(f"{name:10}  bits per weight {bits:6.3f}  error on normal weights {err:6.1%}  rounded to 0: {zeros:5.1%}")

print("\nAn 8B model (8.03 billion weights) at several widths, scales included:")
for label, bits in [("bf16", 16), ("8-bit", 8), ("Q4_K_M", 4.89), ("4-bit, group 128", 4.125), ("Q2_K", 3.16)]:
    print(f"  {label:16} {bits:6.3f} bits  {8.03e9 * bits / 8 / 1e9:5.1f} GB")
