# w05/test_find_pages.py
"""One question, and the page that must come first.
Run: uv run pytest w05/test_find_pages.py -q"""
from find_pages import search

QUESTION = "When does automatic payment happen?"


def test_the_right_page_comes_first():
    pages = search(QUESTION)
    assert pages[0][0] == "autopay.md"
