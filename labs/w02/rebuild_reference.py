# w02/rebuild_reference.py
# One possible answer for w02/rebuild.py. Read it only after your own checks pass.
import numpy as np
import tiktoken

ENC = tiktoken.get_encoding("o200k_base")


def count_tokens(text):
    return len(ENC.encode(text))


def cost(tokens_in, tokens_out, price_in, price_out):
    return (tokens_in * price_in + tokens_out * price_out) / 1_000_000


def softmax(scores, temperature=1.0):
    scaled = {tok: s / temperature for tok, s in scores.items()}
    top = max(scaled.values())                       # subtract the top score to avoid overflow
    exps = {tok: np.exp(s - top) for tok, s in scaled.items()}
    total = sum(exps.values())
    return {tok: float(e / total) for tok, e in exps.items()}


def top_p(probs, p):
    kept, total = {}, 0.0
    for tok, prob in sorted(probs.items(), key=lambda kv: kv[1], reverse=True):
        kept[tok] = prob
        total += prob
        if total >= p:
            break
    return {tok: prob / total for tok, prob in kept.items()}


def notes_that_fit(window, reply_reserve, fixed_tokens, note_tokens):
    return max(0, window - reply_reserve - fixed_tokens) // note_tokens


def cosine(a, b):
    a, b = np.asarray(a, dtype=float), np.asarray(b, dtype=float)
    return float(a @ b / (np.linalg.norm(a) * np.linalg.norm(b)))


def attention(q, K, V):
    q, K, V = (np.asarray(x, dtype=float) for x in (q, K, V))
    scores = K @ q / np.sqrt(len(q))                  # score, then scale
    weights = np.exp(scores - scores.max())
    weights /= weights.sum()                          # softmax: weights add up to 1
    return weights, weights @ V                       # mix the values
