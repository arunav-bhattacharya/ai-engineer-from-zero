# tests/test_chat_limit.py: an answer that the token limit cut goes into the history with a mark (no model, no key)
import pytest
from w03.chat import chat_cli


@pytest.mark.parametrize("stop, saved", [("max_tokens", "Yes, you can pay [cut at the token limit]"),
                                         ("end_turn", "Yes, you can pay")])
def test_the_history_shows_a_cut_answer(monkeypatch, stop, saved):
    sent = []

    def stream_reply(history, system, usage):
        sent.append(list(history))
        yield "Yes, you can pay"
        usage.update({"in": 10, "out": 4, "stop": stop})

    words = iter(["Can I pay later?", "Is it free?", "/quit"])
    monkeypatch.setattr(chat_cli, "stream_reply", stream_reply)
    monkeypatch.setattr("builtins.input", lambda _: next(words))
    chat_cli.main()
    assert sent[1][1] == {"role": "assistant", "content": saved}  # what the model reads in the second turn
