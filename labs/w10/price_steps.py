# w10/price_steps.py
# The price of one question by hand, the bill of a month, and the share of a router.
# Tokens: the average of 24 real questions. Prices: the example prices of w10/router.py, dollars for a million tokens.
#   uv run python w10/price_steps.py
from w10.router import PRICES

TOKENS_IN, TOKENS_OUT = 329, 25
QUESTIONS = 10_000 * 30                  # in one month


def question(tokens_in, tokens_out, tier):
    """In millionths of a dollar: a price of 2 dollars for a million tokens is 2 millionths for one token."""
    price_in, price_out = PRICES[tier]
    return tokens_in * price_in + tokens_out * price_out


def month(millionths):
    return millionths * QUESTIONS / 1e6


def router_points(small, rule, not_sure, large_price=100, small_price=5):
    """small: the small model answers. rule: straight to the large one. not_sure: both models, so both prices."""
    return small * small_price + rule * large_price + not_sure * (small_price + large_price)


if __name__ == "__main__":
    print("in", TOKENS_IN * 2, "+ out", TOKENS_OUT * 10, "=", question(TOKENS_IN, TOKENS_OUT, "large"), "millionths of a dollar")
    for name, t_in, tier in (("large", TOKENS_IN, "large"), ("large, half the tokens in", TOKENS_IN / 2, "large"),
                             ("small", TOKENS_IN, "small")):
        one = question(t_in, TOKENS_OUT, tier)
        print(f"{name:26} {one:6.1f} millionths a question, ${month(one):.0f} a month")
    print("ten questions, only large:", router_points(0, 10, 0), "points")
    print("7 small, 2 by the rule, 1 not sure:", router_points(7, 2, 1), "points")
    print("5 small, 5 by the rule:", router_points(5, 5, 0), "points")
