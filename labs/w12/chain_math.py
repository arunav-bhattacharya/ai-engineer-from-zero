# w12/chain_math.py
"""Why small wins: if each step of a turn works 95% of the time, how often does the whole turn work?
A rough model: it treats steps as independent, and 0.95 is an example number, not a measurement.
Run from the repo root: uv run python w12/chain_math.py
"""
STEP = 0.95

for steps in (1, 3, 5, 8, 12):
    print(f"{steps:2} step{'s' if steps > 1 else ' '} in a row: {STEP ** steps:4.0%} of turns work end to end")
