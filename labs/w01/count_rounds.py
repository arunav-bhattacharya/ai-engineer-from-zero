# w01/count_rounds.py
# One bot, two counts. A round is three tries of one question. The rate is an example, and the tries are independent.
# Run: uv run python w01/count_rounds.py
from fractions import Fraction

ROUNDS = 64
RIGHT = Fraction(3, 4)  # one try is right three times out of four


def rounds_left(share, tries=3, rounds=ROUNDS):
    """Each try keeps the same share of the rounds that are left."""
    left = [rounds]
    for _ in range(tries):
        left.append(left[-1] * share)
    return left[1:]


def scores(right, tries=3, rounds=ROUNDS):
    """The share of rounds with at least one right try, and with only right tries."""
    all_wrong = rounds_left(1 - right, tries, rounds)[-1]
    return (rounds - all_wrong) / rounds, rounds_left(right, tries, rounds)[-1] / rounds


if __name__ == "__main__":
    print("all tries right:", *rounds_left(RIGHT))
    print("all tries wrong:", *rounds_left(1 - RIGHT))
    for tries in (3, 10):
        one, every = scores(RIGHT, tries)
        print(f"{tries:>2} tries: at least one right {float(one):.1%}, all right {float(every):.1%}")
