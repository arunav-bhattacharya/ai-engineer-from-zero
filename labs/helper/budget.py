# helper/budget.py
"""What one chat turn and one eval run cost on each model, before you build.
Example prices in dollars per million tokens (input, output), from the Claude pricing page as read on
24 Oct 2026. Prices change: check the pricing page before you trust these.
Run from the repo root: uv run python helper/budget.py
"""
PRICES = {
    "qwen3.5:4b (local)": (0.00, 0.00),
    "qwen3.5:9b (local)": (0.00, 0.00),   # the local agent and screen: a local turn costs $0, not "unknown"
    "claude-haiku-5-5": (0.10, 0.50),     # prompts up to 100k tokens
    "claude-sonnet-5-5": (2.00, 10.00),
    "claude-opus-5-5": (4.00, 20.00),
}
BATCH_DISCOUNT = 0.50                     # the Batch API is 50% off; results can take hours

# Your guesses. Replace them with real numbers from your traces once you have them.
CALLS_PER_TURN = 3                        # an account turn: tool call, tool call, final answer
TOKENS_IN_PER_CALL = 2_500                # system prompt + tool definitions + messages so far
TOKENS_OUT_PER_CALL = 150
TURNS_PER_DAY = 200
EVAL_CASES, EVAL_TRIALS = 40, 3


def cost(model, tokens_in, tokens_out, batch=False):
    price_in, price_out = PRICES[model]
    dollars = (tokens_in * price_in + tokens_out * price_out) / 1_000_000
    return dollars * (1 - BATCH_DISCOUNT) if batch else dollars


def report():
    turn_in, turn_out = CALLS_PER_TURN * TOKENS_IN_PER_CALL, CALLS_PER_TURN * TOKENS_OUT_PER_CALL
    runs = EVAL_CASES * EVAL_TRIALS
    print(f"one turn = {turn_in:,} tokens in, {turn_out:,} out;  one eval run = {runs} turns\n")
    print(f"{'model':<20}{'per turn':>10}{'per month':>12}{'eval run':>11}{'eval, batch':>13}")
    for model in PRICES:
        turn = cost(model, turn_in, turn_out)
        print(f"{model:<20}{turn:>10.4f}{turn * TURNS_PER_DAY * 30:>12.2f}"
              f"{turn * runs:>11.2f}{cost(model, turn_in * runs, turn_out * runs, batch=True):>13.2f}")

    # Sanity check against a worked example: 200 cases at about 6k tokens in and 500 out each.
    print(f"\n200-case check: Sonnet ${cost('claude-sonnet-5-5', 1_200_000, 100_000):.2f}, "
          f"Haiku ${cost('claude-haiku-5-5', 1_200_000, 100_000):.2f}")


if __name__ == "__main__":   # helper/spend.py imports PRICES, so the table prints only when you run this file
    report()
