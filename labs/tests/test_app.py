# tests/test_app.py: test w10/app.py with every model call faked, so CI needs no key, no index and no money.
# Run from the repo root: uv run pytest tests -q
import json

import pytest
from fastapi.testclient import TestClient

import llm
from w10 import app

SOURCE = {"source": "autopay.md", "heading": "When AutoPay runs", "text": "AutoPay runs 2 days before the due date."}


@pytest.fixture
def client(monkeypatch, tmp_path):
    monkeypatch.setattr(app, "LOG_DIR", tmp_path)     # traces.jsonl and feedback.jsonl go to a temp folder
    monkeypatch.setattr(app, "search", lambda q, history: (q, [SOURCE], 0.8))

    async def fake_tokens(messages):
        for piece in ["AutoPay runs 2 days ", "before the due date [1]."]:
            yield piece
    monkeypatch.setattr(app, "tokens", fake_tokens)
    return TestClient(app.app)


def events(client, question="When does AutoPay run?"):
    out, event = [], None
    with client.stream("POST", "/ask/stream", json={"question": question}) as r:
        for line in r.iter_lines():
            if line.startswith("event:"):
                event = line.split(":", 1)[1].strip()
            elif line.startswith("data:"):
                out.append((event, json.loads(line.split(":", 1)[1])))
    return out


def test_stream_sends_sources_then_tokens_then_done(client):
    got = events(client)
    assert [e for e, _ in got] == ["start", "status", "sources", "status", "token", "token", "done"]
    assert got[-1][1]["cited"] == [1] and got[-1][1]["refused"] is False


def test_model_failure_becomes_an_error_event(client, monkeypatch):
    async def broken(messages):
        yield "AutoPay "
        raise RuntimeError("overloaded")
    monkeypatch.setattr(app, "tokens", broken)
    got = events(client)
    assert got[-1][0] == "error" and "done" not in [e for e, _ in got]


def test_no_sources_means_a_refusal_without_a_model_call(client, monkeypatch):
    monkeypatch.setattr(app, "search", lambda q, history: (q, [], 0.1))
    got = events(client, "Who won the World Cup?")
    assert got[-1] == ("done", {"refused": True, "cited": [], "best_score": 0.1, "weak": False})


def test_feedback_is_logged_with_the_trace_id(client, tmp_path):
    trace_id = events(client)[0][1]["trace_id"]
    assert client.post("/feedback", json={"trace_id": trace_id, "score": 0}).status_code == 200
    line = json.loads((tmp_path / "feedback.jsonl").read_text())
    assert line["trace_id"] == trace_id and line["score"] == 0


def test_empty_question_is_a_422(client):
    assert client.post("/ask", json={"question": ""}).status_code == 422


def test_rewrite_that_drops_the_new_topic_is_not_used():
    old_topic = "When does AutoPay run if the scheduled date is a weekend or holiday?"
    assert app.keeps_words("and on weekends?", old_topic)                       # a real follow-up keeps its word
    assert not app.keeps_words("Who won the 1998 football World Cup?", old_topic)
    assert not app.keeps_words("How much is the late fee?", "When does the late fee apply?")


def test_a_rewritten_question_is_shown_as_a_status_and_logged(client, monkeypatch, tmp_path):
    monkeypatch.setattr(app, "search", lambda q, history: ("What happens to AutoPay on weekends?", [SOURCE], 0.8))
    got = events(client, "and on weekends?")
    assert ("status", {"text": "Searched for: What happens to AutoPay on weekends?"}) in got
    span = json.loads((tmp_path / "traces.jsonl").read_text().splitlines()[-1])
    assert span["attributes"]["search_query"] == "What happens to AutoPay on weekends?"


def test_ollama_model_comes_from_llm_py():
    # the local runtime of this run: Ollama by default, LM Studio with LLM_PROVIDER=lmstudio
    assert app.PROVIDER == llm.local_runtime() and app.MODEL == llm.MODELS[app.PROVIDER] and app.claude is None
    assert app.MODEL == "qwen3.5:4b" or app.PROVIDER == "lmstudio"
