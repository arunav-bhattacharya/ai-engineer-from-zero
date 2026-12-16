# tests/test_mas.py
"""mas/: the coordinator on the local model, the guards, the approval stop across a restart, and the call count of help.
False models and false tools: no Ollama, no key, and w08/billpay.db is not touched.
"""
from types import SimpleNamespace as NS

import pytest
from langgraph.checkpoint.memory import InMemorySaver
from langgraph.checkpoint.sqlite import SqliteSaver
from langgraph.types import Command
from pydantic import ValidationError

import llm
import mas.agents as A
import mas.coordinator as C
import mas.graph as G
import mas.team_check as check
from mas.state import new_turn

PAY = {"bill_id": "BILL-1001", "amount_usd": 84.2, "pay_date": "2027-01-04"}


def config(thread="t"):
    return {"configurable": {"thread_id": thread, "user_id": "u-100"}, "recursion_limit": 40}


class FakeOpenAI:
    """Ollama's OpenAI-style API: chat.completions.parse returns the Route in order."""
    def __init__(self, *routes):
        self.routes, self.sent = list(routes), []
        self.chat = NS(completions=NS(parse=self.parse))

    def parse(self, **kw):
        self.sent.append(kw)
        r = self.routes.pop(0)
        if isinstance(r, Exception):
            raise r
        return NS(choices=[NS(message=NS(parsed=r))], usage=NS(prompt_tokens=200, completion_tokens=20))


def test_decide_holds_the_local_reply_to_the_schema(monkeypatch):
    fake = FakeOpenAI(C.Route(next="help", task="Find the late fee."))
    monkeypatch.setattr(llm, "PROVIDER", "ollama")
    monkeypatch.setattr(llm, "_client", lambda provider: fake)
    route, usage = C.decide({"question": "How much is the late fee?", "notes": [], "history": []})
    assert route.next == "help" and usage == {"input_tokens": 200, "output_tokens": 20, "calls": 1}
    sent = fake.sent[0]
    assert sent["response_format"] is C.Route and sent["reasoning_effort"] == "none"   # schema on, thinking off
    assert sent["messages"][0] == {"role": "system", "content": C.SYSTEM}


def test_a_reply_that_does_not_fit_fails_closed(monkeypatch):
    try:
        C.Route.model_validate_json('next "help" with task')
    except ValidationError as e:
        bad = e
    monkeypatch.setattr(llm, "PROVIDER", "ollama")
    fake = FakeOpenAI(bad, bad)
    monkeypatch.setattr(llm, "_client", lambda provider: fake)
    state = {**new_turn("hi"), "history": []}
    out = C.coordinator(state)
    assert out.goto == "__end__" and out.update["trace"][-1]["reason"] == "bad_route"
    assert out.update["model_calls"] == 2 and out.update["trace"][0]["error"] == "ValidationError"   # 2 tries


def test_one_more_try_after_a_bad_reply(monkeypatch):
    try:
        C.Route.model_validate_json("{")
    except ValidationError as e:
        bad = e
    monkeypatch.setattr(llm, "PROVIDER", "ollama")
    fake = FakeOpenAI(bad, C.Route(next="finish", answer="Hi."))
    monkeypatch.setattr(llm, "_client", lambda provider: fake)
    route, usage = C.decide({"question": "hi", "notes": [], "history": []})
    assert route.answer == "Hi." and usage["calls"] == 2 and usage["input_tokens"] == 200


def worker(name, note):
    def node(state):
        return Command(goto="coordinator", update={"notes": A.report(state, name, note)})
    return node


def test_the_visit_guard_stops_ping_pong(monkeypatch):
    monkeypatch.setattr(C, "decide", lambda s: (C.Route(next="billing", task="Find the gas bill."),
                                                {"input_tokens": 1, "output_tokens": 1}))
    monkeypatch.setattr(G, "billing", worker("billing", "No gas bill."))
    s = G.build_mas(InMemorySaver()).invoke(new_turn("Pay my gas bill"), config())
    assert [e["to"] for e in s["trace"] if e["kind"] == "route"] == ["billing", "billing"]   # MAX_VISITS = 2
    assert s["trace"][-1]["reason"] == "repeat" and s["answer"].startswith("Sorry, I could not finish this.")
    assert s["model_calls"] == 3


def test_the_hop_budget_ends_the_run(monkeypatch):
    nxt = iter(["help", "billing", "help", "billing", "help"])
    monkeypatch.setattr(C, "MAX_VISITS", 9)
    monkeypatch.setattr(C, "decide", lambda s: (C.Route(next=next(nxt), task="t"), {"input_tokens": 1, "output_tokens": 1}))
    monkeypatch.setattr(G, "billing", worker("billing", "b"))
    monkeypatch.setattr(G, "help_agent", worker("help", "h"))
    s = G.build_mas(InMemorySaver()).invoke(new_turn("loop"), config())
    assert s["hops"] == 4 and s["trace"][-1]["reason"] == "budget"   # MAX_HOPS = 4


