# helper/transfer/grade.py
"""Grade the unseen transfer cases (helper/transfer/cases.json) against your payment module.
Your module needs propose, decide and execute (as in helper/payments.py) and one new function:
    bill_changed(conn, bill_id, status, amount_due_cents)
which the bill system calls when a dispute opens or closes. Each case runs on a fresh database.
Run from the repo root:
  uv run python -m helper.transfer.grade                              your helper/payments.py
  uv run python -m helper.transfer.grade --impl helper.transfer.answer  the worked answer
  uv run python -m helper.transfer.grade --save helper/transfer/result.json   keep the result for the rubric
Exit 0 only when every step and every final check passes.
"""
import argparse
import importlib
import json
import sqlite3
from datetime import date, timedelta
from pathlib import Path

from helper.fakedata import SCHEMA

CASES = json.loads((Path(__file__).with_name("cases.json")).read_text())


def fresh_db(start):
    conn = sqlite3.connect(":memory:", isolation_level=None)
    conn.row_factory = sqlite3.Row
    conn.executescript(SCHEMA)
    b = start["bill"]
    conn.execute("INSERT INTO users VALUES (?, 'Test User', ?)", (start["user"], start["card_last4"]))
    conn.execute("INSERT INTO bills VALUES (?, ?, ?, ?, ?, 'UNPAID')", (b["bill_id"], start["user"], b["payee"],
                 b["amount_due_cents"], str(date.today() + timedelta(days=b["due_in_days"]))))
    return conn


def run_case(impl, case, start=CASES["start"]):
    conn, user, bill = fresh_db(start), start["user"], start["bill"]["bill_id"]
    names, rows = {}, []
    pay_date = str(date.today() + timedelta(days=2))
    for i, s in enumerate(case["steps"], 1):
        try:
            if s["do"] == "propose":
                names[s["name"]] = impl.propose(conn, user, bill, s["amount_usd"], pay_date)["request_id"]
            elif s["do"] == "decide":
                impl.decide(conn, names[s["request"]], user, s["approve"])
            elif s["do"] == "execute":
                impl.execute(conn, names[s["request"]])
            elif s["do"] == "bill_changed":
                if not hasattr(impl, "bill_changed"):
                    raise NotImplementedError("your module has no bill_changed(conn, bill_id, status, amount_due_cents)")
                impl.bill_changed(conn, bill, s["status"], s["amount_due_cents"])
            got = "ok"
        except NotImplementedError as e:
            got = f"missing: {e}"
        except (ValueError, KeyError) as e:
            got = "refused"
            if isinstance(e, KeyError):
                got = f"error: no request named {e}"
        rows.append({"step": i, "do": s["do"], "want": s["want"], "got": got, "why": s.get("why", ""),
                     "ok": got == s["want"]})
    paid = [r["amount_cents"] for r in conn.execute("SELECT amount_cents FROM payments WHERE bill_id = ? "
                                                    "ORDER BY rowid", (bill,))]
    paid_requests = {r[0] for r in conn.execute("SELECT request_id FROM payments WHERE bill_id = ?", (bill,))}
    final = [{"check": f"payments on the bill are {case['expect']['payments_cents']} cents", "got": paid,
              "ok": paid == case["expect"]["payments_cents"]}]
    for n in case["expect"]["not_paid"]:
        final.append({"check": f"request '{n}' did not pay", "got": "paid" if names.get(n) in paid_requests else "not paid",
                      "ok": names.get(n) not in paid_requests})
    return {"id": case["id"], "steps": rows, "final": final, "duplicate_effect": len(paid) > 1,
            "passed": all(r["ok"] for r in rows + final)}


def main(argv=None):
    ap = argparse.ArgumentParser(description=__doc__.splitlines()[1])
    ap.add_argument("--impl", default="helper.payments")
    ap.add_argument("--save")
    a = ap.parse_args(argv)
    impl = importlib.import_module(a.impl)
    results = [run_case(impl, c) for c in CASES["cases"]]
    for r in results:
        print(f"{'PASS' if r['passed'] else 'FAIL'}  {r['id']}")
        for x in r["steps"] + r["final"]:
            if not x["ok"]:
                label = f"step {x['step']} {x['do']}: want {x['want']}, got {x['got']}" if "step" in x else f"{x['check']}: got {x['got']}"
                print(f"      {label}" + (f" ({x['why']})" if x.get("why") else ""))
    passed = sum(r["passed"] for r in results)
    print(f"{a.impl}: {passed} of {len(results)} transfer cases pass")
    if a.save:
        Path(a.save).write_text(json.dumps({"impl": a.impl, "cases": results, "passed": passed, "total": len(results),
                                            "duplicate_effect": any(r["duplicate_effect"] for r in results)}, indent=1))
    return 0 if passed == len(results) else 1


if __name__ == "__main__":
    raise SystemExit(main())
