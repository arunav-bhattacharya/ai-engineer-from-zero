# w03/cost.py: turn token counts into dollars (math only: no model, no key)
#   uv run python w03/cost.py
# EXAMPLE prices in dollars per million tokens (Claude pricing page, October 2026).
# "write" is a 5-minute cache write, "read" is a cache read. Read the page for the prices of today.
PRICES = {
    "claude-haiku-5-5": {"in": 0.10, "out": 0.50, "write": 0.125, "read": 0.01},  # for prompts up to 100,000 tokens
    "claude-sonnet-5-5": {"in": 2.00, "out": 10.00, "write": 2.50, "read": 0.10},
    "claude-opus-5-5": {"in": 4.00, "out": 20.00, "write": 5.00, "read": 0.20},
}


def cost(model, tokens_in=0, tokens_out=0, cache_write=0, cache_read=0, batch=False):
    """Dollars for one call. tokens_in counts only the input that was not cached. A batch call costs half."""
    p = PRICES[model]
    dollars = (tokens_in * p["in"] + tokens_out * p["out"]
               + cache_write * p["write"] + cache_read * p["read"]) / 1_000_000
    return dollars / 2 if batch else dollars


def chat_cost(model, turns=20, system=1_000, user=300, reply=300, cached=False):
    """Total cost of one chat, where every turn resends the whole history."""
    total, last_prompt = 0.0, 0
    for k in range(1, turns + 1):
        prompt = system + (user + reply) * (k - 1) + user  # the history grows every turn
        if cached:  # automatic caching: read what the last turn stored, write only the new part
            total += cost(model, cache_read=last_prompt, cache_write=prompt - last_prompt, tokens_out=reply)
        else:
            total += cost(model, tokens_in=prompt, tokens_out=reply)
        last_prompt = prompt
    return total


if __name__ == "__main__":
    for model in PRICES:
        one = cost(model, tokens_in=2_000, tokens_out=500)
        print(f"{model}: ${one:.5f} per turn, about ${one * 1_000_000:,.0f} per million turns")
    for cached in (False, True):
        print(f"20-turn chat on Sonnet 5.5, cached={cached}: ${chat_cost('claude-sonnet-5-5', cached=cached):.3f}")
