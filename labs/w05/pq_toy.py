# w05/pq_toy.py
"""Product quantization by hand: an 8-number vector becomes 4 codes of 2 bits, which is 1 byte.
Run: uv run python w05/pq_toy.py
"""
import numpy as np

PIECES = 4                     # cut each vector into 4 pieces of 2 numbers
# One codebook per piece: 4 centers of 2 numbers each. A real system learns them with k-means.
BOOKS = np.array([
    [[0.1, 0.1], [0.5, 0.2], [0.2, 0.6], [0.7, 0.7]],
    [[0.0, 0.3], [0.4, 0.0], [0.3, 0.5], [0.6, 0.4]],
    [[0.2, 0.0], [0.1, 0.4], [0.5, 0.5], [0.8, 0.1]],
    [[0.0, 0.0], [0.3, 0.3], [0.6, 0.2], [0.2, 0.7]],
])
v = np.array([0.48, 0.25, 0.05, 0.35, 0.75, 0.12, 0.28, 0.33])   # the stored vector
q = np.array([0.50, 0.20, 0.10, 0.30, 0.70, 0.10, 0.30, 0.30])   # a question vector

# Encode: for each piece, keep only the number of the nearest center.
pieces = v.reshape(PIECES, 2)
codes = [int(np.argmin(((BOOKS[m] - pieces[m]) ** 2).sum(1))) for m in range(PIECES)]
byte = sum(c << (2 * m) for m, c in enumerate(codes))            # 4 codes x 2 bits = 8 bits
decoded = np.concatenate([BOOKS[m][c] for m, c in enumerate(codes)])
print("stored  ", v)
print("codes   ", codes, " one byte:", format(byte, "08b"))
print("decoded ", decoded)
print(f"error    {np.linalg.norm(v - decoded):.3f}  (length of the difference)")

# Search: build one small table per piece for the question, then add one table value per piece.
tables = ((BOOKS - q.reshape(PIECES, 1, 2)) ** 2).sum(-1)          # 4 pieces x 4 centers
approx = sum(tables[m][c] for m, c in enumerate(codes))
print(f"squared distance to q: exact {((v - q) ** 2).sum():.3f}, from 4 lookups {approx:.3f}")
