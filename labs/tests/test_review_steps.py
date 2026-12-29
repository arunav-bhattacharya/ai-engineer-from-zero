"""The numbers of the film "A code review agent that starts from a webhook" (w09/review_steps.py). No model call."""
from w09.review_steps import accepted, reports, toy_signature


def test_a_changed_text_needs_another_signature():
    assert toy_signature(7, 12) == 4 and toy_signature(7, 13) == 1
    assert accepted(12, 4) and not accepted(13, 4)


def test_how_many_reports_are_real():
    assert reports(33, 28) == (9, 70)
    assert reports(19, 2) == (5, 5)
    assert reports(36, 18) == (10, 45)
