# w05/dot_vs_cos.py
"""On raw vectors, dot product rewards length. Cosine looks only at direction."""
import numpy as np

q = np.array([0.8, 0.6, 0.0])
chunks = {"A": np.array([0.6, 0.8, 0.0]),    # points almost the same way as q
          "B": np.array([2.0, 0.0, 0.0])}    # points further away, but is twice as long
for name, v in chunks.items():
    cosine = q @ v / (np.linalg.norm(q) * np.linalg.norm(v))
    print(f"{name}: dot {q @ v:.2f}   cosine {cosine:.2f}")
