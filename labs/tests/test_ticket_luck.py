"""The numbers of the film "Build: ticket classifier" (w04/ticket_luck.py). No model call."""
from w04.ticket_luck import between, exactly


def test_two_tickets_by_hand():
    assert [round(100 * exactly(k, 2)) for k in (2, 1, 0)] == [64, 32, 4]


def test_twenty_tickets_move_a_lot():
    assert round(100 * exactly(16, 20)) == 22
    assert round(100 * between(18, 20, 20)) == 21
    assert round(100 * between(0, 15, 20)) == 37
    assert round(100 * between(13, 19, 20)) == 96


def test_four_hundred_tickets_move_little():
    assert between(360, 400, 400) < 0.000001
    assert between(304, 336, 400) > 0.95
