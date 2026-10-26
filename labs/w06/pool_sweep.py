# w06/pool_sweep.py
"""Rerank on and off, with three pool sizes: hit@4 and MRR on the same 5 questions.
Needs once: uv add "sentence-transformers>=6.2"   Run: uv run python w06/pool_sweep.py
"""
from rag.hybrid import hybrid
from rag.rerank import rerank_cross

CASES = [("What does R02 mean?", "return-codes.md#2"), ("Can I get my money back if a payment fails?", "failed-payments.md"),
         ("When does AutoPay take the money?", "autopay.md"), ("Is paying by debit card free?", "payment-methods.md"),
         ("How do I get a late fee waived?", "late-fees.md")]


def score(search):
    hit = rr = 0.0
    for q, want in CASES:
        ids = [h["id"] for h in search(q)]
        rank = next((n for n, cid in enumerate(ids, 1) if cid == want or cid.startswith(want + "#")), None)
        hit, rr = hit + (rank is not None), rr + (1 / rank if rank else 0)
    return f"hit@4 {hit:.0f}/{len(CASES)}  MRR {rr / len(CASES):.2f}"


print("rerank off          ", score(lambda q: hybrid(q, k=4)))
for pool in (4, 10, 20):
    print(f"rerank on, pool {pool:2} ", score(lambda q: rerank_cross(q, hybrid(q, k=pool), top=4)))
