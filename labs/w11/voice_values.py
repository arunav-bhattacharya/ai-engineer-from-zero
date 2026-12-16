# w11/voice_values.py: read an amount, a bill number and a yes from a transcript. Plain code, no model.
# A value that code cannot read for sure is None. Then the agent asks again: a guess here moves money.
#   uv run python w11/voice_values.py "I want to pay $41.75 on bill 1-0-0-2."
import re
import sys

ONES = ("zero one two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen sixteen "
        "seventeen eighteen nineteen").split()
TENS = "_ _ twenty thirty forty fifty sixty seventy eighty ninety".split()
WORDS = {w: n for n, w in enumerate(ONES)} | {w: n * 10 for n, w in enumerate(TENS) if n > 1} | {"oh": 0}
YES = re.compile(r"\b(yes|yeah|yep|correct|right|go ahead)\b", re.I)
POLITE = re.compile(r"\b(that is|that s|please|thank you|thanks|pay it|do it)\b", re.I)


def in_words(n):
    """41 -> forty-one. Works to 999, which is more than one bill in this lab."""
    if n < 20:
        return ONES[n]
    if n < 100:
        return TENS[n // 10] + (f"-{ONES[n % 10]}" if n % 10 else "")
    return f"{ONES[n // 100]} hundred" + (f" {in_words(n % 100)}" if n % 100 else "")


def say_amount(cents):
    dollars, rest = divmod(cents, 100)
    return f"{in_words(dollars) if dollars < 1000 else dollars} dollars" + (f" and {in_words(rest)} cents" if rest else "")


def say_digits(number):
    return ", ".join(ONES[int(d)] for d in str(number))      # one digit at a time, with a short pause after each


def to_digits(text):
    """Number words become digits: 'forty-one dollars' -> '41 dollars', 'one zero zero two' -> '1 0 0 2'."""
    def one(m):
        tens, unit = m.group(1), m.group(2)
        return str(WORDS[tens.lower()] + (WORDS[unit.lower()] if unit else 0))
    tens, units = "|".join(TENS[2:]), "|".join(ONES[1:10])
    text = re.sub(rf"\b({tens})(?:[- ]({units}))?\b", one, text, flags=re.I)
    text = re.sub(rf"\b({'|'.join(ONES)}|oh)\b", lambda m: str(WORDS[m[1].lower()]), text, flags=re.I)
    return re.sub(r"\b(\d) hundred(?: and)?(?: (\d{1,2})\b)?", lambda m: str(int(m[1]) * 100 + int(m[2] or 0)), text)


def amount(text):
    """Cents, or None. Reads '$41.75', '41.75' and '41 dollars and 75 cents'."""
    text = to_digits(text)
    m = re.search(r"\b(\d+) dollars?(?:(?: and)? (\d{1,2}) cents?)?", text) \
        or re.search(r"\$ ?(\d{1,3}(?:,\d{3})+|\d+)(?:\.(\d\d))?(?![\d.]*\d)", text) \
        or re.search(r"(?:pay|amount is) (\d+)\.(\d\d)(?![\d.]*\d)", text)
    return int(m[1].replace(",", "")) * 100 + int(m[2] or 0) if m else None


def bill(text, asked=False):
    """The four digits after the word 'bill', or None. '1-0-0-2' and '1.002' are good, '691' and '9A58' are not.
    asked=True: the agent asked for the bill, so four digits are enough without the word."""
    text = to_digits(text)
    m = re.search(r"\bbill(?: number)?(?: is)?[\s:,#]*([\w.,-]+(?:[ -]+\d[\d.,-]*)*)", text, re.I)
    found = [m[1]] if m else re.findall(r"(?<![$\d])\d(?:[\s.,-]*\d)*", text) if asked else []
    digits = re.sub(r"[\s.,-]", "", found[0]) if len(found) == 1 else ""
    return digits if re.fullmatch(r"\d{4}", digits) else None


def is_yes(text):
    """True only when each word of the reply belongs to a yes. 'Yes, but make it forty' is not a yes."""
    words = re.sub(r"[^\w\s]", " ", text)
    return bool(YES.search(words)) and not POLITE.sub("", YES.sub("", words)).strip()


if __name__ == "__main__":
    heard = " ".join(sys.argv[1:]) or "I want to pay $41.75 on bill 1-0-0-2."
    print(f"amount {amount(heard)}  bill {bill(heard)}  yes {is_yes(heard)}")
