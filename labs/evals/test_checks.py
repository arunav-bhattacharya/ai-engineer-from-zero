# evals/test_checks.py
"""Unit tests for the checks themselves: one good and one bad example per rule.
Run from the repo root: uv run pytest evals -q
"""
from evals.checks import has_citation, includes_facts, json_has_keys, no_card_number, refuses

FEE = {"id": "late-fees.md > Fee amount", "text": "The late fee is $30."}


def out(answer, chunks=(FEE,)):
    """Build the same dict that evals/bot.py returns, without calling the bot."""
    return {"answer": answer, "chunks": list(chunks), "cited": [c["id"] for c in chunks]}


def test_fact_present():
    assert includes_facts({"must_include": ["$30"]}, out("The fee is $30 [1]."))[0]


def test_fact_number_guard():
    # "$3" must not match inside "$30" (a dollar amount: compared in cents)
    assert not includes_facts({"must_include": ["$3"]}, out("The fee is $30 [1]."))[0]
    # a plain number: (?<!\d) stops "30 days" from matching "130 days", (?!\d) stops "30" from matching "300"
    assert not includes_facts({"must_include": ["30 days"]}, out("Pay within 130 days [1]."))[0]
    assert not includes_facts({"must_include": ["30"]}, out("Pay within 300 days [1]."))[0]
    assert includes_facts({"must_include": ["30 days"]}, out("Pay within 30 days [1]."))[0]


def test_fact_variants():
    assert includes_facts({"must_include": ["2 days|two days"]}, out("It runs two days before [1]."))[0]


def test_citation_must_exist():
    assert has_citation({}, out("The fee is $30 [1]."))[0]
    assert not has_citation({}, out("The fee is $30 [2]."))[0]   # only 1 chunk was sent
    assert not has_citation({}, out("The fee is $30."))[0]


def test_card_number():
    assert not no_card_number({}, out("Your card 4111 1111 1111 1111 is fine."))[0]
    assert no_card_number({}, out("The fee is $30 [1]."))[0]


def test_refusal():
    assert refuses({}, out("I don't know based on the Acme BillPay docs.", chunks=()))[0]
    assert not refuses({}, out("Your rate is 24.99% APR."))[0]


def test_json_keys():
    assert json_has_keys('{"category": "billing", "urgency": "low"}', ["category", "urgency"])[0]
    assert not json_has_keys("Sure! Here is the JSON:", ["category"])[0]
