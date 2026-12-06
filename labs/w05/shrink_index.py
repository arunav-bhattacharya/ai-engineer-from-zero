# w05/shrink_index.py
"""Shrink a vector index in several ways. Measure the size and the recall@10 of each format.
Run: uv run python w05/shrink_index.py                      (20,000 vectors, a few seconds)
     uv run python w05/shrink_index.py --rows 50000         (the size of the w05d3 help center)
     uv run python w05/shrink_index.py --oversample 10      (more candidates before the rescore)
The vectors are synthetic: clusters of meaning, and the first numbers vary the most, as in a
Matryoshka model. Real embeddings give other numbers, so measure your own index before you choose.
"""
import sys

import numpy as np



def arg(name, default):
    return int(sys.argv[sys.argv.index(name) + 1]) if name in sys.argv else default


ROWS = arg("--rows", 20_000)
OVERSAMPLE = arg("--oversample", 3)   # rescoring: take 3 x K candidates, then rank them with full vectors
DIMS, QUERIES, K = 768, 200, 10
PIECES, CENTERS = 96, 256         # product quantization: 96 pieces of 8 numbers, 1 byte per piece
SHORT = 256                       # Matryoshka cut: keep the first 256 numbers
rng = np.random.default_rng(7)


def unit(m):
    return m / np.linalg.norm(m, axis=1, keepdims=True)


def make_vectors():
    scale = np.arange(1, DIMS + 1) ** -0.25                    # early numbers carry more meaning
    centers = rng.normal(size=(500, DIMS)) * scale             # 500 topics
    topic = rng.integers(0, 500, ROWS + QUERIES)
    x = centers[topic] + 0.8 * rng.normal(size=(ROWS + QUERIES, DIMS)) * scale
    x = unit(x).astype(np.float32)
    return x[:ROWS], x[ROWS:]


def top(scores, k):
    """Indexes of the k highest scores in each row (any order)."""
    return np.argpartition(-scores, k, axis=1)[:, :k]


def recall(found, truth):
    return np.mean([len(set(f) & set(t)) / K for f, t in zip(found, truth)])


def rescore(candidates, q, docs):
    """Rank a short candidate list again with the full float32 vectors."""
    out = []
    for qi, cand in enumerate(candidates):
        best = np.argsort(-(docs[cand] @ q[qi]))[:K]
        out.append(cand[best])
    return out


def train_pq(sample):
    """k-means for each piece: 256 centers of 8 numbers. Returns the codebooks (96, 256, 8)."""
    sub = DIMS // PIECES
    books = np.empty((PIECES, CENTERS, sub), dtype=np.float32)
    for m in range(PIECES):
        x = sample[:, m * sub:(m + 1) * sub]
        c = x[rng.choice(len(x), CENTERS, replace=False)]
        for _ in range(10):
            nearest = (-2 * x @ c.T + (c * c).sum(1)).argmin(1)   # squared distance without the constant |x|^2
            for j in range(CENTERS):
                if (nearest == j).any():
                    c[j] = x[nearest == j].mean(0)
        books[m] = c
    return books


def encode_pq(x, books):
    sub = DIMS // PIECES
    return np.stack([(-2 * x[:, m * sub:(m + 1) * sub] @ books[m].T + (books[m] ** 2).sum(1)).argmin(1)
                     for m in range(PIECES)], axis=1).astype(np.uint8)


def pq_scores(q, codes, books):
    """Asymmetric distance: full query against coded docs, through one lookup table per piece."""
    sub = DIMS // PIECES
    dist = np.zeros((len(q), len(codes)), dtype=np.float32)
    for m in range(PIECES):
        table = ((q[:, None, m * sub:(m + 1) * sub] - books[m][None]) ** 2).sum(-1)   # (queries, 256)
        dist += table[:, codes[:, m]]
    return -dist                                                # higher is closer


docs, q = make_vectors()
truth = top(q @ docs.T, K)                                      # exact float32 search is the answer key
rows = []

rows.append(("float32 (exact)", 4 * DIMS, 1.0))
rows.append(("float16 (halfvec)", 2 * DIMS, recall(top(q @ docs.astype(np.float16).astype(np.float32).T, K), truth)))

lo, hi = np.percentile(docs[:1000], [0.5, 99.5], axis=0)       # calibration: range of each number
step = (hi - lo) / 255
codes8 = np.clip(np.round((docs - lo) / step), 0, 255).astype(np.uint8)
int8_scores = q @ (codes8 * step + lo).T                     # decode the codes, then score
rows.append(("int8", DIMS, recall(top(int8_scores, K), truth)))
rows.append(("int8 + rescore", DIMS, recall(rescore(top(int8_scores, K * OVERSAMPLE), q, docs), truth)))

signs_d, signs_q = np.where(docs > 0, 1.0, -1.0), np.where(q > 0, 1.0, -1.0)
ham = signs_q @ signs_d.T                                      # = DIMS - 2 x Hamming distance
rows.append(("binary", DIMS // 8, recall(top(ham, K), truth)))
rows.append(("binary + rescore", DIMS // 8, recall(rescore(top(ham, K * OVERSAMPLE), q, docs), truth)))

books = train_pq(docs[:5000])
pq = pq_scores(q, encode_pq(docs, books), books)
rows.append(("PQ 96 x 1 byte", PIECES, recall(top(pq, K), truth)))
rows.append(("PQ + rescore", PIECES, recall(rescore(top(pq, K * OVERSAMPLE), q, docs), truth)))

short_d, short_q = unit(docs[:, :SHORT]), unit(q[:, :SHORT])
rows.append((f"first {SHORT} numbers", 4 * SHORT, recall(top(short_q @ short_d.T, K), truth)))

print(f"{ROWS:,} vectors of {DIMS} numbers, {QUERIES} questions, recall@{K} against exact search\n")
print(f"{'format':20} {'bytes/vector':>12} {'this index':>11} {'1 billion':>10} {'recall@10':>10}")
for name, size, r in rows:
    print(f"{name:20} {size:12,} {size * ROWS / 1e6:8.1f} MB {size * 1e9 / 1e12:7.2f} TB {r:10.3f}")
