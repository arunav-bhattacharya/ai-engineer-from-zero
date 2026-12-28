"""The numbers of the film "Prompt experiments with a sealed test" (w10/prompt_luck.py). No model."""
from w10.prompt_luck import MARGIN, lucky, without_a_winner


def test_one_equal_prompt_reaches_the_margin_in_one_of_four_runs():
    assert MARGIN == 15 and 0.24 < lucky(MARGIN) < 0.26


def test_five_equal_prompts_leave_a_quarter_without_a_winner():
    assert [round(x) for x in without_a_winner(5)] == [100, 75, 57, 43, 32, 24]


def test_nineteen_is_not_luck():
    assert round(1000 * lucky(19)) == 2
