# tests/test_vote_steps.py: the numbers of w04/vote_steps.py (no model, no key)
from w04.vote_steps import BILL, balance_steps, vote_of_three


def test_each_line_needs_one_sum():
    assert balance_steps(BILL) == [1240, 1210, 760, 790]


def test_a_vote_helps_a_good_model():
    assert vote_of_three(8) == (512, 384)        # 896 of 1,000, one try has 800


def test_a_vote_hurts_a_weak_model():
    assert vote_of_three(4) == (64, 288)         # 352 of 1,000, one try has 400
