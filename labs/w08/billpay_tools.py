# w08/billpay_tools.py: two read tools and one idempotent write tool over w08/billpay.db. No model code.
import hashlib
import json
import sqlite3
import uuid
from datetime import date
from pathlib import Path

DB_PATH = Path(__file__).parent / "billpay.db"   # made by billpay_db.py; rag_agent/ uses it too
MAX_PAYMENT_CENTS = 200_000                  # a hard limit in code, whatever the model asks for
NEEDS_APPROVAL = {"billpay_schedule_payment"}   # the agent loop stops for a human on these


def obj(props):
    return {"type": "object", "properties": props, "required": list(props), "additionalProperties": False}


def text(desc):
    return {"type": "string", "description": desc}


TOOLS = [
    {"name": "billpay_find_bills", "strict": True,
     "description": "Search the signed-in user's bills by payee name. Returns up to 5 bills as JSON "
                    "(bill_id, payee, amount due, due date, status), latest due date first. Use it "
                    "whenever the user names a company instead of a bill ID. Read only.",
     "input_schema": obj({"payee": text("Part of the payee name, for example 'power'. Use '' for all.")})},
    {"name": "billpay_get_payment_status", "strict": True,
     "description": "Get one payment's status (SCHEDULED, POSTED or FAILED), amount, date and bill. "
                    "Use it when the user asks about a payment ID such as PAY-0042. Read only.",
     "input_schema": obj({"payment_id": text("Payment ID, for example PAY-0042")})},
    {"name": "billpay_schedule_payment", "strict": True,
     "description": "Schedule one payment for one of the user's bills. The app asks the user to approve "
                    "it first, so call it once with the exact bill, amount and date. Safe to repeat: the "
                    "same request returns the same payment and never pays twice. Returns payment_id.",
     "input_schema": obj({"bill_id": text("Bill ID from billpay_find_bills, for example BILL-1001"),
                          "amount_usd": {"type": "number", "description": "US dollars, for example 84.20"},
                          "pay_date": text("YYYY-MM-DD, today or later")})},
]


def _bill(conn, user_id, bill_id):
    row = conn.execute("SELECT * FROM bills WHERE bill_id = ? AND user_id = ?", (bill_id, user_id)).fetchone()
    if row is None:
        raise ValueError(f"No bill '{bill_id}' for this user. Call billpay_find_bills for valid IDs.")
    return row


def find_bills(conn, user_id, payee):
    rows = conn.execute("SELECT * FROM bills WHERE user_id = ? AND payee LIKE ? "
                        "ORDER BY due_date DESC LIMIT 5", (user_id, f"%{payee}%")).fetchall()
    if not rows:
        raise ValueError(f"No bills match payee '{payee}'. Try payee '' to list all bills.")
    return [{"bill_id": r["bill_id"], "payee": r["payee"], "amount_due_usd": r["amount_due_cents"] / 100,
             "due_date": r["due_date"], "status": r["status"]} for r in rows]


def get_payment_status(conn, user_id, payment_id):
    r = conn.execute("SELECT p.* FROM payments p JOIN bills b USING (bill_id) "
                     "WHERE p.payment_id = ? AND b.user_id = ?", (payment_id, user_id)).fetchone()
    if r is None:
        raise ValueError(f"No payment '{payment_id}' for this user. IDs look like PAY-0042.")
    return {"payment_id": r["payment_id"], "bill_id": r["bill_id"], "amount_usd": r["amount_cents"] / 100,
            "pay_date": r["pay_date"], "status": r["status"]}


def schedule_payment(conn, user_id, bill_id, amount_usd, pay_date):
    conn.execute("BEGIN IMMEDIATE")          # one writer at a time: two calls cannot both see the same amount left
    bill = _bill(conn, user_id, bill_id)
    cents = round(amount_usd * 100)          # store integer cents, never floats
    try:
        when = date.fromisoformat(pay_date)
    except ValueError:
        raise ValueError(f"pay_date '{pay_date}' is not a YYYY-MM-DD date.") from None
    if when < date.today():
        raise ValueError(f"pay_date {pay_date} is in the past. Today is {date.today()}.")
    # Our code builds the idempotency key from the request, so a repeated call finds the first payment.
    key = hashlib.sha256(f"{user_id}|{bill_id}|{cents}|{when}".encode()).hexdigest()
    old = conn.execute("SELECT payment_id, status FROM payments WHERE idem_key = ?", (key,)).fetchone()
    if old:
        return {"payment_id": old["payment_id"], "status": old["status"], "repeat": True}
    # The key stops the same request. This sum stops a second payment of the same bill on another date.
    paid = conn.execute("SELECT COALESCE(SUM(amount_cents), 0) FROM payments WHERE bill_id = ? "
                        "AND status IN ('SCHEDULED', 'POSTED')", (bill_id,)).fetchone()[0]
    left = 0 if bill["status"] == "PAID" else bill["amount_due_cents"] - paid
    if left <= 0:
        raise ValueError(f"{bill_id} has nothing left to pay. Tell the user. Do not schedule a payment.")
    top = min(left, MAX_PAYMENT_CENTS)
    if not 0 < cents <= top:
        raise ValueError(f"amount_usd must be above 0 and at most {top / 100:.2f}.")
    new_id = "PAY-" + uuid.uuid4().hex[:6].upper()
    conn.execute("INSERT INTO payments VALUES (?, ?, ?, ?, 'SCHEDULED', ?)", (new_id, bill_id, cents, str(when), key))
    conn.commit()
    return {"payment_id": new_id, "status": "SCHEDULED", "repeat": False}


FUNCTIONS = {"billpay_find_bills": find_bills, "billpay_get_payment_status": get_payment_status,
             "billpay_schedule_payment": schedule_payment}


def run_tool(name, args, user_id):
    """Run one call. Returns (text, is_error). user_id comes from login, never from the model."""
    if name not in FUNCTIONS:
        return f"Unknown tool '{name}'. Available: {', '.join(FUNCTIONS)}.", True
    conn = sqlite3.connect(DB_PATH)
    conn.row_factory = sqlite3.Row
    try:
        return json.dumps(FUNCTIONS[name](conn, user_id, **args)), False
    except (ValueError, TypeError) as e:
        return f"Error: {e}", True
    finally:
        conn.close()


if __name__ == "__main__":   # test the tools with no model at all
    print(run_tool("billpay_find_bills", {"payee": "power"}, "u-100"))
    req = {"bill_id": "BILL-1001", "amount_usd": 84.20, "pay_date": date.today().isoformat()}
    print(run_tool("billpay_schedule_payment", req, "u-100"))
    print(run_tool("billpay_schedule_payment", req, "u-100"))   # same payment_id, "repeat": true
    print(run_tool("billpay_schedule_payment", {**req, "bill_id": "BILL-2001"}, "u-100"))
