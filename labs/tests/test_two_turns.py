# tests/test_two_turns.py: does turn 2 send the full list? No model runs
#   uv run pytest tests/test_two_turns.py -q
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).parent.parent / "w03"))
import roles_demo  # noqa: E402


def test_turn_two_sends_the_full_list(monkeypatch):
    sent = []

    def fake_chat(messages, system=None):
        sent.append(list(messages))  # keep a copy of what goes to the model
        return "Thank you, Sam."

    monkeypatch.setattr(roles_demo, "chat", fake_chat)
    monkeypatch.setattr(roles_demo, "history", [])
    roles_demo.ask("My name is Sam.")
    roles_demo.ask("What is my name?")

    assert [m["role"] for m in sent[1]] == ["user", "assistant", "user"]
    assert "Sam" in sent[1][0]["content"]
