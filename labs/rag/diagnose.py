# rag/diagnose.py
"""Which stage failed? For each question, show where the expected doc ranks in each search.
Run from the repo root: uv run python -m rag.diagnose
"""
from rag.hybrid import CHUNKS, POOL, hybrid, keyword_ranks, vector_ranks, vector_scores

TOP_K = 4      # what the chat model sees
CASES = [
    # (question, docs that should answer it). Replace these with your own.
    ("What does return code R02 mean?", ["return-codes.md"]),
    ("My payment bounced. Will you try it again?", ["failed-payments.md"]),
    ("Can I pay my bill with Bitcoin?", ["crypto.md"]),                     # no such doc
    ("My AutoPay came back with R01. Will AutoPay still run next month?",
     ["return-codes.md", "failed-payments.md"]),                             # multi-hop
]


def first_rank(doc, ids):
    """1-based position of the first chunk from this doc, or None if it is missing."""
    return next((pos for pos, cid in enumerate(ids, 1) if cid.split("#")[0] == doc), None)


def main():
    indexed = {c["source"] for c in CHUNKS}
    for question, docs in CASES:
        sims = vector_scores(question)
        lists = {"keyword": [CHUNKS[i]["id"] for i in keyword_ranks(question)],
                 "vector": [CHUNKS[i]["id"] for i in vector_ranks(sims)],
                 "hybrid": [h["id"] for h in hybrid(question, k=POOL)]}
        print(f"\n{question}")
        for doc in docs:
            if doc not in indexed:
                print(f"  {doc}: not indexed -> missing doc, the bot should refuse")
                continue
            ranks = {name: first_rank(doc, ids) for name, ids in lists.items()}
            ok = ranks["hybrid"] is not None and ranks["hybrid"] <= TOP_K
            verdict = "retrieved (if the answer is wrong, look at generation)" if ok else "retrieval miss"
            print(f"  {doc}: " + "  ".join(f"{n}={r}" for n, r in ranks.items()) + f"  -> {verdict}")


if __name__ == "__main__":
    main()
