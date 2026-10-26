# w05/mini_bench.py
"""A tiny model test: is the right doc the top match for each question? Compare two setups.
Run: uv run python w05/mini_bench.py
"""
import numpy as np

from llm import embed

DOCS = ["AutoPay runs 2 days before the due date.", "Debit card payments cost $3 each.",
        "The late fee is $30.", "Payments made after 8 pm Eastern post the next business day.",
        "We never ask for your PIN.", "You can schedule a payment up to 60 days ahead."]
TESTS = [("When does automatic payment happen?", 0), ("Is paying by debit card free?", 1),
         ("What happens if I pay late?", 2), ("I paid at 9 pm. When does it post?", 3),
         ("Someone asked for my PIN on the phone", 4), ("How far ahead can I set up a payment?", 5)]
SETUPS = {"with prefixes": ("search_query: ", "search_document: "), "no prefixes": ("", "")}


def unit(m):
    return m / np.linalg.norm(m, axis=1, keepdims=True)


for name, (q_pre, d_pre) in SETUPS.items():
    d = unit(np.array(embed([d_pre + t for t in DOCS])))
    q = unit(np.array(embed([q_pre + t for t, _ in TESTS])))
    sims = q @ d.T                                    # one row of scores per question
    top = sims.argmax(axis=1)                         # index of the best doc for each question
    hits = sum(int(got == want) for got, (_, want) in zip(top, TESTS))
    ranked = np.sort(sims, axis=1)
    margin = np.mean(ranked[:, -1] - ranked[:, -2])   # how far the winner is ahead of second place
    print(f"{name:14} hit@1 {hits}/{len(TESTS)}   average margin {margin:.3f}")
