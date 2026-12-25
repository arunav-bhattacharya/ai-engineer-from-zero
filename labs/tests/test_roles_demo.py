# tests/test_roles_demo.py: the chat list of the roles lesson. A fake chat() answers, so no model runs.
import pytest

from w03 import roles_demo


@pytest.fixture(autouse=True)
def empty_list():
    roles_demo.history.clear()
    yield
    roles_demo.history.clear()


def test_a_turn_adds_the_question_and_the_reply(monkeypatch):
    seen = []
    monkeypatch.setattr(roles_demo, "chat", lambda messages, system=None: seen.append(list(messages)) or "Hello, Sam.")
    roles_demo.ask("My name is Sam.")
    roles_demo.ask("What is my name?")
    assert [m["role"] for m in roles_demo.history] == ["user", "assistant", "user", "assistant"]
    assert len(seen[0]) == 1 and len(seen[1]) == 3  # turn 2 sent the full list


def test_a_failed_call_removes_the_question(monkeypatch):
    def broken(messages, system=None):
        raise RuntimeError("no connection")

    monkeypatch.setattr(roles_demo, "chat", broken)
    with pytest.raises(RuntimeError):
        roles_demo.ask("My name is Sam.")
    assert roles_demo.history == []
