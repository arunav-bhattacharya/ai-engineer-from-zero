# w09/supervisor.py: orchestrator-workers for a bill review. One worker per payee, run in parallel,
# then a code checker, then one call to combine. Compare it with the single-call baseline.
# Run: uv run python w09/supervisor.py   then   uv run python w09/supervisor.py single
import json
import re
import sqlite3
import sys
import time
from concurrent.futures import ThreadPoolExecutor

from llm import chat
from w08 import billpay_tools as bp   # Week 8: run w08/billpay_db.py first

USER_ID = "u-100"
WORKER = "You review the bills for one payee. Write a one-line note: payee, amount due in dollars, anything unusual. Use only the data given."
LEAD = "You combine short bill notes into a summary of 3 lines or fewer. Do not add numbers that are not in the notes."
SINGLE = "You review a user's whole statement. Write one line per payee: payee, amount due in dollars, anything unusual."


def unpaid_by_payee(user_id):
    conn = sqlite3.connect(bp.DB_PATH)
    conn.row_factory = sqlite3.Row
    groups = {}
    for r in conn.execute("SELECT * FROM bills WHERE user_id = ? AND status = 'UNPAID'", (user_id,)):
        groups.setdefault(r["payee"], []).append({"bill_id": r["bill_id"], "payee": r["payee"],
                                                  "amount_due_usd": r["amount_due_cents"] / 100, "due_date": r["due_date"]})
    return groups


def worker(item):
    payee, bills = item   # this worker sees only its own payee: a small, clean context
    return payee, bills, chat([{"role": "user", "content": json.dumps(bills)}], system=WORKER)


def amounts_match(bills, note):
    """The checker is plain code: every dollar amount in the note must be a real amount due."""
    real = {f"{b['amount_due_usd']:.2f}" for b in bills}
    said = set(re.findall(r"\$(\d+\.\d{2})", note.replace(",", "")))
    return bool(said) and said <= real


def orchestrate(groups):
    with ThreadPoolExecutor(max_workers=4) as pool:          # fan out
        results = list(pool.map(worker, groups.items()))
    notes = []
    for payee, bills, note in results:                       # check before anything moves on
        ok = amounts_match(bills, note)
        print(("  ok    " if ok else "  FAIL  ") + note)
        notes.append(note if ok else f"{payee}: the note did not match the bill, so check it in the app.")
    summary = chat([{"role": "user", "content": "\n".join("- " + n for n in notes)}], system=LEAD)  # fan in
    return summary, len(results) + 1


def single(groups):
    return chat([{"role": "user", "content": json.dumps(groups)}], system=SINGLE), 1


if __name__ == "__main__":
    mode = sys.argv[1] if len(sys.argv) > 1 else "multi"
    start = time.time()
    text, calls = (single if mode == "single" else orchestrate)(unpaid_by_payee(USER_ID))
    print(text)
    print(f"[{mode}] {calls} model calls in {time.time() - start:.1f} s")
