# w01/test_mask.py
# Guardrails are plain code, so plain unit tests check them.
# Run from the repo root: uv run pytest w01/test_mask.py
from w01.traced_call import mask_cards


def test_masks_a_card_with_spaces():
    assert mask_cards("card 4111 1111 1111 1111 please") == "card **** 1111 please"


def test_masks_a_card_with_dashes():
    assert mask_cards("4111-1111-1111-1111") == "**** 1111"


def test_keeps_a_phone_number():
    assert mask_cards("call 602 555 0123") == "call 602 555 0123"
