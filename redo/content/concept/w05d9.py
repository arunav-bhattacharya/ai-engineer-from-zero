#!/usr/bin/env python3
"""The concept video of w05d9, "Inside a vector database": writes redo/content/concept/w05d9.json (plan: redo/CONCEPT-VIDEOS.md).

The plan:
- The place: the vector store behind the help-center bot, after a Friday cleanup. The same five pictures as the lesson
  diagram: the write path, the deletes, the on-disk graph, the shards, the workload.
- The people: Leo, an engineer on your team who runs the cleanup. You own the store.
- The stake: Leo deletes the oldest 30% of the chunks to free memory. On Monday, the memory graph looks the same.
- The steps of the idea: one toy collection of 10,000 points, from insert to delete: the WAL, the appendable and the
  sealed segment, the search over every segment; tombstones, updates and compaction; the on-disk graph; shards,
  replicas and filters; the five questions of the workload (the parts of the lesson, in order).
- The first fix that fails: Leo blames the dashboard, because in his head a delete removes a row. The store holds
  more rows after the delete.
- The turn: compaction rebuilds the segments with live rows only. A delete frees memory only after compaction.
- The cost or the limit: compaction uses CPU and disk, and the new segment sits next to the old one until the swap;
  an on-disk graph reads the SSD on each hop; the slowest shard sets the latency; two stores need a sync.
- The return: Monday again, after compaction, the memory falls. Look at your own store: what share of its rows is
  dead today, and when did compaction last run?

Real panels: each line is copied from the lesson text (content/w05d9.json) or from a lab run on the 32 GB test Mac
(labs/w05/segment_sim.py, labs/w05/store_sizer.py). A line can be shortened (columns or lines left out), never typed new.
The pictures are the stage of the lesson (redo/site/scenes/w05d9.js), drawn by the scene file with its own notes.
"""
import json
from pathlib import Path

HERE = Path(__file__).resolve().parent


def B(say, voice=None, **kw):
    b = {"say": say}
    if voice: b["voice"] = voice
    b.update(kw)
    return b


def SB(s, b): return {"s": s, "b": b}


PANELS = {
    "insert": {"title": "w05/segment_sim.py", "kind": "output",
               "src": "labs/w05/segment_sim.py, run on the test Mac (step 1 of its output)",
               "lines": ["$ uv run python w05/segment_sim.py",
                         "1. Insert 10,000 points",
                         "  WAL entries 10,000 | segments  10 | rows stored 10,000 | live 10,000 | dead      0 (0%)",
                         "  A query searches 10 segment indexes and skips 0 dead rows."]},
    "delete": {"title": "w05/segment_sim.py", "kind": "output",
               "src": "labs/w05/segment_sim.py, run on the test Mac (step 2 of its output)",
               "lines": ["2. Delete 30% and update 10%",
                         "  WAL entries 14,000 | segments  11 | rows stored 11,000 | live  7,000 | dead  4,000 (36%)",
                         "  A query searches 11 segment indexes and skips 4,000 dead rows."]},
    "compact": {"title": "w05/segment_sim.py", "kind": "output",
                "src": "labs/w05/segment_sim.py, run on the test Mac (steps 3 and 4 of its output)",
                "lines": ["3. Compact: rebuild sealed segments over 20% dead (10 rebuilt)",
                          "  WAL entries 14,000 | segments   7 | rows stored  7,000 | live  7,000 | dead      0 (0%)",
                          "  A query searches 7 segment indexes and skips 0 dead rows.",
                          "",
                          "4. Crash now. Segments on disk match WAL entry 12,500.",
                          "  Recovery replays the last 1,500 WAL entries. Nothing is lost."]},
    "sizer": {"title": "w05/store_sizer.py", "kind": "output",
              "src": "labs/w05/store_sizer.py, run on the test Mac (100 million vectors, the defaults)",
              "lines": ["100,000,000 vectors of 768 numbers. 1 shard(s), 1 copy(ies) of each.",
                        "",
                        "layout                       RAM GB  disk GB  RAM per node   rescore",
                        "HNSW, float32 in RAM          332.8    307.2      332.8 GB   no rescore",
                        "HNSW, int8 in RAM             102.4    307.2      102.4 GB   float32 from disk",
                        "HNSW, binary in RAM            35.2    307.2       35.2 GB   float32 from disk",
                        "On-disk graph, PQ in RAM        9.6    332.8        9.6 GB   float32 read with each hop"]},
    "shards": {"title": "w05/store_sizer.py --shards 4 --copies 2", "kind": "output",
               "src": "labs/w05/store_sizer.py --shards 4 --copies 2, run on the test Mac (two layouts left out)",
               "lines": ["100,000,000 vectors of 768 numbers. 4 shard(s), 2 copy(ies) of each.",
                         "",
                         "layout                       RAM GB  disk GB  RAM per node   rescore",
                         "HNSW, int8 in RAM             102.4    307.2       51.2 GB   float32 from disk",
                         "HNSW, binary in RAM            35.2    307.2       17.6 GB   float32 from disk"]},
}

