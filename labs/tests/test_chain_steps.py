"""The numbers of the film "Guards and audit rules" (w10/chain_steps.py)."""
from w10.chain_steps import LOG, codes, first_fault, fits_second_place

GOOD = [4, 9, 9]


def test_the_codes():
    assert codes(LOG) == GOOD and first_fault(LOG, GOOD) is None


def test_a_changed_line_is_found():
    assert first_fault([5, 7, 2], GOOD) == 1
    assert first_fault([5, 7, 2], [5, 9, 9]) == 2       # the next line does not fit then


def test_only_the_second_place_finds_a_cut_or_a_new_log():
    new = codes([5, 7, 2])
    assert new == [5, 2, 8] and first_fault([5, 7, 2], new) is None and first_fault(LOG[:2], GOOD[:2]) is None
    assert not fits_second_place(new, (3, 9)) and not fits_second_place(GOOD[:2], (3, 9))
    assert fits_second_place(GOOD, (3, 9))
