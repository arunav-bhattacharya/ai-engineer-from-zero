# w13/score_scale.py
"""Each embedding model has its own score scale. Score one question against every policy chunk with both
models, side by side. Your rag/index stays as it is. The OpenAI side embeds about 35 short texts, far below
a cent; the Ollama side is free. Run from the repo root: uv run python w13/score_scale.py "When does AutoPay run?"
"""
import sys

import numpy as np

from llm import embed
from rag.retrieve import CHUNKS

question = " ".join(sys.argv[1:]) or "When does AutoPay run?"
texts = [c["text"] for c in CHUNKS]


def scores(provider, query_prefix="", doc_prefix=""):
    """Cosine similarity of the question to every chunk, with one embedding model."""
    vecs = np.array(embed([query_prefix + question] + [doc_prefix + t for t in texts], provider=provider))
    vecs /= np.linalg.norm(vecs, axis=1, keepdims=True)
    return vecs[1:] @ vecs[0]


local = scores("ollama", "search_query: ", "search_document: ")    # nomic needs its task prefixes
hosted = scores("openai")
print(f"{question}\n{'nomic-embed-text':>17} {'text-embedding-3-small':>23}  chunk")
for i in np.argsort(-local)[:5]:
    print(f"{local[i]:>17.3f} {hosted[i]:>23.3f}  {CHUNKS[i]['id']}")
for name, s in (("nomic-embed-text", local), ("text-embedding-3-small", hosted)):
    print(f"{name}: best {s.max():.3f}, median {np.median(s):.3f}, chunks at or above 0.5: {(s >= 0.5).sum()}")
