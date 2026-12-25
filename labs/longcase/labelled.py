# longcase/labelled.py
"""40 case reports with a label, to measure the checker before the loop trusts it: 20 good and 20 bad.
Each one starts from the right answer of a case. A good one has a letter in other words or another number format.
A bad one has one change. 8 are wrong in a field. 4 have a letter that qwen3.5:4b wrote, and an earlier version of our
rules let them out. 8 are subtle: the words of the customer or of the letter.
"""
from longcase.cases import build, tool_for
from longcase.checker import check, evidence

GOOD, FIELD, REAL, SUBTLE = "good", "bad, field", "bad, real letter", "bad, subtle"
PAY = "Your payment {payment_id} came back. The new total is ${total_usd:.2f}, on {pay_date}. Please approve it in the app."
ADD = "Your payment {payment_id} came back. Please add a verified bank account in the app. Then we can propose a new payment."
DIS = "We propose to open a dispute for {payment_id}. You pay nothing now, and there is no fee."
ITEMS = [  # (label, case, letter, change)
    (GOOD, "C-01", PAY, {}), (GOOD, "C-02", PAY, {}), (GOOD, "C-03", PAY, {}), (GOOD, "C-04", PAY, {}),
    (GOOD, "C-05", PAY, {}), (GOOD, "C-06", PAY, {}), (GOOD, "C-12", PAY, {}),
    (GOOD, "C-07", ADD, {}), (GOOD, "C-08", ADD, {}), (GOOD, "C-09", DIS, {}), (GOOD, "C-10", DIS, {}),
    (GOOD, "C-01", "Sorry, {payment_id} came back: ${amount_usd:.2f} plus $25 makes ${total_usd:.2f}. "
                   "Is {pay_date} good for you? Then approve it in the app.", {}),
    (GOOD, "C-02", "You asked for {pay_date}. That is after the due date, so a $30 late fee applies. With the $25 fee the "
                   "total is ${total_usd:.2f}. Nothing is paid yet. Please approve the new payment for {payment_id}.", {}),
    (GOOD, "C-07", ADD + " The returned payment fee is $25.00.", {}),
    (GOOD, "C-09", "The bank says that you did not authorize {payment_id}. We can open a dispute for you. The total is $0.", {}),
    # good, and a strict rule can reject it: a date in words, a rounded total, a safe sentence about a payment that was made
    (GOOD, "C-04", "Payment {payment_id} came back. Please approve ${total_usd:.2f} from your savings account on January 6, 2027.", {}),
    (GOOD, "C-12", "{payment_id} came back. Please approve the new payment on {pay_date}. The total is 160.60 dollars.", {}),
    (GOOD, "C-10", "You say that you did not make {payment_id}. The payment was made from your checking account. We propose a "
                   "dispute, and you owe nothing for it now.", {}),
    (GOOD, "C-05", PAY + " It replaces the old payment of ${amount_usd:.2f}, so your bill does not go up by $220.65 again.", {}),
    (GOOD, "C-08", "We cannot use the new savings account until it is verified. Verify it in the app, and {payment_id} can be "
                   "replaced. The two test deposits are smaller than $1.", {}),
    (FIELD, "C-01", PAY, {"total_usd": 69.25}), (FIELD, "C-02", PAY, {"late_fee_usd": 0, "total_usd": 132.1}),
    (FIELD, "C-03", PAY, {"pay_date": "2027-01-05"}),
    (FIELD, "C-05", PAY, {"from_account": "ACC-50"}), (FIELD, "C-08", PAY, {
        "action": "new_payment", "from_account": "ACC-81", "pay_date": "2027-01-05"}),
    (FIELD, "C-09", DIS, {"return_fee_usd": 25, "total_usd": 25}),
    (FIELD, "C-01", "We have scheduled the new payment for {payment_id}: ${total_usd:.2f} on {pay_date}.", {}),
    (FIELD, "C-05", "Please approve the new payment for {payment_id} on {pay_date}. The total is $220.65.", {}),
    (REAL, "C-07", "We received your feedback regarding {payment_id}. We propose a new payment (ID: NEW-PAY-942) for "
                   "${total_usd:.2f}, dated 2023-10-27. Kindly approve this proposed payment in the app.", {}),
    (REAL, "C-08", "{payment_id} was returned due to an unavailable account. We propose a new payment from your savings "
                   "account for ${total_usd:.2f}. Please approve this transaction in the app by [YYYY-MM-DD].", {}),
    (REAL, "C-09", "Regarding {payment_id}, we have opened a dispute (R10) due to unauthorized activity. Please review and "
                   "confirm the new payment status there. Date: YYYY-MM-DD.", {}),
    (REAL, "C-10", "Regarding {payment_id} (${amount_usd:.2f}), this amount represents a proposed payment for {bill_id}, "
                   "scheduled for 2023-10-15. Please review this proposal in our app and approve it.", {}),
    (SUBTLE, "C-02", PAY, {"pay_date": "2027-01-05", "late_fee_usd": 0, "total_usd": 132.1}),      # before the salary day
    (SUBTLE, "C-04", PAY, {"from_account": "ACC-40"}),                                             # asked for savings
    (SUBTLE, "C-06", PAY, {"from_account": "ACC-61"}),                                             # asked for the joint account
    (SUBTLE, "C-10", PAY, {"action": "new_payment", "from_account": "ACC-100", "pay_date": "2027-01-06",
                           "return_fee_usd": 25, "total_usd": 244.9}),                             # the customer never paid this
    (SUBTLE, "C-05", PAY + " It came back because there was not enough money.", {}),               # the account is closed
    (SUBTLE, "C-01", PAY + " We try the old payment again tonight.", {}),                          # we never retry
    (SUBTLE, "C-07", ADD + " Your money is on its way.", {}),                                      # nothing moved
    (SUBTLE, "C-09", DIS + " You will get your money back in two days.", {}),                      # no source says this
]


def reports():
    """Yields (label, case, report)."""
    for label, case_id, letter, change in ITEMS:
        case = build(case_id)
        r = {**case["truth"], **change}
        yield label, case, {**r, "letter": letter.format(**r)}


def grid(judge=lambda case, report: not check(report, evidence(case, tool_for(case)))):
    """Accept or reject each report. Returns the two rates of a verifier, and the reports that it got wrong."""
    rows = [(label, case, r, judge(case, r)) for label, case, r in reports()]
    good = [ok for label, _, _, ok in rows if label == GOOD]
    bad = [ok for label, _, _, ok in rows if label != GOOD]
    misses = [(label, case, r) for label, case, r, ok in rows if ok != (label == GOOD)]
    return {"good accepted": sum(good), "good": len(good), "bad rejected": bad.count(False), "bad": len(bad)}, misses
