# tests/test_serving.py: the first served bot (w10/app_lesson6.py), the proxy that cuts a stream, and the retry count.
# Every model call is faked, so the tests need no Ollama, no key and no money.
import asyncio
import json

import pytest
from fastapi.testclient import TestClient

from w10 import app_lesson6, cut_proxy, retry_count


@pytest.fixture
def client(monkeypatch):
    async def fake_tokens(question):
        for piece in ["AutoPay ", "runs ", "monthly."]:
            yield piece
    monkeypatch.setattr(app_lesson6, "tokens", fake_tokens)
    return TestClient(app_lesson6.app)


def events(client, question="When does AutoPay run?"):
    out, event = [], None
    with client.stream("POST", "/ask/stream", json={"question": question}) as r:
        assert r.status_code == 200
        for line in r.iter_lines():
            if line.startswith("event:"):
                event = line.split(":", 1)[1].strip()
            elif line.startswith("data:"):
                out.append((event, line.split(":", 1)[1].strip()))
    return out


def test_stream_is_start_tokens_done(client):
    got = events(client)
    assert [e for e, _ in got] == ["start", "token", "token", "token", "done"]
    assert len(json.loads(got[0][1])["request_id"]) == 12
    assert got[-1] == ("done", "[DONE]")


def test_failure_after_tokens_is_an_error_event_with_the_same_id(client, monkeypatch):
    async def broken(question):
        yield "AutoPay "
        raise ConnectionError("model went away")
    monkeypatch.setattr(app_lesson6, "tokens", broken)
    got = events(client)
    assert [e for e, _ in got] == ["start", "token", "error"]
    assert json.loads(got[-1][1])["request_id"] == json.loads(got[0][1])["request_id"]


def test_json_endpoint_and_its_errors(client, monkeypatch):
    r = client.post("/ask", json={"question": "When does AutoPay run?"})
    assert r.status_code == 200 and r.json()["answer"] == "AutoPay runs monthly."
    assert client.post("/ask", json={"question": ""}).status_code == 422
    assert client.post("/ask", json={"question": "x" * 2001}).status_code == 422

    async def broken(question):
        raise ConnectionError("no model")
        yield
    monkeypatch.setattr(app_lesson6, "tokens", broken)
    assert client.post("/ask", json={"question": "When does AutoPay run?"}).status_code == 502


def test_the_local_model_is_the_default():
    assert app_lesson6.PROVIDER == app_lesson6.llm.local_runtime() and app_lesson6.claude is None   # Ollama, or LM Studio when chosen


def test_cut_passes_n_data_lines_then_raises():
    async def lines():
        for i in range(10):
            yield f"data: {i}"
            yield ""

    async def run():
        got = []
        with pytest.raises(ConnectionAbortedError):
            async for piece in cut_proxy.cut(lines(), 3):
                got.append(piece)
        return got

    got = asyncio.run(run())
    assert [p for p in got if p.startswith("data:")] == ["data: 0\n", "data: 1\n", "data: 2\n"]


def test_retries_multiply():
    server = retry_count.start()
    url = f"http://127.0.0.1:{server.server_port}"
    try:
        assert retry_count.count(url, max_retries=0) == 1
        assert retry_count.count(url, max_retries=0, outer_attempts=5) == 5
        assert retry_count.count(url, max_retries=1, outer_attempts=2) == 4
    finally:
        server.shutdown()
