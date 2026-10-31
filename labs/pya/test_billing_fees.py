# pya/test_billing_fees.py: pytest runs every test_* function in test_*.py files (pyd4)
import pytest

from pya.billing.fees import late_fee


def test_no_fee_when_on_time():
    assert late_fee(400.0, 0) == 0.0


def test_fee_is_capped():
    assert late_fee(10_000.0, 5) == 25.0


@pytest.mark.parametrize("balance, days, expected", [(400.0, 3, 6.0), (100.0, 1, 1.5), (0.0, 9, 0.0)])
def test_fee_table(balance, days, expected):
    assert late_fee(balance, days) == expected


def test_text_balance_fails():
    with pytest.raises(TypeError):
        late_fee("400", 3)
