# w10/price_models.py: price one FAQ question on each Claude model, and compare with Haiku.
# Example prices in dollars per million tokens (input, output), October 2026. Check the pricing page.
# Run: uv run python w10/price_models.py
PRICES = {"Haiku 5.5": (0.10, 0.50), "Sonnet 5.5": (2.00, 10.00), "Opus 5.5": (4.00, 20.00),
          "Fable 5.1": (10.00, 50.00)}
TOKENS_IN, TOKENS_OUT = 1_500, 200

base = None
for model, (p_in, p_out) in PRICES.items():
    cost = (TOKENS_IN * p_in + TOKENS_OUT * p_out) / 1_000_000
    base = base or cost
    print(f"{model:20} ${cost:.5f} a question   {cost / base:4.0f}x Haiku")
