# w06/bad_file.py: one file that no worker can read, and a late event. The other files must still go in.
# Run: uv run python w06/bad_file.py      (needs: make up, Ollama with nomic-embed-text)
import time

from rag import pg_queue, pg_worker

WAIT = 0.2   # seconds before the second try. The third try waits two times as long.
GOOD = "# Cutoff times\n## Same-day posting\nPayments made before {} pm Eastern post the same day.\n"
BAD = "# Café hours\n## Opening\nThe café opens at 9.\n".encode("latin-1")   # é is one byte here, and that is not UTF-8

if __name__ == "__main__":
    with pg_queue.connect() as conn:
        pg_queue.reset(conn)
        pg_queue.upload(conn, "cafe.md", BAD)
        pg_queue.upload(conn, "cutoff.md", GOOD.format(6).encode())
        pg_queue.upload(conn, "cutoff.md", GOOD.format(8).encode())      # a second event for the same file
        while conn.execute("SELECT count(*) FROM jobs").fetchone()[0]:
            pg_worker.work(conn, wait=WAIT)
            time.sleep(WAIT / 4)
        print("chunks:", conn.execute("SELECT id, version, split_part(body, chr(10), 2) FROM chunks").fetchall())
        print("dead:  ", conn.execute("SELECT name, tries, error FROM dead_jobs").fetchall())

        pg_worker.ENCODINGS.append("latin-1")              # the repair: the worker can read this encoding now
        print("redrive:", pg_queue.redrive(conn), "job")
        pg_worker.work(conn)
        print("chunks:", conn.execute("SELECT id, version FROM chunks ORDER BY id").fetchall())
