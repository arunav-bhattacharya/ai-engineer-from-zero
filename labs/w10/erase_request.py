# w10/erase_request.py: one erase request, and the proof. It uses the memory store of "Forget for real". No model, no key.
# Run: uv run python -m w10.erase_request
import calendar
import json
import shutil
import tempfile
from datetime import date
from pathlib import Path

from memory.store import MemoryStore

KEEP = {"payments.jsonl": "a law asks for payment records"}      # an example: your lawyer gives the real list
WAIT = {"backup.db": "the backup goes away after 30 days"}       # nobody edits a backup, so write down its last day


def build(folder):
    """One user in four files: the memory store, the traces, the payments and a backup of the store."""
    store = MemoryStore(str(folder / "memory.db"))
    store.db.execute("PRAGMA secure_delete = OFF")   # the default; on Debian, a delete also clears the bytes
    store.remember("u-100", "landlord", "Maria Ortiz")
    store.say("u-100", "My landlord is Maria Ortiz.")
    store.answer("u-100", "Who is my landlord?")
    for i in range(6):
        store.say("u-100", f"Question {i} about my bill.")
    store.fold("u-100")                                          # the summary now has a copy too
    store.remember("u-200", "pay day", "the 15th")
    lines = {"traces.jsonl": [{"user_id": "u-100", "prompt": "My landlord is Maria Ortiz."},
                              {"user_id": "u-200", "prompt": "When is my pay day?"}],
             "payments.jsonl": [{"user_id": "u-100", "payment": "PAY-0042", "amount_usd": 84.20}]}
    for name, rows in lines.items():
        (folder / name).write_text("".join(json.dumps(r) + "\n" for r in rows))
    shutil.copy(folder / "memory.db", folder / "backup.db")
    return store


def find(folder, *values):
    """The proof: search the raw bytes of each file. A row count of 0 proves less."""
    return {f.name: sum(f.read_bytes().count(v.encode()) for v in values) for f in sorted(folder.iterdir())}


def due(received):
    """One month after the request: the limit of GDPR article 12(3) for the answer to the person."""
    year, month = received.year + received.month // 12, received.month % 12 + 1
    return date(year, month, min(received.day, calendar.monthrange(year, month)[1]))


def erase(store, folder, user_id):
    store.forget_user(user_id)
    store.db.execute("VACUUM")                                   # writes the file again, with no deleted text in it
    traces = folder / "traces.jsonl"
    rows = [json.loads(line) for line in traces.read_text().splitlines()]
    traces.write_text("".join(json.dumps(r) + "\n" for r in rows if r["user_id"] != user_id))


def report(number, received, left):
    """What you can show later. It has a request number, and no name and no user id."""
    out = {"request": number, "received": str(received), "answer by": str(due(received)), "places": {}}
    for name, count in left.items():
        out["places"][name] = (f"kept: {KEEP[name]}" if name in KEEP else f"waits: {WAIT[name]}" if name in WAIT
                               else "erased" if count == 0 else f"NOT ERASED: {count} left")
    return out


if __name__ == "__main__":
    with tempfile.TemporaryDirectory() as tmp:
        folder = Path(tmp)
        store = build(folder)
        show = lambda label: print(f"{label:22}", find(folder, "Maria Ortiz", "u-100"))
        show("before")
        store.forget_user("u-100")
        print(f"{'rows after the delete':22}", store.rows("u-100"))
        show("after forget_user()")
        erase(store, folder, "u-100")
        show("after erase()")
        print(json.dumps(report("ER-0007", date(2026, 1, 31), find(folder, "Maria Ortiz", "u-100")), indent=1))
