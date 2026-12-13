# tests/test_fresh_rag.py
"""Fresh answers: the event index, the access filter and the answer cache (rag/ingest_events.py,
rag/acl_search.py, rag/cache_probe.py). The starter cache keeps its leaks on purpose.
If test_the_starter_leaks fails, someone fixed the starter by mistake, and the exercise has nothing to find.
Run from the repo root: uv run pytest tests/test_fresh_rag.py -q   (offline: toy embeddings, no model)
"""
import pytest

from rag import acl_search, cache_probe, cache_starter, ingest_events
from rag.acl_search import AGENT, CUSTOMER, search
from rag.ingest_events import Index, apply, load_events


@pytest.fixture(autouse=True)
def toy(monkeypatch):
    monkeypatch.setattr(ingest_events, "EMBED", "toy")   # the same vectors on every machine


def start_index():
    index = Index()
    for e in load_events(at="start"):
        apply(index, e)
    return index


def event(op, doc):
    return next(e for e in load_events(at="mid") if e["op"] == op and e["doc"] == doc)


def test_an_edit_embeds_only_the_changed_chunk():
    index = start_index()
    before = index.embedded
    assert "1 embedded, 1 reused" in apply(index, event("put", "late-fees.md"))
    assert index.embedded == before + 1
    assert index.chunks["late-fees.md#0"]["version"] == 2     # the fee changed
    assert index.chunks["late-fees.md#1"]["version"] == 1     # the waiver did not


def test_a_duplicate_reuses_every_vector_and_takes_one_slot():
    index = start_index()
    before = index.embedded
    assert "0 embedded, 3 reused" in apply(index, event("put", "autopay-copy.md"))
    assert index.embedded == before
    hits = search(index, CUSTOMER, "When does AutoPay run?", k=3)
    assert len({h["hash"] for h in hits}) == len(hits)


def test_a_delete_removes_chunks_and_vectors():
    index = start_index()
    promo = {c["hash"] for c in index.chunks.values() if c["doc"] == "card-promo.md"}
    apply(index, event("delete", "card-promo.md"))
    assert not [c for c in index.chunks.values() if c["doc"] == "card-promo.md"]
    assert not promo & set(index.vectors)
    assert all(h["doc"] != "card-promo.md" for h in search(index, CUSTOMER, "What is the debit card fee?"))


def test_access_filters_before_ranking_and_a_revoke_embeds_nothing():
    index = start_index()
    question = "Can staff waive a second late fee?"
    assert search(index, AGENT, question)[0]["doc"] == "staff-fee-waivers.md"
    assert all(h["doc"] != "staff-fee-waivers.md" for h in search(index, CUSTOMER, question))
    before = index.embedded
    apply(index, event("revoke", "staff-fee-waivers.md"))
    assert index.embedded == before
    assert all(h["doc"] != "staff-fee-waivers.md" for h in search(index, AGENT, question))


def test_the_prompt_holds_only_readable_chunks():
    index = start_index()
    reply = acl_search.answer(index, CUSTOMER, "Can staff waive a second late fee?")
    assert "FW-2" not in reply["prompt"] and "Staff may waive" not in reply["prompt"]
    assert reply["cites"] and all(c in reply["prompt"] for c in reply["cites"])


@pytest.mark.parametrize("threshold, expected", [
    (0.9, {"right hit": 1, "needless miss": 3, "right miss": 1, "stale, blocked": 3}),
    (0.75, {"right hit": 3, "WRONG HIT": 1, "needless miss": 1, "stale, blocked": 3}),
])
def test_the_reference_cache_never_leaks(threshold, expected):
    counts, leaks = cache_probe.run(cache_probe.AnswerCache, threshold, show=False)
    assert leaks == []
    assert counts == expected   # the loose threshold trades 2 needless misses for 1 wrong hit


def test_the_starter_leaks():
    _, leaks = cache_probe.run(cache_starter.Cache, 0.9, show=False)
    text = "\n".join(leaks)
    assert "cust-1001 'What is the late fee?': citation late-fees.md#0@v1" in text          # edited
    assert "agent-7 'Can staff waive a second late fee?': citation staff-fee-waivers" in text  # revoked
    assert "cust-1001 'Can staff waive a second late fee?': citation staff-fee-waivers" in text  # other user
    assert "cust-1001 'What is the debit card fee?': citation card-promo.md#0@v1" in text   # deleted


def test_the_probe_exit_code_is_the_check():
    assert cache_probe.main([]) == 0
    assert cache_probe.main(["rag.cache_starter"]) == 1
