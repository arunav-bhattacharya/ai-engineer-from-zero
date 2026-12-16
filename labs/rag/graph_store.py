# rag/graph_store.py
"""A small knowledge graph in Postgres: entities, links, and the note that each link comes from.
All tables live in the schema graph_lab. Needs: make up
"""
import os

import psycopg

DSN = os.getenv("DATABASE_URL", "postgresql://course:course@localhost:5432/course")

SCHEMA = """
CREATE EXTENSION IF NOT EXISTS vector;
CREATE SCHEMA IF NOT EXISTS graph_lab;
SET search_path TO graph_lab, public;
CREATE TABLE IF NOT EXISTS notes (id bigint PRIMARY KEY, body text NOT NULL, embedding vector);
CREATE TABLE IF NOT EXISTS entities (id bigint GENERATED ALWAYS AS IDENTITY PRIMARY KEY, name text UNIQUE NOT NULL);
CREATE TABLE IF NOT EXISTS links (
  src bigint NOT NULL REFERENCES entities, rel text NOT NULL, dst bigint NOT NULL REFERENCES entities,
  note_id bigint NOT NULL REFERENCES notes,        -- the source: no link without a note
  from_day date NOT NULL DEFAULT '2026-01-01', to_day date,       -- to_day is empty while the link is true
  PRIMARY KEY (src, rel, dst, from_day));
CREATE INDEX IF NOT EXISTS links_dst ON links (dst, rel);          -- for a walk against the arrows
"""

# One row for each entity that the walk reaches: its depth, and the path from the start.
WALK = """
WITH RECURSIVE walk AS (
  SELECT id, 0 AS depth, ARRAY[id] AS path, ARRAY[]::bigint[] AS notes FROM entities WHERE id = ANY(%(start)s)
  UNION ALL
  SELECT l.{there}, w.depth + 1, w.path || l.{there}, w.notes || l.note_id
  FROM walk w JOIN links l ON l.{here} = w.id
  WHERE w.depth < %(hops)s AND NOT l.{there} = ANY(w.path)         -- stop at the limit, and never go in a circle
    AND l.from_day <= %(day)s AND (l.to_day IS NULL OR l.to_day > %(day)s)
)
SELECT e.name, w.depth, w.notes, (SELECT array_agg(p.name ORDER BY x.n) FROM unnest(w.path) WITH ORDINALITY x(id, n)
                                  JOIN entities p ON p.id = x.id) AS path
FROM walk w JOIN entities e ON e.id = w.id ORDER BY w.depth, e.name
"""


def connect():
    conn = psycopg.connect(DSN, autocommit=True)
    conn.execute("SET client_min_messages TO warning")
    conn.execute(SCHEMA)
    return conn


def reset(conn):
    conn.execute("TRUNCATE links, entities, notes")


def entity(conn, name):
    return conn.execute("""INSERT INTO entities (name) VALUES (%s)
                           ON CONFLICT (name) DO UPDATE SET name = EXCLUDED.name RETURNING id""", (name,)).fetchone()[0]


def add_link(conn, src, rel, dst, note_id, day="2026-01-01"):
    conn.execute("INSERT INTO links VALUES (%s, %s, %s, %s, %s) ON CONFLICT DO NOTHING",
                 (entity(conn, src), rel, entity(conn, dst), note_id, day))


def replace_link(conn, src, rel, dst, note_id, day):
    """A fact changed: close the old link and add the new one. The old link stays for questions about the past."""
    with conn.transaction():
        conn.execute("UPDATE links SET to_day = %s WHERE src = %s AND rel = %s AND to_day IS NULL", (day, entity(conn, src), rel))
        add_link(conn, src, rel, dst, note_id, day)


def walk(conn, start, hops=2, back=False, day="2026-12-01"):
    """Rows of (name, depth, note ids, path). back=True goes against the arrows: from a bank to its payees."""
    here, there = ("dst", "src") if back else ("src", "dst")
    return conn.execute(WALK.format(here=here, there=there), {"start": start, "hops": hops, "day": day}).fetchall()


def named_in(conn, text):
    """The entities whose names are in the text. This is exact: it finds no synonym."""
    return [r[0] for r in conn.execute("SELECT id FROM entities WHERE strpos(lower(%s), lower(name)) > 0", (text,)).fetchall()]
