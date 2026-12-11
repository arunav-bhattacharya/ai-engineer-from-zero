# w09/cost_math.py: one agent or many? The cost math of this lesson, with example prices.
# Run: uv run python w09/cost_math.py
PRICE_IN, PRICE_OUT = 3.00, 15.00   # example prices: dollars per million tokens


def cost(tokens_in, tokens_out, calls=1):
    return calls * (tokens_in * PRICE_IN + tokens_out * PRICE_OUT) / 1_000_000


one = cost(20_000, 500)                                  # one agent reads the whole statement
team = cost(6_000, 300, calls=5) + cost(3_000, 400)      # five workers, then a lead
print(f"one agent:    ${one:.4f}")
print(f"five workers: ${team:.4f}  ({team / one:.1f}x)")
