# w05/vector_sizes.py
"""How much memory does a vector index need? Bytes per vector for each format, plus HNSW links.
Run: uv run python w05/vector_sizes.py                    (1 billion vectors of 768 numbers)
     uv run python w05/vector_sizes.py 50000 768          (the w05d3 help center)
"""
import sys

ROWS = int(sys.argv[1]) if len(sys.argv) > 1 else 1_000_000_000
DIMS = int(sys.argv[2]) if len(sys.argv) > 2 else 768
M = 32                         # HNSW links per vector; the Faiss guide counts M * 2 * 4 bytes for them
LINKS = M * 2 * 4
FORMATS = {"float32": 4 * DIMS, "float16": 2 * DIMS, "int8": DIMS, "binary": DIMS // 8, "PQ, 96 pieces": 96}

print(f"{ROWS:,} vectors of {DIMS} numbers. HNSW links add {LINKS} bytes per vector (M={M}).\n")
print(f"{'format':14} {'bytes':>6} {'vectors only':>14} {'with HNSW links':>17}")
for name, size in FORMATS.items():
    print(f"{name:14} {size:6,} {size * ROWS / 1e9:11,.2f} GB {(size + LINKS) * ROWS / 1e9:14,.2f} GB")
