# w11/push_steps.py
"""One training step by hand, and the same step again and again. Our example: two labels, made-up scores.
Run: uv run python w11/push_steps.py
"""
import math

RATE = 0.1          # the training takes only one tenth of the error


def chance(score, other):
    """Softmax for two scores: the chance of the first one."""
    return math.exp(score) / (math.exp(score) + math.exp(other))


def push(score, other):
    """One example with the first label: move both scores by a tenth of the missing chance."""
    missing = 1 - chance(score, other)
    return score + RATE * missing, other - RATE * missing


def practice(times):
    """The chance of the right answer after this many examples."""
    score, other = 0.0, 0.0
    for _ in range(times):
        score, other = push(score, other)
    return chance(score, other)


if __name__ == "__main__":
    print("start: chance", chance(0, 0))
    print("after one step: scores %.2f and %.2f" % push(0, 0))
    for times in (1, 2, 8, 16, 32):
        print(f"after {times:2} examples: {practice(times):.1%}")
