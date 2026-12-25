# w11/moe_router.py
"""A toy top-2 router: 8 experts and 1,000 tokens. It counts the load on each expert,
then nudges a bias until the load is even. Last, it counts Mixtral's total and active parameters.
Run: uv run python w11/moe_router.py
     uv run python w11/moe_router.py --skew 0
"""
import sys

import numpy as np


def arg(name, default):
    """Read --name value from the command line, or use the default."""
    return type(default)(sys.argv[sys.argv.index(name) + 1]) if name in sys.argv else default


E, K, D, TOKENS = 8, 2, 16, 1_000     # experts, experts per token, numbers per token, tokens
SKEW = arg("--skew", 1.5)             # extra score for experts 0 and 1, as in a router that is out of balance
rng = np.random.default_rng(0)
x = rng.normal(size=(TOKENS, D))
W = rng.normal(size=(D, E)) / np.sqrt(D)
bias = np.zeros(E)
bias[:2] = SKEW


def route(bias):
    logits = x @ W + bias
    top = np.argsort(-logits, axis=1)[:, :K]                  # the 2 best experts for each token
    picked = np.take_along_axis(logits, top, axis=1)
    mix = np.exp(picked) / np.exp(picked).sum(axis=1, keepdims=True)   # weights for the 2 outputs
    load = np.bincount(top.ravel(), minlength=E) / (TOKENS * K)
    return load, mix


def show(label, load):
    print(label)
    for e, share in enumerate(load):
        print(f"   expert {e}: {share:5.1%} {'#' * int(share * 100)}")


load, mix = route(bias)
show(f"Load per expert, skew {SKEW}:", load)
print(f"   token 0 mixes its 2 experts with weights {mix[0].round(2).tolist()}")

balance_bias = np.zeros(E)
for _ in range(200):                                           # lower the bias of busy experts, raise idle ones
    load, _ = route(bias + balance_bias)
    balance_bias -= 0.5 * (load - 1 / E)
show("\nAfter a balance bias:", load)

d, ffn, layers, vocab, kv = 4096, 14336, 32, 32000, 1024      # Mixtral 8x7B config
expert = 3 * d * ffn
shared = layers * (2 * d * d + 2 * d * kv) + 2 * vocab * d     # attention and embeddings run for every token
total = layers * 8 * expert + shared
active = layers * 2 * expert + shared
print(f"\nMixtral 8x7B: total {total / 1e9:.1f}B parameters, active per token {active / 1e9:.1f}B")
