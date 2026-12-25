# w11/block_table.py
"""PagedAttention by hand: KV blocks, a block table, reference counts and copy-on-write.
Run: uv run python w11/block_table.py
     uv run python w11/block_table.py --block 32
"""
import sys


def arg(name, default):
    """Read --name value from the command line, or use the default."""
    return type(default)(sys.argv[sys.argv.index(name) + 1]) if name in sys.argv else default


BLOCK = arg("--block", 16)       # tokens per KV block; vLLM's paper uses 16
MAX_LEN = 2_048                  # a naive server reserves this many token slots per request
KV_PER_TOKEN = 128 * 1024        # Llama 3 8B in bf16, from kv_calc.py


class Pool:
    """Physical KV blocks in GPU memory, with a reference count for each block in use."""

    def __init__(self, blocks):
        self.free, self.refs, self.copies = list(range(blocks)), {}, 0

    def take(self):
        block = self.free.pop(0)
        self.refs[block] = 1
        return block


class Request:
    def __init__(self, pool, tokens=0):
        self.pool, self.table, self.tokens = pool, [], 0
        self.append(tokens)

    def append(self, n):
        for _ in range(n):
            if self.tokens % BLOCK == 0:                   # the last block is full: take a new one
                self.table.append(self.pool.take())
            elif self.pool.refs[self.table[-1]] > 1:       # shared, half-full block: copy before the write
                self.pool.refs[self.table[-1]] -= 1
                self.table[-1] = self.pool.take()
                self.pool.copies += 1
            self.tokens += 1

    def fork(self):
        """A second sequence that shares every block of this one, for example a second sample."""
        child = Request(self.pool)
        child.table, child.tokens = list(self.table), self.tokens
        for block in self.table:
            self.pool.refs[block] += 1
        return child


def short(table):
    return str(table) if len(table) <= 8 else f"[{', '.join(map(str, table[:6]))}, ... {table[-1]}] ({len(table)} blocks)"


print(f"Block size {BLOCK} tokens = {BLOCK * KV_PER_TOKEN / 2**20:.0f} MiB of KV cache for Llama 3 8B.\n")

print("1. Three requests")
pool = Pool(10_000)
sizes = {"A": 300, "B": 1_000, "C": 45}
reqs = {name: Request(pool, n) for name, n in sizes.items()}
for name, r in reqs.items():
    print(f"  {name}: {r.tokens:5,} tokens  block table {short(r.table)}")
used = sum(sizes.values())
paged = sum(len(r.table) for r in reqs.values()) * BLOCK
naive = len(sizes) * MAX_LEN
print(f"  Naive: reserve {naive:,} slots, use {used:,} = {used / naive:.0%} of the reserved memory.")
print(f"  Paged: hold {paged:,} slots, use {used:,} = {used / paged:.1%}. Only each last block has empty slots.\n")

print("2. Where is token 37 of request B?")
logical, slot = divmod(37, BLOCK)
print(f"  Logical block {logical}, slot {slot}. The block table maps it to physical block {reqs['B'].table[logical]}.\n")

print("3. One prompt, three samples")
pool = Pool(10_000)
first = Request(pool, 40)                     # 40 prompt tokens: 2 full blocks and 1 half-full block
samples = [first, first.fork(), first.fork()]
print(f"  After the fork: tables {[s.table for s in samples]}, refs {pool.refs}")
for s in samples:
    s.append(1)                               # each sample writes its first new token
print(f"  After 1 token each: tables {[s.table for s in samples]}")
print(f"  refs {pool.refs}, block copies {pool.copies}")
print(f"  Blocks in use: {len(pool.refs)}. Without sharing: {3 * len(first.table)}.")
