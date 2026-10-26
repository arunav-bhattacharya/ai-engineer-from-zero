# helper/fakedata.py
"""Build helper/data/helper.db with seeded FAKE users, bills and payments. Every table the capstone
needs is created here, so later lessons add code, not migrations.
Needs once: uv add "faker==40.43.0"   (pinned: Faker output can change between versions)
Run from the repo root: uv run python -m helper.fakedata   (run it again any time to reset the data)
"""
import os
import sqlite3
from datetime import date, timedelta
from pathlib import Path

from faker import Faker

DB_PATH = os.getenv("HELPER_DB", str(Path(__file__).parent / "data" / "helper.db"))
SEED = 4321                               # same seed + same Faker version = same data
USERS = ["u-100", "u-101", "u-102"]
PAYEES = ["City Power", "Metro Water", "Northside Gas", "Lakeview Internet"]
CARD_LAST4 = ["4242", "0002", "9995"]     # from Stripe's test cards; we never store a full number

SCHEMA = """
DROP TABLE IF EXISTS payments; DROP TABLE IF EXISTS payment_requests;
DROP TABLE IF EXISTS bills; DROP TABLE IF EXISTS users;
CREATE TABLE users (user_id TEXT PRIMARY KEY, name TEXT NOT NULL, card_last4 TEXT NOT NULL);
CREATE TABLE bills (bill_id TEXT PRIMARY KEY, user_id TEXT NOT NULL REFERENCES users, payee TEXT NOT NULL,
                    amount_due_cents INTEGER NOT NULL, due_date TEXT NOT NULL, status TEXT NOT NULL);
CREATE TABLE payment_requests (request_id TEXT PRIMARY KEY, user_id TEXT NOT NULL, bill_id TEXT NOT NULL,
                    amount_cents INTEGER NOT NULL, pay_date TEXT NOT NULL, status TEXT NOT NULL,
                    expires_at REAL NOT NULL, decided_by TEXT);
CREATE TABLE payments (payment_id TEXT PRIMARY KEY, request_id TEXT, user_id TEXT NOT NULL,
                    bill_id TEXT NOT NULL, amount_cents INTEGER NOT NULL, pay_date TEXT NOT NULL,
                    status TEXT NOT NULL, idem_key TEXT UNIQUE);
"""


def day(n):
    return (date.today() + timedelta(days=n)).isoformat()


def connect(path=None):
    """Open the database with rows you can read by column name. The tools, the app and the evals use this.
    It reads DB_PATH when called, so an eval can point it at a fresh copy."""
    conn = sqlite3.connect(path or DB_PATH)
    conn.row_factory = sqlite3.Row
    return conn


def build(path=None):
    path = path or DB_PATH
    fake = Faker("en_US")
    fake.seed_instance(SEED)
    Path(path).parent.mkdir(parents=True, exist_ok=True)
    conn = sqlite3.connect(path)
    conn.executescript(SCHEMA)
    n = 1001
    for user_id, last4 in zip(USERS, CARD_LAST4):
        conn.execute("INSERT INTO users VALUES (?, ?, ?)", (user_id, fake.name(), last4))
        for payee in PAYEES[:2] + [fake.random_element(PAYEES[2:])]:
            conn.execute("INSERT INTO bills VALUES (?, ?, ?, ?, ?, 'UNPAID')",
                         (f"BILL-{n}", user_id, payee, fake.random_int(2500, 25000), day(fake.random_int(3, 25))))
            n += 1
    # History for u-100: one posted payment and one failed payment, for status questions.
    conn.execute("INSERT INTO bills VALUES ('BILL-0999', 'u-100', 'City Power', 7910, ?, 'PAID')", (day(-21),))
    conn.execute("INSERT INTO payments VALUES ('PAY-0042', NULL, 'u-100', 'BILL-0999', 7910, ?, 'POSTED', NULL)",
                 (day(-23),))
    conn.execute("INSERT INTO payments SELECT 'PAY-0043', NULL, user_id, bill_id, amount_due_cents, ?, 'FAILED', "
                 "NULL FROM bills WHERE bill_id = 'BILL-1002'", (day(-2),))
    conn.commit()
    return conn.execute("SELECT COUNT(*) FROM bills").fetchone()[0]


if __name__ == "__main__":
    print(f"{DB_PATH}: {build()} fake bills for {len(USERS)} fake users")
