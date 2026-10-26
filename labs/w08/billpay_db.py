# w08/billpay_db.py: create w08/billpay.db with fake data. Run it again any time to reset.
import sqlite3
from datetime import date, timedelta
from pathlib import Path

DB_PATH = Path(__file__).parent / "billpay.db"   # the same file billpay_tools.py opens


def day(n):
    return (date.today() + timedelta(days=n)).isoformat()


conn = sqlite3.connect(DB_PATH)
conn.executescript("""
DROP TABLE IF EXISTS payments;
DROP TABLE IF EXISTS bills;
CREATE TABLE bills (
    bill_id TEXT PRIMARY KEY, user_id TEXT NOT NULL, payee TEXT NOT NULL,
    amount_due_cents INTEGER NOT NULL, due_date TEXT NOT NULL, status TEXT NOT NULL);
CREATE TABLE payments (
    payment_id TEXT PRIMARY KEY, bill_id TEXT NOT NULL REFERENCES bills,
    amount_cents INTEGER NOT NULL, pay_date TEXT NOT NULL, status TEXT NOT NULL,
    idem_key TEXT UNIQUE);
""")
conn.executemany("INSERT INTO bills VALUES (?, ?, ?, ?, ?, ?)", [
    ("BILL-1001", "u-100", "City Power", 8420, day(9), "UNPAID"),
    ("BILL-1002", "u-100", "Metro Water", 4175, day(16), "UNPAID"),
    ("BILL-1003", "u-100", "City Power", 7910, day(-21), "PAID"),
    ("BILL-2001", "u-200", "Metro Water", 5500, day(5), "UNPAID"),   # another user: u-100 never sees it
])
conn.executemany("INSERT INTO payments VALUES (?, ?, ?, ?, ?, NULL)", [
    ("PAY-0042", "BILL-1003", 7910, day(-23), "POSTED"),
    ("PAY-0043", "BILL-1002", 4175, day(-2), "FAILED"),
])
conn.commit()
print(f"{DB_PATH.name} ready:", conn.execute("SELECT COUNT(*) FROM bills").fetchone()[0], "bills")