class FakeClaude:
    """The Messages API of llm.claude_client(): tool_use, then text."""
    def __init__(self, *replies):
        self.replies, self.calls = list(replies), []
        self.messages = NS(create=self.create)

    def create(self, **kw):
        self.calls.append(kw)
        return self.replies.pop(0)


def block(**kw):
    return NS(model_dump=lambda exclude_none=True: dict(kw), **kw)


def reply(*blocks):
    return NS(content=list(blocks), usage=NS(input_tokens=300, output_tokens=30))


def test_the_pause_survives_a_restart_and_the_model_is_not_asked_again(monkeypatch, tmp_path):
    model = FakeClaude(reply(block(type="tool_use", id="c1", name="billpay_schedule_payment", input=PAY)),
                       reply(block(type="text", text="Scheduled PAY-T for BILL-1001.")))
    ran = []
    monkeypatch.setattr(llm, "claude_client", lambda: model)
    monkeypatch.setattr(A, "run_tool", lambda name, args, user: ran.append((name, args, user)) or ('{"payment_id": "PAY-T"}', False))
    routes = iter([C.Route(next="billing", task="Pay BILL-1001 in full on 2027-01-04."), C.Route(next="finish", answer="Done.")])
    monkeypatch.setattr(C, "decide", lambda s: (next(routes), {"input_tokens": 1, "output_tokens": 1}))
    db = str(tmp_path / "mas.db")
    with SqliteSaver.from_conn_string(db) as saver:
        G.build_mas(saver).invoke(new_turn("Pay my power bill"), config())
    assert len(model.calls) == 1 and ran == []
    with SqliteSaver.from_conn_string(db) as saver:                      # a new saver and a new graph: a restart
        g = G.build_mas(saver)
        snap = g.get_state(config())
        assert snap.next == ("approve",) and snap.interrupts[0].value == {"tool": "billpay_schedule_payment", "args": PAY}
        g.invoke(Command(resume="yes"), config())
        s = g.get_state(config()).values
    assert ran == [("billpay_schedule_payment", PAY, "u-100")]           # what the person saw, the user from config
    assert len(model.calls) == 2 and s["answer"] == "Done."             # one model call after the resume, none again
    assert model.calls[0]["thinking"] == {"type": "disabled"} or llm.PROVIDER == "claude"


def test_no_means_no_payment(monkeypatch):
    model = FakeClaude(reply(block(type="tool_use", id="c1", name="billpay_schedule_payment", input=PAY)),
                       reply(block(type="text", text="The user declined.")))
    ran = []
    monkeypatch.setattr(llm, "claude_client", lambda: model)
    monkeypatch.setattr(A, "run_tool", lambda *a: ran.append(a) or ("{}", False))
    routes = iter([C.Route(next="billing", task="Pay BILL-1001."), C.Route(next="finish", answer="Not paid.")])
    monkeypatch.setattr(C, "decide", lambda s: (next(routes), {"input_tokens": 1, "output_tokens": 1}))
    g = G.build_mas(InMemorySaver())
    g.invoke(new_turn("Pay my power bill"), config())
    g.invoke(Command(resume="no"), config())
    sent = model.calls[1]["messages"][-1]["content"][-1]
    assert ran == [] and sent["is_error"] and "declined" in sent["content"]


def test_help_counts_its_router_and_checker(monkeypatch):
    steps = [{"kind": "route", "route": "docs"}, {"kind": "model"},
             {"kind": "tool", "name": "docs_search_policies", "args": {}, "result": "ok"}, {"kind": "model"},
             {"kind": "check", "verdict": "YES"}]
    seen = []
    monkeypatch.setattr(A, "ask_agent", lambda task, approve: seen.append(approve("billpay_schedule_payment", {})) or
                        ("The late fee is $30 [late-fees.md#1].", [], steps))
    out = A.help_agent({**new_turn("fee"), "task": "Find the late fee."})
    assert out.update["model_calls"] == 4 and seen == [False]          # 4 model calls, and help can never pay


def test_team_check_counts_calls_from_the_trace():
    trace = [{"agent": "coordinator", "kind": "model", "tries": 2}, {"agent": "help", "kind": "answer", "model_calls": 4},
             {"agent": "billing", "kind": "model"}, {"agent": "billing", "kind": "model"}, {"agent": "coordinator", "kind": "model"}]
    assert check.model_calls(trace) == {"coordinator": 3, "help": 4, "billing": 2}


@pytest.mark.parametrize("var", ["MAS_COORDINATOR_MODEL", "MAS_BILLING_MODEL"])
def test_no_paid_model_is_the_default(var):
    if llm.PROVIDER == "ollama":
        assert (C.MODEL if var.startswith("MAS_C") else A.MODEL).startswith("qwen")
