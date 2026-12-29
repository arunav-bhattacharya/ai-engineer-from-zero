# w09/range_steps.py
# Five of eighteen trials succeed. Which true rates can give this result by luck, and which ones cannot? No model.
#   uv run python w09/range_steps.py
import sys
from math import comb
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[1]))
from coder.experiment import wilson  # noqa: E402  the range of the lesson


def exactly(k, rate, trials):
    """The chance for exactly k successes: the chance of one such order, times the number of orders."""
    return comb(trials, k) * rate ** k * (1 - rate) ** (trials - k)


def or_fewer(k, rate, trials=18):
    """In how many of 100 tests does an agent with this true rate get k successes or fewer?"""
    return 100 * sum(exactly(n, rate, trials) for n in range(k + 1))


def or_more(k, rate, trials=18):
    return 100 * sum(exactly(n, rate, trials) for n in range(k, trials + 1))


if __name__ == "__main__":
    print("five of 18:", f"{5 / 18:.0%}")
    for rate in (0.40, 0.45, 0.51, 0.60):
        print(f"true rate {rate:.0%}: {18 * rate:.1f} successes expected, 5 or fewer in {or_fewer(5, rate):.1f} of 100 tests")
    for rate in (0.05, 0.10, 0.12):
        print(f"true rate {rate:.0%}: {18 * rate:.1f} successes expected, 5 or more in {or_more(5, rate):.1f} of 100 tests")
    print(f"true rate 45%: 11 or more in {or_more(11, 0.45):.1f} of 100 tests")
    for name, k, n in (("no file", 5, 18), ("skill alone", 11, 18), ("without the skill", 8, 36), ("with the skill", 24, 36),
                       ("with or without the rules", 16, 36), ("nine", 9, 18)):
        low, high = wilson(k, n)
        print(f"{name}: {k} of {n}, range {low:.0%} to {high:.0%}")
