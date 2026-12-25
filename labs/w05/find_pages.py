# w05/find_pages.py
"""Find the help pages for a question in Postgres. This version sorts in the wrong direction.
Needs: make up (Postgres) and Ollama with nomic-embed-text.
Run: uv run python w05/find_pages.py
"""
import os

import numpy as np
import psycopg
from pgvector.psycopg import register_vector

from llm import embed

DSN = os.getenv("DATABASE_URL", "postgresql://course:course@localhost:5432/course")
PAGES = {
    "autopay.md": "AutoPay runs 2 days before your due date.",
    "accounts.md": "You can pay from a checking or savings account.",
    "card-fee.md": "Debit card payments cost $3 each.",
    "cutoff.md": "Payments made after 8 pm Eastern post the next business day.",
    "late-fee.md": "A $30 late fee applies if the minimum is not paid by the due date.",
    "cafeteria.md": "The office cafeteria serves lunch from noon.",
}
QUERY = """
SELECT source, embedding <=> %(q)s AS score
FROM help_pages
ORDER BY score DESC
LIMIT 3"""


def connect():
    """Open the database, and fill the table one time."""
    conn = psycopg.connect(DSN, autocommit=True)
    conn.execute("CREATE EXTENSION IF NOT EXISTS vector")
    register_vector(conn)
    conn.execute("CREATE TABLE IF NOT EXISTS help_pages (source text PRIMARY KEY, embedding vector(768) NOT NULL)")
    if conn.execute("SELECT count(*) FROM help_pages").fetchone()[0] == 0:
        vectors = embed(["search_document: " + t for t in PAGES.values()], provider="ollama")
        for source, vec in zip(PAGES, vectors):
            conn.execute("INSERT INTO help_pages VALUES (%s, %s)", (source, np.array(vec)))
    return conn


def search(question):
    """The three pages for a question, best first."""
    q = np.array(embed(["search_query: " + question], provider="ollama")[0])
    with connect() as conn:
        return conn.execute(QUERY, {"q": q}).fetchall()


if __name__ == "__main__":
    for source, score in search("When does automatic payment happen?"):
        print(f"{score:.3f}  {source}")
