# w12/margin_steps.py
"""Three passes in a row, and the margin of a score from few tasks.
Run from the repo root: uv run python w12/margin_steps.py
"""
from math import comb, sqrt


def in_a_row(chance, tries=3, rounds=100):
    """How many of the rounds are still without a fail after each try."""
    return [rounds * chance ** t for t in range(1, tries + 1)]


def at_least_one(chance, tries=3):
    return 1 - (1 - chance) ** tries


def margin(passed, tasks):
    """The simple formula of evals/run_helper.py, in points."""
    p = passed / tasks
    return 100 * 1.96 * sqrt(p * (1 - p) / tasks)


def within(passed, tasks, more_or_fewer):
    """How often a new set of tasks gives a result this near, when the helper stays the same."""
    p = passed / tasks
    return sum(comb(tasks, k) * p ** k * (1 - p) ** (tasks - k)
               for k in range(passed - more_or_fewer, min(tasks, passed + more_or_fewer) + 1))


if __name__ == "__main__":
    for chance in (0.9, 0.8):
        left = ", ".join(f"{n:.0f}" for n in in_a_row(chance))
        print(f"passes {chance:.0%}: of 100 rounds, still without a fail: {left}; at least one pass: {at_least_one(chance):.1%}")
    for passed, tasks, luck in ((20, 23, 3), (80, 92, 6)):
        print(f"{passed} of {tasks} tasks: {passed / tasks:.0%}, one task is {100 / tasks:.1f} points, margin {margin(passed, tasks):.0f} points;"
              f" at most {luck} tasks more or fewer in {within(passed, tasks, luck):.0%} of new sets")
