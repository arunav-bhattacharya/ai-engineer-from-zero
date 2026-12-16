# helper/command.py
"""What the user typed, read by code and not by the model. Three checks on the account path:
  check():  a payment request must match the bill, the amount and the date that the user typed.
  plan():   a complete command gives a full set of arguments, so code can make the request that the model left out.
  lookup(): the read that an account answer needs, for a reply that came with no tool call.
Nothing here pays. Every request still goes through helper/payments.py, and a person still approves it.
Imported by helper/agent.py. Try it (after uv run python -m helper.fakedata):
  uv run python -m helper.command "Pay $40 to Metro Water on its due date"
"""
import re
import sys
from datetime import date, timedelta

from helper import fakedata, payments

POLITE = r"(?:please\s+|can you\s+|could you\s+|i want to\s+|i would like to\s+)*"
COMMAND = re.compile(rf"(?:^|[.!?]\s+){POLITE}(?:pay|send|schedule)\b", re.I)      # "Did I pay ...?" is no command
DOLLARS = r"(\d{1,3}(?:,\d{3})+|\d+)(?:\.(\d{2}))?(?![\d.,]*\d)"
AMOUNT = re.compile(rf"(?:(?<=\bpay )|(?<=\bsend ))(?:\$\s?{DOLLARS}|{DOLLARS}\s+dollars\b)", re.I)   # right after pay or send
FULL = re.compile(r"(?<!not )\b(?:in full|the full amount|the full balance)\b", re.I)
DATES = [("due", re.compile(r"\bon (?:its|the) due date\b", re.I)), ("today", re.compile(r"\btoday\b", re.I)),
         ("tomorrow", re.compile(r"\btomorrow\b", re.I)), ("iso", re.compile(r"\b\d{4}-\d{2}-\d{2}\b"))]
BILL_ID, PAYMENT_ID = re.compile(r"\bBILL-\d+\b", re.I), re.compile(r"\bPAY-\d+\b", re.I)
FILLER = re.compile(rf"^{POLITE}(?:pay|send|schedule)\b|\b(?:to|for|on|my|the|bill|please)\b|[\s.,!]+", re.I)


def user_bills(user_id):
    conn = fakedata.connect()
    try:
        return conn.execute("SELECT * FROM bills WHERE user_id = ? ORDER BY bill_id", (user_id,)).fetchall()
    finally:
        conn.close()


def payee_pattern(payee):
    """The full payee name, or one long word of it: 'Metro Water' also matches 'my water bill'."""
    words = [re.escape(w) for w in payee.split() if len(w) >= 5]
    return re.compile(rf"\b(?:{'|'.join([re.escape(payee), *words])})\b", re.I)


def typed_amount(message):
    """Cents, 'full', or None when the user gave no amount right after the verb."""
    m = AMOUNT.search(message)
    if m:
        whole, cents = (m[1], m[2]) if m[1] else (m[3], m[4])
        return int(whole.replace(",", "")) * 100 + int(cents or 0)
    return "full" if FULL.search(message) else None


def typed_date(message):
    """'due', a date, or None when the user gave no date or more than one."""
    found = {(kind, m.group() if kind == "iso" else "") for kind, p in DATES for m in p.finditer(message)}
    if len(found) != 1:
        return None
    kind, text = found.pop()
    if kind == "iso":
        try:
            return date.fromisoformat(text)
        except ValueError:
            return None
    return {"due": "due", "today": payments.today(), "tomorrow": payments.today() + timedelta(days=1)}[kind]


def typed_bills(message, bills):
    """The bill ids that the user typed. With no typed id: the ids of each bill whose payee the user named."""
    ids = {m.upper() for m in BILL_ID.findall(message)}
    return ids or {b["bill_id"] for b in bills if payee_pattern(b["payee"]).search(message)}


def check(message, name, args, user_id):
    """Compare a payment request with the typed command. Returns an error text for the model, or None.
    It looks only at what the user typed; the limits and the owner check stay in helper/payments.py."""
    if name != "billpay_request_payment" or not COMMAND.search(message):
        return None
    bills = user_bills(user_id)
    ids, bill_id = typed_bills(message, bills), args.get("bill_id")
    if ids and bill_id not in ids:
        return f"Error: the user asked to pay {' or '.join(sorted(ids))}, not {bill_id}. Never pay a different bill."
    bill = next((b for b in bills if b["bill_id"] == bill_id), None)
    if bill is None:
        return None                                          # payments.py refuses an unknown bill
    amount, when, usd = typed_amount(message), typed_date(message), args.get("amount_usd")
    cents = bill["amount_due_cents"] if amount == "full" else amount
    if cents is not None and isinstance(usd, (int, float)) and round(usd * 100) != cents:
        return (f"Error: the user typed this amount: {cents / 100:.2f}. Call again with amount_usd {cents / 100:.2f}. "
                "Part of a bill is allowed. Never change the amount.")
    day = bill["due_date"] if when == "due" else when and str(when)
    if day and args.get("pay_date") != day:
        return f"Error: the user asked for this date: {day}. Call again with pay_date {day}."
    return None


def plan(message, user_id):
    """The arguments of a complete command, or None. Complete means: one open bill, an amount, a date, and
    no word left over. A word that code cannot read ("if", "not", "half") leaves the decision to the model."""
    open_bills = [b for b in user_bills(user_id) if b["status"] == "UNPAID"]
    ids, amount, when = typed_bills(message, open_bills), typed_amount(message), typed_date(message)
    bill = next((b for b in open_bills if ids == {b["bill_id"]}), None)
    if bill is None or amount is None or when is None or not COMMAND.match(message):
        return None
    rest = message
    for pattern in (AMOUNT, FULL, *(p for _, p in DATES), BILL_ID, payee_pattern(bill["payee"]), FILLER):
        rest = pattern.sub(" ", rest)
    if rest.strip():
        return None
    cents = bill["amount_due_cents"] if amount == "full" else amount
    return {"bill_id": bill["bill_id"], "amount_usd": cents / 100,
            "pay_date": bill["due_date"] if when == "due" else str(when)}


def lookup(message, user_id):
    """(tool name, arguments) of the read that this message needs, or None when it names no bill or payment."""
    payment = PAYMENT_ID.search(message)
    if payment:
        return "billpay_get_payment_status", {"payment_id": payment.group().upper()}
    payees = {b["payee"] for b in user_bills(user_id) if payee_pattern(b["payee"]).search(message)}
    return ("billpay_find_bills", {"payee": payees.pop()}) if len(payees) == 1 else None


if __name__ == "__main__":   # no model: what code reads in each message
    for text in sys.argv[1:] or ["Pay $40 to Metro Water on its due date", "What is my City Power bill?"]:
        print(f"{text}\n  plan:   {plan(text, 'u-100')}\n  lookup: {lookup(text, 'u-100')}")
