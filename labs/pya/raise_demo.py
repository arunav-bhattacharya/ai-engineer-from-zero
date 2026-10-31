# pya/raise_demo.py: raise your own errors, and chain them (pyd5)
class PaymentError(Exception):
    """Base class for errors in our fake bill-payment service."""


class InvalidAmount(PaymentError):
    pass


def parse_amount(raw: str) -> float:
    try:
        amount = float(raw)
    except ValueError as e:
        raise InvalidAmount(f"not a number: {raw!r}") from e     # keep the cause
    if amount <= 0:
        raise InvalidAmount(f"must be above zero: {amount}")
    return amount


for raw in ["84.20", "-5", "abc"]:
    try:
        print(parse_amount(raw))
    except PaymentError as e:      # also catches InvalidAmount, its subclass
        print(type(e).__name__, "|", e)

parse_amount("abc")                # not caught: read the traceback from the bottom up
