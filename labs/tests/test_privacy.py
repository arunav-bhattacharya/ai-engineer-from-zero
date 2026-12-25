# tests/test_privacy.py
"""Private values, offline mode and the cost report, with recording fakes in place of every model.
No key, no network, no index. Run from the repo root: uv run pytest tests/test_privacy.py -q
"""
import json
import socket
from types import SimpleNamespace

import anthropic
import httpx
import pytest

import llm
from helper import agent, fakedata, guard, intent, main, spend, trace

# Synthetic private values. None of them is real; the tests check that none of them leaks.
EMAIL, PHONE, CARD = "pat.lane@example.test", "415-555-0142", "4242 4242 4242 4242"
MESSAGE = f"Pay my City Power bill. Mail me at {EMAIL} or call {PHONE}. Card {CARD}."
RAW = (EMAIL, PHONE, CARD, CARD.replace(" ", ""))


def leaked(text):
    """True if any raw private value is in the text. Returns a bool, so a failure never prints the value."""
    return any(value in text for value in RAW)


def block(*_, **__):
    raise AssertionError("an external call was attempted")


def text_block(text):
    return SimpleNamespace(type="text", text=text)


def reply(*blocks, tokens=(100, 10), stop="end_turn"):
    return SimpleNamespace(content=list(blocks), stop_reason=stop,
                           usage=SimpleNamespace(input_tokens=tokens[0], output_tokens=tokens[1]))


class FakeAnthropic:
    """A recording fake of anthropic.Anthropic. It keeps every request and plays replies in order.
    An exception in the script is raised for that call, as a dropped connection would be."""
    requests, script = [], []

    def __init__(self, **_):
        self.messages = self

    def create(self, **kwargs):
        FakeAnthropic.requests.append(json.dumps(kwargs, default=str))
        item = FakeAnthropic.script.pop(0)
        if isinstance(item, Exception):
            raise item
        return item


def use_paid_claude(monkeypatch):
    """These tests play Claude replies, the learner's paid choice. The default is the local model."""
    import llm
    from helper import agent, guard
    for mod, name, value in ((agent, "PROVIDER", "claude"), (agent, "MODEL", "claude-haiku-5-5"),
                             (guard, "SCREEN_PROVIDER", "claude"), (guard, "SCREEN_MODEL", "claude-haiku-5-5"),
                             (llm, "api_key", lambda provider: "fake-test-value")):
        monkeypatch.setattr(mod, name, value)


@pytest.fixture
def sink(tmp_path, monkeypatch):
    """Every trace line goes to a temp file, with prompt capture ON, the worst case for a leak."""
    path = tmp_path / "traces.jsonl"
    monkeypatch.setattr(trace, "TRACE_FILE", str(path))
    monkeypatch.setattr(trace, "CAPTURE", True)
    db = str(tmp_path / "helper.db")
    monkeypatch.setattr(fakedata, "DB_PATH", db)
    monkeypatch.setattr(spend, "BUDGET_DB", str(tmp_path / "budget.db"))     # the app cap, in a temp file
    fakedata.build(db)
    guard._recent.clear()
    FakeAnthropic.requests, FakeAnthropic.script = [], []
    monkeypatch.setattr(anthropic, "Anthropic", FakeAnthropic)
    use_paid_claude(monkeypatch)
    return path


def lines(path):
    return [json.loads(line) for line in path.read_text().splitlines()]


def test_private_values_never_reach_models_logs_or_traces(sink, monkeypatch, capsys):
    routed = []
    monkeypatch.setattr(intent, "chat", lambda messages, **kw: routed.append(json.dumps(messages)) or "account")
    FakeAnthropic.script = [
        reply(text_block('{"injection_suspected": false}')),                                   # the screen
        reply(SimpleNamespace(type="tool_use", id="t1", name="billpay_find_bills", input={"payee": "power"}),
              stop="tool_use"),                                                                # agent step 1
        reply(text_block(f"Done. I will write to {EMAIL}.")),                                  # a reply that echoes it
    ]
    out = main.handle(MESSAGE, "u-100")
    seen = routed + FakeAnthropic.requests
    assert len(seen) == 4 and not any(leaked(r) for r in seen)    # router, screen and two agent calls: all clean
    assert not leaked(out["answer"]) and not leaked(sink.read_text()) and not leaked(capsys.readouterr().out)
    assert out["masked"] == {"cards": 1, "emails": 1, "phones": 1} and out["cards_masked"] == 1


def test_policy_and_other_paths_get_the_clean_text_too(sink, monkeypatch):
    got = []
    monkeypatch.setitem(main.PATHS, "policy", lambda message, user_id: (got.append(message), ("ok", {}))[1])
    monkeypatch.setattr(intent, "chat", lambda messages, **kw: "policy")
    main.handle(f"Can I get receipts at {EMAIL}?", "u-100")
    assert got and not leaked(got[0]) and "[EMAIL]" in got[0]


