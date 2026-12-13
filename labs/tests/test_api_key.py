# tests/test_api_key.py
"""The demo passcode fails closed: with no HELPER_DEMO_KEY set, the API refuses every chat and approval.
No model, no index: the search index module is a stub, and main.handle is a recording fake.
Run from the repo root: uv run pytest tests/test_api_key.py -q
"""
import sys
from types import SimpleNamespace

import pytest
from fastapi.testclient import TestClient


@pytest.fixture
def api(monkeypatch):
    monkeypatch.setitem(sys.modules, "rag.retrieve", SimpleNamespace(CHUNKS=["chunk"], META={"embed_model": "stub"}))
    monkeypatch.delitem(sys.modules, "helper.api", raising=False)
    from helper import api
    handled = []
    monkeypatch.setattr(api.main, "handle", lambda message, user_id: handled.append(message) or {
        "answer": "ok", "route": "other", "trace_id": "t" * 32, "ms": 1})
    return api, TestClient(api.app), handled


def chat(client, key=None):
    headers = {"X-Demo-Key": key} if key is not None else {}
    return client.post("/chat", json={"message": "When does AutoPay run?"}, headers=headers)


def test_no_passcode_set_refuses_every_request(api, monkeypatch):
    module, client, handled = api
    monkeypatch.setattr(module, "DEMO_KEY", "")         # the secret is missing from the deploy
    assert chat(client).status_code == 503
    assert chat(client, "anything").status_code == 503
    assert client.post("/approve", json={"request_id": "PRQ-1", "approve": True}).status_code == 503
    assert handled == []                                 # no turn ran, so no model was paid for
    assert client.get("/health").status_code == 200      # the process itself is alive


def test_the_passcode_lets_in_only_the_right_key(api, monkeypatch):
    module, client, handled = api
    monkeypatch.setattr(module, "DEMO_KEY", "letmein")
    assert chat(client).status_code == 401
    assert chat(client, "wrong").status_code == 401
    assert chat(client, "letmein").status_code == 200 and handled == ["When does AutoPay run?"]
