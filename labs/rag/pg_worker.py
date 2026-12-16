# rag/pg_worker.py
"""The ingest worker: claim a job, chunk the file, skip near copies, embed, upsert. It can run twice with no harm.
Run from the repo root: uv run python -m rag.pg_worker      (needs: make up, Ollama, and rag/docs from rag.make_docs)
Add a question in quotes to search after the ingest. EMBED=toy uses the offline embedding of rag/ingest_events.py.
"""
import os
import re
import sys
from pathlib import Path

import numpy as np

from ft_data.near_dupes import BANDS, ROWS, minhash, similarity
from rag import ingest_events, pg_queue
from rag.ingest_events import chunk, text_hash

ingest_events.EMBED = os.getenv("EMBED", "ollama")
NEAR = 0.7          # the share of the 64 MinHash numbers that must agree
ENCODINGS = ["utf-8"]   # the text encodings that this worker can read


def read_text(body):
    for encoding in ENCODINGS[:-1]:
        try:
            return body.decode(encoding)
        except UnicodeDecodeError:
            pass
    return body.decode(ENCODINGS[-1])                     # no encoding fits: the error stops this job


def vec(v):
    return "[" + ",".join(f"{x:.6f}" for x in v) + "]"


def facts(text):
    """The small words that change a rule: each number, and each "not". MinHash alone does not see them."""
    return sorted(re.findall(r"\d+(?:[.,]\d+)*|\b(?:no|not|cannot|never|only|except|unless)\b", text.lower()))


def near_copy(conn, c, sig, bands):
    """The id of an older chunk with almost the same text and the same facts, or None."""
    rows = conn.execute("""SELECT id, body, sig FROM chunks
                           WHERE bands && %s AND same_as IS NULL AND file <> %s ORDER BY id""", (bands, c["doc"]))
    for cid, body, other in rows.fetchall():              # && reads only the chunks that share a bucket
        if similarity(sig, other) >= NEAR and facts(body) == facts(c["text"]):
            return cid
    return None


def prepare(conn, name, body):
    """Read, chunk, compare and embed. This is the slow part, and it writes nothing."""
    rows = []
    for c in chunk(name, read_text(body)):
        h, sig = text_hash(c["text"]), minhash(c["text"])
        bands = [f"{b}:{text_hash(str(sig[b * ROWS:(b + 1) * ROWS]))}" for b in range(BANDS)]
        same = near_copy(conn, c, sig, bands)
        old = conn.execute("SELECT embedding::text FROM chunks WHERE hash = %s AND embedding IS NOT NULL LIMIT 1", (h,)).fetchone()
        rows.append({"id": c["id"], "body": c["text"], "hash": h, "sig": sig, "bands": bands, "same_as": same,
                     "embedding": None if same or not old else old[0]})
    new = [r for r in rows if not r["same_as"] and not r["embedding"]]
    for r, v in zip(new, ingest_events.embed_texts([r["body"] for r in new]) if new else []):
        r["embedding"] = vec(v)
    copies = sum(r["same_as"] is not None for r in rows)
    return rows, (len(new), len(rows) - len(new) - copies, copies)


def write(conn, name, version, rows):
    """Replace the chunks of one file. A second run with the same rows changes nothing."""
    before = dict(conn.execute("SELECT id, hash FROM chunks WHERE file = %s", (name,)).fetchall())
    for r in rows:
        conn.execute(
            """INSERT INTO chunks (id, file, version, body, hash, sig, bands, same_as, embedding)
               VALUES (%(id)s, %(file)s, %(version)s, %(body)s, %(hash)s, %(sig)s, %(bands)s, %(same_as)s, %(embedding)s::vector)
               ON CONFLICT (id) DO UPDATE SET version = EXCLUDED.version, body = EXCLUDED.body, hash = EXCLUDED.hash,
                 sig = EXCLUDED.sig, bands = EXCLUDED.bands, same_as = EXCLUDED.same_as, embedding = EXCLUDED.embedding""",
            {**r, "file": name, "version": version})
    conn.execute("DELETE FROM chunks WHERE file = %s AND NOT id = ANY(%s)", (name, [r["id"] for r in rows]))
    # A copy needs its own vector when its first chunk changed or went away. So its file gets a new job.
    kept = {r["id"] for r in rows if r["same_as"] is None and before.get(r["id"]) == r["hash"]}
    conn.execute("""INSERT INTO jobs (name, version) SELECT DISTINCT f.name, f.version
                    FROM chunks c JOIN files f ON f.name = c.file WHERE c.same_as = ANY(%s)""", (list(before.keys() - kept),))


def ingest(conn, job):
    """One job. The new chunks and the end of the job are one transaction. Returns (embedded, reused, copies)."""
    job_id, name, version, _ = job
    body = conn.execute("SELECT body FROM files WHERE name = %s AND version = %s", (name, version)).fetchone()
    rows, counts = prepare(conn, name, body[0]) if body else ([], (0, 0, 0))
    with conn.transaction():
        newest = conn.execute("SELECT version FROM files WHERE name = %s FOR UPDATE", (name,)).fetchone()[0]
        if version == newest:                             # an event for an old version writes nothing
            write(conn, name, version, rows)
        pg_queue.finish(conn, job_id)
    return counts


def work(conn, wait=2.0, log=print):
    """Take jobs until none is ready. Returns the number of jobs that this worker finished."""
    done = 0
    while job := pg_queue.claim(conn):
        try:
            e, r, c = ingest(conn, job)
            done += 1
            log(f"  {job[1]}: {e} embedded, {r} reused, {c} near copies")
        except Exception as err:                          # one bad file must not stop the worker
            end = pg_queue.fail(conn, job[0], job[3], f"{type(err).__name__}: {err}", wait)
            log(f"  {job[1]}: try {job[3]} failed ({type(err).__name__}), {end}")
    return done


def search(conn, question, k=3):
    q = vec(ingest_events.embed_texts([question], kind="query")[0])
    return conn.execute("""SELECT id, round((1 - (embedding <=> %s::vector))::numeric, 3), body FROM chunks
                           WHERE embedding IS NOT NULL ORDER BY embedding <=> %s::vector, id LIMIT %s""", (q, q, k)).fetchall()


if __name__ == "__main__":
    docs = sorted((Path(__file__).parent / "docs").glob("*.md"))
    if not docs:
        raise SystemExit("No files in rag/docs. Run: uv run python -m rag.make_docs")
    with pg_queue.connect() as conn:
        pg_queue.reset(conn)
        for path in docs:
            pg_queue.upload(conn, path.name, path.read_bytes())
        print(f"{len(docs)} uploads, {pg_queue.stats(conn)[0]} jobs in the queue")
        print(f"{work(conn)} jobs done, {pg_queue.stats(conn)[0]} in the queue")
        for cid, score, body in search(conn, " ".join(sys.argv[1:]) or "How much is the late fee?"):
            print(f"  {score}  {cid}  {body.splitlines()[0]}")
