# w06/emma_pool.py
"""Emma's question against 20 help texts, one for each return code. At which place is the right text?
Run: uv run python w06/emma_pool.py                 (the fast search)
     uv run python w06/emma_pool.py --llm           (add the second step, with the chat model)
     uv run python w06/emma_pool.py --cross         (add the second step, with the cross-encoder)
     uv run python w06/emma_pool.py --llm --pool 5  (a pool that is too small)
The texts are made up. Emma's question needs R11.
"""
import argparse
import time

import numpy as np

from llm import embed
from rag.hybrid import BM25, PROVIDER, QUERY_PREFIX, rrf

RIGHT = "R11"
QUESTION = "I agreed to 40 dollars, but you tried to take 60."
TEXTS = """R01 Insufficient funds|The account did not have enough money. Add funds, then make a new payment.
R02 Account closed|The bank account is closed. Remove it and add a working account.
R03 No account found|The bank could not find an account with that number. Check the routing and account numbers.
R04 Invalid account number|The account number has the wrong format. Re-enter it, then confirm it with two test deposits.
R05 Wrong payment type|The payment used a type for companies, but the account belongs to a person. Contact support.
R06 Returned at our request|We asked the bank to send the payment back. You do not need to do anything.
R07 Permission taken back|You told the bank that we may no longer take money from this account. Give a new permission.
R08 Payment stopped|You asked the bank to stop this payment. Make a new payment if you still want to pay.
R09 Funds not ready|The account has enough money, but a deposit is not ready yet. Wait one day and pay again.
R10 Payment not approved|The owner of the account says that they did not approve this payment. Contact support.
R11 Payment does not match|The amount or the date is not the one that you approved. Contact support.
R12 Branch sold|The account moved to another bank. Ask the bank for the new numbers.
R13 Invalid routing number|The routing number does not belong to a bank. Check the routing number.
R14 Payee has died|The person who receives the money for the account owner has died. Contact the bank.
R15 Owner has died|The owner of the account has died. Contact the bank.
R16 Account frozen|The bank has locked the account. Contact the bank or use another account.
R17 Record error|The bank could not read one of the fields. Enter the account again.
R20 Account does not allow payments|This savings account does not allow payments. Use a checking account.
R23 Payment refused|The person who gets the money refused it. Ask them why.
R24 Paid two times|The bank got the same payment two times. Check your payment list.""".split("\n")
HITS = [{"id": t[:3], "text": "Bank return codes > " + t.replace("|", "\n")} for t in TEXTS]


def fast_search(question, k=20):
    """The first step: word search and vector search, merged with RRF, the same as rag/hybrid.py."""
    words = BM25([h["text"] for h in HITS]).scores(question)
    vecs = np.array(embed(["search_document: " + h["text"] for h in HITS], provider=PROVIDER), dtype=np.float32)
    q = np.array(embed([QUERY_PREFIX + question], provider=PROVIDER)[0], dtype=np.float32)
    sims = (vecs @ q) / (np.linalg.norm(vecs, axis=1) * np.linalg.norm(q))
    ranks = [[i for i in np.argsort(-words) if words[i] > 0], list(np.argsort(-sims))]
    return [HITS[i] for i, _ in rrf(ranks)][:k]


def show(name, hits):
    print(name)
    for place, h in enumerate(hits, 1):
        points = f"{h['rerank']:6.1f}" if "rerank" in h else ""
        print(f"{place:3}  {h['id']} {points}{'  <-- the right text' if h['id'] == RIGHT else ''}")
        if place == 4:
            print("     ---- the model reads only the 4 texts above this line")
    if RIGHT not in [h["id"] for h in hits]:
        print(f"     {RIGHT} is not in this list")


if __name__ == "__main__":
    ap = argparse.ArgumentParser()
    ap.add_argument("--llm", action="store_true")
    ap.add_argument("--cross", action="store_true")
    ap.add_argument("--pool", type=int, default=20)
    a = ap.parse_args()
    pool = fast_search(QUESTION, k=a.pool)
    show(f"Fast search, a pool of {len(pool)}", pool)
    if a.llm or a.cross:
        from rag.rerank import rerank_cross, rerank_llm
        start = time.perf_counter()
        best = (rerank_llm if a.llm else rerank_cross)(QUESTION, pool, top=len(pool))
        show(f"\nAfter the second step ({time.perf_counter() - start:.1f} s)", best)
