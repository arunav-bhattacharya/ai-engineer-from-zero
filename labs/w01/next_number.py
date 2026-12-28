# w01/next_number.py
# Where does the chance of the next number come from? Ten made-up old programs, counted by hand.
# Run: uv run python w01/next_number.py
from collections import Counter

OLD_LINES = ["FREE_DAYS = 3"] * 8 + ["FREE_DAYS = 5"] * 2


def chances(start, lines=OLD_LINES):
    """Find the lines with exactly this start, and count what comes next, in percent."""
    found = Counter(line.removeprefix(start) for line in lines if line.startswith(start))
    return {number: 100 * n / found.total() for number, n in found.most_common()}


if __name__ == "__main__":
    for start in ("FREE_DAYS = ", "GRACE_DAYS = "):
        lines = sum(line.startswith(start) for line in OLD_LINES)
        print(f"{start!r}: {lines} old lines, chances in percent: {chances(start) or 'none, nothing to count'}")