def test_an_order_number_is_not_a_card_or_a_phone():
    text, counts = guard.redact("My order 1234-5678-9012-3456 is late.")
    assert text == "My order 1234-5678-9012-3456 is late." and counts == {"cards": 0, "emails": 0, "phones": 0}


def test_the_log_sink_masks_what_a_caller_forgets(sink):
    trace.write(user_id="u-100", route="approval", note=f"user wrote {EMAIL} and {PHONE}")
    assert not leaked(sink.read_text())


def test_offline_mode_makes_zero_external_calls(sink, monkeypatch):
    monkeypatch.setattr(socket.socket, "connect", block)          # no network at all
    monkeypatch.setattr(anthropic, "Anthropic", block)
    monkeypatch.setattr(agent, "OpenAI", block)
    monkeypatch.setattr(llm, "chat", block)
    monkeypatch.setattr(intent, "chat", block)
    monkeypatch.setattr(main, "OFFLINE", True)
    monkeypatch.setattr(agent, "PROVIDER", "fake")
    monkeypatch.setattr(agent, "MODEL", "recorded")
    bill = fakedata.connect().execute("SELECT * FROM bills WHERE bill_id = 'BILL-1002'").fetchone()   # Metro Water
    pay = {"bill_id": "BILL-1002", "amount_usd": 10.0, "pay_date": bill["due_date"]}
    monkeypatch.setattr(agent, "FAKE", agent.FakeProvider([("", [("t1", "billpay_request_payment", pay)]),
                                                         ("Please approve the payment in the app.", [])]))
    routes = {m: main.handle(m, "u-100") for m in ("When does AutoPay run?", f"Pay my water bill, {EMAIL}",
                                                   "Write me a poem")}
    assert [o["route"] for o in routes.values()] == ["policy", "account", "other"]
    account = routes[f"Pay my water bill, {EMAIL}"]
    assert account["requests"] and not any(leaked(r) for r in map(json.dumps, agent.FAKE.requests))
    main.approve_step(account["requests"], "u-100", ask=lambda prompt: "y")   # the money path works offline too
    status = fakedata.connect().execute("SELECT status FROM payment_requests").fetchone()[0]
    assert status == "EXECUTED"
    root = [r for r in lines(sink) if r.get("name", "").startswith("invoke_agent")]
    assert {r["attrs"]["screen"] for r in root if r["attrs"]["route"] == "account"} == {"skipped offline"}


def test_an_approval_line_joins_the_trace_of_its_turn(sink, monkeypatch):
    monkeypatch.setattr(main, "OFFLINE", True)
    monkeypatch.setattr(agent, "PROVIDER", "fake")
    monkeypatch.setattr(agent, "MODEL", "recorded")
    bill = fakedata.connect().execute("SELECT * FROM bills WHERE bill_id = 'BILL-1002'").fetchone()   # Metro Water
    pay = {"bill_id": "BILL-1002", "amount_usd": 10.0, "pay_date": bill["due_date"]}
    monkeypatch.setattr(agent, "FAKE", agent.FakeProvider([("", [("t1", "billpay_request_payment", pay)]),
                                                         ("Please approve the payment in the app.", [])]))
    out = main.handle("Pay my water bill", "u-100")
    main.approve_step(out["requests"], "u-100", ask=lambda prompt: "n", trace_id=out["trace_id"])
    approval = next(r for r in lines(sink) if r.get("route") == "approval")
    assert out["trace_id"] and approval["trace_id"] == out["trace_id"]
    assert approval["approved"] is False


def test_the_cost_report_counts_the_screen_retries_and_every_agent_call(sink, monkeypatch):
    monkeypatch.setattr(intent, "chat", lambda messages, **kw: "account")      # the local router: free
    dropped = anthropic.APIConnectionError(request=httpx.Request("POST", "https://api.invalid/v1/messages"))
    FakeAnthropic.script = [
        dropped,                                                               # screen, attempt 1: no reply
        reply(text_block('{"injection_suspected": false}'), tokens=(200, 5)),  # screen, attempt 2
        reply(SimpleNamespace(type="tool_use", id="t1", name="billpay_find_bills", input={"payee": "power"}),
              tokens=(2500, 40), stop="tool_use"),
        reply(text_block("Your City Power bill is $235.07."), tokens=(2700, 60)),
    ]
    main.handle("What do I owe City Power?", "u-100")
    root = next(r for r in lines(sink) if r.get("name", "").startswith("invoke_agent"))["attrs"]
    assert root["calls"] == 5 and root["failed_calls"] == 1      # router, 2 screen attempts, 2 agent steps
    assert (root["tokens_in"], root["tokens_out"]) == (5400, 105)
    assert root["cost_usd"] == pytest.approx((5400 * 0.10 + 105 * 0.50) / 1_000_000)   # Haiku example prices
