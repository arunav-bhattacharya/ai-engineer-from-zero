# tests/test_chat_loop.py: the loop of w03/chat/chat_cli.py with a fake stream (no model, no key)
import llm
from w03.chat import chat_cli
from w03.chat.providers import StreamBroke


def fake(monkeypatch, *plans):
    """Each plan is one call of stream_reply: the pieces to yield, then an optional error to raise."""
    calls = []

    def stream_reply(history, system, usage):
        pieces, error = plans[len(calls)]
        calls.append(list(history))
        yield from pieces
        if error:
            raise error
        usage.update({"in": 10, "out": 2})

    monkeypatch.setattr(chat_cli, "stream_reply", stream_reply)
    return calls


def test_a_break_before_the_first_text_gets_one_retry(monkeypatch):
    calls = fake(monkeypatch, ([], StreamBroke("overloaded")), (["Full ", "reply."], None))
    reply, usage, status = chat_cli.get_reply([{"role": "user", "content": "hello"}])
    assert (reply, status, len(calls)) == ("Full reply.", "ok", 2)
    assert usage["in"] == 10


def test_a_break_after_text_gets_no_retry(monkeypatch):
    calls = fake(monkeypatch, (["Half a "], StreamBroke("overloaded")))
    reply, _, status = chat_cli.get_reply([{"role": "user", "content": "hello"}])
    assert (reply, status, len(calls)) == ("Half a ", "broken", 1)


def test_two_breaks_before_text_stop_the_turn(monkeypatch):
    calls = fake(monkeypatch, ([], StreamBroke("overloaded")), ([], StreamBroke("overloaded")))
    assert chat_cli.get_reply([])[2] == "broken"
    assert len(calls) == 2


def test_another_error_gets_no_retry(monkeypatch):
    calls = fake(monkeypatch, ([], RuntimeError("wrong model")))
    assert chat_cli.get_reply([])[::2] == ("", "error")
    assert len(calls) == 1


def test_trim_drops_a_question_with_its_answer(monkeypatch):
    monkeypatch.setattr(chat_cli, "MAX_MESSAGES", 4)
    history = [{"role": role, "content": str(n)} for n in range(3) for role in ("user", "assistant")]
    chat_cli.trim(history)
    assert [m["role"] for m in history] == ["user", "assistant", "user", "assistant"]
    assert history[0]["content"] == "1"  # the oldest pair is gone


def test_turn_cost_uses_the_prices_of_the_provider(monkeypatch):
    usage = {"in": 1_000, "out": 1_000, "write": 0, "read": 10_000}
    monkeypatch.setattr(llm, "PROVIDER", "claude")
    assert abs(chat_cli.turn_cost(usage) - 0.0007) < 1e-12
    monkeypatch.setattr(llm, "PROVIDER", "ollama")
    assert chat_cli.turn_cost(usage) == 0
