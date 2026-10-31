# pya/exercises/ex1.py: exercise set 1 (pyd1). Type each body by hand; do not paste.
# Check:    uv run pytest pya/exercises/test_ex1.py -q
# Answers:  pya/solutions/ex1.py (open it only after you have tried)


def greet(name, formal=False):
    """Return "Hi, Asha!" or, when formal is True, "Good day, Asha."."""
    raise NotImplementedError


def money(amount):
    """Return dollars with commas and 2 decimals: money(1234.5) gives "$1,234.50"."""
    raise NotImplementedError


def balance_label(balance):
    """Return "nothing due" for 0 or None, "credit" below zero, and "due" above zero."""
    raise NotImplementedError


def countdown(n):
    """Return [n, n - 1, ..., 1], built with a while loop. countdown(0) gives []."""
    raise NotImplementedError


def first_late(days):
    """days is a list of days-until-due. Return the first negative number, or None if there is none."""
    raise NotImplementedError


def late_fee(balance, days_late, *, rate=0.015, cap=25.0):
    """0.0 when days_late <= 0. Otherwise balance * rate, at most cap, rounded to 2 places.
    The * makes rate and cap keyword-only: late_fee(100, 2, rate=0.1) works, late_fee(100, 2, 0.1) fails."""
    raise NotImplementedError
