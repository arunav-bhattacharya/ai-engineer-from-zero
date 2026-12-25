# tests/test_cutoff.py
from rag.hybrid import hybrid


def test_cutoff_page():
    hits = hybrid("What is the cutoff time today?", k=4)
    pages = [h["source"] for h in hits]
    assert "payment-cutoffs.md" in pages
    assert "cutoff-times.md" not in pages
