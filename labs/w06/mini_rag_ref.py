# w06/mini_rag_ref.py
"""One possible answer to the Better RAG review. Open it only after your own mini_rag.py passes, then compare."""
import math
import re
from collections import Counter


def tokenize(text):
    """Lowercase letters and digits only, so 'R03,' and 'r03' match."""
    return re.findall(r"[a-z0-9]+", text.lower())


def keyword_rank(question, chunks):
    """IDF-weighted word overlap: a cut-down BM25. Chunks with no shared word are left out."""
    docs = [set(tokenize(c["text"])) for c in chunks]
    df = Counter(w for d in docs for w in d)
    idf = {w: math.log(1 + (len(docs) - f + 0.5) / (f + 0.5)) for w, f in df.items()}
    q = set(tokenize(question))
    scored = [(sum(idf[w] for w in q & d), c["id"]) for d, c in zip(docs, chunks)]
    return [cid for s, cid in sorted(scored, key=lambda p: -p[0]) if s > 0]


def rrf(rank_lists, k=60):
    """Reciprocal rank fusion: positions only, never raw scores."""
    scores = Counter()
    for ranks in rank_lists:
        for rank, cid in enumerate(ranks, start=1):
            scores[cid] += 1 / (k + rank)
    return scores.most_common()


def allowed(chunk, roles):
    """Deny by default: a chunk with no audience is visible to nobody."""
    return bool(chunk.get("audience", set()) & roles)


def check_citations(reply, sent_ids, refusal):
    """Gate 2: the refusal, no ids, or ids we never sent."""
    if refusal in reply:
        return "refused"
    cited = {p.strip() for g in re.findall(r"\[([^\[\]]+)\]", reply) for p in g.split(",") if p.strip()}
    if not cited:
        return "no citations"
    return "ok" if cited <= set(sent_ids) else "unknown ids"


def hit_and_mrr(results, expected):
    """Hits: lists that contain the expected id. MRR: the average of 1 / its rank (0 when missing)."""
    ranks = [ids.index(want) + 1 if want in ids else None for ids, want in zip(results, expected)]
    return sum(r is not None for r in ranks), sum(1 / r for r in ranks if r) / len(ranks)
