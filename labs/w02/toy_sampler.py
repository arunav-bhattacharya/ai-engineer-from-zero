# w02/toy_sampler.py
# A pretend model with fixed scores (logits) for the next token after
# "Your credit card payment is". No real model needed.
import math
import random
from collections import Counter

SCORES = {" due": 4.0, " late": 2.5, " scheduled": 2.0, " declined": 1.0, " banana": -2.0}
TEMPERATURES = [0.2, 1.0, 1.5]
TOP_P = 0.9
DRAWS = 1000


def softmax(scores, temperature):
    """Divide scores by temperature, then turn them into probabilities."""
    scaled = {tok: s / temperature for tok, s in scores.items()}
    top = max(scaled.values())
    exps = {tok: math.exp(s - top) for tok, s in scaled.items()}  # subtract top to avoid overflow
    total = sum(exps.values())
    return {tok: e / total for tok, e in exps.items()}


def top_p_filter(probs, p):
    """Keep the most likely tokens until they add up to p, then rescale them to sum to 1."""
    kept, total = {}, 0.0
    for tok, prob in sorted(probs.items(), key=lambda kv: kv[1], reverse=True):
        kept[tok] = prob
        total += prob
        if total >= p:
            break
    return {tok: prob / total for tok, prob in kept.items()}


for t in TEMPERATURES:
    probs = softmax(SCORES, t)
    kept = top_p_filter(probs, TOP_P)
    picks = Counter(random.choices(list(kept), weights=list(kept.values()), k=DRAWS))
    print(f"\ntemperature {t}  (top-p {TOP_P} keeps {len(kept)} of {len(probs)} tokens)")
    for tok, p in probs.items():
        print(f"  {tok!r:13} prob {p:6.1%}   picked {picks[tok]:4d} / {DRAWS}")
