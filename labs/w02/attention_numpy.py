# w02/attention_numpy.py
# Self-attention for a whole sentence at once, in numpy, with a causal mask.
# The weights here are random, so the pattern means nothing: watch the mechanics.
# Add --time to measure how the work grows with the number of tokens.
import sys
import time

import numpy as np

TOKENS = ["The", "card", "was", "declined", "because", "it"]
D_MODEL = 8              # numbers in each token vector
D_HEAD = 4               # numbers in each query, key and value
CAUSAL = True            # False lets every token look both ways, as many embedding models do
rng = np.random.default_rng(0)


def attention(Q, K, V, causal=True):
    scores = Q @ K.T / np.sqrt(K.shape[1])                # every query against every key, scaled
    if causal:
        later = np.triu(np.ones(scores.shape, dtype=bool), k=1)
        scores = np.where(later, -np.inf, scores)         # a token may not see later tokens
    weights = np.exp(scores - scores.max(axis=1, keepdims=True))
    weights /= weights.sum(axis=1, keepdims=True)         # softmax: each row adds up to 1
    return weights @ V, weights


X = rng.normal(size=(len(TOKENS), D_MODEL))                     # one made-up vector per token
# Three weight matrices. A real model learns them; here they are random.
Wq, Wk, Wv = (rng.normal(size=(D_MODEL, D_HEAD)) / np.sqrt(D_MODEL) for _ in range(3))
out, weights = attention(X @ Wq, X @ Wk, X @ Wv, causal=CAUSAL)
print(f"X {X.shape} -> Q, K, V {(X @ Wq).shape} -> weights {weights.shape} -> output {out.shape}\n")
print("row = token that looks, column = token it looks at")
print(" " * 9 + "".join(f"{t:>9}" for t in TOKENS))
for tok, row in zip(TOKENS, weights):
    print(f"{tok:>9}" + "".join(f"{w:9.2f}" for w in row))

if "--time" in sys.argv:
    print()
    for n in (1000, 2000, 4000, 8000):
        Xn = rng.normal(size=(n, 64)).astype(np.float32)
        start = time.perf_counter()
        attention(Xn, Xn, Xn)
        print(f"{n:5d} tokens: {time.perf_counter() - start:6.3f}s, score table {n * n * 4 / 1e6:5.0f} MB")
