# w06/topk_total.py
"""Why top-k search cannot add up money: sum the 3 most similar rows, then ask SQL for the true total.
Run: uv run python w06/topk_total.py
"""
import sqlite3

import numpy as np

from llm import embed

ROWS = [("PAY-1", "2026-09-03", 84.20, "City Power"), ("PAY-2", "2026-09-09", 41.75, "Metro Water"),
        ("PAY-3", "2026-09-15", 63.00, "Northside Gas"), ("PAY-4", "2026-09-22", 39.90, "Metro Water"),
        ("PAY-5", "2026-09-28", 120.50, "City Power"), ("PAY-6", "2026-10-02", 55.25, "Northside Gas")]   # FAKE
QUESTION = "How much did I pay in September 2026?"

docs = np.array(embed([f"search_document: Payment {p} on {d} of ${a:.2f} to {n}." for p, d, a, n in ROWS], provider="ollama"))
q = np.array(embed([f"search_query: {QUESTION}"], provider="ollama")[0])
top = np.argsort(-(docs @ q))[:3]                      # what a RAG bot would put in the prompt
print("top 3 rows:", [ROWS[i][0] for i in top], f"sum ${sum(ROWS[i][2] for i in top):.2f}")

con = sqlite3.connect(":memory:")
con.execute("CREATE TABLE payments (id TEXT, paid_on TEXT, amount REAL, payee TEXT)")
con.executemany("INSERT INTO payments VALUES (?, ?, ?, ?)", ROWS)
total, n = con.execute("SELECT SUM(amount), COUNT(*) FROM payments WHERE paid_on LIKE '2026-09-%'").fetchone()
print(f"SQL total: ${total:.2f} over {n} rows")
