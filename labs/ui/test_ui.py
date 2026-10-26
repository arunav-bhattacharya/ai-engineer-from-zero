# ui/test_ui.py: test the chat page with no server and no model. Run: uv run pytest ui -q
import contextlib
import json

import httpx
from streamlit.testing.v1 import AppTest

EVENTS = [("start", {"request_id": "t1", "trace_id": "t1", "thread_id": "th1"}),
          ("status", {"text": "Searching the help docs"}),
          ("sources", [{"n": 1, "title": "autopay.md > When AutoPay runs", "text": "AutoPay runs 2 days before."}]),
          ("token", "AutoPay runs 2 days "), ("token", "before the due date [1]."),
          ("done", {"refused": False, "cited": [1], "best_score": 0.8, "weak": False})]


def fake_stream(events):
    """Stand in for httpx.stream: replay canned SSE lines."""
    @contextlib.contextmanager
    def stream(method, url, **kwargs):
        lines = [x for ev, data in events for x in (f"event: {ev}", f"data: {json.dumps(data)}", "")]
        yield type("R", (), {"raise_for_status": lambda self: None, "iter_lines": lambda self: iter(lines)})()
    return stream


POSTS = []


def ask(monkeypatch, events, question="When does AutoPay run?"):
    monkeypatch.setattr(httpx, "stream", fake_stream(events))
    monkeypatch.setattr(httpx, "post", lambda url, json, **kw: POSTS.append((url, json)) or httpx.Response(
        200, request=httpx.Request("POST", url)))
    at = AppTest.from_file("app.py", default_timeout=15).run()
    at.chat_input[0].set_value(question).run()
    return at


def test_streams_answer_and_numbered_source(monkeypatch):
    at = ask(monkeypatch, EVENTS)
    assert "2 days before the due date [1]" in at.chat_message[1].markdown[0].value
    assert at.expander[0].label == "[1] autopay.md > When AutoPay runs"
    assert len(at.get("feedback")) == 1            # thumbs appear once the answer is done


def test_error_keeps_partial_text_and_shows_request_id(monkeypatch):
    broken = EVENTS[:4] + [("error", {"message": "The answer stopped early. Please retry.", "request_id": "t1"})]
    at = ask(monkeypatch, broken)
    assert "AutoPay runs 2 days" in at.chat_message[1].markdown[0].value
    assert "request t1" in at.error[0].value
    assert len(at.get("feedback")) == 0


def test_refusal_is_shown_as_a_refusal(monkeypatch):
    refused = EVENTS[:2] + [("sources", []), ("token", "I don't know based on the Acme BillPay docs."),
                            ("done", {"refused": True, "cited": [], "best_score": 0.1, "weak": False})]
    at = ask(monkeypatch, refused, "What is the interest rate on my card?")
    assert "do not cover this" in at.info[0].value


def test_regenerate_logs_an_event_and_asks_again(monkeypatch):
    at = ask(monkeypatch, EVENTS)
    at.button(key="re-t1").click().run()
    assert POSTS[-1][1] == {"thread_id": at.session_state.thread_id, "trace_id": "t1", "event": "regenerate"}
    assert len(at.session_state.turns) == 2


def test_thumbs_down_is_sent_with_the_trace_id(monkeypatch):
    at = ask(monkeypatch, EVENTS)
    at.get("feedback")[0].set_value(0).run()
    assert POSTS[-1][1]["trace_id"] == "t1" and POSTS[-1][1]["score"] == 0
