# w05/pg_store.py
"""Store real embeddings in Postgres with pgvector, then search them.
Needs: make up (Postgres) and Ollama with nomic-embed-text. psycopg and pgvector are in the starter project.
Run: uv run python w05/pg_store.py
"""
import os

import numpy as np
import psycopg
from pgvector.psycopg import register_vector

from llm import embed

DSN = os.getenv("DATABASE_URL", "postgresql://course:course@localhost:5432/course")
DIMS = 768   # nomic-embed-text. Use 1536 for text-embedding-3-small.
NOTES = [
    "AutoPay runs 2 days before the due date.",
    "Debit card payments cost $3 each.",
    "Payments made after 8 pm Eastern post the next business day.",
]
QUESTION = "When will my automatic payment happen?"

with psycopg.connect(DSN, autocommit=True) as conn:
    conn.execute("CREATE EXTENSION IF NOT EXISTS vector")
    register_vector(conn)                      # lets psycopg send numpy arrays as vectors
    conn.execute(f"""CREATE TABLE IF NOT EXISTS notes (
        id        bigserial PRIMARY KEY,
        content   text NOT NULL,
        embedding vector({DIMS}) NOT NULL)""")
    conn.execute("CREATE INDEX IF NOT EXISTS notes_hnsw ON notes USING hnsw (embedding vector_cosine_ops)")
    conn.execute("TRUNCATE notes")

    vectors = embed(["search_document: " + n for n in NOTES], provider="ollama")
    for note, vec in zip(NOTES, vectors):
        conn.execute("INSERT INTO notes (content, embedding) VALUES (%s, %s)", (note, np.array(vec)))

    q = np.array(embed(["search_query: " + QUESTION], provider="ollama")[0])
    rows = conn.execute(
        """SELECT content, 1 - (embedding <=> %(q)s) AS similarity
           FROM notes ORDER BY embedding <=> %(q)s LIMIT 2""",
        {"q": q},
    ).fetchall()

print(f"Question: {QUESTION}")
for content, similarity in rows:
    print(f"  {similarity:.3f}  {content}")
