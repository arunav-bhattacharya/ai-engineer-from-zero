# pya/total.py: the total of a payment, after a check at the door (pyd3)
from decimal import Decimal

from pya.models import Payment


def total(text: str, fee: Decimal = Decimal("1.50")) -> Decimal:
    payment = Payment.model_validate_json(text)      # the door: outside data becomes a checked object
    return payment.amount + fee
