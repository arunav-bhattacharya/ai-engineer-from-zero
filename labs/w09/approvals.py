# w09/approvals.py: a human approval step in code. Each approval is bound to one exact request,
# one person and one deadline, and every step (refusals too) goes to an audit log.
# Run: uv run python w08/billpay_db.py && uv run python w09/approvals.py
import hashlib
import json
import sqlite3
import time
import uuid
from pathlib import Path

HERE = Path(__file__).resolve().parent
DB_PATH = HERE / "approvals.db"
AUDIT_PATH = HERE / "audit.jsonl"
TTL_SECONDS = 15 * 60          # an approval request expires after 15 minutes


class ApprovalError(Exception):
    pass


def _db():
    conn = sqlite3.connect(DB_PATH)
    conn.row_factory = sqlite3.Row
    conn.execute("""CREATE TABLE IF NOT EXISTS approvals (request_id TEXT PRIMARY KEY, user_id TEXT,
                    tool TEXT, args TEXT, digest TEXT, status TEXT, expires REAL, approver TEXT)""")
    return conn


def digest(tool, args):
    """A fingerprint of the exact call. If one cent or one day changes, the fingerprint changes."""
    return hashlib.sha256(json.dumps([tool, args], sort_keys=True).encode()).hexdigest()[:16]


def audit(event, **fields):
    with open(AUDIT_PATH, "a") as f:
        f.write(json.dumps({"ts": round(time.time(), 3), "event": event, **fields}) + "\n")


def propose(user_id, tool, args):
    """Called when the model asks for a risky tool. Nothing runs yet; a person must decide."""
    rid, d = "APR-" + uuid.uuid4().hex[:8], digest(tool, args)
    with _db() as conn:
        conn.execute("INSERT INTO approvals VALUES (?, ?, ?, ?, ?, 'PENDING', ?, NULL)",
                     (rid, user_id, tool, json.dumps(args), d, time.time() + TTL_SECONDS))
    audit("proposed", request_id=rid, user_id=user_id, tool=tool, args=args, digest=d)
    return {"request_id": rid, "digest": d, "show_user": f"{tool} {json.dumps(args)}"}


def _problem(row, approver_id, digest_seen):
    if row is None:
        return "unknown request"
    if row["status"] != "PENDING":
        return f"already {row['status'].lower()}"
    if time.time() > row["expires"]:
        return "expired, so ask again"
    if approver_id != row["user_id"]:
        return "only the account holder can approve this"
    if digest_seen != row["digest"]:
        return "the request changed after it was shown"
    return None


def decide(request_id, approver_id, approve, digest_seen):
    """Called by the app when a person taps Approve or Deny. Every check fails closed."""
    with _db() as conn:
        row = conn.execute("SELECT * FROM approvals WHERE request_id = ?", (request_id,)).fetchone()
        problem = _problem(row, approver_id, digest_seen)
        status = "REFUSED" if problem else ("APPROVED" if approve else "DENIED")
        if not problem:
            conn.execute("UPDATE approvals SET status = ?, approver = ? WHERE request_id = ?",
                         (status, approver_id, request_id))
    audit(status.lower(), request_id=request_id, approver=approver_id, reason=problem)
    if problem:
        raise ApprovalError(problem)
    return status


def execute(request_id, run_tool):
    """Runs the approved call once. The UPDATE claims the row, so a second call finds nothing."""
    with _db() as conn:
        claimed = conn.execute("UPDATE approvals SET status = 'EXECUTED' WHERE request_id = ? "
                               "AND status = 'APPROVED'", (request_id,)).rowcount
        row = conn.execute("SELECT * FROM approvals WHERE request_id = ?", (request_id,)).fetchone()
    if not claimed:
        raise ApprovalError(f"not approved (status {row['status'] if row else 'missing'})")
    args = json.loads(row["args"])
    if digest(row["tool"], args) != row["digest"]:      # the stored call was changed after approval
        audit("refused", request_id=request_id, reason="stored arguments changed")
        raise ApprovalError("stored arguments changed")
    text, is_error = run_tool(row["tool"], args, row["user_id"])
    audit("executed", request_id=request_id, result=text, is_error=is_error)
    return text


if __name__ == "__main__":   # a demo with the Week 8 tools and no model
    from w08.billpay_tools import run_tool
    args = {"bill_id": "BILL-1001", "amount_usd": 84.20, "pay_date": time.strftime("%Y-%m-%d")}
    p = propose("u-100", "billpay_schedule_payment", args)
    print("shown to the user:", p["show_user"])
    for who, seen in (("u-999", p["digest"]), ("u-100", "0000"), ("u-100", p["digest"])):
        try:
            print(who, "->", decide(p["request_id"], who, True, seen))
        except ApprovalError as e:
            print(who, "-> refused:", e)
    print("execute:", execute(p["request_id"], run_tool))
    try:
        execute(p["request_id"], run_tool)
    except ApprovalError as e:
        print("execute again -> refused:", e)
