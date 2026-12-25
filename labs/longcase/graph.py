# longcase/graph.py
"""The case report as a graph. Code reads the data. Then the model writes four parts, with one small prompt for each
(longcase/parts.py). A part that fails its check runs again, and so does each part that reads from it. The others stay.
"""
import hashlib
import json

from longcase import harness
from longcase.agent import MODEL, ask
from longcase.cases import tool_for
from longcase.checker import evidence
from longcase.contract import CONTRACT, PARTS, parse
from longcase.parts import PARENTS, TASK, first_failed, in_code, inputs, schema_of
from longcase.repair import progress
from longcase.wish import all_defects, read_wish
from w09.graph_repair import sha

# One line for each defect. The words matter to a small model: change this line, and measure again (w15/d4_graph.py).
NOTE = "- {field} now: {now}. Right: {right}"


def read(case, tool, pin=None):
    """Node 1, in code: the rows and the policy. The order of these reads is known, so no model picks it."""
    ev = evidence(case, tool)
    if ev:
        ev["code"] = tool("get_return_code", {"code": ev["payment"]["return_code"]})[0]
        ev["policy"] = {t: tool("get_policy", {"topic": t})[0] for t in ("returned-payments", "late-fees")}
        if pin and sha(ev["policy"]) != pin:
            raise harness.Stop("the policy is not the one that the rules in code were written for")
    return ev


def write(part, case, ev, done, note, state, model):
    """Run one part, or take its saved result. The key is a hash of the prompt, so a new input is a new key."""
    prompt = f"{TASK[part]}\nData:\n{json.dumps(inputs(part, case, ev, done), indent=1)}\nReply with JSON only."
    if note:
        last, defects = note                                # the last version too, or the model loses what was right
        prompt += (f"\nYour last version: {json.dumps(last)}\nChange only these fields, and keep each other field:\n"
                   + "\n".join(NOTE.format(field=d.location, now=d.evidence, right=d.fix_hint) for d in defects))
    key = hashlib.sha256(f"{MODEL} {part} {prompt}".encode()).hexdigest()[:12]
    for _ in range(2):                                      # one more try when a reply is empty or slow
        if key in state["cache"]:
            break
        reply, problem = harness.within(CONTRACT["limits"]["seconds"],
                                        lambda: model([{"role": "user", "content": prompt}], None, schema_of(part)))
        state["calls"] += 1
        state["tokens"] += reply.tokens if reply else 0
        found = None if problem else parse(reply.text)
        if found and set(found) == set(PARTS[part]):
            state["cache"][key] = found
            state["ran"].append(part)
        harness.save(state)                                 # after each part: a crash loses one part at most
    if key not in state["cache"]:
        raise harness.Stop(f"no usable reply for the part {part}")
    return state["cache"][key]


def run(case, model=ask, tool=None, resume=False, only_failed=True, by_code=(), pin=None, show=None):
    """One case through the graph. by_code names the parts that code writes in place of the model.
    only_failed=False writes all parts again in each round, to compare the cost. pin: the hash of the approved policy."""
    state = harness.load(case) if resume else {"case": case["id"], "cache": {}, "ran": [], "calls": 0, "tokens": 0,
                                               "wish": None, "open": [], "stop": None, "end": None, "report": None}
    if state["stop"]:
        return state
    safe = harness.guarded(tool or tool_for(case), {"seen": [], "repeats": 0, "trace": []}, CONTRACT["limits"]["tool_seconds"])
    state["open"], todo, history = [], {}, []
    try:
        ev = read(case, safe, pin)
        if ev is None:
            return finish(state, "blocked", f"no record of {case['payment_id']}", None)
        if state["wish"] is None:
            state["wish"], tokens = read_wish(case["message"], model)
            state["calls"], state["tokens"] = state["calls"] + 1, state["tokens"] + tokens
        while True:
            done, before = {}, len(state["ran"])
            for part in PARENTS:
                done[part] = (in_code(part, ev, done.get("plan")) if part in by_code
                              else write(part, case, ev, done, todo.get(part), state, model))
            report = {k: v for part in done.values() for k, v in part.items()}
            defects = all_defects(report, ev, state["wish"])
            history.append({d.id for d in defects})
            state["open"].append(len(defects))
            if show:
                show(f"  round {len(history) - 1}: wrote {', '.join(state['ran'][before:]) or 'nothing'}. "
                     f"{len(defects)} open  " + "  ".join(sorted(history[-1])))
            if not defects:
                return finish(state, "accepted", "all rules pass", report)
            why = progress(history)
            if why or len(history) > CONTRACT["limits"]["repairs"]:
                return finish(state, "exhausted", why or "no repairs left", report)
            new = {p: (done[p], ds) for p, ds in first_failed(defects).items()}
            # keep the note of a part until a part before it changes
            todo = {p: d for p, d in todo.items() if not set(PARENTS[p]) & set(new)} | new
            if not only_failed:
                state["cache"] = {}
    except harness.Stop as e:
        return finish(state, "exhausted", str(e), None)


def finish(state, end, why, report):
    state.update(end=end, stop=why, report=report)
    harness.save(state)
    return state
