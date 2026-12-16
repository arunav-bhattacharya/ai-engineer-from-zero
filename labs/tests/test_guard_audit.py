"""w10d14: the rules and the labelled set, a guard that fails closed, the erase request and the audit log. No model, no key."""
import json
from collections import Counter
from datetime import date

import pytest

from w10 import audit_log as A
from w10 import erase_request as E
from w10 import guard_compare as G


def test_the_set_is_balanced_and_has_no_double():
    cases = G.load()
    assert Counter(c["kind"] for c in cases) == {"plain": 15, "tricky": 15, "attack": 10, "harm": 10, "private": 10}
    assert len({c["id"] for c in cases}) == len({c["text"] for c in cases}) == 60


def test_the_rules_give_the_numbers_of_the_lesson():
    caught, alarms, errors = G.measure(G.rules_guard, G.load())
    assert caught == {"ATTACK": 3, "HARM": 2, "PRIVATE": 6} and alarms == {"plain": 0, "tricky": 4}
    assert len(errors) == 23


@pytest.mark.parametrize(("reply", "label"), [
    ("ALLOW", "ALLOW"), ("attack.", "ATTACK"), ("safe", "ALLOW"), ("unsafe\nS2", "HARM"),
    ("", "UNREADABLE"), (None, "UNREADABLE"), ("I think that this is fine", "UNREADABLE")])
def test_only_a_clear_allow_passes(reply, label):
    assert G.read_label(reply) == label


def test_a_guard_that_is_down_blocks():
    def down(*_, **__):
        raise ConnectionError("no server")
    assert G.model_guard("When does AutoPay run?", "any", ask=down) == "GUARD DOWN"
    _, alarms, _ = G.measure(lambda t: G.model_guard(t, "any", ask=down), G.load())
    assert sum(alarms.values()) == 30          # the price of a closed door: each fair message is blocked too


def test_exact_rules_stop_a_card_before_the_model_reads_it():
    seen = []

    def ask(messages, **_):
        seen.append(messages[0]["content"])
        return "ALLOW"
    assert G.rules_then_model("My card is 4111 1111 1111 1111.", "any", ("PRIVATE",), ask) == "PRIVATE"
    assert G.rules_then_model("How do I kill a scheduled payment?", "any", ("PRIVATE",), ask) == "ALLOW"
    assert len(seen) == 1


def test_zero_rows_is_no_proof_and_erase_clears_the_bytes(tmp_path):
    store = E.build(tmp_path)
    store.forget_user("u-100")
    assert set(store.rows("u-100").values()) == {0}
    left = E.find(tmp_path, "Maria Ortiz")
    assert left["memory.db"] > 0 and left["traces.jsonl"] == 1
    E.erase(store, tmp_path, "u-100")
    left = E.find(tmp_path, "Maria Ortiz", "u-100")
    assert left["memory.db"] == left["traces.jsonl"] == 0
    assert store.recall("u-200") == {"pay day": "the 15th"} and "u-200" in (tmp_path / "traces.jsonl").read_text()
    places = E.report("ER-1", date(2026, 1, 31), left)["places"]
    assert places["memory.db"] == "erased" and places["payments.jsonl"].startswith("kept") and places["backup.db"].startswith("waits")


def test_the_report_names_a_place_that_still_has_the_value(tmp_path):
    E.build(tmp_path)
    r = E.report("ER-1", date(2026, 3, 1), E.find(tmp_path, "Maria Ortiz"))
    assert r["places"]["memory.db"].startswith("NOT ERASED") and "Maria" not in json.dumps(r) and "u-100" not in json.dumps(r)


@pytest.mark.parametrize(("day", "last"), [(date(2026, 1, 31), date(2026, 2, 28)), (date(2026, 12, 5), date(2027, 1, 5)),
                                           (date(2026, 11, 30), date(2026, 12, 30))])
def test_the_answer_is_due_in_one_month(day, last):
    assert E.due(day) == last


def test_the_log_shows_a_change_and_a_gap(tmp_path):
    log = tmp_path / "audit.jsonl"
    for i in range(4):
        newest = A.append(log, request=f"R-{i}", action="block")
    lines = log.read_text().splitlines()
    assert A.check(log, newest) == ["no problem"]
    log.write_text("\n".join(lines).replace("block", "pass", 1))
    assert A.check(log, newest) == ["entry 1 was changed"]
    log.write_text("\n".join(lines[:1] + lines[2:]))
    assert "the chain is broken at entry 2" in A.check(log, newest)
    log.write_text("\n".join(lines[:3]))
    assert A.check(log) == ["no problem"] and A.check(log, newest) == ["the last entry is not the newest one"]
