# w06/hub_cost.py: how many paths does a walk follow, with and without one entity that links to all others? (Postgres only)
# Run: uv run python w06/hub_cost.py      (needs: make up)
import random

from rag import graph_store

PEOPLE, LINKS = 2000, 3        # each person has links to 3 other people
WALK = """WITH RECURSIVE walk AS (
  SELECT 1::bigint AS id, 0 AS depth, ARRAY[1::bigint] AS path
  UNION ALL
  SELECT n.id, w.depth + 1, w.path || n.id FROM walk w
  CROSS JOIN LATERAL (SELECT dst AS id FROM pairs WHERE src = w.id AND NOT dst = ANY(w.path) ORDER BY dst LIMIT %(fan)s) n
  WHERE w.depth < %(hops)s)
SELECT count(*), count(DISTINCT id) FROM walk WHERE depth > 0"""


def build(conn, hub):
    rnd = random.Random(7)
    conn.execute("DROP TABLE IF EXISTS pairs; CREATE TEMP TABLE pairs (src bigint, dst bigint, PRIMARY KEY (src, dst))")
    pairs = {(a, b) for a in range(1, PEOPLE + 1) for b in rnd.sample(range(1, PEOPLE + 1), LINKS) if a != b}
    if hub:                    # one shared device: every person links to it, and it links back to every person
        pairs |= {(a, 0) for a in range(1, PEOPLE + 1)} | {(0, a) for a in range(1, PEOPLE + 1)}
    with conn.cursor().copy("COPY pairs FROM STDIN") as copy:
        for p in sorted(pairs):
            copy.write_row(p)


if __name__ == "__main__":
    with graph_store.connect() as db:
        for label, hub, fan in (("no hub", False, None), ("one hub", True, None), ("one hub, at most 10 links a step", True, 10)):
            build(db, hub)
            cells = [db.execute(WALK, {"hops": h, "fan": fan}).fetchone() for h in (1, 2, 3, 4)]
            print(f"{label:34}" + "".join(f"{paths:>9,}" for paths, _ in cells) + "   paths at 1, 2, 3, 4 hops")
            print(f"{'':34}" + "".join(f"{seen:>9,}" for _, seen in cells) + "   different entities")
