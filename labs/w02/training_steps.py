# w02/training_steps.py
# How one guess changes a model, by hand: two names, two scores, and a step that is as large as the error.
# The scores and the counts are made up. In a real model the scores come from billions of parameters,
# and each step is much smaller.
import math


def chances(scores):
    """Softmax: e to the power of each score, then divide by the sum."""
    up = [math.exp(s) for s in scores]
    return [u / sum(up) for u in up]


def step(scores, right, rate=1.0):
    """Move each score by its error: the right chance (1 or 0) minus the chance that the model gave."""
    return [s + rate * ((1 if i == right else 0) - c) for i, (s, c) in enumerate(zip(scores, chances(scores)))]


def train(counts, rounds=2000, rate=0.1):
    """Read the same text again and again. counts says how often each name stands in it."""
    scores = [0.0, 0.0]
    for _ in range(rounds):
        now = chances(scores)
        for i in (0, 1):
            missing, too_much = 1 - now[i], now[i]
            scores[i] += rate * (counts[i] * missing - counts[1 - i] * too_much)
    return chances(scores)


def main():
    print("1. The text says the old name, two times")
    scores = [0.0, 0.0]
    for guess in range(3):
        old, new = chances(scores)
        print(f"  scores {scores[0]:5.2f} {scores[1]:5.2f}   difference {scores[0] - scores[1]:.2f}   "
              f"old {old:.0%}  new {new:.0%}   next step {1 - old:.2f}")
        scores = step(scores, 0)

    print("\n2. The old name stands seven times in the text, the new name one time")
    for old in (1 / 2, 7 / 8):
        print(f"  chance {old:.3f}: seven steps up = {7 * (1 - old):.3f}, one step down = {old:.3f}")
    print(f"  after long training: old {train([7, 1])[0]:.1%}")

    print("\n3. The same step for two answers: the chosen one goes up")
    print("  before:", "  ".join(f"{c:.0%}" for c in chances([0, 0])),
          "  after one choice:", "  ".join(f"{c:.0%}" for c in chances(step([0, 0], 0))),
          "  after two:", "  ".join(f"{c:.0%}" for c in chances(step(step([0, 0], 0), 0))))


if __name__ == "__main__":
    main()
