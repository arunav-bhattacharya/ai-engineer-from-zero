# w11/kappa.py
# Cohen's kappa by hand: how often two labelers agree, after removing the agreement chance would give.
# Here one label is very common, so the two people agree a lot just by saying "payment_status".
from collections import Counter

A = ["payment_status"] * 17 + ["late_fee", "autopay", "payment_status"]
B = ["payment_status"] * 16 + ["late_fee", "payment_status", "late_fee", "payment_status"]

n = len(A)
observed = sum(a == b for a, b in zip(A, B)) / n
ca, cb = Counter(A), Counter(B)
chance = sum(ca[k] / n * cb[k] / n for k in set(A) | set(B))   # both pick label k by habit alone
kappa = (observed - chance) / (1 - chance)
print(f"observed agreement {observed:.2f}, chance agreement {chance:.2f}, kappa {kappa:.2f}")
