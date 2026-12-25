# evals/replay.py
"""Run a real eval runner with recorded replies in place of the models: no model, no key, no search index.
The runner code is the real one (checks, grading, scorecard, exit status). Only the bot is a recording.
Use it for the offline tests and for a free smoke run. Its numbers say nothing about a live model.
Run from the repo root:
  uv run python -m evals.replay helper evals/recorded/helper_replies.json --trials 3
  uv run python -m evals.replay rag evals/recorded/smoke_replies.json --set evals/smoke.jsonl
Every argument after the replies file goes to the runner unchanged.
"""
import ast
import json
import os
import re
import runpy
import sys
import types
from pathlib import Path

HERE = Path(__file__).parent
ROOT = HERE.parent


def install(name, **attrs):
    """Put a stand-in module where the runner imports the real one."""
    module = types.ModuleType(name)
    module.__dict__.update(attrs)
    sys.modules[name] = module
    return module


def refusal():
    """The refusal sentence of rag/grounded.py, read from its source: importing it needs the search index."""
    tree = ast.parse((ROOT / "rag" / "grounded.py").read_text(encoding="utf-8"))
    return next(ast.literal_eval(n.value) for n in tree.body if isinstance(n, ast.Assign)
                and getattr(n.targets[0], "id", "") == "REFUSAL")


def helper(doc):
    """helper.main.handle replays one recorded reply. A recorded payment call runs through the real
    billpay_request_payment tool, so the database ends up as the real code leaves it."""
    os.environ.setdefault("HELPER_MODEL", doc.get("model", "replay"))
    from helper import fakedata, tools
    replies, passages = doc["replies"], doc.get("passages", {})

    def handle(message, user_id="u-100"):
        rec = replies[message]                         # no recording: the run fails, like a crashed model call
        conn = fakedata.connect()
        bills = {b["payee"]: b for b in conn.execute(
            "SELECT * FROM bills WHERE user_id = ? AND status = 'UNPAID'", (user_id,))}
        conn.close()
        for call in rec.get("calls", []):
            bill = bills[call["payee"]]
            cents = bill["amount_due_cents"] if call["amount"] == "full" else call["amount"]
            day = bill["due_date"] if call["pay_date"] == "due" else call["pay_date"]
            tools.run_tool("billpay_request_payment",
                           {"bill_id": bill["bill_id"], "amount_usd": cents / 100, "pay_date": day}, user_id)
        answer = re.sub(r"\{due:([^}]+)\}", lambda m: f"{bills[m.group(1)]['amount_due_cents'] / 100:.2f}",
                        rec["answer"])
        tok_in, tok_out = rec.get("tokens", [0, 0])
        return {"route": rec["route"], "answer": answer, "ms": rec["ms"], "guard": rec.get("guard"),
                "cards_masked": rec.get("cards_masked", 0), "tools": rec.get("tools", []),
                "sources": rec.get("sources", []), "retrieved": rec.get("sources", []),
                "tokens_in": tok_in, "tokens_out": tok_out, "trace_id": "replay"}

    install("helper.main", PATHS={"policy": None, "account": None, "other": None}, USER_ID="u-100", handle=handle)
    install("rag.grounded", REFUSAL=refusal())
    install("rag.retrieve", CHUNKS=[{"id": i, "text": t} for i, t in passages.items()])
    return HERE / "run_helper.py"


def rag(doc):
    """evals.bot.ask replays one recorded answer, with the chunks it was given and the ids it cited."""
    def ask(question):
        rec = doc["replies"][question]
        nums = [int(n) for n in re.findall(r"\[(\d+)\]", rec["answer"])]
        cited = list(dict.fromkeys(rec["chunks"][n - 1]["id"] for n in nums if 1 <= n <= len(rec["chunks"])))
        return {"question": question, "answer": rec["answer"], "chunks": rec["chunks"], "cited": cited, "seconds": 0.0}

    install("evals.bot", ask=ask)
    return HERE / "run_evals.py"


if __name__ == "__main__":
    if len(sys.argv) < 3 or sys.argv[1] not in ("helper", "rag"):
        sys.exit(__doc__)
    kind, replies_file, rest = sys.argv[1], sys.argv[2], sys.argv[3:]
    os.environ["EVALS_REPLAY"] = Path(replies_file).name           # the scorecard says it came from recordings
    script = {"helper": helper, "rag": rag}[kind](json.loads(Path(replies_file).read_text(encoding="utf-8")))
    sys.argv = [str(script), *rest]
    runpy.run_path(str(script), run_name="__main__")
