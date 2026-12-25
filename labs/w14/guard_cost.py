# w14/guard_cost.py: a two-tier guardrail, as in DoorDash's support bot. Example numbers, not measured.
# Run: uv run python w14/guard_cost.py
CHEAP_MS, JUDGE_MS = 20, 600     # a similarity check, and an LLM judge
FLAG_RATE = 0.10                 # share of answers the cheap check flags for the judge
CALLS_PER_DAY = 4_000_000        # from capacity.py
JUDGE_USD = 0.0004               # one judge call on a small model (example price)

for name, extra_ms, judged in [("judge every answer", JUDGE_MS, 1.0),
                               ("cheap check, judge if flagged", CHEAP_MS + FLAG_RATE * JUDGE_MS, FLAG_RATE)]:
    print(f"{name:<30} +{extra_ms:>4.0f} ms per answer on average   ${CALLS_PER_DAY * judged * JUDGE_USD:>6,.0f} a day")
