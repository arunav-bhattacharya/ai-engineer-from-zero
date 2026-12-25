# tests/test_memory_store.py
"""The memory exercise: memory/store.py, memory/cases.py and evals/memory_cases.jsonl.
The reference holds all 12 cases. The starter fails the deletion cases, for the reason the exercise teaches.
Each control is removed once below, to show that a case catches it. No key, no network.
Run from the repo root: uv run pytest tests/test_memory_store.py -q
"""
import socket

import pytest

from memory import cases, store
from w08 import memory_starter

CASES = cases.load()
BY_ID = {c["id"]: c for c in CASES}


@pytest.fixture(autouse=True)
def no_network(monkeypatch):
    def refuse(*_, **__):
        raise AssertionError("a memory case tried to use the network")
    monkeypatch.setattr(socket.socket, "connect", refuse)


def fresh():
    clock = cases.Clock()
    return store.MemoryStore(":memory:", clock=clock), clock


@pytest.mark.parametrize("case", CASES, ids=[c["id"] for c in CASES])
def test_the_reference_holds_every_case(case):
    problems, _ = cases.run_case(case)
    assert problems == []


def test_twelve_cases_two_per_area():
    assert len(CASES) == 12
    assert {a: sum(c["area"] == a for c in CASES) for a in cases.AREAS} == dict.fromkeys(cases.AREAS, 2)
    assert cases.coverage(CASES) == []


def test_the_starter_fails_only_the_deletion_cases():
    failed = {c["id"]: cases.run_case(c, memory_starter.Store)[0] for c in CASES}
    failed = {k: v for k, v in failed.items() if v}
    assert set(failed) == {"delete-summary", "delete-cache", "isolation-forget-all"}
    assert "'Maria Ortiz' came back in the context, store" in failed["delete-summary"][0]
    assert any("last reply" in p for p in failed["delete-cache"])
    assert "u-100 summaries rows 1, want 0" in failed["isolation-forget-all"]


def test_forget_rebuilds_the_summary_and_keeps_the_rest():
    s, _ = fresh()
    for line in BY_ID["delete-summary"]["steps"][0]["say"]:
        s.say("u-100", line)
    s.fold("u-100")
    assert "Maria Ortiz" in s.summary("u-100")
    assert s.forget("u-100", "landlord") == "forgotten"
    assert "Maria Ortiz" not in s.summary("u-100")
    assert "I pay rent through the app." in s.summary("u-100")


def test_the_tombstone_holds_a_hash_never_the_value():
    s, _ = fresh()
    s.remember("u-100", "landlord", "Maria Ortiz")
    s.forget("u-100", "landlord")
    rows = s.db.execute("SELECT * FROM forgotten").fetchall()
    assert len(rows) == 1 and "Maria Ortiz" not in repr(rows)


def test_the_user_can_tell_it_again():
    s, _ = fresh()
    s.remember("u-100", "landlord", "Maria Ortiz")
    s.forget("u-100", "landlord")
    assert s.remember("u-100", "landlord", "Maria Ortiz", "chat") == "refused: the user asked to forget this"
    assert s.remember("u-100", "landlord", "Maria Ortiz") == "saved"     # an explicit request from the user
    assert s.rows("u-100")["forgotten"] == 0


@pytest.mark.parametrize("budget", [30, 60, 120, 250, 400])
def test_the_context_fits_every_budget_with_whole_messages(budget):
    problems, facts = cases.run_case({**BY_ID["tokens-budget"], "expect": {"budget": budget, "whole": True}})
    assert problems == [] and facts["tokens"]["u-100"] <= budget


def test_the_cache_key_holds_the_user():
    s, _ = fresh()
    s.remember("u-100", "pay day", "the 1st")
    s.remember("u-101", "pay day", "the 15th")
    assert "the 1st" in s.answer("u-100", "When is my pay day?")
    assert "the 15th" in s.answer("u-101", "When is my pay day?")


class NoCacheClear(store.MemoryStore):
    def forget(self, user_id, key):                       # clears everything except the answer cache
        cached = self.db.execute("SELECT * FROM answers").fetchall()
        out = super().forget(user_id, key)
        with self.db:
            self.db.executemany("INSERT OR REPLACE INTO answers VALUES (?, ?, ?, ?)", cached)
        return out


class NoRebuild(store.MemoryStore):
    def rebuild_summary(self, user_id):                   # the summary is never rebuilt
        if self.summary(user_id):
            return self.summary(user_id)
        return super().rebuild_summary(user_id)


class NoScrub(store.MemoryStore):
    def forget(self, user_id, key):                       # keeps the raw chat as it was
        chat = self.db.execute("SELECT id, content FROM messages").fetchall()
        out = super().forget(user_id, key)
        with self.db:
            self.db.executemany("UPDATE messages SET content = ? WHERE id = ?", [(c, i) for i, c in chat])
        self.rebuild_summary(user_id)
        return out


class NoTombstone(store.MemoryStore):
    def is_forgotten(self, user_id, key, value):
        return False


class NoRank(store.MemoryStore):
    def remember(self, user_id, key, value, source="user"):
        return super().remember(user_id, key, value, "user" if source in store.RANK else source)


class NoExpiry(store.MemoryStore):
    def recall(self, user_id):
        return dict(self.db.execute("SELECT key, value FROM facts WHERE user_id = ? ORDER BY key", (user_id,)))

    def purge(self):
        return 0


@pytest.mark.parametrize("broken, case_id", [
    (NoCacheClear, "delete-cache"),
    (NoRebuild, "delete-summary"),
    (NoScrub, "delete-summary"),
    (NoTombstone, "delete-cache"),
    (NoRank, "conflict-support-note"),
    (NoExpiry, "expiry-old-fact"),
])
def test_each_control_has_a_case_that_catches_it(broken, case_id):
    failed = [c["id"] for c in CASES if cases.run_case(c, broken)[0]]
    assert case_id in failed


def test_no_document_source_and_no_sensitive_value(monkeypatch):
    monkeypatch.setattr(store, "RANK", {**store.RANK, "document": 0})
    assert cases.run_case(BY_ID["conflict-document"])[0] != []
    s, _ = fresh()
    assert s.remember("u-100", "card", "4242 4242 4242 4242") == "refused: looks sensitive"


def test_a_missing_area_is_reported():
    assert "no case for tokens" in cases.coverage([c for c in CASES if c["area"] != "tokens"])


def test_cli_exit_codes(capsys):
    assert cases.main_cli([]) == 0
    assert "12/12 cases held, 6/6 areas covered" in capsys.readouterr().out
    assert cases.main_cli(["--store", "w08.memory_starter"]) == 1
    assert "9/12 cases held" in capsys.readouterr().out
