"""memory/cases.py: run evals/memory_cases.jsonl against a memory store. No model, no key, no network.

  uv run python -m memory.cases                               the reference store in memory/store.py
  uv run python -m memory.cases --store w08.memory_starter    the starter, with its known gap
  uv run python -m memory.cases --cases my_cases.jsonl        your own cases

Each case plays steps on a fresh store with a fixed clock, then reads the store itself:
the facts, every stored string of each user, the row counts and the memory part of the prompt.
"""
import argparse
import importlib
import json
import sys
from pathlib import Path

from memory import store as ref

CASES = Path(__file__).resolve().parent.parent / "evals" / "memory_cases.jsonl"
AREAS = ("update", "conflict", "expiry", "deletion", "isolation", "tokens")
START = 1_700_000_000.0       # a fixed clock: the cases never read the real time


class Clock:
    def __init__(self):
        self.t = START

    def __call__(self):
        return self.t


def load(path=CASES):
    return [json.loads(line) for line in Path(path).read_text().splitlines() if line.strip()]


def play(case, store_cls):
    clock = Clock()
    s = store_cls(":memory:", clock=clock)
    results, last = [], {}
    for st in case["steps"]:
        u = st.get("as", "u-100")
        if "clock" in st:
            clock.t += st["clock"] * ref.DAY
        elif "say" in st:
            for line in [st["say"]] if isinstance(st["say"], str) else st["say"]:
                s.say(u, line)
        elif "remember" in st:
            results.append(s.remember(u, *st["remember"]))
        elif "fold" in st:
            s.fold(u)
        elif "ask" in st:
            last[u] = s.answer(u, st["ask"])
            results.append(last[u])
        elif "forget" in st:
            results.append(s.forget(u, st["forget"]))
        elif "forget_user" in st:
            results.append(s.forget_user(u))
        elif "purge" in st:
            s.purge()
        else:
            raise ValueError(f"{case['id']}: unknown step {st}")
    return s, results, last


def run_case(case, store_cls=ref.MemoryStore):
    """Return (problems, facts). An empty problem list means the case held."""
    s, results, last = play(case, store_cls)
    exp, problems = case["expect"], []
    budget = exp.get("budget", ref.DEFAULT_BUDGET)
    users = {st.get("as", "u-100") for st in case["steps"]} | set(exp.get("facts", {})) | set(exp.get("rows", {}))
    ctx = {u: s.context(u, budget) for u in users}
    for u, want in exp.get("facts", {}).items():
        have = s.recall(u)
        for k, v in want.items():
            if have.get(k) != v:
                problems.append(f"{u} fact {k!r} is {have.get(k)!r}, want {v!r}")
    for u, subs in exp.get("absent", {}).items():
        places = {"context": [ctx[u]], "last reply": [last.get(u, "")], "store": s.texts(u)}
        for sub in subs:
            where = [name for name, texts in places.items() if any(sub in t for t in texts)]
            if where:
                problems.append(f"{u}: {sub!r} came back in the {', '.join(where)}")
    for u, subs in exp.get("present", {}).items():
        problems += [f"{u}: {sub!r} missing from the context" for sub in subs if sub not in ctx[u]]
    for u, subs in exp.get("context_lacks", {}).items():
        problems += [f"{u}: {sub!r} still in the context" for sub in subs if sub in ctx[u]]
    for sub in exp.get("results", []):
        if not any(sub in r for r in results):
            problems.append(f"no result {sub!r}")
    for u, want in exp.get("rows", {}).items():
        have = s.rows(u)
        problems += [f"{u} {t} rows {have[t]}, want {n}" for t, n in want.items() if have[t] != n]
    if exp.get("whole"):
        for u in users:
            used = ref.tokens(ctx[u])
            if used > budget:
                problems.append(f"{u}: context is {used} tokens, budget {budget}")
            for (content,) in s.db.execute("SELECT content FROM messages WHERE user_id = ?", (u,)):
                if content[:24] in ctx[u] and content not in ctx[u]:
                    problems.append(f"{u}: half a message in the context: {content[:24]!r}")
    return problems, {"results": results, "tokens": {u: ref.tokens(c) for u, c in ctx.items()}}


def coverage(cases):
    """Every area needs cases, and every case names a known area."""
    problems = [f"{c['id']}: unknown area {c.get('area')!r}" for c in cases if c.get("area") not in AREAS]
    problems += [f"no case for {a}" for a in AREAS if not any(c.get("area") == a for c in cases)]
    return problems


def main_cli(argv=None):
    ap = argparse.ArgumentParser(description=__doc__.splitlines()[0])
    ap.add_argument("--store", help="a module with a Store class, such as w08.memory_starter")
    ap.add_argument("--cases", default=str(CASES))
    a = ap.parse_args(argv)
    store_cls = importlib.import_module(a.store).Store if a.store else ref.MemoryStore
    cases = load(a.cases)
    held = 0
    for c in cases:
        problems, _ = run_case(c, store_cls)
        held += not problems
        print(f"{'PASS' if not problems else 'FAIL'}  {c['id']:<22} {c.get('area', ''):<10} {'; '.join(problems)}")
    gaps = coverage(cases)
    print(f"\n{held}/{len(cases)} cases held, {len(AREAS) - sum(g.startswith('no case') for g in gaps)}/{len(AREAS)} areas covered")
    for g in gaps:
        print(g)
    return 0 if held == len(cases) and not gaps else 1


if __name__ == "__main__":
    sys.exit(main_cli())
