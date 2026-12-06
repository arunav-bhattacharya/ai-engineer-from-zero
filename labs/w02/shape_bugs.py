# w02/shape_bugs.py
"""A worksheet: four attention bugs. One crashes. Three run and give wrong numbers, which is worse.
Fix one BUG at a time, then run again until every check passes.
Run: uv run python w02/shape_bugs.py
"""
import numpy as np

T, D, H = 3, 8, 2                # tokens, numbers per token, heads
DH = D // H
rng = np.random.default_rng(0)
x = rng.normal(size=(T, D))
Wq = rng.normal(size=(D, D)) / np.sqrt(D)


def softmax(s, axis):
    e = np.exp(s - s.max(axis=axis, keepdims=True))
    return e / e.sum(axis=axis, keepdims=True)


def split_heads(m):
    return m.reshape(H, T, DH)                         # BUG 1: one head now holds numbers of two tokens


def scores_of(q, k):
    return q @ k / np.sqrt(DH)                         # BUG 2: the keys need a transpose


def weights_of(scores):
    return softmax(scores, axis=1)                     # BUG 3: softmax must run over the keys, the last axis


def masked(scores):
    return scores                                      # BUG 4: no causal mask, so token 0 sees token 2


def check(name, test):
    try:
        ok, detail = test()
    except Exception as e:                             # a crash counts as a failure
        ok, detail = False, f"{type(e).__name__}: {str(e)[:60]}"
    print(f"{'PASS' if ok else 'FAIL'}  {name}: {detail}")


def heads_hold_one_token():
    q, flat = split_heads(x @ Wq), x @ Wq
    ok = all(np.allclose(q[h, t], flat[t, h * DH:(h + 1) * DH]) for h in range(H) for t in range(T))
    return ok, f"shape {q.shape}; each row of each head comes from one token: {ok}"


def scores_shape():
    s = scores_of(np.ones((H, T, DH)), np.ones((H, T, DH)))
    return s.shape == (H, T, T), f"scores shape {s.shape}, want {(H, T, T)}"


def rows_sum_to_one():
    sums = weights_of(np.arange(H * T * T, dtype=float).reshape(H, T, T) / 2).sum(axis=-1).round(3)
    return np.allclose(sums, 1), f"row sums of head 0: {sums[0].tolist()}"


def no_peeking():
    s = rng.normal(size=(H, T, T))
    w = softmax(masked(s), axis=-1)
    later = float(w[:, 0, 1:].sum())                   # weight that token 0 gives to tokens 1 and 2
    return later == 0, f"weight from token 0 to later tokens: {later:.3f}"


check("BUG 1, split heads", heads_hold_one_token)
check("BUG 2, scores shape", scores_shape)
check("BUG 3, softmax axis", rows_sum_to_one)
check("BUG 4, causal mask", no_peeking)
