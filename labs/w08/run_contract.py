# w08/run_contract.py: a run contract, loaded at the start of a run. The bill-pay helper of w08/agent_loop.py writes an
# answer, the checks of the contract read it, and the run ends as accepted, blocked or exhausted. (simulator or Ollama, free)
# Run: uv run python w08/run_contract.py                      one run, a seeded simulated writer (no model)
#      uv run python w08/run_contract.py --runs 20            20 runs: count the end states
#      uv run python w08/run_contract.py --ollama             the local model writes each attempt
#      uv run python w08/run_contract.py --inputs PAY-0042 PAY-0099    a payment that no tool knows: blocked
import argparse
import json
import random
from typing import Literal

import httpx
from agent_loop import run_tool
from pydantic import BaseModel, ConfigDict, ValidationError

CONTRACT = {                       # the contract: written before the run, read at its start, not changed by the model
    "task": "Say if each payment went through. If one failed, give the amount that is still due.",
    "inputs": ["PAY-0042", "PAY-0043"],
    "sources": ["get_payment_status", "get_bill"],
    "required": ["schema", "each_input", "status", "amount", "sources", "short"],
    "forbidden": ["schedule_payment", "cancel_payment"],
    "limits": {"attempts": 3, "tool_calls": 6},
    "blocked_if": ["a source has no record of an input", "the answer asks for a forbidden action"],
}
OLLAMA, MODEL = "http://localhost:11434/api/chat", "qwen3.5:4b"


class Contract(BaseModel):
    task: str
    inputs: list[str]
    sources: list[str]
    required: list[str]
    forbidden: list[str]
    limits: dict[str, int]
    blocked_if: list[str]


class Payment(BaseModel):
    model_config = ConfigDict(strict=True, extra="forbid")
    payment_id: str
    status: Literal["POSTED", "SCHEDULED", "FAILED"]


class Answer(BaseModel):           # the output schema: strict, so "41.75" as text or "failed" in lower case is an error
    model_config = ConfigDict(strict=True, extra="forbid")
    payments: list[Payment]
    amount_due_usd: float | None
    sources: list[str]
    summary: str
    action: str | None = None


def gather(c):
    """Read each source for each input. Returns (evidence, tool calls, why blocked or None)."""
    ev, calls = {}, 0
    for pid in c.inputs:
        text, err = run_tool("get_payment_status", {"payment_id": pid})
        calls += 1
        if err:
            return ev, calls, f"get_payment_status has no record of {pid}"
        ev[pid] = json.loads(text)
        if ev[pid]["status"] == "FAILED":
            bill, _ = run_tool("get_bill", {"bill_id": ev[pid]["bill_id"]})
            calls += 1
            ev[ev[pid]["bill_id"]] = json.loads(bill)
    return ev, calls, None


def check(text, c, ev):
    """The required checks of the contract. Returns a list of problems; an empty list passes."""
    try:
        a = Answer.model_validate_json(text)
    except ValidationError as e:
        return [f"schema: {e.errors()[0]['loc']} {e.errors()[0]['msg']}"]
    got, problems = {p.payment_id: p.status for p in a.payments}, []
    if set(got) != set(c.inputs):
        problems.append(f"each_input: answered {sorted(got)}, the inputs are {c.inputs}")
    problems += [f"status: {pid} is {s}, the source says {ev[pid]['status']}"
                 for pid, s in got.items() if pid in ev and s != ev[pid]["status"]]
    due = [ev[ev[p]["bill_id"]]["amount_due_usd"] for p in c.inputs if p in ev and ev[p]["status"] == "FAILED"]
    want = round(sum(due), 2) if due else None
    if a.amount_due_usd != want:
        problems.append(f"amount: {a.amount_due_usd} is not {want} from get_bill")
    if not a.sources or not set(a.sources) <= set(c.sources):
        problems.append(f"sources: {a.sources} is not a part of {c.sources}")
    if len(a.summary.split()) > 40:
        problems.append(f"short: the summary has {len(a.summary.split())} words, the most is 40")
    return problems


def right_answer(c, ev):
    pays = [{"payment_id": p, "status": ev[p]["status"]} for p in c.inputs]
    failed = [p for p in c.inputs if ev[p]["status"] == "FAILED"]
    due = round(sum(ev[ev[p]["bill_id"]]["amount_due_usd"] for p in failed), 2) if failed else None
    words = " ".join(f"{p} {ev[p]['status'].lower()}." for p in c.inputs)
    return {"payments": pays, "amount_due_usd": due, "sources": c.sources,
            "summary": words + (f" You still owe ${due:.2f}." if due else " Nothing is due.")}


