# pya/late_fee.py: default values and keyword arguments (pyd1)
def late_fee(balance, days_late, rate=0.015, cap=25.0):
    """Return the late fee for a bill, never more than cap."""
    if days_late <= 0:
        return 0.0
    fee = balance * rate
    return round(min(fee, cap), 2)


print(late_fee(400.0, 3))                       # positional arguments
print(late_fee(400.0, 3, rate=0.05))            # one keyword argument
print(late_fee(days_late=10, balance=2000.0))   # keywords in any order
print(late_fee(400.0, 0))
