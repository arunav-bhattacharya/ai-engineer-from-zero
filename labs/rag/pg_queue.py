# rag/pg_queue.py
"""A job queue in Postgres: upload, claim, finish, fail, redrive. The worker is rag/pg_worker.py.
All tables live in the schema ingest_lab, so nothing else in your database changes. Needs: make up
"""
import os

import psycopg

DSN = os.getenv("DATABASE_URL", "postgresql://course:course@localhost:5432/course")
LEASE = 30          # seconds that a worker owns a job. Then another worker can take it.
MAX_TRIES = 3       # after this many tries, the job goes to the dead-letter table

SCHEMA = """
CREATE EXTENSION IF NOT EXISTS vector;
CREATE SCHEMA IF NOT EXISTS ingest_lab;
SET search_path TO ingest_lab, public;
CREATE TABLE IF NOT EXISTS files (          -- the bucket: one row for each file name
  name text PRIMARY KEY, body bytea NOT NULL, version bigint NOT NULL);
CREATE TABLE IF NOT EXISTS jobs (           -- the queue
  id bigint GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  name text NOT NULL, version bigint NOT NULL,
  tries int NOT NULL DEFAULT 0, visible_at timestamptz NOT NULL DEFAULT now(), error text);
CREATE INDEX IF NOT EXISTS jobs_visible ON jobs (visible_at, id);
CREATE TABLE IF NOT EXISTS dead_jobs (LIKE jobs);
CREATE TABLE IF NOT EXISTS chunks (
  id text PRIMARY KEY, file text NOT NULL, version bigint NOT NULL,
  body text NOT NULL, hash text NOT NULL,
  sig bigint[] NOT NULL, bands text[] NOT NULL,   -- MinHash: 64 numbers, and 16 buckets made from them
  same_as text,                             -- a near copy points to the first chunk and has no vector
  embedding vector);
CREATE INDEX IF NOT EXISTS chunks_bands ON chunks USING gin (bands);
CREATE INDEX IF NOT EXISTS chunks_hash ON chunks (hash);
"""


def connect(dsn=None):
    conn = psycopg.connect(dsn or DSN, autocommit=True)
    conn.execute("SET client_min_messages TO warning")
    conn.execute(SCHEMA)
    return conn


def reset(conn):
    conn.execute("TRUNCATE files, jobs, dead_jobs, chunks")


def upload(conn, name, body):
    """Save the file and its event in one transaction: both exist, or neither does."""
    with conn.transaction():
        version = conn.execute(
            """INSERT INTO files VALUES (%s, %s, 1)
               ON CONFLICT (name) DO UPDATE SET body = EXCLUDED.body, version = files.version + 1
               RETURNING version""", (name, body)).fetchone()[0]
        conn.execute("INSERT INTO jobs (name, version) VALUES (%s, %s)", (name, version))
    return version


def claim(conn, lease=LEASE):
    """Take one job. SKIP LOCKED: two workers never wait for the same row, and never get the same row."""
    return conn.execute(
        """UPDATE jobs SET tries = tries + 1, visible_at = now() + make_interval(secs => %s)
           WHERE id = (SELECT id FROM jobs WHERE visible_at <= now()
                       ORDER BY visible_at, id LIMIT 1 FOR UPDATE SKIP LOCKED)
           RETURNING id, name, version, tries""", (lease,)).fetchone()


def finish(conn, job_id):
    conn.execute("DELETE FROM jobs WHERE id = %s", (job_id,))


def fail(conn, job_id, tries, error, wait=2.0):
    """Try again later, and wait longer each time. After MAX_TRIES, move the job out of the queue."""
    if tries < MAX_TRIES:
        conn.execute("UPDATE jobs SET error = %s, visible_at = now() + make_interval(secs => %s) WHERE id = %s",
                     (error, wait * 2 ** (tries - 1), job_id))
        return "retry"
    conn.execute("UPDATE jobs SET error = %s WHERE id = %s", (error, job_id))
    conn.execute("WITH gone AS (DELETE FROM jobs WHERE id = %s RETURNING *) INSERT INTO dead_jobs SELECT * FROM gone",
                 (job_id,))
    return "dead"


def redrive(conn):
    """After the repair: put the dead jobs back into the queue with zero tries."""
    return conn.execute("""WITH back AS (DELETE FROM dead_jobs RETURNING name, version)
                           INSERT INTO jobs (name, version) SELECT name, version FROM back""").rowcount


def stats(conn):
    """The two numbers to watch: how many jobs wait, and the age of the oldest one in seconds."""
    return conn.execute("""SELECT count(*), coalesce(extract(epoch FROM now() - min(visible_at)), 0)::float
                           FROM jobs WHERE visible_at <= now()""").fetchone()
