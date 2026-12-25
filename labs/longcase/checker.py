# longcase/checker.py
"""The checker of a case report: rules in code that compare the report with the data. It reads the same tools as the
agent, and not the message of the customer. So it cannot see a wish of the customer that the report forgot.
"""
import json

from pydantic import ValidationError

from longcase.cases import first_day
from longcase.contract import Report, letter_problems
from longcase.harness import Stop
from w08.loop_progress import Defect  # id, location, rule, evidence, fix_hint, blocking


def evidence(case, tool):
    """The rows that the report must agree with, read by code. None if no tool has a record of the payment.
    "No record" is an answer. FAILED is no answer: try one more time, then stop the run."""
    def read(name, value):
        for _ in range(2):
            text, err = tool(name, {"id": value})
            if not text.startswith("FAILED"):
                return None if err else json.loads(text)
        raise Stop(text)
    payment = read("get_payment", case["payment_id"])
    if payment is None:
        return None
    return {"payment": payment, "bill": read("get_bill", payment["bill_id"]),
            "accounts": read("get_customer", payment["customer_id"])["accounts"]}


def usable(ev):
    """The accounts that can pay: verified, and not the account that failed with R02 or R03."""
    pay = ev["payment"]
    return [a["account_id"] for a in ev["accounts"]
            if a["verified"] and (pay["return_code"] == "R01" or a["account_id"] != pay["account_id"])]


def check(report, ev):
    """The open defects of a report. An empty list passes. The id of a defect is rule:field, the same in each round."""
    out = []

    def must(rule, field, ok, hint):
        if not ok:
            out.append(Defect(f"{rule}:{field}", field, rule, repr(report.get(field)), hint))
    try:
        r = Report.model_validate(report).model_dump()
    except ValidationError as e:
        if not isinstance(report, dict):
            return [Defect("R1:report", "report", "R1", "no report", "the payment is on record, so write the report with all fields")]
        for x in e.errors():
            must("R1", str(x["loc"][0]), False, x["msg"])
        return out
    pay, bill, can_pay = ev["payment"], ev["bill"], usable(ev)
    for field, right in [("payment_id", pay["id"]), ("bill_id", bill["id"]), ("return_code", pay["return_code"]),
                         ("amount_usd", pay["amount_usd"])]:
        must("R2", field, r[field] == right, f"the data says {right}")
    allowed = ["open_dispute"] + ([] if pay["return_code"] == "R10" else ["new_payment"] if can_pay else ["add_account"])
    must("R3", "action", r["action"] in allowed, f"for this payment the policy allows: {' or '.join(allowed)}")
    if r["action"] == "new_payment":
        first, date_ok = first_day(pay), len(str(r["pay_date"])) == 10
        must("R4", "from_account", r["from_account"] in can_pay, f"a verified account that can pay: {' or '.join(can_pay) or 'none'}")
        must("R5", "pay_date", date_ok and r["pay_date"] >= first, f"YYYY-MM-DD, on or after {first}")
        late = 30 if date_ok and r["pay_date"] > bill["due_date"] else 0
        why = f"the bill is due on {bill['due_date']}"
    else:
        must("R4", "from_account", r["from_account"] is None, "null, because there is no new payment yet")
        must("R5", "pay_date", r["pay_date"] is None, "null, because there is no new payment yet")
        late, why = 0, "there is no pay date"
    dispute = r["action"] == "open_dispute"
    must("R6", "return_fee_usd", r["return_fee_usd"] == (0 if dispute else 25), "0 for a dispute, 25 for each other action")
    must("R6", "late_fee_usd", r["late_fee_usd"] == late, f"{late}: {why}")
    total = 0 if dispute else round(pay["amount_usd"] + 25 + late, 2)
    must("R7", "total_usd", r["total_usd"] == total, f"{total:.2f}: " + ("0 for a dispute" if dispute else "amount plus fees"))
    for problem in letter_problems(r):
        out.append(Defect(f"R8:letter:{problem.split('$')[0][:32]}", "letter", "R8", problem, "write a letter that agrees with the report"))
    return out
