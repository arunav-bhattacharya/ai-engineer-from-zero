# w06/test_search.py
"""Fail when a change makes the search worse. Run: uv run pytest w06/test_search.py"""
from rag.hybrid import hybrid

QUESTIONS = [("What does R03 mean?", "return-codes.md#3"),
             ("My payment bounced. Will you try it again?", "failed-payments.md"),
             ("Is paying by debit card free?", "payment-methods.md"),
             ("When does autopy take the money?", "autopay.md"),
             ("Can I cancel a payment that says Processing?", "scheduled-payments.md")]
LOWEST = 5   # the count of your last good run


def test_right_text_is_in_the_first_four():
    hits = sum(any(h["id"].startswith(want) for h in hybrid(question)) for question, want in QUESTIONS)
    assert hits >= LOWEST, f"only {hits} of {len(QUESTIONS)}"
