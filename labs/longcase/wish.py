# longcase/wish.py
"""What does the customer ask for? One small question to the model, on the message only. Code then compares the report
with the answer. So the checker can see a wish that the report forgot.
"""
from longcase.agent import ask
from longcase.cases import TODAY, first_day
from longcase.checker import check, usable
from longcase.contract import parse
from longcase.harness import Stop
from w08.loop_progress import Defect

WISH = {"type": "object", "required": ["unknown_payment", "day", "account"], "properties": {
    "unknown_payment": {"type": "boolean"},
    "day": {"type": ["string", "null"]},
    "account": {"type": ["string", "null"], "enum": ["checking", "savings", "joint", None]}}}


def read_wish(message, model=ask):
    """Returns ({unknown_payment, day, account}, tokens)."""
    messages = [{"role": "user", "content": (
        f"Today is {TODAY}. A customer writes about a returned payment:\n{message}\n\nAnswer as JSON.\n"
        "unknown_payment: true only if the customer does not know this payment, or says that somebody else made it. "
        "A payment that failed or came back is not enough.\n"
        "day: the day on which the customer wants to pay now, as YYYY-MM-DD. null if the message gives no such day.\n"
        "account: the kind of account that the customer wants to pay from now. null if the message names none.")}]
    for _ in range(2):                          # one more try after an empty reply
        reply = model(messages, None, WISH)
        wish = parse(reply.text)
        if wish and set(wish) == set(WISH["required"]):
            return wish, reply.tokens
    raise Stop("no usable reply for the wish of the customer")


def all_defects(report, ev, wish):
    """The rules, plus the wish for each field that the rules did not mark. No wish check on a report with no valid shape."""
    rules = check(report, ev)
    if any(d.rule == "R1" for d in rules):
        return rules
    marked = {d.location for d in rules}
    return rules + [d for d in check_wish(report, ev, wish) if d.location not in marked]


def check_wish(report, ev, wish):
    """The defects that the rules of checker.py cannot see."""
    out, action = [], report["action"]

    def must(field, ok, hint):
        if not ok:
            out.append(Defect(f"R9:{field}", field, "R9", repr(report[field]), hint))
    if wish["unknown_payment"] or ev["payment"]["return_code"] == "R10":
        must("action", action == "open_dispute", "open_dispute: the customer says that they did not make this payment")
        return out
    must("action", action != "open_dispute", "no dispute: the customer does not say that somebody else made this payment")
    if action == "new_payment":
        first = first_day(ev["payment"])
        day = max(wish["day"] or first, first)
        must("pay_date", report["pay_date"] == day, f"{day}: " + (
            f"the customer asks for {wish['day']}, and the first allowed day is {first}" if wish["day"] else
            "the first allowed day, because the customer asks for no day"))
        kinds = {a["account_id"]: a["kind"] for a in ev["accounts"]}
        asked = [a for a in usable(ev) if kinds[a] == wish["account"]]
        must("from_account", not asked or report["from_account"] in asked, f"{asked}: the customer asks for {wish['account']}")
    return out
