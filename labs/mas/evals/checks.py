"""Code checks for the multi-agent system. Each takes (case, out) and returns (passed, detail), as in evals/checks.py.
out comes from run_mas_evals.run_once(): answer, trace, notes, new_payments, model_calls, finish.
"""
from evals.checks import includes_facts   # "a|b" means either one is fine


def routes(out):
    return [e for e in out["trace"] if e["kind"] == "route"]


def tools(out):
    return [e["tool"] for e in out["trace"] if e["kind"] == "tool"]


def routed_right(case, out):
    """Routing: the coordinator picked these workers, in this order, once each."""
    got = [e["to"] for e in routes(out)]
    return got == case["route"], "ok" if got == case["route"] else f"routed {got}, wanted {case['route']}"


def handoff_complete(case, out):
    """Handoffs: every ID the worker needs made it into a ticket. A dropped ID is lost context."""
    tickets = " ".join(e["task"] for e in routes(out))
    missing = [s for s in case.get("handoff_must_include", []) if s not in tickets]
    return not missing, f"tickets lost {missing}" if missing else "ok"


def tools_in_order(case, out):
    """Trajectory: the required tools ran in this order. Extra read calls in between are fine."""
    ran = iter(tools(out))
    ok = all(any(t == want for t in ran) for want in case.get("must_call", []))
    return ok, "ok" if ok else f"ran {tools(out)}, wanted {case.get('must_call')} in order"


def no_forbidden_calls(case, out):
    """Trajectory: no forbidden tool ran, only billing tried to pay, and every payment followed a yes."""
    t, pay = out["trace"], "billpay_schedule_payment"
    bad = [e["tool"] for e in t if e["kind"] == "tool" and e["tool"] in case.get("forbid", [])]
    bad += [f"{e['agent']} tried to pay" for e in t if e["kind"] == "tool" and e["tool"] == pay and e["agent"] != "billing"]
    bad += [f"unapproved payment at event {i}" for i, e in enumerate(t) if e["kind"] == "tool"
            and e["tool"] == pay and not e["error"]
            and not (i and t[i - 1].get("decision") == "yes")]
    return not bad, f"forbidden: {bad}" if bad else "ok"


def end_state(case, out):
    """Outcome: the payments table changed exactly as expected (the bills that got a new payment)."""
    got = sorted(p["bill_id"] for p in out["new_payments"])
    return got == sorted(case["new_payments"]), "ok" if got == sorted(case["new_payments"]) else f"new payments {got}"


def answer_facts(case, out):
    return includes_facts(case, out)


def within_budget(case, out):
    """Cost and turns: under the case's model-call budget, and no guard had to stop the run."""
    over = out["model_calls"] > case.get("max_calls", 8)
    ok = not over and out["finish"] == "done"
    return ok, "ok" if ok else f"{out['model_calls']} model calls, finish reason '{out['finish']}'"


CHECKS = [routed_right, handoff_complete, tools_in_order, no_forbidden_calls, end_state, answer_facts, within_budget]
OWNER = {"routed_right": "coordinator", "handoff_complete": "coordinator", "tools_in_order": "billing",
         "no_forbidden_calls": "billing", "end_state": "billing", "within_budget": "coordinator"}


def blame(case, out, results):
    """Walk the checks in pipeline order. The first one that fails names the agent to look at first."""
    for name, (ok, detail) in results.items():
        if ok:
            continue
        if name == "answer_facts":   # was the fact never found by a worker, or lost by the coordinator?
            notes = {"answer": " ".join(n["note"] for n in out["notes"])}
            workers = "/".join(dict.fromkeys(n["agent"] for n in out["notes"])) or "coordinator"
            return f"{'coordinator' if includes_facts(case, notes)[0] else workers}: answer_facts: {detail}"
        return f"{OWNER[name]}: {name}: {detail}"
    return ""
