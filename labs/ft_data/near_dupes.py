# ft_data/near_dupes.py
# Find near duplicates with MinHash and LSH, in plain Python. ft_data/pipeline.py imports it.
# MinHash turns a text into 64 numbers. Two texts share about J of them, where J is their Jaccard similarity.
# LSH puts signatures into buckets by band, so we only compare texts that share a bucket.
import hashlib
import random
import re
from collections import defaultdict

NUM_HASHES, BANDS = 64, 16          # 16 bands of 4 numbers each
ROWS = NUM_HASHES // BANDS
PRIME = (1 << 61) - 1
_rng = random.Random(42)            # fixed, so signatures match across runs
COEFFS = [(_rng.randrange(1, PRIME), _rng.randrange(PRIME)) for _ in range(NUM_HASHES)]


def norm(text):
    return re.sub(r"\s+", " ", re.sub(r"[^\w\[\] ]", " ", text.lower())).strip()


def shingles(text, k=3):
    """Overlapping runs of k words. Short texts fall back to single words."""
    w = norm(text).split()
    return {" ".join(w[i:i + k]) for i in range(max(1, len(w) - k + 1))}


def minhash(text):
    """Hash each shingle once, then make 64 cheap variations of that hash and keep each minimum."""
    xs = [int.from_bytes(hashlib.blake2b(s.encode(), digest_size=8).digest(), "big") for s in shingles(text)]
    return [min((a * x + b) % PRIME for x in xs) for a, b in COEFFS]


def similarity(a, b):
    """Estimated Jaccard similarity: the share of positions where the two signatures agree."""
    return sum(x == y for x, y in zip(a, b)) / NUM_HASHES


def candidate_pairs(sigs):
    """Pairs of indexes that share at least one band bucket. Far fewer than all pairs."""
    buckets = defaultdict(list)
    for i, sig in enumerate(sigs):
        for b in range(BANDS):
            buckets[(b, tuple(sig[b * ROWS:(b + 1) * ROWS]))].append(i)
    pairs = set()
    for members in buckets.values():
        pairs.update((a, b) for x, a in enumerate(members) for b in members[x + 1:])
    return pairs


def clusters(sigs, threshold):
    """Star groups: the first text of each group, plus every later text close enough to it.
    Comparing only with the first text stops long chains of "A looks like B looks like C"."""
    near = defaultdict(set)
    for a, b in candidate_pairs(sigs):
        if similarity(sigs[a], sigs[b]) >= threshold:
            near[a].add(b)
            near[b].add(a)
    taken, groups = set(), []
    for i in range(len(sigs)):
        if i not in taken:
            group = [i] + sorted(j for j in near[i] if j not in taken and j > i)
            taken.update(group)
            groups.append(group)
    return groups
