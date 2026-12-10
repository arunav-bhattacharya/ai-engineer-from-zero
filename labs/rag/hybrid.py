# rag/hybrid.py
"""Hybrid search: BM25 keyword search plus the vector search of rag/retrieve.py, merged with RRF.
Run from the repo root: uv run python -m rag.hybrid "What does return code R03 mean?"
"""
import math
import re
import sys
from collections import Counter

import numpy as np

from llm import embed
from rag.retrieve import CHUNKS, PROVIDER, QUERY_PREFIX, VECTORS   # reuse the index from rag/ingest.py

POOL = 20     # candidates taken from each search before fusing
RRF_K = 60    # the constant from the RRF paper: "near-optimal, but not critical"
STOP = set("a an and are can do does for how i if in is it me my of on or the to what when will with you your".split())


def tokenize(text):
    """Lowercase, keep letters and digits, drop very common words. 'R03,' becomes 'r03'."""
    return [w for w in re.findall(r"[a-z0-9]+", text.lower()) if w not in STOP]


class BM25:
    """Okapi BM25. k1: how fast repeats stop helping. b: how much long chunks are scaled down."""
    def __init__(self, texts, k1=1.2, b=0.75):
        self.docs = [Counter(tokenize(t)) for t in texts]
        self.lens = [sum(d.values()) for d in self.docs]
        self.avg = sum(self.lens) / len(self.lens)
        n, df = len(self.docs), Counter(w for d in self.docs for w in d)
        self.idf = {w: math.log(1 + (n - f + 0.5) / (f + 0.5)) for w, f in df.items()}   # rare words weigh more
        self.k1, self.b = k1, b

    def scores(self, query):
        out = np.zeros(len(self.docs))
        for w in set(tokenize(query)):
            for i, d in enumerate(self.docs):
                if w in d:
                    tf, norm = d[w], 1 - self.b + self.b * self.lens[i] / self.avg
                    out[i] += self.idf[w] * tf * (self.k1 + 1) / (tf + self.k1 * norm)
        return out


INDEX = BM25([c["text"] for c in CHUNKS])   # built in memory at import; fast for thousands of chunks


def keyword_ranks(question, keep=None, n=POOL):
    """Chunk positions, best BM25 first. Chunks that share no word with the question are left out."""
    s = INDEX.scores(question)
    return [i for i in np.argsort(-s) if s[i] > 0 and (keep is None or keep(CHUNKS[i]))][:n]


def vector_scores(text):
    """Cosine similarity of every chunk to the text, with the model that built the index."""
    q = np.array(embed([QUERY_PREFIX + text], provider=PROVIDER)[0], dtype=np.float32)
    return VECTORS @ (q / np.linalg.norm(q))


def vector_ranks(sims, keep=None, n=POOL):
    """Chunk positions, most similar first."""
    return [i for i in np.argsort(-sims) if keep is None or keep(CHUNKS[i])][:n]


def rrf(rank_lists, k=RRF_K):
    """Reciprocal rank fusion: each list gives a chunk 1 / (k + rank). Only positions count."""
    scores = Counter()
    for ranks in rank_lists:
        for rank, i in enumerate(ranks, start=1):
            scores[i] += 1 / (k + rank)
    return scores.most_common()   # [(chunk position, fused score), ...], best first


def hybrid(question, k=4, keep=None, vector_text=None):
    """Top k chunks, each with 'rrf' (fused score) and 'cos' (similarity to the vector text).
    keep: a filter applied before ranking (Where RAG breaks). vector_text: search vectors with other text (Query rewriting)."""
    sims = vector_scores(vector_text or question)
    fused = rrf([keyword_ranks(question, keep), vector_ranks(sims, keep)])
    return [{**CHUNKS[i], "rrf": round(s, 4), "cos": float(sims[i])} for i, s in fused[:k]]


if __name__ == "__main__":
    question = " ".join(sys.argv[1:]) or "What does return code R03 mean?"
    sims = vector_scores(question)
    print("keyword:", [CHUNKS[i]["id"] for i in keyword_ranks(question)[:5]])
    print("vector: ", [CHUNKS[i]["id"] for i in vector_ranks(sims)[:5]])
    for h in hybrid(question, k=5):
        print(f"  rrf {h['rrf']:.4f}  cos {h['cos']:.2f}  {h['id']}")
