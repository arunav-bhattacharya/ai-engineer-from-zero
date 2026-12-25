# w05/numpy_speed.py
"""Exact (brute-force) search over 32,000 random 768-number vectors, timed. No database.
Run: uv run python w05/numpy_speed.py
"""
import time

import numpy as np

ROWS, DIMS, RUNS = 32_000, 768, 100
rng = np.random.default_rng(0)
matrix = rng.standard_normal((ROWS, DIMS), dtype=np.float32)
matrix /= np.linalg.norm(matrix, axis=1, keepdims=True)   # unit length, so dot product = cosine
q = matrix[123]                                            # use row 123 as the question

start = time.perf_counter()
for _ in range(RUNS):
    scores = matrix @ q                                    # one score per row
    top5 = np.argpartition(-scores, 5)[:5]                 # the 5 best rows, unsorted
ms = (time.perf_counter() - start) * 1000 / RUNS
print(f"{ROWS:,} x {DIMS} matrix ({matrix.nbytes / 1e6:.0f} MB): {ms:.2f} ms per search")
print("row 123 is in the top 5:", 123 in top5)
