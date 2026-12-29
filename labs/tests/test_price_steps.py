# tests/test_price_steps.py: the numbers of w10/price_steps.py (no model)
from w10.price_steps import month, question, router_points


def test_one_question_and_the_month():
    assert question(329, 25, "large") == 908
    assert [round(month(question(329, 25, t))) for t in ("large", "small")] == [272, 14]


def test_half_the_tokens_in():
    assert round(question(329 / 2, 25, "large")) == 579
    assert round(month(579)) == 174


def test_the_router_pays_mostly_for_the_large_answers():
    assert router_points(7, 2, 1) == 340
    assert router_points(5, 5, 0) == 525
