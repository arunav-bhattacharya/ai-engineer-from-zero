"""The numbers of the film "Protect the hosted helper" (w13/token_steps.py)."""
from w09.review_steps import toy_signature
from w13.token_steps import ALICE, BOB, PUBLIC, SECRET, SIZE, check_sum, last_digit, opened, sign


def test_everybody_can_make_a_check_sum():
    assert (check_sum(BOB), check_sum(ALICE)) == (42, 39)


def test_the_shared_secret_is_the_one_of_the_webhook_film():
    assert (last_digit(BOB), last_digit(ALICE)) == (8, 1)
    assert last_digit(BOB) == toy_signature(SECRET, BOB)


def test_the_public_numbers_open_what_the_secret_made():
    assert sign(BOB) == 9 and opened(9) == BOB != ALICE
    assert all(opened(sign(user)) == user for user in range(55))


def test_the_public_number_does_not_sign():
    tries = [user ** PUBLIC % SIZE for user in (BOB, ALICE)]
    assert tries == [49, 52] and [opened(t) for t in tries] == [4, 28]
