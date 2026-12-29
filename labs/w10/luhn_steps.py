# w10/luhn_steps.py
# The Luhn check by hand, with numbers of three digits. w10/pii.py does the same with card numbers.
#   uv run python w10/luhn_steps.py
CARD, ORDER = "4111111111111111", "1234567890123456"


def plain_sum(number):
    """First try: add all digits. The place of a digit does not count."""
    return sum(int(d) for d in number)


def luhn_parts(number):
    """From the right: keep a digit, double the next one, and so on. A result above nine loses nine."""
    parts = []
    for place, digit in enumerate(reversed(number)):
        value = int(digit) * (2 if place % 2 else 1)
        parts.append(value - 9 if value > 9 else value)
    return parts


def luhn_sum(number):
    return sum(luhn_parts(number))


def passes(number):
    return luhn_sum(number) % 10 == 0


if __name__ == "__main__":
    for number in ("455", "456", "545"):
        print(number, "plain sum", plain_sum(number), "| from the right", luhn_parts(number), "=", luhn_sum(number),
              "passes" if passes(number) else "fails")
    print("doubled, minus nine above nine:", [luhn_parts(f"{d}0")[1] for d in range(10)])
    ends = {f"45{d}": luhn_sum(f"45{d}") for d in range(10)}
    print("45 and any last digit:", ends, "->", [n for n in ends if passes(n)])
    for name, number in (("card", CARD), ("order", ORDER)):
        print(name, luhn_parts(number), "=", luhn_sum(number), "passes" if passes(number) else "fails")
