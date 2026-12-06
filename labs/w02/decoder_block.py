# w02/decoder_block.py
"""One decoder block in numpy, Llama style: RMSNorm, attention with heads and RoPE, residuals, SwiGLU.
The weights are random, so the output means nothing. Watch the shapes.
Run: uv run python w02/decoder_block.py
     uv run python w02/decoder_block.py --tokens 5 --heads 4
"""
import sys

import numpy as np


def arg(name, default):
    """Read --name value from the command line, or use the default."""
    return type(default)(sys.argv[sys.argv.index(name) + 1]) if name in sys.argv else default


VOCAB, D, FFN = 10, 8, 16        # vocabulary size, numbers per token vector, feed-forward width
T = arg("--tokens", 3)           # tokens in the prompt
H = arg("--heads", 2)            # attention heads; each head gets D // H numbers
DH = D // H
rng = np.random.default_rng(0)


def w(*shape):
    return rng.normal(size=shape) / np.sqrt(shape[0])


def show(step, x):
    print(f"  {step:34} {str(x.shape):12}")


def rms_norm(x, gain):
    return x / np.sqrt((x ** 2).mean(axis=-1, keepdims=True) + 1e-5) * gain


def rope(x, base=10_000.0):
    """Rotate each pair of numbers by an angle that grows with the position (see w02/rope_check.py)."""
    pos = np.arange(x.shape[-2])[:, None]
    freq = base ** (-np.arange(0, x.shape[-1], 2) / x.shape[-1])
    angle = pos * freq
    a, b = x[..., 0::2], x[..., 1::2]
    out = np.empty_like(x)
    out[..., 0::2] = a * np.cos(angle) - b * np.sin(angle)
    out[..., 1::2] = a * np.sin(angle) + b * np.cos(angle)
    return out


def softmax(x):
    e = np.exp(x - x.max(axis=-1, keepdims=True))
    return e / e.sum(axis=-1, keepdims=True)


embed = w(VOCAB, D)
Wq, Wk, Wv, Wo = w(D, D), w(D, D), w(D, D), w(D, D)
W_gate, W_up, W_down = w(D, FFN), w(D, FFN), w(FFN, D)
g1, g2, g_final = np.ones(D), np.ones(D), np.ones(D)
head = w(D, VOCAB)                                     # the output head: one score per vocabulary token

ids = rng.integers(0, VOCAB, size=T)
print(f"{T} tokens {ids.tolist()}, D = {D}, {H} heads of {DH}, feed-forward {FFN}, vocabulary {VOCAB}\n")
show("token ids", ids)
x = embed[ids]
show("embedding lookup", x)

print(" block, attention half")
h = rms_norm(x, g1)
show("RMSNorm", h)
q, k, v = h @ Wq, h @ Wk, h @ Wv
show("q = h @ Wq (k and v alike)", q)
q, k, v = (m.reshape(T, H, DH).transpose(1, 0, 2) for m in (q, k, v))
show("split into heads", q)
q, k = rope(q), rope(k)
show("RoPE on q and k", q)
scores = q @ k.transpose(0, 2, 1) / np.sqrt(DH)
show("scores = q @ k.T / sqrt(DH)", scores)
scores = np.where(np.triu(np.ones((T, T), dtype=bool), 1), -np.inf, scores)
weights = softmax(scores)                              # softmax 1: over keys, per head and per query
show("softmax 1 over keys (causal)", weights)
mixed = weights @ v
show("weights @ v", mixed)
joined = mixed.transpose(1, 0, 2).reshape(T, D)
show("join heads", joined)
x = x + joined @ Wo
show("x + attention @ Wo (residual)", x)

print(" block, feed-forward half")
h = rms_norm(x, g2)
show("RMSNorm", h)
gate, up = h @ W_gate, h @ W_up
show("gate and up projections", gate)
act = gate / (1 + np.exp(-gate)) * up                  # SwiGLU: silu(gate) * up
show("silu(gate) * up", act)
x = x + act @ W_down
show("x + feed-forward (residual)", x)

print(" after the last block")
logits = rms_norm(x, g_final) @ head
show("final norm, output head", logits)
probs = softmax(logits[-1])                            # softmax 2: over the vocabulary, last row only
show("softmax 2 over vocabulary", probs)
print(f"\nNext token: {int(probs.argmax())} with probability {probs.max():.2f}")

attn_params = 4 * D * D
ffn_params = 3 * D * FFN
print(f"Parameters in this block: attention {attn_params}, feed-forward {ffn_params}, norms {2 * D}")
