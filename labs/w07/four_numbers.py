# w07/four_numbers.py
# The four retrieval numbers for ONE case, worked out in plain steps.
from evals.bot import search
from evals.checks import same_source

QUESTION = "How far ahead can I schedule a payment, and what is the most I can pay at once?"
WANT = ["scheduled-payments.md > Scheduling ahead", "scheduled-payments.md > Limits"]
K = 4

got = [h["id"] for h in search(QUESTION, k=K)]
right = [any(same_source(w, g) for w in WANT) for g in got]
for n, (g, ok) in enumerate(zip(got, right), 1):
    print(f"{n}  {g:45} {'right' if ok else ''}")
found = [w for w in WANT if any(same_source(w, g) for g in got)]
first = next((n for n, ok in enumerate(right, 1) if ok), None)
print(f"\nhit@{K} {int(bool(found))}   recall@{K} {len(found)}/{len(WANT)}   "
      f"precision@{K} {sum(right)}/{K}   reciprocal rank {f'1/{first}' if first else 0}")
