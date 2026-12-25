# tests/test_page_change.py: ask, change the page, ask again (offline: no model, no key)
#   uv run pytest tests/test_page_change.py -q                              # the cache with the three checks
#   CACHE=rag.cache_starter uv run pytest tests/test_page_change.py -q      # the cache that knows only the question
import importlib
import os

from rag.acl_search import CUSTOMER
from rag.cache_probe import ask
from rag.ingest_events import apply, build, load_events

Cache = importlib.import_module(os.getenv("CACHE", "rag.cache_probe")).Cache
QUESTION = "What is the late fee?"


def test_an_edit_reaches_the_customer():
    index, cache = build(), Cache(threshold=0.9)
    assert "$25" in ask(index, cache, CUSTOMER, QUESTION)["answer"]      # in the morning
    for event in load_events(at="mid"):                                  # at noon, the page changes
        apply(index, event)
    reply = ask(index, cache, CUSTOMER, QUESTION)                        # in the evening
    assert "$30" in reply["answer"], reply["answer"]
    assert ask(index, cache, CUSTOMER, QUESTION)["status"] == "hit"      # the new answer is stored
