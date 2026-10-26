# w06/three_way.py
"""BM25 versus vector versus hybrid on the same 5 questions. Prints each method's rank for the right chunk.
Run: uv run python w06/three_way.py
"""
from rag.hybrid import CHUNKS, hybrid, keyword_ranks, vector_ranks, vector_scores

K = 4   # what the chat model would see
CASES = [("What does R03 mean?", "return-codes.md#3"),                  # exact code: the R03 chunk itself
         ("My payment bounced. Will you try it again?", "failed-payments.md"),   # word the docs never use
         ("Is paying by debit card free?", "payment-methods.md"),
         ("When does autopy take the money?", "autopay.md"),            # typo
         ("Can I cancel a payment that says Processing?", "scheduled-payments.md")]


def rank_of(want, ids):
    """1-based rank of the wanted chunk id, or of the first chunk from the wanted doc. None if absent."""
    return next((n for n, cid in enumerate(ids, 1) if cid == want or cid.startswith(want + "#")), None)


hits = {"bm25": 0, "vector": 0, "hybrid": 0}
print(f"{'question':46} bm25 vector hybrid")
for question, doc in CASES:
    lists = {"bm25": [CHUNKS[i]["id"] for i in keyword_ranks(question)],
             "vector": [CHUNKS[i]["id"] for i in vector_ranks(vector_scores(question))],
             "hybrid": [h["id"] for h in hybrid(question, k=20)]}
    ranks = {m: rank_of(doc, ids) for m, ids in lists.items()}
    for m, r in ranks.items():
        hits[m] += r is not None and r <= K
    print(f"{question[:45]:46} " + " ".join(f"{str(r or '-'):>6}" for r in ranks.values()))
print(f"\nhit@{K}: " + "   ".join(f"{m} {n}/{len(CASES)}" for m, n in hits.items()))
