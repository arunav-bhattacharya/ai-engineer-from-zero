# w07/margin.py
# How wide is the error bar? A rough 95% margin for a pass rate P measured on n cases.
import math

P = 0.8   # the pass rate you measured


def margin(p, n):
    return 1.96 * math.sqrt(p * (1 - p) / n)


for n in (20, 50, 100, 200, 400):
    print(f"{n:4} cases at {P:.0%}: +/- {margin(P, n):.0%}")

p, n = 0.03, 200   # Eugene Yan's case: 6 defects in 200 samples (normal approximation)
print(f"\n3% of 200: about {p - margin(p, n):.1%} to {p + margin(p, n):.1%}")
