# rag_sql/ask_sql.py
"""Text-to-SQL over the fake reporting database: schema slice, SQL, check, run, answer.
Run from the repo root: uv run python -m rag_sql.make_db   then
    uv run python -m rag_sql.ask_sql "Which payee has the largest total of unpaid bills?"
"""
import json
import re
import sqlite3
import sys

import sqlglot

from llm import chat
from rag_sql.guard import UnsafeSQL, check_sql, run_sql

MAX_TRIES = 3   # first try plus two repairs
REFUSAL = "I can't answer that from the bill-payment data."
VIEWS = {  # view: (what one row means, columns, words in a question that point here)
    "v_accounts": ("One row per customer account.",
                   "account_id, holder_name, plan, autopay_on (1 or 0), opened_on", ["account", "plan", "autopay"]),
    "v_bills": ("One row per bill. Each bill belongs to one account.",
                "bill_id, account_id, payee, amount_due_usd, due_date, status", ["bill", "due", "payee", "owe"]),
    "v_payments": ("One row per payment attempt for a bill. Only POSTED payments moved money.",
                   "payment_id, bill_id, account_id, amount_usd, paid_on, status, method", ["paid", "payment"]),
}
SAMPLES = {"v_accounts": ["plan"], "v_bills": ["status", "payee"], "v_payments": ["status", "method"]}
SQL_SYSTEM = """You write one SQLite SELECT query for a bill-payment service's reporting database.
Use only these views:
{schema}
Rules:
- Dates are text like 2026-10-05. Amounts are US dollars.
- Reply with the SQL only. Never write a statement that changes data.
- If these views cannot answer the question, reply exactly: NO_SQL"""
ANSWER_SYSTEM = """You answer questions about a bill-payment service's data.
Use ONLY the query result you are given. If it has no rows, say no matching records were found.
Keep the answer under 60 words."""


def schema_slice(question):
    """Schema linking, the simple way: keep the views whose hint words appear in the question."""
    q = question.lower()
    picked = [v for v, (_, _, words) in VIEWS.items() if any(w in q for w in words)] or list(VIEWS)
    lines = []
    for v in picked:
        what, cols, _ = VIEWS[v]
        samples = "; ".join(f"{c}: {[r[0] for r in run_sql(f'SELECT DISTINCT {c} FROM {v}')[1]]}"
                            for c in SAMPLES[v])   # real values, so the model writes 'POSTED', not 'posted'
        lines.append(f"- {v}: {what}\n  columns: {cols}\n  sample values: {samples}")
    return "\n".join(lines)


def extract_sql(reply):
    """Models often wrap SQL in ``` fences or end it with a semicolon."""
    m = re.search(r"```(?:sql)?\s*(.+?)```", reply, re.S | re.I)
    return (m.group(1) if m else reply).strip().rstrip(";").strip()


def sql_for(question):
    """Write, check and run SQL, feeding errors back for repair. Returns a result dict, or None."""
    system = SQL_SYSTEM.format(schema=schema_slice(question))
    messages = [{"role": "user", "content": f"Question: {question}"}]
    for attempt in range(1, MAX_TRIES + 1):
        reply = chat(messages, system=system, temperature=0)
        sql = extract_sql(reply)
        if sql == "NO_SQL":
            return None
        try:
            safe = check_sql(sql)
            columns, rows, truncated = run_sql(safe)
            return {"sql": safe, "columns": columns, "rows": rows, "truncated": truncated, "tries": attempt}
        except (UnsafeSQL, sqlglot.errors.ParseError, sqlite3.Error) as err:
            print(f"  try {attempt} failed: {err}", file=sys.stderr)
            real = "\n".join(f"{v}: {', '.join(run_sql(f'SELECT * FROM {v} LIMIT 1')[0])}" for v in VIEWS)
            fix = f"That SQL failed: {err}\nThe real columns:\n{real}\nWrite a corrected query."
            messages += [{"role": "assistant", "content": reply}, {"role": "user", "content": fix}]
    return None


def answer(question):
    """Return (answer_text, hits), the same shape as rag/ask.py. The one hit is the query and its rows."""
    result = sql_for(question)
    if result is None:
        return REFUSAL, []
    cut = " (cut to the first 50 rows)" if result["truncated"] else ""
    data = json.dumps({"columns": result["columns"], "rows": result["rows"]})
    text = chat([{"role": "user", "content": f"Question: {question}\nSQL: {result['sql']}\nResult{cut}: {data}"}],
                system=ANSWER_SYSTEM, temperature=0)
    return text, [{"id": "sql#1", "source": "billpay_report.db", "text": result["sql"], **result}]


if __name__ == "__main__":
    text, hits = answer(" ".join(sys.argv[1:]) or "Which payee has the largest total of unpaid bills?")
    print(text)
    for h in hits:
        print(f"\n  SQL ({h['tries']} tries): {h['sql']}\n  rows: {h['rows']}")
