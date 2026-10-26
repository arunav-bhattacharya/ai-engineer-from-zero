# w01/cost_calc.py
# What does one call cost, and what do 100,000 calls a day cost?
# Example prices in dollars per million tokens (October 2026 list prices).
PRICES = {  # model: (input price, output price)
    "Claude Sonnet 5.5": (2.00, 10.00),
    "Claude Haiku 5.5": (0.10, 0.50),
}
TOKENS_IN, TOKENS_OUT = 2_000, 300
CALLS_PER_DAY = 100_000

for model, (price_in, price_out) in PRICES.items():
    per_call = (TOKENS_IN * price_in + TOKENS_OUT * price_out) / 1_000_000
    print(f"{model:<18} ${per_call:.5f} per call   ${per_call * CALLS_PER_DAY:,.0f} per day")
