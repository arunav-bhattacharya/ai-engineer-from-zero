# w06/two_workers.py: four workers take jobs from one queue. How many jobs run two times? (Postgres only, no model)
# Run: uv run python w06/two_workers.py      (needs: make up)
import threading
from collections import Counter

from rag import pg_queue

JOBS, WORKERS = 200, 4


def naive_claim(conn):
    """Read the first ready job, then mark it. Another worker can read the same job between the two steps."""
    job = conn.execute("SELECT id, name, version, tries FROM jobs WHERE visible_at <= now() ORDER BY visible_at, id LIMIT 1").fetchone()
    if job:
        conn.execute("UPDATE jobs SET visible_at = now() + interval '30 seconds' WHERE id = %s", (job[0],))
    return job


def drain(claim, taken):
    with pg_queue.connect() as conn:
        while job := claim(conn):
            taken.append(job[0])                 # append is safe from many threads
            pg_queue.finish(conn, job[0])


def run(claim):
    with pg_queue.connect() as conn:
        pg_queue.reset(conn)
        conn.execute("INSERT INTO jobs (name, version) SELECT 'file-' || n, 1 FROM generate_series(1, %s) n", (JOBS,))
    taken = []
    threads = [threading.Thread(target=drain, args=(claim, taken)) for _ in range(WORKERS)]
    for t in threads:
        t.start()
    for t in threads:
        t.join()
    return len(taken), sum(n > 1 for n in Counter(taken).values())


if __name__ == "__main__":
    for label, claim in (("read, then mark", naive_claim), ("SKIP LOCKED", pg_queue.claim)):
        runs, twice = run(claim)
        print(f"{label:16} {JOBS} jobs, {runs} runs, {twice} jobs ran more than one time")
