# w04/wrong_answer_cost.py
# Made-up example numbers: the cost of invented promises, next to the cost of checking every answer.
CHATS_PER_DAY = 2_000
INVENTED_RATE = 0.01         # 1 answer in 100 invents a policy (an example, not a measured rate)
COST_PER_PROMISE = 30.00     # you honor each invented $30 fee waiver
CHECK_TOKENS = 1_500         # one extra Haiku 5.5 call per answer that compares it with the sources
PRICE_PER_TOKEN = 0.10 / 1_000_000  # example input price for Haiku 5.5 (Oct 2026)

promises = CHATS_PER_DAY * INVENTED_RATE * COST_PER_PROMISE
checks = CHATS_PER_DAY * CHECK_TOKENS * PRICE_PER_TOKEN
print(f"invented promises:     ${promises:,.2f} a day, ${promises * 365:,.0f} a year")
print(f"checking every answer: ${checks:,.2f} a day (input tokens only)")
