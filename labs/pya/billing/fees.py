# pya/billing/fees.py: a module inside a package (pyd4)
RATE = 0.015


def late_fee(balance: float, days_late: int, rate: float = RATE, cap: float = 25.0) -> float:
    """Return the late fee for a bill, never more than cap."""
    if days_late <= 0:
        return 0.0
    return round(min(balance * rate, cap), 2)


if __name__ == "__main__":         # true only when you run this file itself
    print("quick check:", late_fee(400.0, 3))
