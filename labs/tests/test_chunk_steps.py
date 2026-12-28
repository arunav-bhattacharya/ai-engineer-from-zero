"""The numbers of the film "Chunking" (w05/chunk_steps.py). No model call."""
from w05.chunk_steps import QUESTION, chunks, complete_in, score


def test_each_more_topic_makes_the_match_weaker():
    assert round(score(QUESTION, [1, 1, 1]), 2) == 0.58
    assert score(QUESTION + [0], [1, 1, 1, 1]) == 0.5
    assert score(QUESTION, [0, 1, 0]) == 1


def test_the_overlap_saves_only_short_sentences():
    assert chunks(98)[:3] == [(1, 30), (21, 50), (41, 70)] and len(chunks(98)) == 5
    assert complete_in(25, 34) == [2]
    assert complete_in(18, 32) == []
    assert all(complete_in(n, n + 9) for n in range(1, 89))   # ten words: always complete in one chunk
