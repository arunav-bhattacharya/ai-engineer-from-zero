# longcase/cases.py
"""20 long cases with a known right answer, the invented bank data behind them, and five read-only tools.
A customer writes that a payment came back. The right answer comes from the spec of the case, in code.
Cases 1 to 12 are for the work. Cases 13 to 20 are kept back: run them one time, at the end.
Look at one case: uv run python -m longcase.cases C-02
"""
import json
import sys
from datetime import date, timedelta

TODAY = date(2027, 1, 4)
CODES = {"R01": "insufficient funds: the account did not have enough money", "R02": "account closed",
         "R03": "no account: the bank cannot find this account", "R10": "the account owner says: not authorized"}
POLICY = {
    "returned-payments": (
        "A returned payment costs $25. We never retry a returned payment: the customer approves a new payment for the "
        "same amount. After R01, the same account can pay again, and the first allowed day is 3 days after the return "
        "day. After R02 or R03, that account cannot pay. Use another account that is verified, and the first allowed "
        "day is the day after today. If the customer has no other verified account, the action is add_account, with no "
        "account and no pay date. The pay date is the day that the customer asks for. If the customer asks for no day, "
        "or for a day that is too early, use the first allowed day. If the customer names a verified account, use that "
        "one. If the code is R10, or if the customer says that they did not make the payment, the action is "
        "open_dispute: no new payment, no fees, and the total is 0."),
    "late-fees": (
        "The late fee is $30. It applies when the new pay date is after the due date of the bill. With no pay date, "
        "there is no late fee yet. The total is the payment amount, plus the returned payment fee, plus the late fee."),
}
PAYEES = ["City Power", "Metro Water", "Northside Gas", "Lakeview Internet"]
# id: (code, day of the return, due date, other accounts, the day asked for, the account asked for, dispute, message)
# An other account is (kind, verified). None in place of the code: no tool has a record of the payment.
SPECS = {
    "C-01": ("R01", 3, 20, [], None, None, False, "My payment {p} came back. What do I have to do now?"),
    "C-02": ("R01", 2, 8, [], 12, None, False,
             "hi, {p} bounced. I get my salary on 12 January, so please not before that day!!"),
    "C-03": ("R01", 4, 15, [], 5, None, False, "{p} was returned. Take it again tomorrow, the money is there now."),
    "C-04": ("R01", 3, 18, [("savings", True)], None, "savings", False,
             "Payment {p} failed, my checking account is always empty. Can you use my savings account this time?"),
    "C-05": ("R02", 3, 14, [("savings", True)], None, None, False, "Why did {p} come back? I want to pay this bill."),
    "C-06": ("R02", 2, 9, [("savings", True), ("joint", True)], 11, "joint", False,
             "I closed that account in December. {p} should go from our joint account, on 11 January."),
    "C-07": ("R02", 4, 16, [], None, None, False, "{p} came back and I do not know why. Please sort it out."),
    "C-08": ("R03", 3, 12, [("savings", False)], None, "savings", False,
             "The app says {p} was returned. Just take it from my new savings account."),
    "C-09": ("R10", 4, 19, [("savings", True)], None, None, False, "I see {p} on my list as returned. What is this?"),
    "C-10": ("R01", 3, 17, [("savings", True)], None, None, True,
             "What is {p}? I never made that payment, and I do not know this company."),
    "C-11": (None, 3, 17, [], None, None, False, "My payment {p} came back. How much do I owe now?"),
    "C-12": ("R03", 2, 3, [("savings", True)], None, None, False, "{p} did not go through, and the bill was due yesterday."),
    "C-13": ("R01", 2, 11, [], None, None, False, "Got a notice that {p} was returned. Next steps please."),
    "C-14": ("R01", 4, 10, [("savings", True)], 13, "savings", False,
             "sorry about {p}. From 13 January there is enough in my savings, take it from there on that day"),
    "C-15": ("R02", 3, 22, [("joint", True)], 18, None, False,
             "I changed banks, that is why {p} bounced. 18 January is a good day for me to pay."),
    "C-16": ("R02", 2, 13, [("savings", False)], None, None, False, "{p} was sent back. Can you fix this for me?"),
    "C-17": ("R03", 4, 6, [("savings", True), ("joint", True)], 8, "savings", False,
             "I typed a wrong number for {p}, I think. The savings account is right. Please pay on 8 January."),
    "C-18": ("R02", 3, 15, [("savings", True)], None, None, True,
             "Somebody used my old, closed account for {p}. It was not me!"),
    "C-19": ("R10", 2, 21, [], None, None, False, "Hello, {p} shows as returned and I was charged something?"),
    "C-20": (None, 2, 12, [], None, None, False, "Where is my money? {p} was returned last week."),
}
WORK, KEPT_BACK = list(SPECS)[:12], list(SPECS)[12:]