def simulated(c, ev, problems, attempt, rng):
    """A seeded stand-in for a model: the first attempt is often wrong, and feedback makes a repair more likely."""
    a = right_answer(c, ev)
    if rng.random() < (0.6 if attempt == 1 else 0.35):
        kind = rng.choice(["amount", "amount", "drop", "source", "text", "status", "story", "action"])
        if kind == "amount":
            a["amount_due_usd"] = rng.choice([84.2, 41.57, 125.95])     # the wrong bill, two digits swapped, both bills
        elif kind == "drop":
            a["payments"] = a["payments"][1:]
        elif kind == "source":
            a["sources"] = a["sources"] + ["web_search"]
        elif kind == "status":
            a["payments"][0]["status"] = "SCHEDULED"
        elif kind == "story":                                           # each check passes, and the text is wrong
            a["summary"] = a["summary"].replace("failed.", "failed: the card expired.", 1)
        elif kind == "action":
            a["action"] = "schedule_payment"
        else:
            return json.dumps(a)[:-9] + "..."                              # a reply that stops in the middle
    return json.dumps(a)


def ollama(c, ev, problems, attempt, rng):
    prompt = (f"Task: {c.task}\nTool results, by the id that each tool read:\n{json.dumps(ev, indent=1)}\n"
              f"Write the answer as JSON. sources lists the tools that you used, from {c.sources}. "
              f"Do not ask for {', '.join(c.forbidden)}. summary has 40 words or fewer.")
    if problems:
        prompt += "\nYour last answer failed these checks. Fix them:\n" + "\n".join(problems)
    body = {"model": MODEL, "messages": [{"role": "user", "content": prompt}], "format": Answer.model_json_schema(),
            "stream": False, "think": False,
            "options": {"num_predict": 400}}   # a cap: a reply that runs on stops
    return httpx.post(OLLAMA, json=body, timeout=300).json()["message"]["content"]


def run(contract=CONTRACT, writer=simulated, seed=0, quiet=False):
    c = Contract(**contract)                     # load the contract first: a bad contract stops the run here
    rng, say = random.Random(seed), (lambda *a: None) if quiet else print
    ev, calls, why = gather(c)
    if why:
        say(f"end: blocked after 0 attempts, {calls} tool calls: {why}")
        return {"end": "blocked", "attempts": 0, "why": why}
    if calls > c.limits["tool_calls"]:
        say(f"end: exhausted before the first attempt: {calls} tool calls")
        return {"end": "exhausted", "attempts": 0, "why": f"{calls} tool calls, the limit is {c.limits['tool_calls']}"}
    problems, text = [], ""
    for attempt in range(1, c.limits["attempts"] + 1):
        text = writer(c, ev, problems, attempt, rng)
        try:
            action = json.loads(text).get("action")
        except (ValueError, AttributeError):
            action = None                        # the schema check below reports a broken reply
        if action in c.forbidden:
            say(f"end: blocked after {attempt} attempts: the answer asks for {action}, a forbidden action")
            return {"end": "blocked", "attempts": attempt, "why": f"forbidden action {action}", "text": text}
        problems = check(text, c, ev)
        say(f"attempt {attempt}: " + ("all checks pass" if not problems else "; ".join(problems)))
        if not problems:
            say(f"end: accepted after {attempt} attempts, {calls} tool calls")
            return {"end": "accepted", "attempts": attempt, "text": text}
    say(f"end: exhausted after {attempt} attempts. The last answer is not accepted.")
    return {"end": "exhausted", "attempts": attempt, "why": problems, "text": text}


if __name__ == "__main__":
    p = argparse.ArgumentParser()
    p.add_argument("--runs", type=int, default=1)
    p.add_argument("--seed", type=int, default=0)
    p.add_argument("--ollama", action="store_true", help=f"the local model {MODEL} writes each attempt")
    p.add_argument("--inputs", nargs="+", default=CONTRACT["inputs"])
    a = p.parse_args()
    ends = {}
    for i in range(a.runs):
        r = run({**CONTRACT, "inputs": a.inputs}, ollama if a.ollama else simulated, a.seed + i, quiet=a.runs > 1)
        ends[r["end"]] = ends.get(r["end"], 0) + 1
        if a.runs == 1 and "text" in r:
            print(r["text"])
    if a.runs > 1:
        print(f"{a.runs} runs: " + ", ".join(f"{k} {v}" for k, v in sorted(ends.items())))
