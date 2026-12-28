# tests/test_schema_block.py: the numbers of w03/schema_block.py (no model, no key)
from w03.schema_block import AMOUNT, NO_AMOUNT, block, number, number_or_null, share_again


def test_the_word_with_the_best_chance_is_blocked():
    left = block(AMOUNT, number_or_null)
    assert left == {"1": 30, "4": 10}
    assert share_again(left) == {"1": 75, "4": 25}


def test_a_number_wins_against_null_without_a_fact():
    assert share_again(block(NO_AMOUNT, number_or_null)) == {"4": 60, "null": 40}


def test_with_no_null_the_model_must_invent():
    assert share_again(block(NO_AMOUNT, number)) == {"4": 100}
