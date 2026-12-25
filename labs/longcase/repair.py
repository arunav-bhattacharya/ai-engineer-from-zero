# longcase/repair.py
"""The repair loop: check the report, send the defects back, count what is open, and know when it is stuck.
The rules for "stuck" are the rules of w08/loop_progress.py.
"""
import json
from dataclasses import asdict

from longcase import harness
from longcase.agent import ask
from longcase.cases import tool_for
from longcase.checker import evidence
from longcase.contract import CONTRACT, Report, parse
from longcase.wish import all_defects, read_wish

PATIENCE = 2                        # rounds with no drop before the loop counts as stuck
SCHEMA = Report.model_json_schema()


def defect_list(defects):
    return ("The checker found these defects in your report:\n" + json.dumps([asdict(d) for d in defects], indent=1)
            + "\nCorrect these fields. If a changed field makes another field wrong, such as the letter, correct that "
              "field too. Keep each other field as it is. Reply with the full JSON object only.")


def progress(history):
    """None, or why the loop is stuck. history holds the set of open defect ids of each round."""
    now = history[-1]
    for i in range(1, len(history) - 1):
        back = (history[i - 1] - history[i]) & now
        if back:
            return f"stuck: {min(back)} came back"
    counts = [len(ids) for ids in history]
    if len(counts) > PATIENCE and min(counts[-PATIENCE:]) >= min(counts[:-PATIENCE]):
        return f"stuck: no drop for {PATIENCE} rounds"
    return None


def repair(case, state, model=ask, tool=None, rounds=CONTRACT["limits"]["repairs"], show=None):
    """Take the state of a harness run to one of three ends: accepted, blocked or exhausted. Changes the state."""
    state["open"] = []
    try:
        ev = evidence(case, tool or tool_for(case))
        if ev is None:                              # the contract decides this, not the model
            return end(state, "blocked", f"no record of {case['payment_id']}", None)
        if state["end"] == "exhausted" and state["stop"] != "answer":
            return state                            # the harness stopped the run: there is no report to repair
        wish, tokens = read_wish(case["message"], model)
        state["calls"], state["tokens"] = state["calls"] + 1, state["tokens"] + tokens
        return rounds_of(state, ev, wish, model, rounds, show)
    except harness.Stop as e:
        return end(state, "exhausted", str(e), None)


def rounds_of(state, ev, wish, model, rounds, show):
    report, history = state["report"], []
    while True:
        defects = all_defects(report, ev, wish)
        history.append({d.id for d in defects})
        state["open"].append(len(defects))
        if show:
            show(f"  round {len(history) - 1}: {len(defects)} open  " + "  ".join(sorted(history[-1])))
        if not defects:
            return end(state, "accepted", "all rules pass", report)
        why = progress(history) or (f"{rounds} repairs used" if len(history) > rounds else None)
        if why:
            return end(state, "exhausted", why, report)
        state["messages"].append({"role": "user", "content": defect_list(defects)})
        reply, problem = harness.within(CONTRACT["limits"]["seconds"], lambda: model(state["messages"], None, SCHEMA))
        if problem:
            raise harness.Stop(f"the model {problem}")
        state["calls"] += 1
        state["tokens"] += reply.tokens
        state["messages"].append({"role": "assistant", "content": reply.text})
        report = parse(reply.text) or report        # a reply with no JSON changes nothing, and the count shows it


def end(state, name, why, report):
    state.update(end=name, stop=why, report=report)
    harness.save(state)
    return state
