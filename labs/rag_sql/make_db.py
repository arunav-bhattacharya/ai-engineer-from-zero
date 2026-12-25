# rag_sql/make_db.py
"""Create rag_sql/billpay_report.db: a tiny FAKE reporting copy of Acme BillPay data.
Run from the repo root: uv run python -m rag_sql.make_db   (run again any time to reset)
Base tables keep cents. Three views give the model clean names and dollars.
"""
import sqlite3
from pathlib import Path

DB = Path(__file__).parent / "billpay_report.db"

SCHEMA = """
DROP VIEW IF EXISTS v_payments; DROP VIEW IF EXISTS v_bills; DROP VIEW IF EXISTS v_accounts;
DROP TABLE IF EXISTS payment_methods; DROP TABLE IF EXISTS payments;
DROP TABLE IF EXISTS bills; DROP TABLE IF EXISTS accounts;
CREATE TABLE accounts (account_id TEXT PRIMARY KEY, holder_name TEXT, plan TEXT,
                       autopay INTEGER, opened_on TEXT);
CREATE TABLE bills (bill_id TEXT PRIMARY KEY, account_id TEXT REFERENCES accounts, payee TEXT,
                    amount_due_cents INTEGER, due_date TEXT, status TEXT);
CREATE TABLE payments (payment_id TEXT PRIMARY KEY, bill_id TEXT REFERENCES bills,
                       amount_cents INTEGER, paid_on TEXT, status TEXT, method TEXT);
CREATE TABLE payment_methods (account_id TEXT, card_last4 TEXT, bank_routing TEXT);  -- never for the model
CREATE VIEW v_accounts AS SELECT account_id, holder_name, plan, autopay AS autopay_on, opened_on FROM accounts;
CREATE VIEW v_bills AS SELECT bill_id, account_id, payee, amount_due_cents / 100.0 AS amount_due_usd,
                              due_date, status FROM bills;
CREATE VIEW v_payments AS SELECT p.payment_id, p.bill_id, b.account_id, p.amount_cents / 100.0 AS amount_usd,
                                 p.paid_on, p.status, p.method FROM payments p JOIN bills b USING (bill_id);
"""
ACCOUNTS = [("ACC-1001", "Dana Lee", "plus", 1, "2023-04-12"), ("ACC-1002", "Ravi Menon", "standard", 0, "2024-09-03"),
            ("ACC-1003", "Maria Gomez", "standard", 1, "2025-01-20"), ("ACC-1004", "Sam Okafor", "plus", 0, "2026-02-14")]
BILLS = [("BILL-1001", "ACC-1001", "City Power", 8420, "2026-09-25", "PAID"),
         ("BILL-1002", "ACC-1001", "Metro Water", 4175, "2026-10-28", "UNPAID"),
         ("BILL-1003", "ACC-1002", "City Power", 12050, "2026-10-05", "OVERDUE"),
         ("BILL-1004", "ACC-1002", "Northside Gas", 6300, "2026-10-22", "UNPAID"),
         ("BILL-1005", "ACC-1003", "Metro Water", 3990, "2026-09-18", "PAID"),
         ("BILL-1006", "ACC-1003", "City Power", 9100, "2026-10-30", "UNPAID"),
         ("BILL-1007", "ACC-1004", "Northside Gas", 5525, "2026-10-02", "OVERDUE"),
         ("BILL-1008", "ACC-1004", "City Power", 7700, "2026-10-26", "UNPAID")]
PAYMENTS = [("PAY-0041", "BILL-1001", 8420, "2026-09-24", "POSTED", "BANK"),
            ("PAY-0042", "BILL-1005", 3990, "2026-09-17", "POSTED", "DEBIT_CARD"),
            ("PAY-0043", "BILL-1003", 12050, "2026-10-04", "FAILED", "BANK"),
            ("PAY-0044", "BILL-1007", 5525, "2026-10-01", "FAILED", "DEBIT_CARD"),
            ("PAY-0045", "BILL-1002", 2000, "2026-10-10", "POSTED", "BANK"),
            ("PAY-0046", "BILL-1002", 2175, "2026-10-12", "FAILED", "BANK")]

con = sqlite3.connect(DB)
con.executescript(SCHEMA)
con.executemany("INSERT INTO accounts VALUES (?, ?, ?, ?, ?)", ACCOUNTS)
con.executemany("INSERT INTO bills VALUES (?, ?, ?, ?, ?, ?)", BILLS)
con.executemany("INSERT INTO payments VALUES (?, ?, ?, ?, ?, ?)", PAYMENTS)
con.execute("INSERT INTO payment_methods VALUES ('ACC-1001', '4242', '000000000')")  # fake
con.commit()
print(f"{DB.name} ready:", con.execute("SELECT COUNT(*) FROM v_payments").fetchone()[0], "payments")
