# w09/app.py: two halves of one feature. Each function comes from its own agent, shortened.
# Run: uv run python w09/app.py


# agent 1: make a bill
def new_bill(payee, dollars, due):
    return {"payee": payee, "dollars": dollars, "due": due}


# agent 2: write the message for a late bill
def late_message(bill, today):
    payee = bill["payee"]
    amount = bill["amount"]
    due_date = bill["due_date"]
    if today > due_date:
        return f"Your {payee} bill of ${amount:.2f} is late. It was due on {due_date}."
    return ""


print(late_message(new_bill("City Power", 84.20, "2026-03-02"), "2026-03-09"))