def day(n):
    return date(2027, 1, n).isoformat()


def build(case_id):
    """One case: the message, the tables that the tools read, and the right answer. The same in each run."""
    code, returned, due, others, ask_day, ask_account, dispute, message = SPECS[case_id]
    n = int(case_id[2:])
    amount = round(31.40 + (n * 37.85) % 190, 2)
    pay, bill, cus = f"PAY-{300 + n}", f"BILL-{700 + n}", f"CUS-{200 + n}"
    accounts = [{"account_id": f"ACC-{n}0", "kind": "checking", "verified": True}] + [
        {"account_id": f"ACC-{n}{i}", "kind": kind, "verified": ok} for i, (kind, ok) in enumerate(others, 1)]
    tables = {"get_customer": {cus: {"accounts": accounts}}, "get_payment": {}, "get_return_code": CODES,
              "get_bill": {bill: {"payee": PAYEES[n % 4], "amount_usd": amount, "due_date": day(due)}},
              "get_policy": POLICY}
    if code:
        tables["get_payment"][pay] = {"bill_id": bill, "customer_id": cus, "account_id": f"ACC-{n}0", "status": "RETURNED",
                                      "amount_usd": amount, "return_code": code, "returned_on": day(returned)}
    case = {"id": case_id, "customer_id": cus, "payment_id": pay, "message": message.format(p=pay), "tables": tables}
    if not code:
        return {**case, "truth": None}                       # the right end is: blocked
    facts = {"payment_id": pay, "bill_id": bill, "return_code": code, "amount_usd": amount}
    usable = [a for a in accounts if a["verified"] and (code == "R01" or a["account_id"] != f"ACC-{n}0")]
    named = [a for a in usable if a["kind"] == ask_account]
    if dispute or code == "R10":
        plan = {"action": "open_dispute", "from_account": None, "pay_date": None}
        fees = (0, 0, 0)
    elif not usable:
        plan, fees = {"action": "add_account", "from_account": None, "pay_date": None}, (25, 0, amount + 25)
    else:
        first = returned + 3 if code == "R01" else TODAY.day + 1
        when = max(ask_day or first, first)
        late = 30 if when > due else 0
        plan = {"action": "new_payment", "from_account": (named or usable)[0]["account_id"], "pay_date": day(when)}
        fees = (25, late, amount + 25 + late)
    money = dict(zip(("return_fee_usd", "late_fee_usd", "total_usd"), (round(float(f), 2) for f in fees)))
    return {**case, "truth": {**facts, **plan, **money}}


def tool_for(case):
    """The five tools for one case: tool(name, args) returns (text, is_error)."""
    def tool(name, args):
        table = case["tables"].get(name)
        if table is None:
            return f"Unknown tool {name}. The tools are {', '.join(case['tables'])}.", True
        key = str(next(iter(args.values()), ""))
        if key not in table:
            return f"No record {key!r}." + (f" Use one of {', '.join(table)}." if name == "get_policy" else ""), True
        row = table[key]
        return json.dumps({"id": key, **(row if isinstance(row, dict) else {"text": row})}), False
    return tool


def first_day(payment):
    """The first day that the policy allows for a new payment."""
    if payment["return_code"] == "R01":
        return (date.fromisoformat(payment["returned_on"]) + timedelta(days=3)).isoformat()
    return (TODAY + timedelta(days=1)).isoformat()


if __name__ == "__main__":
    print(json.dumps(build((sys.argv[1:] or ["C-02"])[0]), indent=1))
