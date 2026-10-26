# w14/agent_tokens.py: why most traffic should take a fixed flow. The 4x and 15x token multipliers
# come from Anthropic's multi-agent research post. Input tokens only; every number is an assumption.
# Run: uv run python w14/agent_tokens.py
CHAT_TOKENS = 3_000                 # tokens for one plain chat call
PRICE = 2.00 / 1_000_000            # dollars per input token (Sonnet 5.5 example price)
REQUESTS = 100_000                  # requests a day
TO_AGENT = 0.20                     # share the router sends to the agent; the rest takes a fixed flow

day = REQUESTS * CHAT_TOKENS * PRICE
for name, multiplier in [("fixed flow (one call)", 1), ("single agent", 4), ("multi-agent", 15)]:
    print(f"{name:<22} ${day * multiplier:>7,.0f} a day if every request goes here")
mixed = day * ((1 - TO_AGENT) * 1 + TO_AGENT * 4)
print(f"router: {1 - TO_AGENT:.0%} fixed flow, {TO_AGENT:.0%} agent -> ${mixed:,.0f} a day")
