# tests/test_plan_rounds.py: the rounds of w09/plan_rounds.py (no model)
from w09.plan_rounds import CIRCLE, COST, PLAN, circle, rounds


def test_three_rounds_give_the_order():
    answers, order = rounds(PLAN)
    assert order == ["bill", "payment", "receipt"]
    assert answers[0] == {"receipt": False, "payment": False, "bill": True}
    assert answers[1] == {"receipt": False, "payment": True}


def test_a_round_with_no_yes_is_a_circle():
    answers, order = rounds(CIRCLE)
    assert order is None and len(answers) == 1 and not any(answers[0].values())
    assert circle(CIRCLE, "bill") == ["bill", "receipt", "payment", "bill"]


def test_the_cost_of_the_plan():
    assert sum(COST.values()) == 6
