# helper/main.py
"""The entry point, with all three paths and the human approval step.
Week 13, Lesson 1: a root span per turn, and the trace id in every reply.
Run from the repo root: uv run python -m helper.main "Pay my City Power bill in full on its due date"
or chat: uv run python -m helper.main   (empty line quits)
"""
import sys
import time

from helper import agent, fakedata, intent, payments, policy, trace

USER_ID = "u-100"        # from login in a real app, never from the model
HANDOFF = "I can help with Acme BillPay rules, your bills and payments. For anything else, please contact support."


def handoff(message, user_id):
    return HANDOFF, {}


PATHS = {"policy": policy.answer, "account": agent.answer, "other": handoff}


def handle(message, user_id=USER_ID):
    start = time.perf_counter()
    with trace.span("invoke_agent bill-pay-helper", user_id=user_id) as root:   # one root span per turn
        route = intent.classify(message)
        text, meta = PATHS[route](message, user_id)
        ms = round((time.perf_counter() - start) * 1000)
        root.update(route=route, ms=ms, tools=meta.get("tools", []), sources=meta.get("sources", []),
                    note=meta.get("note", "ok"))
        trace.content(root, "input", message)               # text only when HELPER_TRACE_CONTENT=1
        trace.content(root, "output", text)
        return {"route": route, "answer": text, "ms": ms, "trace_id": trace.trace_id(), **meta}


def ask(prompt):
    try:
        return input(prompt).strip()
    except EOFError:     # the end of piped input counts as an empty line, so as "no"
        return ""


def approve_step(requests, user_id, ask=ask):
    """The checker. The app asks the person; the model is not in this code path at all."""
    conn = fakedata.connect()
    for req in {r["request_id"]: r for r in requests}.values():     # one question per request
        yes = ask(f"  APPROVE? {req['summary']} [y/N] ").lower() == "y"
        try:
            status = payments.decide(conn, req["request_id"], user_id, yes)
            done = payments.execute(conn, req["request_id"]) if status == "APPROVED" else {}
            print(f"  {req['request_id']}: {status} {done.get('payment_id', '')}")
        except payments.Refused as e:
            print(f"  {req['request_id']}: refused ({e})")
        trace.write(user_id=user_id, route="approval", request_id=req["request_id"], approved=yes)


if __name__ == "__main__":
    for message in sys.argv[1:] or iter(lambda: ask("\nyou> "), ""):
        out = handle(message)
        print(f"[{out['route']}, {out['ms']} ms, trace {out['trace_id'][:8]}]\n{out['answer']}")
        approve_step(out.get("requests", []), USER_ID)
