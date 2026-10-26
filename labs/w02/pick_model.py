# w02/pick_model.py
# A weighted scorecard. The scores below are made-up samples:
# replace them with 1 to 5 scores from your own test results.
WEIGHTS = {"quality": 0.4, "cost": 0.2, "latency": 0.2, "context": 0.1, "privacy": 0.1}
MUST_RUN_LOCALLY = True    # hard limit: data may not leave this machine

CANDIDATES = {
    "qwen3.5:4b":       {"local": True,  "quality": 3, "cost": 5, "latency": 3, "context": 3, "privacy": 5},
    "qwen3.5:9b":       {"local": True,  "quality": 4, "cost": 5, "latency": 2, "context": 3, "privacy": 5},
    "claude-haiku-5-5": {"local": False, "quality": 4, "cost": 4, "latency": 5, "context": 5, "privacy": 3},
    "gpt-6-luna":       {"local": False, "quality": 4, "cost": 4, "latency": 4, "context": 5, "privacy": 3},
}


def total(scores):
    return sum(WEIGHTS[k] * scores[k] for k in WEIGHTS)


# Hard limits first: drop anything that breaks a rule, whatever its score.
allowed = {name: s for name, s in CANDIDATES.items() if s["local"] or not MUST_RUN_LOCALLY}
ranked = sorted(allowed.items(), key=lambda item: total(item[1]), reverse=True)

print(f"hard limit 'must run locally' = {MUST_RUN_LOCALLY}")
for name, scores in ranked:
    print(f"{total(scores):.2f}  {name}")
dropped = sorted(set(CANDIDATES) - set(allowed))
if dropped:
    print("dropped by hard limit:", ", ".join(dropped))
