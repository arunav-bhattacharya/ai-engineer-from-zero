# helper/main.py
"""The entry point, with all three paths and the human approval step.
w13d1 and w13d2: a root span per turn, and the guardrails, cheapest first.
Run from the repo root: uv run python -m helper.main "Pay my City Power bill in full on its due date"
or chat: uv run python -m helper.main   (empty line quits)
Offline, with no model, no network and no search index: HELPER_OFFLINE=1 uv run python -m helper.main "..."
"""
import os
import re
import sys
import time

from helper import agent, fakedata, guard, intent, payments, spend, trace

USER_ID = "u-100"        # from login in a real app, never from the model
HANDOFF = "I can help with Acme BillPay rules, your bills and payments. For anything else, please contact support."
OFFLINE = os.getenv("HELPER_OFFLINE") == "1"     # rules route, recorded replies, no screen model: zero external calls
OFFLINE_POLICY = "Offline mode: policy answers need the search index and a model, so I give none here."


def handoff(message, user_id):
    return HANDOFF, {}


def policy_path(message, user_id):
    from helper import policy             # loads the search index, so offline mode never imports it
    return policy.answer(message, user_id)


def offline_route(message):
    """A stand-in for the router when no model may run. Rough on purpose: a wrong label still takes no action."""
    m = f" {message.lower()} "
    if re.match(r" (can|how|when|what|is|are|does|do) ", m) and not re.search(r" (my|i owe) ", m):
        return "policy"
    return "account" if re.search(r"\b(pay|bill|owe|due)\b", m) else "other"


PATHS = {"policy": policy_path, "account": agent.answer, "other": handoff}
OFFLINE_PATHS = {"policy": lambda message, user_id: (OFFLINE_POLICY, {"note": "offline"}),
                 "account": agent.answer, "other": handoff}     # agent.answer plays recorded replies offline


def notify_budget():
    """Budget alerts are their own path. The cap in helper/spend.py blocks paid calls; an alert only reports,
    and a broken alert channel never stops a turn."""
    try:
        for level in spend.shared().alerts():
            trace.write(route="budget_alert", level=level, cap_usd=spend.CAP_USD)
    except Exception as e:                                    # report it, then carry on
        trace.write(route="budget_alert", error=type(e).__name__)


def handle(message, user_id=USER_ID):
    start = time.perf_counter()
    with trace.span("invoke_agent bill-pay-helper", user_id=user_id, offline=OFFLINE) as root:
        stop = guard.check_input(message, user_id)            # 1. size and rate: free, no model
        message, masked = guard.redact(message)               # 2. no model, log or trace sees a card, email or phone
        route, meta, screened = "none", {}, "not needed"
        if stop is None:
            route = offline_route(message) if OFFLINE else intent.classify(message)   # 3. route, as before
            if route == "account" and OFFLINE:
                screened = "skipped offline"                  # no screen model; approval still guards every payment
            elif route == "account":
                stop, screened = guard.screen(message), "screened"   # 4. one cheap screen, only where tools can act
        if stop:
            text = guard.MESSAGES[stop]
        else:
            text, meta = (OFFLINE_PATHS if OFFLINE else PATHS)[route](message, user_id)
            text = guard.redact(text)[0]                      # 5. never echo a card, email or phone back
        ms = round((time.perf_counter() - start) * 1000)
        root.update(route=route, guard=stop, screen=screened, masked=masked, cards_masked=masked["cards"], ms=ms,
                    tools=meta.get("tools", []), sources=meta.get("sources", []), note=meta.get("note", "ok"),
                    **spend.report(trace.calls()))            # 6. every call priced: screen, retries, repairs
        trace.content(root, "input", message)
        trace.content(root, "output", text)
        root_id = trace.trace_id()
    notify_budget()                                           # 7. alerts: after the turn, never in its way
    return {"route": route, "answer": text, "ms": ms, "guard": stop, "cards_masked": masked["cards"],
            "masked": masked, "trace_id": root_id, **meta}


def ask(prompt):
    try:
        return input(prompt).strip()
    except EOFError:     # the end of piped input counts as an empty line, so as "no"
        return ""


def approve_step(requests, user_id, ask=ask, trace_id=None):
    """The checker. The app asks the person; the model is not in this code path at all.
    trace_id: the trace of the turn that proposed the requests, so each approval line joins that trace."""
    conn = fakedata.connect()
    for req in {r["request_id"]: r for r in requests}.values():     # one question per request
        yes = ask(f"  APPROVE? {req['summary']} [y/N] ").lower() == "y"
        try:
            status = payments.decide(conn, req["request_id"], user_id, yes)
            done = payments.execute(conn, req["request_id"]) if status == "APPROVED" else {}
            print(f"  {req['request_id']}: {status} {done.get('payment_id', '')}")
        except payments.Refused as e:
            print(f"  {req['request_id']}: refused ({e})")
        trace.write(user_id=user_id, route="approval", request_id=req["request_id"], approved=yes,
                    **({"trace_id": trace_id} if trace_id else {}))


if __name__ == "__main__":
    for message in sys.argv[1:] or iter(lambda: ask("\nyou> "), ""):
        out = handle(message)
        print(f"[{out['route']}, {out['ms']} ms, trace {out['trace_id'][:8]}]\n{out['answer']}")
        approve_step(out.get("requests", []), USER_ID, trace_id=out["trace_id"])
