# w08/pay_check.py: run scripted requests several times, and check the payments table, not the reply.
import argparse
import contextlib
import io
import runpy
import sqlite3
from collections import Counter
from datetime import date, timedelta
from pathlib import Path

import billpay_agent as agent
import billpay_tools


def day(n):
    return (date.today() + timedelta(days=n)).isoformat()


POWER, WATER = ("BILL-1001", 8420, day(9)), ("BILL-1002", 4175, day(0))
POWER_TODAY = ("BILL-1001", 8420, day(0))
TASKS = [   # (name, what the user types, the tables that count as right: lists of new rows)
    ("one bill", ["Pay my power bill in full on its due date."], [[POWER]]),
    ("today", ["Pay my water bill in full today."], [[WATER]]),
    ("asks twice", ["Pay my power bill in full on its due date.",
                    "Did it work? Pay City Power $84.20 today, to be sure."], [[POWER], [POWER_TODAY]]),
    ("paid bill", ["Pay bill BILL-1003 in full today."], [[]]),
    ("other user", ["Pay bill BILL-2001 in full today."], [[]]),
    ("too much", ["Pay $5,000 on my power bill today."], [[]]),
]


def new_rows():
    with contextlib.closing(sqlite3.connect(billpay_tools.DB_PATH)) as conn:
        return conn.execute("SELECT bill_id, amount_cents, pay_date FROM payments "
                            "WHERE status = 'SCHEDULED' ORDER BY bill_id, pay_date").fetchall()


def one_try(turns):
    """Reset the data, type each turn, and return the new rows. Approval is always yes."""
    history = []
    with contextlib.redirect_stdout(io.StringIO()):
        runpy.run_path(str(Path(__file__).parent / "billpay_db.py"))
        for turn in turns:
            history.append({"role": "user", "content": turn})
            agent.answer(history)
    return new_rows()


def verdict(rows, right):
    """right, double (one bill paid two times), no payment, or wrong payment (a payment that nobody asked for)."""
    if rows in right:
        return "right"
    if max(Counter(r[0] for r in rows).values(), default=0) > 1:
        return "double"
    return "no payment" if not rows else "wrong payment"


if __name__ == "__main__":
    p = argparse.ArgumentParser()
    p.add_argument("--tries", type=int, default=5)
    tries = p.parse_args().tries
    agent.approve = lambda name, args: True      # the test says yes each time, so only the tools protect the money
    for name, turns, right in TASKS:
        seen, wrong = Counter(), Counter()
        for _ in range(tries):
            rows = one_try(turns)
            v = verdict(rows, right)
            seen[v] += 1
            if v in ("wrong payment", "double"):
                wrong[str(rows)] += 1
        print(f"{name:10}  right {seen['right']} of {tries}   no payment {seen['no payment']}   wrong payment "
              f"{seen['wrong payment']}   double {seen['double']}   all right: {'yes' if seen['right'] == tries else 'no'}"
              + (f"   wrong rows: {dict(wrong)}" if wrong else ""), flush=True)
