# w05/store_sizer.py
"""RAM and disk for one workload in four index layouts. Same byte counts as vector_sizes.py.
Run: uv run python w05/store_sizer.py                              (100 million vectors of 768 numbers)
     uv run python w05/store_sizer.py --rows 2000000                 (workload A)
     uv run python w05/store_sizer.py --rows 20000 --tenants 5000    (workload C)
     uv run python w05/store_sizer.py --shards 4 --copies 2          (RAM per node)
"""
import sys


def arg(name, default):
    """Read --name value from the command line, or use the default."""
    return type(default)(sys.argv[sys.argv.index(name) + 1]) if name in sys.argv else default


ROWS = arg("--rows", 100_000_000) * arg("--tenants", 1)
DIMS = arg("--dims", 768)
SHARDS, COPIES = arg("--shards", 1), arg("--copies", 1)
LINKS = 32 * 2 * 4        # HNSW with M=32: 256 bytes of links per vector (Faiss guide formula)
DISK_LINKS = 64 * 4       # an on-disk graph with 64 neighbors per node, 4 bytes each
FULL = 4 * DIMS           # float32 copy for the rescore

LAYOUTS = [   # name, RAM bytes per vector, disk bytes per vector, where the rescore reads
    ("HNSW, float32 in RAM", FULL + LINKS, FULL, "no rescore"),
    ("HNSW, int8 in RAM", DIMS + LINKS, FULL, "float32 from disk"),
    ("HNSW, binary in RAM", DIMS // 8 + LINKS, FULL, "float32 from disk"),
    ("On-disk graph, PQ in RAM", 96, FULL + DISK_LINKS, "float32 read with each hop"),
]

print(f"{ROWS:,} vectors of {DIMS} numbers. {SHARDS} shard(s), {COPIES} copy(ies) of each.\n")
print(f"{'layout':26} {'RAM GB':>8} {'disk GB':>8} {'RAM per node':>13}   rescore")
for name, ram, disk, rescore in LAYOUTS:
    total = ram * ROWS / 1e9
    print(f"{name:26} {total:8,.1f} {disk * ROWS / 1e9:8,.1f} {total * COPIES / SHARDS:10,.1f} GB   {rescore}")
print("\nThese sums are the index alone. Leave room for the WAL, queries, payload indexes, segment rebuilds and the OS.")
