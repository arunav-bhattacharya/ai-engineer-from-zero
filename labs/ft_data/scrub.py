# ft_data/scrub.py
# Replace personal data with fixed placeholders before any row is kept.
# Try it: uv run python ft_data/scrub.py
# Week 10, Lesson 4 masked card numbers with a Luhn check. For training data we are stricter:
# every long digit run is masked, because a masked order number costs nothing and a leaked card costs a lot.
import re

LONG_NUMBER = re.compile(r"(?<!\d)(?:\d[ -]?){11,18}\d(?!\d)")
ACCOUNT = re.compile(r"\bAC-\d{6,10}\b", re.I)
EMAIL = re.compile(r"[\w.+-]+@[\w-]+\.[\w.]+")
PHONE = re.compile(r"(?<!\d)(?:\+?1[ .-]?)?(?:\(\d{3}\)\s?|\d{3}[ .-])?\d{3}[ .-]\d{4}(?!\d)")


def luhn_ok(digits):
    total = 0
    for i, ch in enumerate(reversed(digits)):
        d = int(ch) * (2 if i % 2 else 1)
        total += d - 9 if d > 9 else d
    return total % 10 == 0


def _number(m):
    digits = re.sub(r"\D", "", m.group())
    return "[CARD]" if luhn_ok(digits) else "[NUMBER]"


def scrub(text, known_name=""):
    """Mask cards, numbers, accounts, emails, phones, and the account holder's own name."""
    text = LONG_NUMBER.sub(_number, text)
    text = ACCOUNT.sub("[ACCOUNT]", text)
    text = EMAIL.sub("[EMAIL]", text)
    text = PHONE.sub("[PHONE]", text)
    for part in [known_name] + known_name.split():   # full name first, then each part
        if len(part) > 1:
            text = re.sub(rf"\b{re.escape(part)}\b", "[NAME]", text, flags=re.I)
    return re.sub(r"\[NAME\](\s*\[NAME\])+", "[NAME]", text).strip()


def still_has_pii(text):
    """A last safety net: True if anything that looks like PII survived."""
    return bool(re.search(r"\d{7,}|@", text))


if __name__ == "__main__":
    print(scrub("This is Mei Lin, card 4111 1111 1111 1111, ref 1234 5678 9012 3456, mei7@example.com", "Mei Lin"))
