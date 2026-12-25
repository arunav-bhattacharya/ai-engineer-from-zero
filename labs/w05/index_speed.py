# w05/index_speed.py
"""One search without an index and with it: the time, and the share of the true results. Fake vectors only.
Needs: make up (Postgres). Takes about half a minute.
Run: uv run python w05/index_speed.py
"""
import os
import time

import numpy as np
import psycopg
from pgvector.psycopg import register_vector

DSN = os.getenv("DATABASE_URL", "postgresql://course:course@localhost:5432/course")
ROWS, DIMS, GROUPS = 50_000, 384, 300
rng = np.random.default_rng(1)
topics, mix = rng.standard_normal((GROUPS, 24)), rng.standard_normal((24, DIMS))


def fake_vectors(n):
    """Vectors that come in groups, like texts about the same topic."""
    return (topics[rng.integers(0, GROUPS, n)] + 0.6 * rng.standard_normal((n, 24))) @ mix


with psycopg.connect(DSN, autocommit=True) as conn:
    conn.execute("CREATE EXTENSION IF NOT EXISTS vector")
    register_vector(conn)
    conn.execute("DROP TABLE IF EXISTS speed_demo")
    conn.execute(f"CREATE TABLE speed_demo (id bigserial PRIMARY KEY, embedding vector({DIMS}))")
    with conn.cursor().copy("COPY speed_demo (embedding) FROM STDIN WITH (FORMAT BINARY)") as copy:
        copy.set_types(["vector"])
        for vector in fake_vectors(ROWS).astype(np.float32):
            copy.write_row([vector])
    conn.execute("ANALYZE speed_demo")
    questions = fake_vectors(20).astype(np.float32)

    def search():
        """The top 10 of each question, and the middle time in milliseconds."""
        found, times = [], []
        for q in questions:
            start = time.perf_counter()
            rows = conn.execute("SELECT id FROM speed_demo ORDER BY embedding <=> %s LIMIT 10", (q,)).fetchall()
            times.append((time.perf_counter() - start) * 1000)
            found.append({row[0] for row in rows})
        return found, float(np.median(times))

    truth, ms = search()                       # no index yet, so this is the exact search
    print(f"no index:       {ms:6.1f} ms, 200 of 200")
    conn.execute("CREATE INDEX ON speed_demo USING hnsw (embedding vector_cosine_ops)")
    for candidates in (10, 40, 100):
        conn.execute(f"SET hnsw.ef_search = {candidates}")
        search()                               # the first round only fills the memory
        found, ms = search()
        hits = [len(a & b) for a, b in zip(found, truth)]
        print(f"{candidates:3} candidates: {ms:6.1f} ms, {sum(hits)} of 200, worst question {min(hits)} of 10")
