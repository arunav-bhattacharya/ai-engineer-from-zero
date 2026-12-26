# w14/mock_noise.py: how many mocks do you need before the lowest average is your real weak point? No model.
# Run: uv run python w14/mock_noise.py
import random

random.seed(7)
AXES = ["breakdown", "plain code", "reliability", "evals", "security", "cost and latency", "trade-offs"]
REAL = {axis: 3.0 for axis in AXES} | {"evals": 2.0}   # one real weak point


def mock():
    """One mock: a good or a bad day moves all the scores, and luck moves each one."""
    day = random.gauss(0, 0.5)
    return {axis: max(1, min(4, round(level + day + random.gauss(0, 0.8)))) for axis, level in REAL.items()}


for count in (1, 3, 5, 10):
    found = 0
    for _ in range(2000):
        mocks = [mock() for _ in range(count)]
        total = {axis: sum(m[axis] for m in mocks) for axis in AXES}
        lowest = min(total.values())
        found += [axis for axis in AXES if total[axis] == lowest] == ["evals"]
    print(f"{count:>2} mock(s): the report names the real weak point in {found / 20:.0f}% of 2000 tries")
