# w02/pick_model.py: apply the rule of the lesson to your results. It makes no model call.
#   uv run python w02/pick_model.py
# The rule: hard limits first, then the quality bar, then the wait target. Of the models that are left, keep the cheapest.
MUST_RUN_LOCALLY = True    # hard limit: the data cannot leave this machine
QUALITY_BAR = 0.85         # the part of the test set that a model must get right
MAX_WAIT_S = 1.0           # the longest middle wait that the user accepts, in seconds

# The two local rows are one run of compare_models.py on the test Mac of the course. Put in your own numbers.
# `wait_s` is the middle wait. `cost` is dollars for 10,000 requests.
RESULTS = {
    "qwen3.5:4b":       {"local": True,  "right": 6, "of": 8, "wait_s": 0.12, "cost": 0.0},
    "qwen3.5:9b":       {"local": True,  "right": 7, "of": 8, "wait_s": 0.20, "cost": 0.0},
    # Example numbers, not from a run. Replace them only after your own run on the paid model.
    "claude-haiku-5-5": {"local": False, "right": 8, "of": 8, "wait_s": 0.50, "cost": 0.05},
}


def verdict(r, must_run_locally=MUST_RUN_LOCALLY, bar=QUALITY_BAR, max_wait=MAX_WAIT_S):
    """Return "" if the model passes each check. If not, return the first check that it fails."""
    if must_run_locally and not r["local"]:
        return "hard limit: the data cannot leave this machine"
    if r["right"] / r["of"] < bar:
        return f"quality: {r['right']} of {r['of']} is below the bar of {bar:.0%}"
    if r["wait_s"] > max_wait:
        return f"wait: the middle wait is {r['wait_s']} s, and the target is {max_wait} s"
    return ""


def pick(results, **limits):
    """Return (the cheapest model that passes, {model: why it is out}). A tie on cost goes to the shorter wait."""
    out = {name: why for name, r in results.items() if (why := verdict(r, **limits))}
    left = [name for name in results if name not in out]
    left.sort(key=lambda name: (results[name]["cost"], results[name]["wait_s"]))
    return (left[0] if left else None), out


if __name__ == "__main__":
    best, out = pick(RESULTS)
    for name, why in out.items():
        print(f"out   {name}: {why}")
    for name in RESULTS:
        if name not in out:
            r = RESULTS[name]
            print(f"pass  {name}: {r['right']} of {r['of']} right, middle wait {r['wait_s']} s, ${r['cost']:.2f}")
    print(f"pick: {best}" if best else "pick: none. Change a limit, or add a model.")
