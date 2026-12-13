"""rag/keyword_vs_hybrid.py (w06d6): hybrid search finds the reworded questions that keyword search misses,
the access filter leaks nothing, and neither search refuses the question that no document answers."""
from rag.keyword_vs_hybrid import Search, run


def test_hybrid_beats_keyword_on_reworded_questions():
    s = Search()
    kw, hy = run("keyword", s.keyword), run("hybrid", s.hybrid)
    assert (kw["recall"], hy["recall"]) == (5, 8)
    assert kw["false_refusals"] == 2 and hy["false_refusals"] == 0
    assert kw["leaks"] == hy["leaks"] == 0
    assert hy["wrong"] == 1   # the crypto question: hybrid needs a score floor to refuse it
