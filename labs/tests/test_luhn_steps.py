# tests/test_luhn_steps.py: the numbers of w10/luhn_steps.py, and the same answer as w10/pii.py
from w10.luhn_steps import CARD, ORDER, luhn_parts, luhn_sum, passes, plain_sum
from w10.pii import luhn_ok


def test_the_plain_sum_misses_a_swap():
    assert plain_sum("455") == plain_sum("545") == 14 and plain_sum("456") == 15


def test_the_place_counts():
    assert luhn_parts("455") == [5, 1, 4]
    assert [luhn_sum(n) for n in ("455", "545", "456")] == [10, 18, 11]


def test_one_of_ten_last_digits_passes():
    assert [luhn_sum(f"45{d}") for d in range(10)] == list(range(5, 15))
    assert [d for d in range(10) if passes(f"45{d}")] == [5]


def test_the_card_and_the_order():
    assert (luhn_sum(CARD), luhn_sum(ORDER)) == (30, 64)
    assert all(passes(n) == luhn_ok(n) for n in (CARD, ORDER, "455", "456", "545"))
