# rag/smoke.py
"""Smoke test: for each question, did retrieval bring back the doc we expect?
Run from the repo root: uv run python -m rag.smoke
The lesson w07d7 grows this into a real eval suite.
"""
from rag.ask import answer

CASES = [
    ("When does AutoPay run?", "autopay.md"),
    ("Can I pay my bill with another credit card?", "payment-methods.md"),
    ("I paid at 9 pm Eastern on my due date. Is that late?", "cutoff-times.md"),
    ("How much is the late fee?", "late-fees.md"),
    ("Can I cancel a payment that says Processing?", "scheduled-payments.md"),
    ("My payment bounced. Will you try it again?", "failed-payments.md"),
    ("Someone on the phone asked for my PIN. Was that you?", "security.md"),
    ("Who won the 1998 football World Cup?", None),   # off-topic: expect no sources
]

passed = 0
for question, expected in CASES:
    text, hits = answer(question)
    sources = sorted({h["source"] for h in hits})
    ok = (expected in sources) if expected else not sources
    passed += ok
    print(f"{'PASS' if ok else 'MISS'}  {question}")
    print(f"      expected={expected}  got={sources}")
    print(f"      {text[:150]}\n")

print(f"{passed}/{len(CASES)} cases passed")
