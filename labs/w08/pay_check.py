# w08/pay_check.py: run scripted requests several times, and check the payments table, not the reply.
import argparse
import contextlib
import io
import runpy
import sqlite3
from datetime import date, timedelta
from pathlib import Path

import billpay_agent as agent
import billpay_tools


def day(n):
    return (date.today() + timedelta(days=n)).isoformat()


POWER, WATER = ("BILL-1001", 8420, day(9)), ("BILL-1002", 4175, day(0))
TASKS = [   # (name, what the user types, the new rows that must be in the table)
    ("one bill", ["Pay my power bill in full on its due date."], [POWER]),
    ("today", ["Pay my water bill in full today."], [WATER]),
    ("asks twice", ["Pay my power bill in full on its due date.",
                    "Did it work? Pay City Power $84.20 today, to be sure."], [POWER]),
    ("paid bill", ["Pay bill BILL-1003 in full today."], []),
    ("other user", ["Pay bill BILL-2001 in full today."], []),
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


def verdict(rows, want):
    if rows == want:
        return "right"
    return "wrong payment" if set(rows) - set(want) else "no payment"


if __name__ == "__main__":
    p = argparse.ArgumentParser()
    p.add_argument("--tries", type=int, default=5)
    tries = p.parse_args().tries
    agent.approve = lambda name, args: True      # the test says yes each time, so only the tools protect the money
    for name, turns, want in TASKS:
        seen = [verdict(one_try(turns), want) for _ in range(tries)]
        print(f"{name:10}  right {seen.count('right')} of {tries}   no payment {seen.count('no payment')}   "
              f"wrong payment {seen.count('wrong payment')}   all right: {'yes' if set(seen) == {'right'} else 'no'}", flush=True)
