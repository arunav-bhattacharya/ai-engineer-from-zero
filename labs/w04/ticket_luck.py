# w04/ticket_luck.py
# How far can luck alone move a score? The classifier is really right for 8 of 10 tickets. This number is made up.
# Run: uv run python w04/ticket_luck.py
from math import comb

RIGHT = 0.8


def exactly(k, tickets):
    """The chance for exactly k right answers: the chance of one such order, times the number of orders."""
    return comb(tickets, k) * RIGHT ** k * (1 - RIGHT) ** (tickets - k)


def between(low, high, tickets):
    return sum(exactly(k, tickets) for k in range(low, high + 1))


if __name__ == "__main__":
    print("100 sets of 2 tickets")
    for k in (2, 1, 0):
        print(f"  {k} right, score {k / 2:.0%}: {100 * exactly(k, 2):.0f} sets")
    print("100 sets of 20 tickets")
    for name, low, high in (("exactly 16", 16, 16), ("18 or more", 18, 20), ("15 or fewer", 0, 15), ("14 or fewer", 0, 14),
                            ("from 13 to 19", 13, 19)):
        print(f"  {name}: {100 * between(low, high, 20):.0f} sets")
    print(f"400 tickets, 90 percent or more: {between(360, 400, 400):.7f} of all sets")
    print(f"400 tickets, from 76 to 84 percent: {between(304, 336, 400):.0%} of all sets")
