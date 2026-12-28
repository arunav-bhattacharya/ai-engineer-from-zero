# w02/temperature_steps.py
# From scores to chances, and what the temperature does. Small numbers, so you can check each step.
import math

# Our example: made-up scores for the next word after "The soup is".
WORDS = {"hot": 2, "good": 1, "blue": -1}
# The app of Emma: only the gap of 0.6 is real. It comes from the measured chances, 37% and 20%.
TOKENS = {"Start": 4.0, "Fresh": 3.4}
# The parts of the bar, in percent, measured with qwen3.5:4b.
BAR = {"Start": 37, "Fresh": 20, "Today": 14, "Warm": 6.5}


def divide_by_sum(numbers):
    return [n / sum(numbers) for n in numbers]


def e_power(scores):
    """Always above zero. One step up multiplies by e, one step down divides by e."""
    return [math.exp(s) for s in scores]


def softmax(scores, temperature=1):
    """Divide each score by the temperature, take e to the power, divide by the sum."""
    return divide_by_sum(e_power([s / temperature for s in scores]))


def pick(bar, number):
    """Walk along the bar until the part that holds the number."""
    end = 0
    for token, size in bar.items():
        end += size
        if number < end:
            return token
    return "another token"


def show(numbers, form=".1f"):
    return "  ".join(format(n, form) for n in numbers)


if __name__ == "__main__":
    print("The bar: a random number from 0 to 100 points to one part")
    end = 0
    for token, size in BAR.items():
        print(f"  {token:6} {end:g} to {end + size:g}")
        end += size
    for number in (25, 50):
        print(f"  the number {number} points to {pick(BAR, number)}")

    scores = list(WORDS.values())
    print("\nOur example:", WORDS)
    print("  divide by the sum:", show(divide_by_sum(scores), ".0%"))
    print("  e to the power of 3, 2, 1, 0, -1:", show(e_power([3, 2, 1, 0, -1])))
    print("  e to the power:", show(e_power(scores)), "  sum:", f"{sum(e_power(scores)):.1f}")
    print("  softmax:", show(softmax(scores), ".1%"))

    print("\nHow many times larger is hot than good, after e to the power?")
    for name, (hot, good) in {"as they are": (2, 1), "add 1": (3, 2), "divide by 2": (1, 0.5)}.items():
        a, b = e_power([hot, good])
        print(f"  {name:12} scores {hot} and {good}: {a:.1f} and {b:.1f}, {a / b:.1f} times")

    start, fresh = TOKENS.values()
    a, b = e_power([start, fresh])
    print(f"\nStart {start} and Fresh {fresh}: {a:.1f} and {b:.1f}, sum {a + b:.1f}")
    print(f"  on the bar: 37 of 57 is {37 / 57:.0%}")
    for t in (0.2, 1, 1.5):
        gap = (start - fresh) / t
        print(f"  temperature {t}: scores {start / t:.1f} and {fresh / t:.1f}, gap {gap:.1f}, "
              f"e to the gap {math.exp(gap):.1f}, Start {softmax([start, fresh], t)[0]:.0%}")
