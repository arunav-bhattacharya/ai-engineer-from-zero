# longcase/parts.py
"""The four parts of the report: who reads from whom, the task and the data of each part, and which part failed.

    read -> facts ---------> letter
         -> plan -> money -> letter
"""
from longcase.cases import TODAY
from longcase.contract import CONTRACT, LETTER_RULES, PARTS, Report

PARENTS = {"facts": [], "plan": [], "money": ["plan"], "letter": ["facts", "plan", "money"]}
TASK = {
    "facts": "Copy the facts of the returned payment. amount_usd is the amount of the payment.",
    "plan": "Choose what to propose, by the policy. action: new_payment, add_account or open_dispute. from_account: the "
            "account that pays, or null. pay_date: YYYY-MM-DD, or null.",
    "money": "Work out the fees and the total, by the policy and the plan. Give 0 for a fee that does not apply.",
    "letter": f"Write the letter to the customer. {CONTRACT['forbidden']} {LETTER_RULES}",
}


def schema_of(part):
    whole = Report.model_json_schema()
    return {**whole, "required": PARTS[part], "properties": {k: whole["properties"][k] for k in PARTS[part]}}


def inputs(part, case, ev, done):
    """Each part gets only the data that it needs. This is also what its key depends on."""
    if part == "facts":
        return {"payment": ev["payment"], "bill": ev["bill"]}
    if part == "plan":
        return {"today": str(TODAY), "message of the customer": case["message"], "payment": ev["payment"],
                "accounts": ev["accounts"], "policy": ev["policy"]["returned-payments"]}
    if part == "money":
        return {"amount_usd": ev["payment"]["amount_usd"], "due_date": ev["bill"]["due_date"], "plan": done["plan"],
                "policy": list(ev["policy"].values())}
    return {"message of the customer": case["message"], "return code": ev["code"], **done["facts"], **done["plan"], **done["money"]}


def in_code(part, ev, plan):
    """The parts that need no model: a copy, and a sum. The other two parts read or write words."""
    pay, bill = ev["payment"], ev["bill"]
    if part == "facts":
        return {"payment_id": pay["id"], "bill_id": bill["id"], "return_code": pay["return_code"], "amount_usd": pay["amount_usd"]}
    if plan["action"] == "open_dispute":
        return {"return_fee_usd": 0, "late_fee_usd": 0, "total_usd": 0}
    late = 30 if plan["pay_date"] and plan["pay_date"] > bill["due_date"] else 0
    return {"return_fee_usd": 25, "late_fee_usd": late, "total_usd": round(pay["amount_usd"] + 25 + late, 2)}


def first_failed(defects):
    """The failed parts with no failed parent. A part after them runs again anyway, with new inputs."""
    owner = {field: part for part, fields in PARTS.items() for field in fields}
    failed = {owner[d.location] for d in defects}
    top = [p for p in PARENTS if p in failed and not failed & set(PARENTS[p])]
    return {p: [d for d in defects if owner[d.location] == p] for p in top}
