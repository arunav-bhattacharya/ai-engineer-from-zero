# w05/segment_sim.py
"""A toy vector store: a write-ahead log, segments, tombstones and compaction. No vectors, only the bookkeeping.
Run: uv run python w05/segment_sim.py
     uv run python w05/segment_sim.py --delete 0.5 --threshold 0.1
"""
import random
import sys


def arg(name, default):
    """Read --name value from the command line, or use the default."""
    return type(default)(sys.argv[sys.argv.index(name) + 1]) if name in sys.argv else default


ROWS = 10_000          # points to insert
SEG_SIZE = 1_000       # a growing segment is sealed at this many rows
DELETE = arg("--delete", 0.3)        # share of points to delete
UPDATE = arg("--update", 0.1)        # share of points to update (old row becomes a tombstone)
THRESHOLD = arg("--threshold", 0.2)  # rebuild a sealed segment when this share of its rows is dead
FLUSH_EVERY = 2_500    # write segments to disk after this many WAL entries
random.seed(7)


class Segment:
    def __init__(self):
        self.rows, self.dead, self.sealed = [], set(), False

    def live(self):
        return len(self.rows) - len(self.dead)


class Store:
    def __init__(self):
        self.wal = []                  # every change goes here first
        self.flushed = 0               # WAL position of the last flush to disk
        self.segments = [Segment()]
        self.where = {}                # point id -> (segment, row number)

    def _append(self, pid):
        seg = self.segments[-1]
        if len(seg.rows) >= SEG_SIZE:
            seg.sealed = True
            seg = Segment()
            self.segments.append(seg)
        seg.rows.append(pid)
        self.where[pid] = (seg, len(seg.rows) - 1)

    def _log(self, op, pid):
        self.wal.append((op, pid))
        if len(self.wal) - self.flushed >= FLUSH_EVERY:
            self.flushed = len(self.wal)

    def upsert(self, pid):
        self._log("upsert", pid)
        if pid in self.where:          # an update never edits a sealed row in place
            seg, row = self.where[pid]
            seg.dead.add(row)
        self._append(pid)

    def delete(self, pid):
        self._log("delete", pid)
        seg, row = self.where.pop(pid)
        seg.dead.add(row)              # a tombstone: the row stays until compaction

    def compact(self):
        """Rebuild each sealed segment with too many dead rows. Keep only live rows."""
        keep, survivors, rebuilt = [], [], 0
        for seg in self.segments:
            if seg.sealed and len(seg.dead) / len(seg.rows) > THRESHOLD:
                survivors += [pid for i, pid in enumerate(seg.rows) if i not in seg.dead]
                rebuilt += 1
            else:
                keep.append(seg)
        self.segments = keep
        for start in range(0, len(survivors), SEG_SIZE):   # pack the survivors into full segments
            seg = Segment()
            seg.sealed = True
            for pid in survivors[start:start + SEG_SIZE]:
                seg.rows.append(pid)
                self.where[pid] = (seg, len(seg.rows) - 1)
            self.segments.append(seg)
        return rebuilt

    def report(self, label):
        stored = sum(len(s.rows) for s in self.segments)
        live = sum(s.live() for s in self.segments)
        dead = stored - live
        print(f"{label}")
        print(f"  WAL entries {len(self.wal):6,} | segments {len(self.segments):3} "
              f"| rows stored {stored:6,} | live {live:6,} | dead {dead:6,} ({dead / stored:.0%})")
        print(f"  A query searches {len(self.segments)} segment indexes and skips {dead:,} dead rows.\n")


store = Store()
for pid in range(ROWS):
    store.upsert(pid)
store.report(f"1. Insert {ROWS:,} points")

ids = list(range(ROWS))
random.shuffle(ids)
n_del, n_upd = int(ROWS * DELETE), int(ROWS * UPDATE)
for pid in ids[:n_del]:
    store.delete(pid)
for pid in ids[n_del:n_del + n_upd]:
    store.upsert(pid)
store.report(f"2. Delete {DELETE:.0%} and update {UPDATE:.0%}")

rebuilt = store.compact()
store.report(f"3. Compact: rebuild sealed segments over {THRESHOLD:.0%} dead ({rebuilt} rebuilt)")

lost = len(store.wal) - store.flushed
print(f"4. Crash now. Segments on disk match WAL entry {store.flushed:,}.")
print(f"  Recovery replays the last {lost:,} WAL entries. Nothing is lost.")
