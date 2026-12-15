"""The vote and the checks of w04/test_time_compute.py. No model call."""
from w04.cot_compare import final_number
from w04.test_time_compute import failed_checks, vote


def test_the_last_answer_line_counts():
    assert final_number("ANSWER: 760\nI made an error.\nANSWER: $1,790.50") == 1790.50
    assert final_number("The balance is 790.") is None


def test_the_vote_takes_the_most_common_answer():
    assert vote([790.0, 760.0, 790.0, None]) == (790.0, 2)


def test_a_vote_with_no_answer_has_no_winner():
    assert vote([None, None]) == (None, 0)


def test_a_draft_fails_each_check_that_it_breaks():
    assert failed_checks("Reminder: $84.20 is due on Nov 14.") == []
    assert failed_checks("Pay at http://example.com by Nov 14.") == ["amount", "no link"]
