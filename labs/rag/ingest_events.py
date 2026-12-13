# rag/ingest_events.py
"""Keep an index in step with a stream of document events: put (add or edit), delete, grant, revoke.
An edit embeds only the chunks whose text changed. A delete removes the chunks and their vectors.
An access change re-embeds nothing. Run from the repo root: uv run python -m rag.ingest_events
"""
import hashlib
import itertools
import json
import os
import re
from dataclasses import dataclass, field
from pathlib import Path

import numpy as np

HERE = Path(__file__).parent
EVENTS = HERE / "fresh_events.jsonl"
EMBED = os.getenv("EMBED", "toy")   # "toy": offline and the same on every machine; "ollama": nomic-embed-text
DIMS = 1024   # big enough that two words rarely land in the same slot
# Common words that carry no topic
STOP = {"a", "an", "and", "are", "can", "do", "does", "for", "how", "i", "if", "in", "is", "it",
        "me", "my", "of", "on", "or", "the", "to", "what", "when", "will", "with", "you", "your"}


def stem(w):
    """A crude stemmer: 'turning' and 'turn' match, and so do 'waiver' and 'waive'."""
    for suffix in ("ing", "ers", "er", "ed", "es", "s", "e"):
        if w.endswith(suffix) and len(w) - len(suffix) >= 3:
            return w[:-len(suffix)]
    return w


def words(text):
    """Lowercase stems of words and amounts, without the most common words."""
    return [stem(w) for w in re.findall(r"[a-z0-9$]+", text.lower()) if w not in STOP]


def toy_embed(texts):
    """A small offline embedding: each word and each pair of neighbouring words sets one hashed slot.
    It counts a word once, so a long chunk does not win by repeating a word. It knows no synonyms,
    so it is weaker than a real model. It is enough to show reuse, access filters and cache thresholds."""
    out = []
    for text in texts:
        v = np.zeros(DIMS)
        ws = words(text)
        for feature in set(ws + [f"{a} {b}" for a, b in itertools.pairwise(ws)]):
            h = hashlib.blake2b(feature.encode(), digest_size=8).digest()
            v[int.from_bytes(h[:4], "little") % DIMS] += 1 if h[4] & 1 else -1
        n = np.linalg.norm(v)
        out.append(v / n if n else v)
    return out


def embed_texts(texts, kind="document"):
    if EMBED == "toy":
        return toy_embed(texts)
    from llm import embed  # a local model through Ollama; needs `ollama pull nomic-embed-text`
    prefix = "search_document: " if kind == "document" else "search_query: "
    vecs = np.array(embed([prefix + t for t in texts], provider="ollama"), dtype=np.float64)
    return list(vecs / np.linalg.norm(vecs, axis=1, keepdims=True))


def text_hash(text):
    return hashlib.sha256(text.encode()).hexdigest()[:16]


def chunk(doc, text):
    """One chunk per '## ' section. Each chunk starts with 'Title > Heading', as in rag/ingest.py."""
    title, out = doc, []
    for part in re.split(r"^## ", text, flags=re.MULTILINE):
        lines = part.strip().splitlines()
        if not lines:
            continue
        if lines[0].startswith("# "):
            title = lines[0][2:].strip()
            continue
        body = " ".join(lines[1:]).strip()
        if body:
            out.append({"id": f"{doc}#{len(out)}", "doc": doc, "heading": lines[0].strip(),
                        "text": f"{title} > {lines[0].strip()}\n{body}"})
    return out


@dataclass
class Index:
    docs: dict = field(default_factory=dict)      # doc -> {"acl", "deleted", "hash"}
    chunks: dict = field(default_factory=dict)    # chunk id -> chunk; live chunks of the current version only
    vectors: dict = field(default_factory=dict)   # text hash -> unit vector; the same text reuses it
    history: dict = field(default_factory=dict)   # cite -> text, for every chunk version ever indexed
    embedded: int = 0
    reused: int = 0


def cite(c):
    """A citation names the chunk and its version. The version goes up only when the text of that chunk
    changes, so a cached answer can tell when its source changed."""
    return f"{c['id']}@v{c['version']}"


def _drop_chunks(index, doc):
    for cid in [cid for cid, c in index.chunks.items() if c["doc"] == doc]:
        del index.chunks[cid]


def _purge_vectors(index):
    """Keep only vectors that a live chunk still uses. A deleted text must not live on as a vector."""
    used = {c["hash"] for c in index.chunks.values()}
    for h in [h for h in index.vectors if h not in used]:
        del index.vectors[h]


def apply(index, event):
    """Apply one event to the index. Returns one line that says what happened."""
    op, doc = event["op"], event["doc"]
    old = index.docs.get(doc)
    if op == "put":
        acl, h = set(event["acl"]), text_hash(event["text"])
        if old and not old["deleted"] and old["hash"] == h:
            old["acl"] = acl
            return f"put    {doc}: same text, nothing to embed"
        before = {cid: c for cid, c in index.chunks.items() if c["doc"] == doc}
        _drop_chunks(index, doc)
        new = []
        for c in chunk(doc, event["text"]):
            c["hash"] = text_hash(c["text"])
            prev = before.get(c["id"])
            if prev is None:
                c["version"] = 1
            else:
                c["version"] = prev["version"] + (prev["hash"] != c["hash"])   # +1 only for new text
            new.append(c)
        todo = [c for c in new if c["hash"] not in index.vectors]
        for c, v in zip(todo, embed_texts([c["text"] for c in todo]) if todo else []):
            index.vectors[c["hash"]] = v
        index.embedded += len(todo)
        index.reused += len(new) - len(todo)
        for c in new:
            index.chunks[c["id"]] = c
            index.history[cite(c)] = c["text"]
        index.docs[doc] = {"acl": acl, "deleted": False, "hash": h}
        _purge_vectors(index)
        return f"put    {doc}: {len(todo)} embedded, {len(new) - len(todo)} reused"
    if old is None or old["deleted"]:
        return f"{op:6} {doc}: no such document, skipped"
    if op == "delete":
        _drop_chunks(index, doc)
        old["deleted"] = True
        _purge_vectors(index)
        return f"delete {doc}: chunks and vectors removed"
    if op in ("grant", "revoke"):
        (old["acl"].add if op == "grant" else old["acl"].discard)(event["who"])
        return f"{op:6} {doc}: {event['who']}, nothing re-embedded"
    raise ValueError(f"unknown op {op!r}")


def load_events(path=EVENTS, at=None):
    lines = Path(path).read_text(encoding="utf-8").splitlines()
    events = [json.loads(line) for line in lines if line.strip()]
    return [e for e in events if at is None or e["at"] == at]


def build(at=("start",)):
    """An index after the events of the given phases, in file order."""
    index = Index()
    for e in load_events():
        if e["at"] in at:
            apply(index, e)
    return index


if __name__ == "__main__":
    index = Index()
    for e in load_events():
        print(f"[{e['at']:5}] {apply(index, e)}")
    print(f"live chunks {len(index.chunks)}, vectors {len(index.vectors)}, "
          f"embedded {index.embedded}, reused {index.reused}")
