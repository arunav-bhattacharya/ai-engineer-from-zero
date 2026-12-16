# tests/test_lg_graph.py
"""The LangGraph agent: the approval stop, a pause that survives a restart, saved threads and the step limit.
A false model and false tools: no Ollama, no key, and w08/billpay.db is not touched.
"""
import pytest
from langchain_core.messages import AIMessage, SystemMessage
from langgraph.checkpoint.memory import InMemorySaver
from langgraph.checkpoint.sqlite import SqliteSaver
from langgraph.errors import GraphRecursionError
from langgraph.types import Command

import lg.approve_check as check
import lg.graph as LG
import lg.run as runner
from rag_agent.agent import SORRY

PAY = {"name": "billpay_schedule_payment", "args": {"bill_id": "BILL-1001", "amount_usd": 84.2, "pay_date": "2027-01-04"}}


def asks(*calls):
    return AIMessage("", tool_calls=[{**c, "id": f"c{i}"} for i, c in enumerate(calls)])


class Fake:
    """A chat model that gives the replies in order and keeps what it was sent."""
    def __init__(self, *replies, always=None):
        self.replies, self.always, self.seen = list(replies), always, []

    def bind_tools(self, tools):
        return self

    def invoke(self, messages):
        self.seen.append(messages)
        return self.always() if self.always else self.replies.pop(0)


@pytest.fixture
def tools(monkeypatch):
    ran = []
    monkeypatch.setattr(LG, "route", lambda q: "account")
    monkeypatch.setattr(LG, "finish", lambda q, draft, *rest: (draft, None))   # the gates pass each draft
    monkeypatch.setattr(LG, "run", lambda name, args, user: ran.append((name, user)) or ('{"payment_id": "PAY-T"}', False, []))
    return ran


def config(limit=14, thread="t"):
    return {"configurable": {"thread_id": thread, "user_id": "u-100"}, "recursion_limit": limit}


def test_no_means_the_payment_tool_does_not_run(tools):
    g = LG.build_graph(Fake(asks(PAY), AIMessage("What do you want instead?")), InMemorySaver())
    g.invoke({"messages": [("user", "pay my power bill")]}, config())
    state = g.get_state(config())
    assert state.next == ("approve",) and state.interrupts[0].value == [{"tool": PAY["name"], "args": PAY["args"]}]
    g.invoke(Command(resume="no"), config())
    result = [m for m in g.get_state(config()).values["messages"] if m.type == "tool"][-1]
    assert tools == [] and result.text == LG.DECLINED and result.status == "error"


def test_the_pause_survives_a_restart_and_the_node_runs_again(tools, monkeypatch, tmp_path):
    asked, real = [], LG.interrupt
    monkeypatch.setattr(LG, "interrupt", lambda value: asked.append(value) or real(value))
    model, db = Fake(asks(PAY), AIMessage("Your payment is scheduled.")), str(tmp_path / "threads.db")
    with SqliteSaver.from_conn_string(db) as saver:
        LG.build_graph(model, saver).invoke({"messages": [("user", "pay my power bill")]}, config())
    with SqliteSaver.from_conn_string(db) as saver:                     # a new saver and a new graph: a restart
        g = LG.build_graph(model, saver)
        assert g.get_state(config()).next == ("approve",)
        g.invoke(Command(resume="yes"), config())
        assert g.get_state(config()).values["messages"][-1].text == "Your payment is scheduled."
    assert tools == [("billpay_schedule_payment", "u-100")]             # the user from config, never from the model
    assert len(asked) == 2                                              # approve ran again from its first line


def test_a_new_turn_sends_the_saved_history(tools):
    model = Fake(AIMessage("The late fee is $30."), AIMessage("Yes, once a year."))
    g = LG.build_graph(model, InMemorySaver())
    g.invoke({"messages": [("user", "How much is the late fee?")]}, config())
    g.invoke({"messages": [("user", "Is it ever waived?")]}, config())
    sent = model.seen[-1]
    assert isinstance(sent[0], SystemMessage) and [m.type for m in sent[1:]] == ["human", "ai", "human"]
    assert len(g.get_state(config()).values["messages"]) == 4


def test_the_step_limit_stops_politely_then_raises(tools):
    loop = Fake(always=lambda: asks({"name": "docs_search_faq", "args": {"query": "fee"}}))
    g = LG.build_graph(loop, InMemorySaver())
    g.invoke({"messages": [("user", "a question that never ends")]}, config(6, "six"))
    assert g.get_state(config(6, "six")).values["messages"][-1].text == SORRY
    with pytest.raises(GraphRecursionError):
        g.invoke({"messages": [("user", "a question that never ends")]}, config(3, "three"))


def test_the_end_of_the_input_is_a_no(monkeypatch):
    def closed(prompt):
        raise EOFError
    monkeypatch.setattr("builtins.input", closed)
    assert runner.approve() is False
    monkeypatch.setattr("builtins.input", lambda prompt: "y")
    assert runner.approve() is True


def test_the_check_restarts_at_the_stop_and_reads_the_table(tools, monkeypatch, tmp_path):
    model = Fake(AIMessage("Do you confirm this payment?"),                  # turn 1: a question, no stop
                 asks(PAY), AIMessage("Your payment is scheduled."),          # turn 2: the stop, then yes
                 asks({**PAY, "args": {**PAY["args"], "pay_date": "2027-01-05"}}), AIMessage("Nothing is left."))
    monkeypatch.setattr(check, "build_graph", lambda checkpointer: LG.build_graph(model, checkpointer))
    monkeypatch.setattr(check, "reset", lambda: None)
    monkeypatch.setattr(check, "new_rows", lambda: [("BILL-1001", 8420, "2027-01-04")])
    stop_turn, after, rows = check.one_try("yes", tmp_path / "check.db")
    assert (stop_turn, after) == (2, ("approve",)) and len(tools) == 2      # the tool, not the model, refuses the repeat
    assert check.verdict(rows, rows) == "right"
    assert check.verdict(rows * 2, rows) == "double" and check.verdict([], rows) == "no payment"
