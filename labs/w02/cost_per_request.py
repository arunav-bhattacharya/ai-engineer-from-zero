# w02/cost_per_request.py
# Cost is tokens times price. Example prices only: check the real pricing page before you budget.
PRICE_IN = 1.00      # example dollars per 1M input tokens
PRICE_OUT = 5.00     # example dollars per 1M output tokens
TOKENS_IN = 2_000    # one request
TOKENS_OUT = 300
REQUESTS_PER_DAY = 100_000

per_request = (TOKENS_IN * PRICE_IN + TOKENS_OUT * PRICE_OUT) / 1_000_000
print(f"per request: ${per_request:.4f}  (input ${TOKENS_IN * PRICE_IN / 1e6:.4f}, output ${TOKENS_OUT * PRICE_OUT / 1e6:.4f})")
print(f"per day at {REQUESTS_PER_DAY:,} requests: ${per_request * REQUESTS_PER_DAY:,.0f}")
