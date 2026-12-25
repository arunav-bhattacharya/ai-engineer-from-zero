# tests/test_rag_agent.py
"""The gates of rag_agent: a weak search hands back no chunks, and finish() refuses a reply that nothing grounds.
False search scores and a false checker, so no Ollama runs. It needs the RAG index (uv run python -m rag.ingest).
Run from the repo root: uv run pytest tests/test_rag_agent.py -q
"""
import pathlib

import pytest

if not (pathlib.Path(__file__).parents[1] / "rag" / "index" / "vectors.npy").exists():
    pytest.skip("no RAG index yet: run uv run python -m rag.ingest", allow_module_level=True)

from rag.grounded import REFUSAL  # noqa: E402
from rag.retrieve import MIN_SCORE  # noqa: E402
from rag_agent import agent, tools  # noqa: E402

HIT = {"id": "late-fees.md#1", "source": "late-fees.md", "heading": "Fee amount", "text": "The late fee is $30."}


def search_with(monkeypatch, cos):
    monkeypatch.setattr(tools, "hybrid", lambda q, k, keep: [{**HIT, "cos": cos}])
    return tools.search_policies(["late fee"])


def test_a_weak_search_hands_back_no_chunks(monkeypatch):
    out, chunks = search_with(monkeypatch, MIN_SCORE - 0.06)   # about "who won the world cup" on our test Mac
    assert out["note"].startswith("WEAK") and chunks == []


def test_a_search_over_the_limit_returns_its_chunks(monkeypatch):
    out, chunks = search_with(monkeypatch, MIN_SCORE + 0.06)   # about "crypto wallet": over the limit, so not WEAK
    assert out["note"] == "ok" and [c["id"] for c in chunks] == ["late-fees.md#1"]


@pytest.fixture
def checker(monkeypatch):
    calls = []
    monkeypatch.setattr(agent, "chat", lambda messages, system, temperature: calls.append(system) or "YES")
    return calls


def test_a_reply_with_no_citation_and_no_lookup_is_refused(checker):
    text, feedback = agent.finish("How much is the late fee?", "The late fee is $30.", {HIT["id"]: HIT}, [], False, False, [])
    assert (text, feedback, checker) == (REFUSAL, None, [])


def test_a_reply_that_cites_an_unseen_chunk_is_refused(checker):
    text, _ = agent.finish("q", "The fee is $30 [late-fees.md#9].", {HIT["id"]: HIT}, [], False, False, [])
    assert text == REFUSAL and checker == []


def test_a_cited_reply_goes_to_the_checker_and_leaves(checker):
    draft = "The late fee is $30 [late-fees.md#1]."
    text, _ = agent.finish("q", draft, {HIT["id"]: HIT}, ["evidence"], False, False, [])
    assert text == draft and len(checker) == 1


def test_an_account_reply_with_no_citation_skips_the_checker(checker):
    draft = "Your payment PAY-0043 failed."
    text, _ = agent.finish("q", draft, {}, [], True, False, [])
    assert text == draft and checker == []
