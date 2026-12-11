# w14/agent_budget.py: why agent runs need caps. The whole history is sent again on every step,
# so the input grows with each tool call. All inputs are ASSUMPTIONS. Prices are example prices
# in dollars per million tokens (input, output), from the Claude pricing page. Check the page before you trust them.
#   uv run python w14/agent_budget.py
#   uv run python w14/agent_budget.py --cap 0.25
import argparse

ap = argparse.ArgumentParser()
ap.add_argument("--cap", type=float, default=0.50, help="hard spend cap per run, in dollars")
CAP = ap.parse_args().cap
BASE_TOKENS = 3_000          # system prompt + tool definitions
TOKENS_PER_STEP = 2_500      # one tool call plus its result, added to the history
OUTPUT_PER_STEP = 200
KEEP_LAST = 5                # with compaction: keep the last 5 steps in full...
SUMMARY_TOKENS = 1_500       # ...and replace the older ones with a summary of this size
PRICE_IN, PRICE_OUT = 2.00, 10.00   # a balanced model (Sonnet 5.5 class)
RUNS_PER_DAY = 1_000_000


def run(steps, compact=False, cap=None):
    """Simulate one run. Returns (steps done, largest context, dollars spent)."""
    spent, peak = 0.0, 0
    for step in range(1, steps + 1):
        history = step - 1
        if compact and history > KEEP_LAST:
            context = BASE_TOKENS + SUMMARY_TOKENS + KEEP_LAST * TOKENS_PER_STEP
        else:
            context = BASE_TOKENS + history * TOKENS_PER_STEP
        cost = (context * PRICE_IN + OUTPUT_PER_STEP * PRICE_OUT) / 1_000_000
        if cap is not None and spent + cost > cap:
            return step - 1, peak, spent      # stop before the call that would break the cap
        spent += cost
        peak = max(peak, context)
    return steps, peak, spent


print(f"{'steps':>5} {'last context':>13} {'$ per run':>10} {'compacted $':>12} {'compacted ctx':>14}")
for steps in (5, 10, 20, 40):
    _, peak, usd = run(steps)
    _, c_peak, c_usd = run(steps, compact=True)
    print(f"{steps:>5} {peak:>13,} {usd:>10.2f} {c_usd:>12.2f} {c_peak:>14,}")

done, _, usd = run(40, cap=CAP)
print(f"\nA 40-step run with a ${CAP:.2f} cap stops after step {done}, having spent ${usd:.2f}.")
print(f"{RUNS_PER_DAY:,} runs a day is about {RUNS_PER_DAY / 86_400:.0f} new runs a second; "
      f"every extra $0.10 per run is ${0.10 * RUNS_PER_DAY:,.0f} a day.")
