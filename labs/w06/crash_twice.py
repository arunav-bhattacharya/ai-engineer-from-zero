# w06/crash_twice.py: a worker saves the chunks and stops before it deletes the job. The job comes back.
# Run: uv run python w06/crash_twice.py      (needs: make up, Ollama with nomic-embed-text)
from rag import pg_queue, pg_worker

PAGE = b"""# Late fees
## Fee amount
The late fee is $30.
## Courtesy waiver
You can ask us to waive one late fee every 12 months.
## Credit reporting
We report a payment as late only when it is 30 or more days past due.
"""
LEASE = 0.2   # seconds, so that the lost job comes back at once


def plain_insert(conn, name, version, rows, run):
    """The naive write: each run makes new ids, so a second run adds each chunk again."""
    for r in rows:
        conn.execute("INSERT INTO chunks VALUES (%s, %s, %s, %s, %s, %s, %s, %s, %s::vector)",
                     (f"run{run}-{r['id']}", name, version, r["body"], r["hash"], r["sig"], r["bands"], None, r["embedding"]))


def upsert(conn, name, version, rows, run):
    pg_worker.write(conn, name, version, rows)


def two_runs(conn, write):
    pg_queue.reset(conn)
    pg_queue.upload(conn, "late-fees.md", PAGE)
    for run in (1, 2):
        while not (job := pg_queue.claim(conn, lease=LEASE)):
            pass                                  # wait until the lease of the first run ends
        rows, _ = pg_worker.prepare(conn, job[1], PAGE)
        write(conn, job[1], job[2], rows, run)
        if run == 1:
            continue                              # the worker stops here: the job is still in the queue
        pg_queue.finish(conn, job[0])
    print(f"{write.__name__:13} job tries: {job[3]}, chunks: {conn.execute('SELECT count(*) FROM chunks').fetchone()[0]}")
    for cid, score, _ in pg_worker.search(conn, "How much is the late fee?"):
        print(f"   {score}  {cid}")


if __name__ == "__main__":
    with pg_queue.connect() as db:
        two_runs(db, plain_insert)
        two_runs(db, upsert)
