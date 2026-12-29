# w10/gate_luck.py
# How often does the same bot lose one question by luck? Ten questions: six always pass, two never pass,
# and two pass half of the time, like a coin. Count all sixteen cases of two runs. No model.
#   uv run python w10/gate_luck.py
from collections import Counter
from itertools import product

SURE = 6
RUNS = [SURE + a + b for a, b in product((1, 0), repeat=2)]       # the four cases of one run


def lost():
    """How many questions the second run has less than the first one, in each of the sixteen cases."""
    return Counter(first - second for first, second in product(RUNS, RUNS))


def blocked(limit):
    """The cases in which a gate stops the same bot: it lost more than `limit`."""
    return sum(n for less, n in lost().items() if less > limit)


if __name__ == "__main__":
    print("one run:", RUNS)
    print("rows: first run, columns: second run", *([a - b for b in RUNS] for a in RUNS), sep="\n  ")
    print("one less:", lost()[1], "of 16, two less:", lost()[2], "of 16")
    print("the gate blocks the same bot:", {f"limit {n}": f"{blocked(n)} of 16" for n in (0, 1, 2, 3)})
    print("a change that breaks 3 of 100 answers: 10 questions lose", 10 * 3 / 100, ", 100 questions lose", 100 * 3 / 100)
