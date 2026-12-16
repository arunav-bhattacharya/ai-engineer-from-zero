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


def test_an_approval_over_http_joins_the_trace_of_its_turn(api, monkeypatch):
    module, client, _ = api
    monkeypatch.setattr(module, "DEMO_KEY", "letmein")
    monkeypatch.setattr(module.main, "handle", lambda message, user_id: {
        "answer": "Approve it in the app.", "route": "account", "trace_id": "a" * 32, "ms": 1,
        "requests": [{"request_id": "PRQ-1", "summary": "Pay $10.00 to Metro Water"}]})
    monkeypatch.setattr(module.fakedata, "connect", lambda: None)
    monkeypatch.setattr(module.payments, "decide", lambda conn, request_id, user_id, approve: "DENIED")
    written = []
    monkeypatch.setattr(module.trace, "write", lambda **fields: written.append(fields))
    assert chat(client, "letmein").json()["trace_id"] == "a" * 32
    reply = client.post("/approve", json={"request_id": "PRQ-1", "approve": False}, headers={"X-Demo-Key": "letmein"})
    assert reply.status_code == 200 and reply.json()["status"] == "DENIED"
    assert written == [{"user_id": module.DEMO_USER, "route": "approval", "request_id": "PRQ-1", "approved": False,
                        "trace_id": "a" * 32}]


def test_the_deployed_settings_pick_hosted_models():
    """The Dockerfile's ENV must give the agent a provider and a model, or the service stops at import."""
    import os
    import re
    import subprocess
    from pathlib import Path
    root = Path(__file__).resolve().parents[1]
    env_line = next(l for l in (root / "helper/Dockerfile").read_text().splitlines() if l.startswith("ENV "))
    env = {k: v for k, v in os.environ.items() if not k.startswith(("LLM_", "HELPER_"))}
    env.update(dict(re.findall(r"(\w+)=(\S+)", env_line)))
    out = subprocess.run([sys.executable, "-c", "from helper import agent, guard; "
                          "print(agent.PROVIDER, agent.MODEL, guard.SCREEN_PROVIDER, guard.SCREEN_MODEL)"],
                         cwd=root, env=env, capture_output=True, text=True)
    assert out.returncode == 0, out.stderr
    assert out.stdout.split() == ["claude", "claude-haiku-5-5", "claude", "claude-haiku-5-5"]
