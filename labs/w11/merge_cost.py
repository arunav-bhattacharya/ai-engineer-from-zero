# w11/merge_cost.py
# What does keeping an adapter separate cost per token? Time one layer with and without the extra multiply.
import time

import numpy as np

D, R, TOKENS, RUNS = 4096, 16, 8, 200
rng = np.random.default_rng(0)
W = rng.normal(0, 0.02, (D, D)).astype(np.float32)
A = rng.normal(0, 0.02, (R, D)).astype(np.float32)
B = rng.normal(0, 0.02, (D, R)).astype(np.float32)
x = rng.normal(0, 1, (TOKENS, D)).astype(np.float32)
merged = W + 2.0 * B @ A                                  # bake the adapter in once


def timed(fn):
    start = time.perf_counter()
    for _ in range(RUNS):
        fn()
    return (time.perf_counter() - start) / RUNS * 1e6    # microseconds per call


separate = timed(lambda: x @ W.T + 2.0 * (x @ A.T) @ B.T)
baked = timed(lambda: x @ merged.T)
print(f"separate adapter: {separate:6.0f} us per layer call")
print(f"merged weights:   {baked:6.0f} us per layer call  ({separate / baked - 1:+.0%} for the separate one)")
print("same output:", np.allclose(x @ W.T + 2.0 * (x @ A.T) @ B.T, x @ merged.T, atol=1e-3))
