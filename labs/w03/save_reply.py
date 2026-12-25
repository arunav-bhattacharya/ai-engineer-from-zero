# w03/save_reply.py: a good reply goes into payments, a doubtful one into review
import sqlite3

from w03.business_rules import check


def open_db(path):
    db = sqlite3.connect(path)
    db.execute("CREATE TABLE IF NOT EXISTS payments (amount REAL, pay_date TEXT)")
    db.execute("CREATE TABLE IF NOT EXISTS review (message TEXT, reply TEXT, problems TEXT)")
    return db


def save(db, message, req):
    problems = check(req, message)
    if req.amount is None or req.pay_date is None:
        problems.append("no amount or no date")
    if problems:
        db.execute("INSERT INTO review VALUES (?, ?, ?)", (message, req.model_dump_json(), "; ".join(problems)))
        return "review"
    db.execute("INSERT INTO payments VALUES (?, ?)", (req.amount, req.pay_date))
    return "payments"
