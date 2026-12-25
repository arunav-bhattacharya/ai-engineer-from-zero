# w06/ten_followups.py
"""Ten follow-ups from a chat, searched two times: as typed, and as a full question. Hit@4 for both.
Run from the repo root: uv run python w06/ten_followups.py
"""
from rag.rewrite import search, standalone

CUTOFF = ("Until what time can I pay so that it counts today?", "Before 8 pm Eastern on a business day.")
AUTOPAY = ("When does AutoPay run?", "Two days before the due date.")
DEBIT = ("Can I pay with a debit card?", "Yes. Debit card payments also post faster.")
LATE = ("Is there a fee if I pay late?", "Yes, we charge a late fee.")
RETURNED = ("My bank returned my payment. What now?", "Make a new payment from a working account.")
CASES = [(CUTOFF, "and on weekends?", "cutoff-times.md"), (CUTOFF, "what about holidays?", "cutoff-times.md"),
         (AUTOPAY, "how do I stop it?", "autopay.md"), (AUTOPAY, "what if my card expires?", "autopay.md"),
         (DEBIT, "how much is it?", "payment-methods.md"), (DEBIT, "and a credit card?", "payment-methods.md"),
         (LATE, "how much?", "late-fees.md"), (LATE, "can you take it back?", "late-fees.md"),
         (RETURNED, "do I pay for that?", "failed-payments.md"), (RETURNED, "do you try it again?", "failed-payments.md")]

hits = {"as typed": 0, "full question": 0}
for (asked, answered), follow_up, doc in CASES:
    history = [{"role": "user", "content": asked}, {"role": "assistant", "content": answered}]
    full = standalone(history, follow_up)
    marks = []
    for name, text in (("as typed", follow_up), ("full question", full)):
        found = any(chunk.startswith(doc + "#") for chunk in search(text))
        hits[name] += found
        marks.append("found" if found else "MISS ")
    print(f"{marks[0]} -> {marks[1]}  {follow_up:26} {full}")
print(", ".join(f"{name}: {n} of {len(CASES)}" for name, n in hits.items()))