STEPS = [
    # ---------------- part 1: a delete that frees nothing; the write path
    {"part": 0, "beat": "QUESTION", "title": "A big delete frees no memory",
     "base": {"show": [], "parts": SB(1, 0)},
     "beats": [
         B("It is a Friday cleanup. Leo, an engineer on your team, deletes the oldest 30% of the help-center chunks.",
           "It is a Friday cleanup. Leo, an engineer on your team, deletes the oldest thirty percent of the help-center chunks.",
           notes=[["l", "Friday: delete 30% to free memory", "sand"]]),
         B("He wants to free memory. On Monday, the memory graph looks the same as before.",
           notes=[["r", "Monday: the RAM did not move", "danger"]]),
         B("Leo blames the dashboard, because in his head a delete removes a row. So where did the memory go?"),
     ]},
    {"part": 0, "beat": "NAME", "title": "Every write starts in the WAL",
     "base": {"show": [], "parts": SB(0, 0)},
     "beats": [
         B("To find out, follow one vector from insert to delete. We use one toy collection of 10,000 points.",
           "To find out, follow one vector from insert to delete. We use one toy collection of ten thousand points.",
           notes=[["l", "a toy collection: 10,000 points", "ink"]]),
         B("Think of a library. A new book goes into the logbook at the front desk first."),
         B("In a database, the logbook is the write-ahead log, or WAL. It orders all changes, and it gives each one a sequence number.",
           "In a database, the logbook is the write-ahead log, or wal. It orders all changes, and it gives each one a sequence number."),
         B("After a change is in the WAL, a power loss does not lose it. Postgres uses the same idea for every table.",
           "After a change is in the wal, a power loss does not lose it. Postgres uses the same idea for every table.",
           notes=[["k", "in the WAL: safe from a power loss", "mint"]]),
     ]},
    {"part": 0, "beat": "FAMILIAR + NAME", "title": "New points go into an open segment",
     "base": {"show": [], "parts": SB(0, 1)},
     "beats": [
         B("Next, the book goes onto an open cart. In the database, the cart is a segment.",
           notes=[["l", "the cart: an appendable segment", "mint"]]),
         B("A segment is a small, self-contained part of a collection, with its own vectors, payload and indexes."),
         B("New points go into an appendable segment with no vector index. A full scan of a small segment is fast.",
           notes=[["k", "small segment: a full scan is fast", "ink"]]),
     ]},
    {"part": 0, "beat": "SHOW", "title": "A full segment gets sealed with HNSW",
     "base": {"show": [], "parts": SB(0, 2)},
     "beats": [
         B("When the cart is full, the staff shelve it as a new section with its own catalog."),
         B("In the database, the segment grows past the threshold. Then Qdrant builds an HNSW index for it, and a new segment takes the new points.",
           "In the database, the segment grows past the threshold. Then Qdrant builds an H N S W index for it, and a new segment takes the new points.",
           notes=[["l", "past the threshold: sealed, with HNSW", "mint"]]),
         B("Milvus uses the names growing and sealed for the same two states.",
           notes=[["k", "Milvus: growing and sealed", "sand"]]),
     ]},
    {"part": 0, "beat": "BREAK + SHOW", "title": "A search must cover every segment",
     "base": {"show": [], "parts": SB(0, 3)},
     "beats": [
         B("Insert our 10,000 points. The WAL has 10,000 entries, and the store has 10 segments of 1,000 rows.",
           "Insert our ten thousand points. The wal has ten thousand entries, and the store has ten segments of one thousand rows.",
           notes=[["l", "10 segments of 1,000 rows", "mint"]]),
         B("Here the library picture breaks. A reader checks one section, but a query must search every cart and every section.",
           notes=[["k", "a query searches every segment", "danger"]]),
         B("Each segment returns its best matches, and the database merges them into one top k. So many small segments make each query slower."),
         B("The lab keeps the records of each change. It needs no model and no vectors.", panel="insert"),
     ]},
    # ---------------- part 2: deletes that only leave a mark
    {"part": 1, "beat": "PREDICT", "title": "Delete 30%, then guess the rows",
     "base": {"show": [], "parts": SB(1, 0)},
     "beats": [
         B("Now run the Friday delete on the toy collection. Delete 30% of the points, and update another 10%.",
           "Now run the Friday delete on the toy collection. Delete thirty percent of the points, and update another ten percent."),
         B("A delete does not remove a vector at once. Qdrant marks the point as deleted, so that queries do not wait for slow disk work.",
           notes=[["l", "a delete leaves a mark", "mint"]]),
         B("Make a guess. How many rows does the store hold after the delete?"),
     ]},
    {"part": 1, "beat": "SHOW + NAME", "title": "After the delete, the store holds more rows",
     "base": {"show": [], "parts": SB(1, 1)},
     "beats": [
         B("Most people expect about 7,000. The store holds 11,000, more than before the delete.",
           "Most people expect about seven thousand. The store holds eleven thousand, more than before the delete.",
           notes=[["l", "expected 7,000 · stored 11,000", "danger"]]),
         B("The mark is a tombstone. The dead row stays in memory, and every search must step over it.",
           notes=[["r", "tombstone: a dead row that stays", "ink"]]),
         B("An update works the same way. The new version is a new row, and the old row becomes a tombstone."),
         B("So 4,000 rows are now dead, 36% of the store. Postgres does the same until VACUUM removes the old rows.",
           "So four thousand rows are now dead, thirty-six percent of the store. Postgres does the same until vacuum removes the old rows."),
         B("The lab prints the same numbers after the delete.", panel="delete"),
     ]},
    {"part": 1, "beat": "TURN + NAME", "title": "Compaction rebuilds segments with live rows only",
     "base": {"show": [], "parts": SB(1, 2)},
     "beats": [
         B("Tombstones build up, so a background job cleans them. This job is compaction.",
           notes=[["l", "compaction: a background job", "ink"]]),
         B("It rebuilds a segment with live rows only, and it builds a new index for that segment."),
         B("In Qdrant, the vacuum optimizer rebuilds a segment when more than 20% of its points are dead. The segment must also hold at least 1,000 vectors.",
           "In Qdrant, the vacuum optimizer rebuilds a segment when more than twenty percent of its points are dead. The segment must also hold at least one thousand vectors.",
           notes=[["r", "vacuum: over 20% dead, 1,000 vectors", "sand"]]),
         B("The merge optimizer joins the smallest segments, so the segment count stays near its target."),
     ]},
    {"part": 1, "beat": "MORAL + SHOW", "title": "A delete frees memory only after compaction",
     "base": {"show": [], "parts": SB(1, 3)},
     "beats": [
         B("Run compaction on the toy collection. It rebuilds 10 segments, and it leaves 7,000 live rows in 7 segments.",
           "Run compaction on the toy collection. It rebuilds ten segments, and it leaves seven thousand live rows in seven segments.",
           notes=[["l", "10 rebuilt · 7,000 live rows", "mint"]]),
         B("That solves the Friday puzzle. A delete frees memory only after compaction, so plan for it.",
           notes=[["r", "memory comes back after compaction", "ink"]]),
         B("Compaction has a cost. It uses CPU and disk, and the new segment sits next to the old one until the swap.",
           "Compaction has a cost. It uses C P U and disk, and the new segment sits next to the old one until the swap."),
         B("The lab also crashes the toy store. Recovery replays the WAL entries after the last flush, and nothing is lost.",
           "The lab also crashes the toy store. Recovery replays the wal entries after the last flush, and nothing is lost.",
           panel="compact"),
     ]},
    # ---------------- part 3: when the graph does not fit in RAM
    {"part": 2, "beat": "BREAK", "title": "A plain HNSW graph on disk is slow",
     "base": {"show": [], "parts": SB(2, 0)},
     "beats": [
         B("Now look inside one segment. HNSW is fast because each hop reads a neighbor list and a vector from RAM."),
         B("A search makes many hops, and each hop goes to a random place. On an SSD, each random read is much slower.",
           "A search makes many hops, and each hop goes to a random place. On an S S D, each random read is much slower."),
         B("It is like a treasure hunt where each clue sits in a different town.",
           notes=[["l", "each hop: a random SSD read", "danger"]]),
         B("Small codes in RAM help, but the graph links still stay in RAM. At a billion vectors, the links alone need about 256 GB.",
           "Small codes in RAM help, but the graph links still stay in RAM. At a billion vectors, the links alone need about two hundred fifty-six gigabytes.",
           notes=[["r", "a billion vectors: links need 256 GB", "sand"]]),
     ]},
    {"part": 2, "beat": "NAME", "title": "DiskANN reads one sector for each hop",
     "base": {"show": [], "parts": SB(2, 1)},
     "beats": [
         B("The DiskANN paper moves the graph to the SSD too. It keeps only PQ codes in RAM.",
           "The disk A N N paper moves the graph to the S S D too. It keeps only P Q codes in RAM."),
         B("The codes guide the search. They choose which nodes to read from disk.",
           notes=[["l", "PQ codes in RAM guide the search", "ink"]]),
         B("Each node stores its neighbor list and its full vector in the same 4 KB disk sector.",
           "Each node stores its neighbor list and its full vector in the same four kilobyte disk sector.",
           parts=SB(2, 2), notes=[["r", "one 4 KB sector: neighbors + vector", "sand"]]),
         B("So one read gives the next hops and an exact distance. In database terms, it is a good row layout.",
           parts=SB(2, 2)),
     ]},
    {"part": 2, "beat": "SHOW", "title": "A billion vectors on one workstation",
     "base": {"show": [], "parts": SB(2, 3)},
     "beats": [
         B("The paper put 1 billion vectors on one workstation with 64 GB of RAM and an SSD.",
           "The paper put one billion vectors on one workstation with sixty-four gigabytes of RAM and an S S D."),
         B("On 16 cores, it served more than 5,000 queries a second, with a mean latency under 3 ms.",
           "On sixteen cores, it served more than five thousand queries a second, with a mean latency under three milliseconds.",
           notes=[["l", "16 cores: over 5,000 queries a second", "mint"]]),
         B("There is a middle way too. Qdrant can keep vectors in memory-mapped files, and the OS keeps the hot pages in RAM.",
           "There is a middle way too. Qdrant can keep vectors in memory-mapped files, and the O S keeps the hot pages in RAM.",
           notes=[["r", "memory-mapped files: hot pages in RAM", "ink"]]),
         B("The lab sizes four layouts for 100 million vectors. Compare the RAM column with the disk column.",
           "The lab sizes four layouts for a hundred million vectors. Compare the RAM column with the disk column.",
           panel="sizer"),
     ]},
    # ---------------- part 4: more nodes, and harder filters
    {"part": 3, "beat": "NAME", "title": "Shards split the data, replicas copy it",
     "base": {"show": [], "parts": SB(3, 0)},
     "beats": [
         B("At some size, one node is not enough. Large stores then split a collection into shards."),
         B("Each shard holds part of the points. A replica is a copy of a shard on another node.",
           notes=[["l", "shard: a part · replica: a copy", "ink"]]),
         B("Shards spread the data and the writes. Replicas add read capacity, and they keep a shard alive if one node fails."),
         B("The lab spreads the RAM over 4 shards with 2 copies. Each node holds 51.2 GB for int8.",
           "The lab spreads the RAM over four shards with two copies. Each node holds fifty-one point two gigabytes for int eight.",
           panel="shards"),
     ]},
    {"part": 3, "beat": "PAIN", "title": "The slowest shard sets the latency",
     "base": {"show": [], "parts": SB(3, 1)},
     "beats": [
         B("A query goes to every shard, and each shard searches its own segments. The database then merges all the results."),
         B("This is the segment merge again, one level up. So more shards add total work to each query.",
           notes=[["l", "more shards: more work per query", "danger"]]),
         B("And the slowest shard sets the latency of the whole query.",
           notes=[["r", "the slowest shard sets the latency", "sand"]]),
     ]},
    {"part": 3, "beat": "BREAK + FIX", "title": "Filters get harder at scale",
     "base": {"show": [], "parts": SB(3, 2)},
     "beats": [
         B("Filters get harder too. pgvector filters after the scan.",
           "Filters get harder too. P G vector filters after the scan."),
         B("A filter that matches 10% of rows returns about 4 rows from the default ef_search of 40.",
           "A filter that matches ten percent of rows returns about four rows from the default E F search of forty.",
           notes=[["l", "10% filter: about 4 of 40 rows", "danger"]]),
         B("Iterative index scans, from pgvector 0.8.0, scan more of the index until enough rows match.",
           "Iterative index scans, from P G vector zero point eight, scan more of the index until enough rows match."),
         B("Qdrant adds extra graph edges for each indexed payload value. You must create the payload index before you load data.",
           parts=SB(3, 3), notes=[["r", "payload index first, then load", "mint"]]),
         B("Tenants are a special filter. One shared index lets the vectors of one tenant change recall for other tenants.",
           parts=SB(3, 3)),
     ]},
    # ---------------- part 5: start from the workload
    {"part": 4, "beat": "TURN", "title": "Five questions come before any product name",
     "base": {"show": [], "parts": SB(4, 0)},
     "beats": [
         B("Now pick a store. Size it from the workload, never from a product name.",
           notes=[["l", "size from the workload", "ink"]]),
         B("Ask five questions. First, how many vectors, and how many bytes each, and how often do they change?"),
         B("Then ask about the filters and the latency at p95. Last, which database does your team run today?",
           "Then ask about the filters and the latency at P ninety-five. Last, which database does your team run today?",
           notes=[["r", "filters · p95 · your database", "mint"]]),
     ]},
    {"part": 4, "beat": "MAP", "title": "Match the answers to a layout",
     "base": {"show": [], "parts": SB(4, 1)},
     "beats": [
         B("Up to about 10 million vectors, in a Postgres shop, keep the vectors next to the rows. One store means one backup.",
           "Up to about ten million vectors, in a Postgres shop, keep the vectors next to the rows. One store means one backup."),
         B("Tens to hundreds of millions, with a tight p95, need a dedicated engine with shards. Keep int8 or binary codes in RAM.",
           "Tens to hundreds of millions, with a tight P ninety-five, need a dedicated engine with shards. Keep int eight or binary codes in RAM.",
           parts=SB(4, 2)),
         B("Very large, with a tight RAM budget, needs an on-disk graph. Many tenants with heavy updates need partitions or a tenant index.",
           parts=SB(4, 2), notes=[["l", "tight RAM: an on-disk graph", "mint"]]),
         B("Every choice has a sync cost. With two stores, each insert, update and delete must reach both, for example through an outbox.",
           parts=SB(4, 3), notes=[["r", "two stores: a sync for each change", "danger"]]),
     ]},
    {"part": 4, "beat": "RETURN", "title": "Check the dead share of your store",
     "base": {"show": [], "parts": SB(1, 3)},
     "beats": [
         B("Back to Monday. Compaction ran, the dead rows are gone, and the memory falls.",
           notes=[["l", "after compaction: the RAM falls", "mint"]]),
         B("Leo now knows where the memory went, and when it comes back."),
         B("Look at your own store. What share of its rows is dead today, and when did compaction last run?",
           notes=[["r", "your store: dead share, last compaction", "ink"]]),
     ]},
]

STORY = {
    "slug": "w05d9-concept", "lesson": "w05d9", "kind": "concept",
    "title": "Inside a vector database",
    "claim": "A delete only leaves a mark. Memory comes back after compaction, and the workload, not a product name, picks the store.",
    "plan": [l.strip("- ").replace("\n  ", " ") for l in __doc__.split("The plan:")[1].split("Real panels:")[0].strip().split("\n- ")],
    "panels": PANELS,
    "steps": STEPS,
}

if __name__ == "__main__":
    out = HERE / "w05d9.json"
    out.write_text(json.dumps(STORY, ensure_ascii=False, indent=1) + "\n")
    print("wrote", out, len(STEPS), "steps,", sum(len(s["beats"]) for s in STEPS), "beats")
