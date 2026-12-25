# w02/rebuild.py
# Rebuild this section from memory. Replace each `raise NotImplementedError` with your code,
# then run:  uv run python w02/check_rebuild.py
# Try not to look back at the lessons until every check says ok.
import numpy as np  # noqa: F401  (you will need these)
import tiktoken  # noqa: F401


def count_tokens(text):
    """Tokens: the number of o200k_base tokens in `text`."""
    raise NotImplementedError


def cost(tokens_in, tokens_out, price_in, price_out):
    """Tokens and Picking a model: dollars for one request. Prices are dollars per 1M tokens."""
    raise NotImplementedError


def softmax(scores, temperature=1.0):
    """Next-token prediction: {token: score} -> {token: probability}. Divide by the temperature first."""
    raise NotImplementedError


def top_p(probs, p):
    """Next-token prediction: keep the most likely tokens until they add up to at least p, then rescale to 1."""
    raise NotImplementedError


def notes_that_fit(window, reply_reserve, fixed_tokens, note_tokens):
    """Context window: how many whole notes fit after the reply reserve and the fixed parts?"""
    raise NotImplementedError


def cosine(a, b):
    """Embeddings: cosine similarity of two vectors (lists or numpy arrays)."""
    raise NotImplementedError


def attention(q, K, V):
    """Attention: one query against key rows K and value rows V, scaled. Return (weights, output)."""
    raise NotImplementedError
