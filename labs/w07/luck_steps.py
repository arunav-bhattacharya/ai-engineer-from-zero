# w07/luck_steps.py
"""How far does luck move a test score? The bot is really right for three of four questions.
Run: uv run python w07/luck_steps.py
"""
import math


def margin_cases(rate, cases):
    """The number of cases that luck moves the count, up or down (95 of 100 tests)."""
    return 1.96 * math.sqrt(cases * rate * (1 - rate))


def score_range(right, cases):
    """The lowest and the highest rate that fit this score. The same formula as w07/margin.py."""
    rate = right / cases
    margin = margin_cases(rate, cases) / cases
    return max(0, rate - margin), min(1, rate + margin)


def chance(low, high, cases, rate=0.75):
    """The chance for low to high right answers."""
    return sum(math.comb(cases, k) * rate**k * (1 - rate) ** (cases - k) for k in range(low, high + 1))


def best_of(versions, at_least, cases=20, rate=0.75):
    """All versions are equally good. The chance that the luckiest one gets at_least right answers."""
    return 1 - (1 - chance(at_least, cases, cases, rate)) ** versions


if __name__ == "__main__":
    print(f"20 questions, 11 to 19 right: {chance(11, 19, 20):.0%} of the tests")
    for cases in (20, 80, 320):
        luck = margin_cases(0.75, cases)
        print(f"{cases:3} questions: expected {cases * 0.75:.0f}, luck moves it by {luck:4.1f} = {luck / cases:.0%}")
    print("\nScore       range")
    for right, cases in ((15, 20), (19, 20), (57, 80), (75, 80)):
        low, high = score_range(right, cases)
        print(f"{right:2} of {cases}   {low:.0%} to {high:.0%}")
    print(f"\nTen equal versions, the best one has 18 or more of 20: {best_of(10, 18):.0%} of the tests")
