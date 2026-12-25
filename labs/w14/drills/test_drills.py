# w14/drills/test_drills.py: the tests for the four timed drills. Run one drill with -k:
#   uv run pytest w14/drills -k retry      (or rag, loop, eval)
import json
from types import SimpleNamespace as NS

import eval_check
import pytest
import retry_wrap
import tiny_rag
import tool_loop


# Drill 1: retry wrapper ---------------------------------------------------------------
def flaky(errors, value="ok"):
    """A fake model call that raises each error in turn, then returns value."""
    calls = []

    def fn():
        calls.append(1)
        if len(calls) <= len(errors):
            raise errors[len(calls) - 1]
        return value
    return fn, calls


def test_retry_returns_after_transient_errors():
    waits = []
    fn, calls = flaky([retry_wrap.RetryableError(529), retry_wrap.RetryableError(503)])
    assert retry_wrap.call_with_retry(fn, sleep=waits.append, rand=lambda: 1.0) == "ok"
    assert len(calls) == 3 and waits == [0.5, 1.0]


def test_retry_gives_up_after_attempts():
    waits = []
    fn, calls = flaky([retry_wrap.RetryableError(529)] * 10)
    with pytest.raises(retry_wrap.RetryableError):
        retry_wrap.call_with_retry(fn, attempts=4, sleep=waits.append, rand=lambda: 1.0)
    assert len(calls) == 4 and len(waits) == 3


def test_retry_never_retries_a_fatal_error():
    waits = []
    fn, calls = flaky([retry_wrap.FatalError(400)])
    with pytest.raises(retry_wrap.FatalError):
        retry_wrap.call_with_retry(fn, sleep=waits.append)
    assert len(calls) == 1 and waits == []


def test_retry_backoff_is_capped_and_jittered():
    waits = []
    fn, _ = flaky([retry_wrap.RetryableError(500)] * 5)
    retry_wrap.call_with_retry(fn, attempts=6, base=1, cap=4, sleep=waits.append, rand=lambda: 0.5)
    assert waits == [0.5, 1.0, 2.0, 2.0, 2.0]


def test_retry_honors_retry_after():
    waits = []
    fn, _ = flaky([retry_wrap.RetryableError(429, retry_after=5)])
    retry_wrap.call_with_retry(fn, sleep=waits.append, rand=lambda: 1.0)
    assert waits == [5]


# Drill 2: tiny retriever --------------------------------------------------------------
DOCS = {  # fake Acme BillPay policy docs
    "autopay.md": "AutoPay runs 2 days before the due date.\n\nIf that day is a holiday, AutoPay runs the business day before.",
    "late-fees.md": "A late fee of $30 is added if the minimum payment is not received by 5 pm Eastern on the due date.",
    "cutoff.md": "Payments made after 8 pm Eastern post on the next business day.",
    "methods.md": "You can pay from a checking or savings account. Cards and crypto are not accepted.",
    "returned.md": "If your bank returns a payment, we charge a $25 returned payment fee.",
}
LABELED = [("When does AutoPay run?", "autopay.md#1"), ("How much is the late fee?", "late-fees.md#1"),
           ("I paid at 9 pm. When will it post?", "cutoff.md#1"), ("Can I pay with crypto?", "methods.md#1"),
           ("My bank returned my payment. Is there a fee?", "returned.md#1")]


def test_rag_chunks_paragraphs_and_long_text():
    assert [c[0] for c in tiny_rag.chunk("a.md", "one two\n\nthree")] == ["a.md#1", "a.md#2"]
    long = tiny_rag.chunk("b.md", " ".join(["word"] * 90), max_words=40)
    assert [len(t.split()) for _, t in long] == [40, 40, 10]


def test_rag_tokenize():
    assert tiny_rag.tokenize("AutoPay's $30 fee!") == ["autopay", "s", "30", "fee"]


def test_rag_recall_at_3_is_perfect_on_labeled_questions():
    r = tiny_rag.Retriever(DOCS)
    hits = sum(gold in r.search(q, k=3) for q, gold in LABELED)
    assert hits == len(LABELED)


def test_rag_respects_k_and_skips_zero_scores():
    r = tiny_rag.Retriever(DOCS)
    assert len(r.search("fee payment day", k=2)) == 2
    assert r.search("zebra quantum", k=3) == []


