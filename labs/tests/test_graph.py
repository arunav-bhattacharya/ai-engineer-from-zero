# tests/test_graph.py
"""The graph lesson: the facts, the extraction check, the code graph, and the walk in Postgres.
The tests with a database use their own schema, graph_test, and drop it at the end. With no Postgres they are skipped.
No model and no key. Run from the repo root: uv run pytest tests/test_graph.py -q
"""
import ast

import psycopg
import pytest

from rag import graph_extract, graph_facts, graph_search, graph_store, ingest_events
from w06 import code_graph, hub_cost, two_hop_answers


@pytest.fixture
def conn(monkeypatch):
    monkeypatch.setattr(ingest_events, "EMBED", "toy")
    try:
        psycopg.connect(graph_store.DSN, connect_timeout=2).close()
    except psycopg.OperationalError:
        pytest.skip("no Postgres: run make up")
    monkeypatch.setattr(graph_store, "SCHEMA", graph_store.SCHEMA.replace("graph_lab", "graph_test"))
    with graph_store.connect() as c:
        graph_search.load(c)
        yield c
        c.execute("DROP SCHEMA graph_test CASCADE")


def test_no_note_names_a_payee_and_its_bank():
    rows = graph_facts.notes()
    assert len(rows) == 106
    assert not [t for _, t, _ in rows if any(p["name"] in t for p in graph_facts.PAYEES) and any(b in t for b in graph_facts.BANKS)]
    assert {n["network"] for n in graph_facts.PAYEES} == set(graph_facts.NETWORKS)


def test_the_check_refuses_a_link_that_the_note_does_not_hold():
    note = "Payments to Metro Water go through RiverPay."
    good = '[{"src": "Metro Water", "rel": "PAID_THROUGH", "dst": "RiverPay"}]'
    assert graph_extract.parse(good, note) == ([("Metro Water", "PAID_THROUGH", "RiverPay")], 0)
    assert graph_extract.parse(good.replace("RiverPay", "Harbor Bank"), note) == ([], 1)
    assert graph_extract.parse(good.replace("PAID_THROUGH", "OWNS"), note) == ([], 1)
    assert graph_extract.parse("no links here", note) == ([], 1)


def test_a_known_name_repairs_or_refuses_a_link():
    assert graph_extract.to_known(("Payments to Metro Water", "PAID_THROUGH", "RiverPay")) == ("Metro Water", "PAID_THROUGH", "RiverPay")
    assert graph_extract.to_known(("Metro Aqua", "PAID_THROUGH", "RiverPay")) is None


def test_the_grade_needs_exactly_the_right_bank():
    assert two_hop_answers.grade("Harbor Bank.", {"Harbor Bank"}) == "right"
    assert two_hop_answers.grade("Harbor Bank or Cedar Bank", {"Harbor Bank"}) == "wrong bank"
    assert two_hop_answers.grade("not known", {"Harbor Bank"}) == "not known"


def test_code_graph_tags_each_link():
    trees = {"a": ast.parse("def load(): pass\nclass Box:\n    def seal(self): pass\n"),
             "b": ast.parse("from a import load\ndef run(box):\n    load()\n    box.seal()\n"),
             "c": ast.parse("import b\ndef main():\n    b.run(1)\n")}
    owners = code_graph.methods(trees)
    links = {link for m, t in trees.items() for link in code_graph.read(m, t, owners)}
    assert links == {("b.run", "a.load", "EXTRACTED"), ("b.run", "a.Box.seal", "INFERRED"), ("c.main", "b.run", "EXTRACTED")}
    assert code_graph.callers(links, "a.load", 3) == {"b.run": 1, "c.main": 2}


def test_the_graph_finds_every_answer_that_needs_two_links(conn):
    for kind, q, answer in graph_facts.questions():
        if kind != "two hops, no name":
            assert graph_search.complete(graph_search.graph_notes(conn, q), kind, q, answer), q


def test_the_walk_keeps_the_path_and_stops_at_the_limit(conn):
    start = graph_store.named_in(conn, "payments to metro water")
    assert [r[3] for r in graph_store.walk(conn, start, hops=1)] == [["Metro Water"], ["Metro Water", "RiverPay"]]
    assert graph_store.walk(conn, start, hops=2)[-1][0] == "Harbor Bank"
    graph_store.add_link(conn, "Harbor Bank", "SETTLES_AT", "Metro Water", 1)       # a circle
    assert len(graph_store.walk(conn, start, hops=9)) == 3


def test_a_changed_fact_closes_the_old_link(conn):
    start = graph_store.named_in(conn, "Metro Water")
    graph_store.replace_link(conn, "Metro Water", "PAID_THROUGH", "TrustWire", 1, "2026-11-15")
    assert graph_store.walk(conn, start, 1, day="2026-12-01")[-1][0] == "TrustWire"
    assert graph_store.walk(conn, start, 1, day="2026-10-01")[-1][0] == "RiverPay"


def test_a_link_needs_its_note(conn):
    with pytest.raises(psycopg.errors.ForeignKeyViolation):
        graph_store.add_link(conn, "Metro Water", "PAID_THROUGH", "QuickRail", 9999)


def test_one_hub_makes_the_walk_grow(conn):
    paths = []
    for hub, fan in ((False, None), (True, None), (True, 10)):
        hub_cost.build(conn, hub)
        paths.append(conn.execute(hub_cost.WALK, {"hops": 3, "fan": fan}).fetchone()[0])
    assert paths == [35, 14030, 117]
