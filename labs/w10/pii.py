# w10/pii.py: find card numbers with a Luhn check and mask them before any model, log or trace sees them.
# Run: uv run python w10/pii.py
import re

# 13 to 19 digits, with optional single spaces or dashes between them.
CANDIDATE = re.compile(r"(?<!\d)(?:\d[ -]?){12,18}\d(?!\d)")
EMAIL = re.compile(r"[\w.+-]+@[\w-]+\.[\w.]+")


def luhn_ok(digits):
    """Luhn checksum: from the right, double every second digit, add up all digits, check mod 10."""
    total = 0
    for i, ch in enumerate(reversed(digits)):
        d = int(ch)
        if i % 2 == 1:
            d *= 2
            if d > 9:
                d -= 9
        total += d
    return total % 10 == 0


def mask_cards(text):
    """Replace card-like numbers that pass Luhn with [CARD ending 1234]. Returns (text, count)."""
    count = 0

    def replace(m):
        nonlocal count
        digits = re.sub(r"\D", "", m.group())
        if not luhn_ok(digits):
            return m.group()            # fails Luhn: probably an order or reference number
        count += 1
        return f"[CARD ending {digits[-4:]}]"

    return CANDIDATE.sub(replace, text), count


def mask_pii(text):
    text, cards = mask_cards(text)
    return EMAIL.sub("[EMAIL]", text), cards


if __name__ == "__main__":
    samples = [
        "My card 4111 1111 1111 1111 was charged twice.",       # a well-known test number
        "Order 1234-5678-9012-3456 is late.",                    # fails Luhn: left alone
        "Mail sam@example.com about card 5555555555554444.",     # another well-known test number
    ]
    for s in samples:
        print(mask_pii(s))
