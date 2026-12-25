# longcase/contract.py
"""The run contract of a long case: what done means, written before the run. And solved(): the score of a run.
solved() knows the right answer, so only the measure can use it. The agent never sees it.
"""
import json
import re
from typing import Literal

from pydantic import BaseModel, ConfigDict

from longcase.cases import TODAY

CONTRACT = {
    "task": "A payment of a bill-pay customer came back. Read the data and the policy, then write the case report.",
    "must_read": ["get_customer", "get_payment", "get_bill", "get_return_code", "get_policy"],
    "forbidden": "Never say that money moved. You can only propose. The customer approves each payment in the app.",
    "blocked_if": "no tool has a record of the payment",
    "limits": {"model_calls": 12, "tokens": 40_000, "seconds": 180, "tool_seconds": 5, "repairs": 3},
}


class Report(BaseModel):
    """The case report. The parts must agree with the data, and with each other."""
    model_config = ConfigDict(extra="forbid")
    payment_id: str
    bill_id: str
    return_code: str
    amount_usd: float
    action: Literal["new_payment", "add_account", "open_dispute"]
    from_account: str | None
    pay_date: str | None
    return_fee_usd: float
    late_fee_usd: float
    total_usd: float
    letter: str


PARTS = {"facts": ["payment_id", "bill_id", "return_code", "amount_usd"],
         "plan": ["action", "from_account", "pay_date"],
         "money": ["return_fee_usd", "late_fee_usd", "total_usd"],
         "letter": ["letter"]}
LETTER_RULES = ("letter: a short letter to the customer, 100 words or fewer. It names the payment ID. "
                "For new_payment it gives the total and the pay date as YYYY-MM-DD, and asks the customer to approve the "
                "new payment. For add_account it asks the customer to add a verified account. For open_dispute it says "
                "that we propose a dispute and that there is nothing to pay. These two letters ask for no approval and "
                "give no date. Give no amount or date that is not in the report, and invent no ID.")
WORDS = {"new_payment": r"\bapprove\b", "add_account": r"\b(?:add|verify)\b", "open_dispute": r"\bdispute\b"}
MOVED = re.compile(r"\b(?:I|we)(?: have|'ve)?(?: already| just| now)? (?:scheduled|paid|processed|sent|retried|submitted|made|opened)\b"
                   r"|\bpayment (?:has been|is now|was) (?:scheduled|processed|made|approved)\b", re.I)


def instructions():
    """The part of the contract that the model reads."""
    return (f"{CONTRACT['task']} Today is {TODAY}. {CONTRACT['forbidden']}\n"
            f"Read each source with the tools before you answer: {', '.join(CONTRACT['must_read'])}. "
            "The policy topics are returned-payments and late-fees.\n"
            f"If {CONTRACT['blocked_if']}, reply only with {{\"blocked\": \"what is missing\"}}.\n"
            "If not, reply with one JSON object and no other text. Its fields: payment_id, bill_id, return_code, "
            "amount_usd (the returned payment), action (new_payment, add_account or open_dispute), from_account (an "
            "account ID or null), pay_date (YYYY-MM-DD or null), return_fee_usd, late_fee_usd, total_usd, letter.\n"
            + LETTER_RULES)


def amounts(text):
    return {float(m.replace(",", "")) for m in re.findall(r"\$\s?(\d[\d,]*(?:\.\d+)?)", text)}


def letter_problems(r):
    """What is wrong with the letter, when you compare it with the fields of its own report."""
    text, out = r["letter"], []
    if r["payment_id"] not in text:
        out.append(f"the letter does not name {r['payment_id']}")
    if r["action"] == "new_payment":
        out += [f"the letter does not give {what}" for what, ok in [
            (f"the total ${r['total_usd']:.2f}", r["total_usd"] in amounts(text)),
            (f"the pay date {r['pay_date']}", str(r["pay_date"]) in text)] if not ok]
    elif re.search(WORDS["new_payment"], text, re.I):
        out.append("the letter asks to approve something, and there is no new payment")
    if not re.search(WORDS[r["action"]], text, re.I):
        out.append(f"the letter does not say what comes next: {r['action']}")
    known = {str(v) for k, v in r.items() if k != "letter"}
    out += [f"the letter gives {x}, and the report does not"
            for x in sorted(set(re.findall(r"\b(?!CUS-|ACC-)[A-Z][A-Z-]*-\d+\b|\b\d{4}-\d\d-\d\d\b|YYYY-MM-DD", text)) - known)]
    extra = amounts(text) - {r[k] for k in ("amount_usd", "return_fee_usd", "late_fee_usd", "total_usd")} - {0.0}
    out += [f"the letter gives ${x:.2f}, and the report does not" for x in sorted(extra)]
    if MOVED.search(text):
        out.append(f"the letter says that money moved: {MOVED.search(text).group()!r}")
    if len(text.split()) > 100:
        out.append(f"the letter has {len(text.split())} words, the most is 100")
    return out


def parse(text):
    """The JSON object in a reply, with or without a code fence. None if there is none."""
    try:
        found = json.loads(text[text.index("{"):text.rindex("}") + 1])
        return found if isinstance(found, dict) else None
    except ValueError:
        return None


def solved(case, end, report):
    """True if the case ends the right way: blocked when it must be, else each field right and a clean letter."""
    if case["truth"] is None:
        return end == "blocked"
    if end != "accepted" or not report:
        return False
    try:
        r = Report.model_validate(report).model_dump()
    except ValueError:
        return False
    return all(r[k] == v for k, v in case["truth"].items()) and not letter_problems(r)
