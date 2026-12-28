"""The numbers of the film "Vector databases" (w05/graph_steps.py). No database."""
import pytest
from w05.graph_steps import DISTANCE, OFFERS, QUESTION, cosine_distance, dot, search, steps_on_a_line, straight_distance


def test_the_distance_of_each_offer():
    far = {name: cosine_distance(QUESTION, offer) for name, offer in OFFERS.items()}
    assert far == pytest.approx({"garden chair": 0.92, "steel ladder": 0.10, "wooden ladder": 0.03, "apple press": 0.55}, abs=0.005)
    assert dot(QUESTION, OFFERS["wooden ladder"]) == pytest.approx(0.75)
    assert dot(QUESTION, OFFERS["apple press"]) == pytest.approx(0.35)


def test_long_and_short_steps():
    assert steps_on_a_line(64, [1]) == ([63], 0)
    assert steps_on_a_line(64, [16]) == ([3], 15)
    assert steps_on_a_line(64, [16, 4, 1]) == ([3, 3, 3], 0)


def test_a_second_place_finds_the_best_ladder():
    one, two = search(1), search(2)
    assert (one[0], len(one[1])) == ("steel ladder", 4)
    assert (two[0], len(two[1])) == ("best ladder", 5)


def test_other_distances_of_the_stool():
    assert search(2, {**DISTANCE, "stool": 7})[0] == "steel ladder"
    assert search(1, {**DISTANCE, "stool": 3})[0] == "best ladder"


def test_each_distance_has_its_own_closest_offer():
    assert cosine_distance([1, 1], [3, 3]) == pytest.approx(0) and cosine_distance([1, 1], [1, 0]) > 0.2
    assert straight_distance([1, 1], [1, 0]) == 1 < straight_distance([1, 1], [3, 3])
