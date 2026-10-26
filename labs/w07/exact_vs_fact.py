# w07/exact_vs_fact.py
# The same question 3 times: an exact-string assert next to a check on the one fact that matters.
import re

from rag.ask import answer

QUESTION = "When does AutoPay run?"
EXPECTED = "AutoPay runs 2 days before the due date. [autopay.md#2]"   # what a classic unit test would pin
FACT = re.compile(r"2 days|two days", re.I)

for run in range(1, 4):
    text, _ = answer(QUESTION)
    print(f"run {run}: exact {'pass' if text == EXPECTED else 'FAIL'}   fact {'pass' if FACT.search(text) else 'FAIL'}")
    print(f"       {text[:90]}")