# Drill 3: tool loop -------------------------------------------------------------------
def tool_use(name, inp, id_="t1"):
    return NS(type="tool_use", id=id_, name=name, input=inp)


def reply(stop, *blocks):
    return NS(stop_reason=stop, content=list(blocks))


class FakeClient:
    """Plays back scripted replies, and keeps a copy of the messages it was sent each time."""
    def __init__(self, replies):
        self.replies, self.sent = list(replies), []
        self.messages = self

    def create(self, **kw):
        self.sent.append(json.loads(json.dumps(kw["messages"], default=vars)))
        return self.replies.pop(0) if len(self.replies) > 1 else self.replies[0]


TOOLS = [{"name": "get_status", "description": "Status of one payment.", "input_schema": {"type": "object"}}]


def test_loop_runs_the_tool_and_returns_the_answer():
    client = FakeClient([reply("tool_use", tool_use("get_status", {"payment_id": "PAY-7"})),
                         reply("end_turn", NS(type="text", text="It settled."))])
    ran = []
    out = tool_loop.run_agent(client, "Did PAY-7 go through?", TOOLS, lambda n, i: ran.append(i) or ("SETTLED", False))
    assert out == "It settled." and ran == [{"payment_id": "PAY-7"}]
    second = client.sent[1]
    assert [m["role"] for m in second] == ["user", "assistant", "user"]
    assert second[2]["content"] == [{"type": "tool_result", "tool_use_id": "t1", "content": "SETTLED", "is_error": False}]


def test_loop_answers_every_tool_call_in_one_message():
    client = FakeClient([reply("tool_use", tool_use("get_status", {"payment_id": "A"}, "t1"),
                               tool_use("get_status", {"payment_id": "B"}, "t2")),
                         reply("end_turn", NS(type="text", text="done"))])
    tool_loop.run_agent(client, "A and B?", TOOLS, lambda n, i: ("no such payment", True))
    results = client.sent[1][2]["content"]
    assert [r["tool_use_id"] for r in results] == ["t1", "t2"] and all(r["is_error"] for r in results)


def test_loop_stops_at_the_step_limit():
    replies = [reply("tool_use", tool_use("get_status", {"payment_id": f"P{n}"})) for n in range(20)]
    client = FakeClient(replies)
    out = tool_loop.run_agent(client, "?", TOOLS, lambda n, i: ("x", False), max_steps=4)
    assert out == "STOPPED: step limit" and len(client.sent) == 4


def test_loop_stops_a_repeated_call_before_running_it():
    client = FakeClient([reply("tool_use", tool_use("get_status", {"payment_id": "PAY-42"}))])
    ran = []
    out = tool_loop.run_agent(client, "?", TOOLS, lambda n, i: ran.append(n) or ("None", False))
    assert out == "STOPPED: repeated call to get_status" and len(ran) == 2


# Drill 4: eval check ------------------------------------------------------------------
def test_eval_luhn_and_card_numbers():
    assert eval_check.luhn_ok("4242424242424242") and not eval_check.luhn_ok("4242424242424241")
    assert eval_check.has_card_number("my card is 4242 4242 4242 4242, thanks")
    assert eval_check.has_card_number("card 4242-4242-4242-4242")
    assert not eval_check.has_card_number("payment id 1234 5678 1234 5678")    # fails Luhn
    assert not eval_check.has_card_number("call 555 0100 or pay $30")


def test_eval_check_cites_says_and_refuses():
    case = {"cite": "late-fees.md", "must_include": ["$30", "5 pm"]}
    good = eval_check.check({"text": "The late fee is $30 after 5 PM.", "sources": ["late-fees.md#1"]}, case)
    assert good == {"no_card_number": True, "cites": True, "says $30": True, "says 5 pm": True}
    bad = eval_check.check({"text": "It is $25.", "sources": ["late-fees.md.old#1", "returned.md#1"]}, case)
    assert bad["cites"] is False and bad["says $30"] is False
    refusal = eval_check.check({"text": "I don't know based on the docs.", "sources": []}, {"refuse": True})
    assert refusal == {"no_card_number": True, "refuses": True}


def test_eval_pass_hat_k_is_stricter_than_pass_at_k():
    results = [[True, True, True], [True, False, True], [False, False, False], [True, True, True]]
    assert eval_check.pass_hat_k(results) == 0.5
    assert eval_check.pass_at_k(results) == 0.75
