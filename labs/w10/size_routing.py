# w10/size_routing.py
"""Two model sizes on the same twelve routing cases: small only, large only, and the router of w10/router.py
(a rule for hard questions, escalation on NOT SURE, a time limit with a fallback). Offline, on a fake clock.
Run from the repo root: uv run python w10/size_routing.py

The models are SCRIPTED: each case says what the small model does (right, wrong or NOT SURE) and whether the
large model is slow. That copies common behaviour; it is not measured. Prices are the example list prices
of the lesson (Haiku 5.5 for small, Sonnet 5.5 for large, per million tokens). Times are EXAMPLES.
"""
PRICES = {"small": (0.10, 0.50), "large": (2.00, 10.00)}
TOKENS = {"small": (1_500, 150), "large": (1_500, 300)}   # the large model writes longer answers
SECONDS = {"small": 0.8, "large": 3.0, "large slow": 9.0}
LIMIT = 6.0   # time limit for one large call; then fall back to the small answer, or say "try again"
HARD = ("why", " and ", "compare", "explain")   # the rule of w10/router.py: these go straight to large
# (question, what the small model does, the large model is slow on this case)
CASES = [
    ("When does the rehearsal start?", "right", False),
    ("Where is the rehearsal?", "right", False),
    ("What is the fee for one month?", "right", False),
    ("What does a lost song book cost?", "right", False),
    ("Can my friend buy a ticket?", "right", False),
    ("How do I leave the choir?", "right", False),
    ("Why must I pay 13 dollars this month?", "wrong", False),     # the rule catches it
    ("Compare the student fee and the full fee for a year.", "wrong", True),
    ("My daughter is 14. What does she pay for the concert?", "wrong", False),  # hard, no rule word: wrong route
    ("Can I come at 7:30 pm for the concert?", "not sure", False),  # escalation catches it
    ("What if I am ill on the day of the concert?", "not sure", True),
    ("Explain the rule for a late payment.", "right", False),
]


def cost(tier):
    (pi, po), (ti, to) = PRICES[tier], TOKENS[tier]
    return (ti * pi + to * po) / 1e6


def large_call(slow):
    secs = SECONDS["large slow" if slow else "large"]
    return (secs, True) if secs <= LIMIT else (LIMIT, False)   # (time, answered in time)


def run(policy):
    right = wrong_route = escalations = fallbacks = 0
    dollars = seconds = 0.0
    for q, small, slow in CASES:
        hard = any(w in q.lower() for w in HARD)
        if policy == "small only":
            dollars += cost("small"); seconds += SECONDS["small"]
            right += small == "right"
            wrong_route += small == "wrong"          # every question is routed to small here
            continue
        if policy == "large only" or hard:
            t, ok = large_call(slow)
            dollars += cost("large"); seconds += t
            if ok:
                right += 1
            else:
                fallbacks += 1                       # too slow: the reply says "try again in a minute"
            continue
        dollars += cost("small"); seconds += SECONDS["small"]
        if small == "right":
            right += 1
        elif small == "wrong":
            wrong_route += 1                         # wrong routing: a hard question that looked easy, answered wrong
        else:
            escalations += 1                         # NOT SURE: pay for a second, large call
            t, ok = large_call(slow)
            dollars += cost("large"); seconds += t
            if ok:
                right += 1
            else:
                fallbacks += 1
    return {"right": right, "wrong_route": wrong_route, "escalations": escalations, "fallbacks": fallbacks,
            "per_1000": dollars / len(CASES) * 1000, "seconds": seconds / len(CASES)}


if __name__ == "__main__":
    print(f"{len(CASES)} questions; time limit {LIMIT} s on a large call\n")
    print(f"{'policy':11} {'right':>6} {'wrong answers':>14} {'escalations':>12} {'time-outs':>10} {'$/1,000':>8} {'s/question':>11}")
    for p in ("small only", "large only", "router"):
        r = run(p)
        print(f"{p:11} {r['right']:>3}/{len(CASES)} {r['wrong_route']:>14} {r['escalations']:>12} {r['fallbacks']:>10} "
              f"{r['per_1000']:>8.2f} {r['seconds']:>11.1f}")
