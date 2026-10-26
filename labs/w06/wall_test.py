# w06/wall_test.py
"""Throw bad SQL at the walls on purpose and see which one stops each query. No model call.
Run: uv run python w06/wall_test.py   (after uv run python -m rag_sql.make_db)
"""
import sqlite3

import sqlglot

from rag_sql.guard import UnsafeSQL, check_sql, run_sql

TESTS = ["SELECT COUNT(*) FROM v_bills WHERE status = 'OVERDUE'",   # fine
         "DELETE FROM payments WHERE status = 'FAILED'",             # a write
         "SELECT card_last4 FROM payment_methods",                   # not on the allow-list
         "SELECT * FROM v_bills; DROP TABLE bills",                  # two statements
         "SELECT FROM WHERE"]                                       # broken SQL
for sql in TESTS:
    try:
        print(f"ran       {run_sql(check_sql(sql))[1]}   <- {sql}")
    except UnsafeSQL as e:
        print(f"wall 1    {e}   <- {sql}")
    except sqlglot.errors.ParseError as e:
        print(f"no parse  {str(e).splitlines()[0][:40]}   <- {sql}")
    except sqlite3.Error as e:
        print(f"database  {e}   <- {sql}")
