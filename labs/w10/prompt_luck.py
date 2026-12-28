# w10/prompt_luck.py
# How often does a prompt that is no better win by luck? Exact counts for twenty messages. No model.
#   uv run python w10/prompt_luck.py
from math import comb

MESSAGES, RIGHT = 20, 0.65        # the old prompt gets thirteen of twenty
MARGIN = 15                       # thirteen, and the margin of two


def lucky(score, right=RIGHT, n=MESSAGES):
    """The chance that a prompt with this quality gets at least this score."""
    return sum(comb(n, k) * right ** k * (1 - right) ** (n - k) for k in range(score, n + 1))


def without_a_winner(prompts, experiments=100):
    """How many of one hundred experiments have no lucky prompt, after each prompt that you try."""
    left = [float(experiments)]
    for _ in range(prompts):
        left.append(left[-1] * (1 - lucky(MARGIN)))
    return left


if __name__ == "__main__":
    print(f"one equal prompt gets {MARGIN} or more: {lucky(MARGIN):.0%} of the runs")
    print("100 experiments, no lucky prompt after 1 to 5 tries:", *(round(x) for x in without_a_winner(5)[1:]))
    print(f"one equal prompt gets 19 or more: {1000 * lucky(19):.1f} of 1,000 runs")
