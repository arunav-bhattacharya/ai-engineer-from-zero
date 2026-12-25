# w07/capability.py
# A capability eval: hard questions the bot may not handle yet. A case passes only if
# EVERY doc it needs came back. Compare its score with rag/smoke.py, a regression eval.
from rag.ask import answer

CASES = [   # (question, every doc a full answer needs)
    ("I paid by debit card at 9 pm. What did it cost, and when does it post?", {"payment-methods.md", "cutoff-times.md"}),
    ("My AutoPay bounced with code R01. What now, and is there a fee?", {"return-codes.md", "failed-payments.md"}),
    ("can i schedule 2 months out and still turn autopay off", {"scheduled-payments.md", "autopay.md"}),
    ("Late fee waived last year. Can I get another one?", {"late-fees.md"}),
]

passed = 0
for question, needed in CASES:
    _, hits = answer(question)
    got = {h["source"] for h in hits}
    ok = needed <= got
    passed += ok
    print(f"{'PASS' if ok else 'MISS'}  {question}\n      missing {sorted(needed - got) or 'nothing'}")
print(f"\ncapability: {passed}/{len(CASES)} cases")
