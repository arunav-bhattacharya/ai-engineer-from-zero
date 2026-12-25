# w02/tiny_bpe.py
# A tiny byte pair encoding (BPE) trainer, to see how a tokenizer learns its pieces.
# No model and no download needed.
TEXT = "aaabdaaabac"
MERGES = 3


def most_common_pair(ids):
    """Count every pair of neighbors and return the most frequent one."""
    counts = {}
    for pair in zip(ids, ids[1:]):
        counts[pair] = counts.get(pair, 0) + 1
    return max(counts, key=counts.get)   # on a tie, the pair seen first wins


def merge(ids, pair, new_id):
    """Replace every place where `pair` appears with `new_id`."""
    out, i = [], 0
    while i < len(ids):
        if i < len(ids) - 1 and (ids[i], ids[i + 1]) == pair:
            out.append(new_id)
            i += 2
        else:
            out.append(ids[i])
            i += 1
    return out


ids = list(TEXT.encode("utf-8"))           # start from raw bytes: IDs 0 to 255
vocab = {i: bytes([i]) for i in range(256)}
print("start:", ids)

for step in range(MERGES):
    pair = most_common_pair(ids)
    new_id = 256 + step                     # new tokens get the next free ID
    ids = merge(ids, pair, new_id)
    vocab[new_id] = vocab[pair[0]] + vocab[pair[1]]
    print(f"merge {step + 1}: {pair} -> {new_id} {vocab[new_id]!r}  now {ids}")

decoded = b"".join(vocab[i] for i in ids).decode("utf-8")
print("decoded:", decoded, "| round trip ok:", decoded == TEXT)
