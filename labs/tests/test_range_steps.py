"""The numbers of the film "Do instructions and skills help a coding agent?" (w09/range_steps.py). No model call."""
from w09.range_steps import or_fewer, or_more


def test_which_true_rates_give_five_of_eighteen():
    assert round(or_fewer(5, 0.40)) == 21
    assert or_fewer(5, 0.60) < 1
    assert round(or_more(5, 0.10)) == 3


def test_one_rate_fits_both_results():
    assert round(or_fewer(5, 0.45)) == 11
    assert round(or_more(11, 0.45)) == 13


def test_the_ends_of_the_range_are_rare():
    assert 3.5 < or_fewer(5, 0.51) < 6 and 3.5 < or_more(5, 0.12) < 6
