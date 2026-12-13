# helper/spend.py
"""What a turn really cost: every model call in the trace, priced with the example prices of helper/budget.py.
The screen, each retry and each repair attempt is its own call, so none of them hides from the report.
Imported by helper/main.py.
"""
from helper.budget import PRICES

FREE = {"recorded"}                       # the offline fake provider of helper/agent.py
_BY_MODEL = {name.split(" ")[0]: price for name, price in PRICES.items()}   # "qwen3.5:4b (local)" -> qwen3.5:4b


def price(model):
    """(dollars per million tokens in, out), or None when the price is unknown."""
    return (0.0, 0.0) if model in FREE else _BY_MODEL.get(model)


def report(calls):
    """calls: one dict per model call, from trace.calls(). A failed call (no reply) counts, at no price.
    cost_usd is None, shown as unknown, when a call that got a reply has no price or no token counts."""
    done = [c for c in calls if not c["failed"]]
    tokens_in = sum(c["tokens_in"] or 0 for c in done)
    tokens_out = sum(c["tokens_out"] or 0 for c in done)
    dollars = 0.0
    for c in done:
        p = price(c["model"])
        if p == (0.0, 0.0):
            continue                      # a local or recorded model: free, with or without token counts
        if p is None or c["tokens_in"] is None or c["tokens_out"] is None:
            dollars = None
            break
        dollars += (c["tokens_in"] * p[0] + c["tokens_out"] * p[1]) / 1_000_000
    return {"calls": len(calls), "failed_calls": len(calls) - len(done), "tokens_in": tokens_in,
            "tokens_out": tokens_out, "cost_usd": "unknown" if dollars is None else round(dollars, 8)}
