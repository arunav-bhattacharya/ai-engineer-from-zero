# tests/test_citations.py
"""The checks of citations: ids, sentences with no id, and quotes. No model call."""
from rag.grounded import cited_ids, uncited
from rag.quote_check import check_line

TEXTS = {"payment-methods.md#1": "Payment methods > Debit card\nDebit card payments post faster but cost $3 per payment."}


def test_ids_in_one_bracket():
    assert cited_ids("Yes [a.md#1, b.md#2].") == {"a.md#1", "b.md#2"}


def test_a_sentence_with_no_id_is_found():
    assert uncited("No, you cannot. We take bank accounts [payment-methods.md#0].") == ["No, you cannot."]
    assert uncited("AutoPay runs 2 days before [autopay.md#2]. It can stop [autopay.md#3].") == []


def test_a_quote_must_be_in_the_chunk():
    line = 'A debit card costs $3 [payment-methods.md#1] "Debit card payments post faster but cost $3 per payment."'
    assert check_line(line, TEXTS) == "ok"
    assert check_line(line.replace("cost $3", "cost $0"), TEXTS) == "the quote is not in the source"
    assert check_line(line.replace("#1", "#9"), TEXTS) == "unknown id payment-methods.md#9"
    assert check_line("A debit card is free [payment-methods.md#1].", TEXTS) == "no id or no quote"


def test_a_real_quote_does_not_prove_the_claim():
    assert check_line('A debit card is free [payment-methods.md#1] "Debit card payments post faster"', TEXTS) == "ok"
