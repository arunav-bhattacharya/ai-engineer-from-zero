# w02/cosine_numpy.py
# Cosine similarity with numpy, on the tiny made-up vectors from the worked example.
import numpy as np

query = np.array([0.9, 0.1, 0.0])
DOCS = {"payment declined": [0.8, 0.2, 0.0], "reset your password": [0.1, 0.9, 0.1], "banana bread": [0.0, 0.1, 0.9]}

for name, values in DOCS.items():
    d = np.array(values)
    cosine = query @ d / (np.linalg.norm(query) * np.linalg.norm(d))
    unit_dot = (query / np.linalg.norm(query)) @ (d / np.linalg.norm(d))   # normalize first, then a plain dot
    print(f"{name:20} cosine {cosine:.3f}   dot of unit vectors {unit_dot:.3f}   raw dot {query @ d:.2f}")
