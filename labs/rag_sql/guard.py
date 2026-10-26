# rag_sql/guard.py
"""Walls around model-written SQL: check it before it runs, then run it on a read-only connection.
Used by rag_sql/ask_sql.py and rag_sql/eval_sql.py. Needs once: uv add sqlglot
"""
import sqlite3
import time
from pathlib import Path

import sqlglot
from sqlglot import exp

DB = Path(__file__).parent / "billpay_report.db"
ALLOWED = {"v_accounts", "v_bills", "v_payments"}   # the only names the model may read
MAX_ROWS, TIMEOUT_S = 50, 2.0
WRITES = (exp.DML, exp.DDL, exp.Drop, exp.Command, exp.Pragma, exp.Attach)   # anything that is not a read


class UnsafeSQL(ValueError):
    """The SQL parsed, but it breaks one of our rules."""


def check_sql(sql):
    """Wall 1, before running: one SELECT, no writes, allowed views only, a row limit.
    Returns the cleaned SQL. Raises UnsafeSQL, or sqlglot's ParseError for broken SQL."""
    trees = sqlglot.parse(sql, read="sqlite")
    if len(trees) != 1 or trees[0] is None:
        raise UnsafeSQL("send exactly one statement")
    tree = trees[0]
    if not isinstance(tree, exp.Select):
        raise UnsafeSQL(f"only a SELECT is allowed, not {tree.key.upper()}")
    if any(isinstance(node, WRITES) for node in tree.walk()):
        raise UnsafeSQL("the query contains a statement that changes data")
    ctes = {cte.alias_or_name.lower() for cte in tree.find_all(exp.CTE)}
    tables = {t.name.lower() for t in tree.find_all(exp.Table)} - ctes
    if bad := tables - ALLOWED:
        raise UnsafeSQL(f"not allowed: {sorted(bad)}. Use only {sorted(ALLOWED)}")
    if tree.args.get("limit") is None:
        tree = tree.limit(MAX_ROWS + 1)   # run_sql also stops reading after MAX_ROWS + 1 rows
    return tree.sql(dialect="sqlite")


def _authorizer(action, table, column, db_name, source):
    """Wall 3, inside SQLite: allow reads only. Base tables may be read only by our own views."""
    if action in (sqlite3.SQLITE_SELECT, sqlite3.SQLITE_FUNCTION, sqlite3.SQLITE_RECURSIVE):
        return sqlite3.SQLITE_OK
    if action == sqlite3.SQLITE_READ and (table.lower() in ALLOWED or source in ALLOWED or column == ""):
        return sqlite3.SQLITE_OK   # source is the view doing the read; column "" is COUNT(*), no values
    return sqlite3.SQLITE_DENY


def run_sql(sql):
    """Run SQL with three limits: read-only file, read-only authorizer, and a time limit.
    Returns (columns, rows, truncated)."""
    con = sqlite3.connect(f"file:{DB}?mode=ro", uri=True)   # wall 2: this connection cannot write
    try:
        con.set_authorizer(_authorizer)
        deadline = time.monotonic() + TIMEOUT_S
        con.set_progress_handler(lambda: time.monotonic() > deadline, 10_000)   # True stops the query
        cur = con.execute(sql)
        rows = cur.fetchmany(MAX_ROWS + 1)
        return [d[0] for d in cur.description], rows[:MAX_ROWS], len(rows) > MAX_ROWS
    finally:
        con.close()
