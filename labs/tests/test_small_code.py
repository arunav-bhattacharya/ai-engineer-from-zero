"""The numbers of the film "Forget for real" (w08/small_code.py). No model call."""
from memory.store import digest
from w08.small_code import fixed, real_code, small_code

LONG, SHORT, OTHER = "12 Mill Lane, above the old bakery", "12 Mill Lane", "Mill Lane 12"


def test_the_small_code_by_hand():
    assert 13 + 9 + 12 + 12 == small_code("Mill") == small_code("Park") == 46
    assert small_code("Mills") == 65


def test_the_real_code_is_the_one_of_the_store():
    assert real_code(LONG) == digest(LONG) and len(real_code(LONG)) == 64
    assert len({real_code(t) for t in (LONG, SHORT, OTHER)}) == 3


def test_the_fixed_form_joins_two_of_the_three_texts():
    assert fixed(LONG) == fixed(SHORT) == "12 mill lane" != fixed(OTHER)
