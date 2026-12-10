"""rag_agent/compare.py: the RAG pipeline and the agent on the same questions, side by side.
Part 1: the eval test set and code checks. Part 2: the compare cases of rag/compare.py plus multi-hop ones.
Run from the repo root: uv run python -m rag_agent.compare
The agent part calls Claude about 30 times: a few cents on claude-haiku-5-5, about a dollar on Sonnet (example prices).
"""
import json
import time
from pathlib import Path

import evals.bot as bot
from evals.checks import ANSWER_CHECKS, REFUSE_CHECKS
from rag.ask import answer as pipeline
from rag.compare import CASES
from rag_agent.agent import ask_agent

TESTSET = Path(__file__).parent.parent / "evals" / "testset.jsonl"   # the repo root's evals/
MULTI_HOP = [   # each needs two docs, or a doc plus account data
    ("What does return code R01 mean, and what fee do I pay for it?", {"return-codes.md", "failed-payments.md"}),
    ("I pay by debit card at 9 pm Eastern on my due date. What does it cost, and is it late?",
     {"payment-methods.md", "cutoff-times.md"}),
    ("My payment PAY-0043 failed. Will you try it again?", {"failed-payments.md"}),
]
calls = []   # model calls per question, filled by the wrappers below


def plain(q):
    text, hits = pipeline(q)
    calls.append(1 if hits else 0)   # gate 1 refuses with no model call
    return text, hits


def agent(q):
    text, hits, steps = ask_agent(q, approve=lambda name, args: False)   # a test never pays
    calls.append(sum(s["kind"] in ("route", "model", "check") for s in steps))
    return text, hits


def run(name, answer_fn):
    calls.clear()
    bot.answer = answer_fn            # evals/bot.py is the only file that knows the bot
    start, passed = time.perf_counter(), 0
    cases = [json.loads(line) for line in TESTSET.open(encoding="utf-8") if line.strip()]
    for case in cases:
        out = bot.ask(case["question"])
        checks = ANSWER_CHECKS if case["type"] == "answer" else REFUSE_CHECKS
        passed += all(fn(case, out)[0] for fn in checks)
    found = cited = 0
    for q, docs in [(q, {doc}) for q, doc in CASES] + MULTI_HOP:
        _, hits = answer_fn(q)
        found += docs <= {h["source"] for h in hits}
        cited += docs <= {h["source"] for h in hits if h.get("cited")}
    n, m = len(cases), len(CASES) + len(MULTI_HOP)
    print(f"{name:8} evals {passed}/{n}   docs found {found}/{m}   cited {cited}/{m}   "
          f"calls/q {sum(calls) / len(calls):.1f}   s/q {(time.perf_counter() - start) / (n + m):.1f}")


if __name__ == "__main__":
    run("pipeline", plain)
    run("agent", agent)
