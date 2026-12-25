# rag/compare.py
"""Did the upgrade help? Hit rate at 4 and MRR for the first vector search versus the new hybrid search.
Run from the repo root: uv run python -m rag.compare   (add --rerank to score hybrid plus reranking too)
"""
import sys

from rag.hybrid import hybrid
from rag.rerank import rerank_cross
from rag.retrieve import retrieve

K = 4
CASES = [
    # (question, the doc a person would open to answer it). The agent of a later lesson uses this list too.
    ("What does return code R02 mean?", "return-codes.md"),
    ("My payment bounced. Will you try it again?", "failed-payments.md"),
    ("When does AutoPay take the money?", "autopay.md"),
    ("Is paying by debit card free?", "payment-methods.md"),
    ("I paid at 9 pm Eastern on my due date. Is that late?", "cutoff-times.md"),
    ("How do I get a late fee waived?", "late-fees.md"),
]

# Harder: the words of customers. A search that wins only on the easy list did not win much.
CUSTOMER_CASES = [
    ("What does return code R02 mean?", "return-codes.md"),
    ("My overdue bill has an extra charge. Can you remove it?", "late-fees.md"),
    ("Is my bill taken automatically?", "autopay.md"),
    ("What does R03 mean?", "return-codes.md"),
    ("Can I pay with crypto?", "payment-methods.md"),
    ("I sent it at 9 pm Eastern. Does today count?", "cutoff-times.md"),
    ("Your bank said insufficient funds. What now?", "failed-payments.md"),
    ("Can I set a payment for next month?", "scheduled-payments.md"),
    ("Somebody logged in as me. What do I do?", "security.md"),
    ("Do you take a credit card?", "payment-methods.md"),
]

SEARCHES = {
    "v1 vector": lambda q: [h["source"] for h in retrieve(q, k=K, min_score=-1.0)],   # the first bot, no threshold
    "v2 hybrid": lambda q: [h["source"] for h in hybrid(q, k=K)],
}
if "--rerank" in sys.argv:
    SEARCHES["v2 rerank"] = lambda q: [h["source"] for h in rerank_cross(q, hybrid(q, k=20), top=K)]


def score(title, cases):
    print(title)
    for name, search in SEARCHES.items():
        found_n, rr, misses = 0, 0.0, []
        for question, doc in cases:
            found = search(question)
            if doc in found:
                found_n += 1
                rr += 1 / (found.index(doc) + 1)   # reciprocal rank of the first right chunk
            else:
                misses.append(question)
        print(f"{name:10} hit@{K} {found_n}/{len(cases)}   MRR {rr / len(cases):.2f}")
        for q in misses:
            print(f"{'':10} missed: {q}")


if __name__ == "__main__":
    score("6 easy questions", CASES)
    score("10 customer questions", CUSTOMER_CASES)
