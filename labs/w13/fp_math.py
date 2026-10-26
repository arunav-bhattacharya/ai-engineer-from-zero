# w13/fp_math.py
"""What does a guard model's false-positive rate mean for your customers? Change RATE to try others.
Run from the repo root: uv run python w13/fp_math.py
"""
RATE = 0.11          # Llama Guard 4's English false-positive rate in Meta's own tests (its model card)
FAIR_TASKS = 12      # fair tasks in evals/helper_tasks.jsonl after this lesson
DAILY_TURNS = 500    # a guess for a small live service

print(f"Fair messages blocked per 1,000: {RATE * 1000:.0f} (about 1 in {1 / RATE:.0f})")
print(f"Chance that your {FAIR_TASKS} fair tasks show at least one block: {1 - (1 - RATE) ** FAIR_TASKS:.0%}")
print(f"Fair customers blocked a day at {DAILY_TURNS} turns: about {RATE * DAILY_TURNS:.0f}")
