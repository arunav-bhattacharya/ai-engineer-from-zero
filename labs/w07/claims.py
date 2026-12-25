# w07/claims.py
# Faithfulness the Ragas way: split one answer into claims and judge each claim on its own.
import re

from evals.bot import ask
from evals.judge import judge_grounded

QUESTION = "How far ahead can I schedule a payment, and what is the most I can pay at once?"
out = ask(QUESTION)
context = [c["text"] for c in out["chunks"]]
claims = [s for s in re.split(r"(?<=[.!?])\s+", out["answer"]) if len(s.split()) > 2]

supported = 0
for claim in claims:
    v = judge_grounded(QUESTION, claim, context)
    supported += v.passed
    print(f"{'supported  ' if v.passed else 'UNSUPPORTED'}  {claim}")
print(f"\nfaithfulness = {supported}/{len(claims)}")
