# pya/solutions/ex1.py: model answers for exercise set 1 (pyd1)


def greet(name, formal=False):
    if formal:
        return f"Good day, {name}."
    return f"Hi, {name}!"


def money(amount):
    return f"${amount:,.2f}"


def balance_label(balance):
    if not balance:                # 0, 0.0 and None are all falsy
        return "nothing due"
    return "credit" if balance < 0 else "due"


def countdown(n):
    result = []
    while n > 0:
        result.append(n)
        n -= 1
    return result


def first_late(days):
    for d in days:
        if d < 0:
            return d
    return None


def late_fee(balance, days_late, *, rate=0.015, cap=25.0):
    if days_late <= 0:
        return 0.0
    return round(min(balance * rate, cap), 2)
