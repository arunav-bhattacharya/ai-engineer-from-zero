# rag/ingest.py
"""Load the markdown docs, chunk them by heading, embed the chunks, save the index.
Run from the repo root (where llm.py lives): uv run python -m rag.ingest
"""
import json
import os
from pathlib import Path

import numpy as np

from llm import embed

HERE = Path(__file__).parent
DOCS_DIR = HERE / "docs"
INDEX_DIR = HERE / "index"
EMBED_PROVIDER = os.getenv("EMBED_PROVIDER", "ollama")   # "ollama" or "openai"
EMBED_MODEL = {"ollama": "nomic-embed-text", "openai": "text-embedding-3-small"}[EMBED_PROVIDER]  # what embed() calls
DOC_PREFIX = "search_document: " if EMBED_PROVIDER == "ollama" else ""   # nomic needs task prefixes
QUERY_PREFIX = "search_query: " if EMBED_PROVIDER == "ollama" else ""    # saved for retrieve.py
MAX_CHARS = 800   # split a section only if it is longer than this
OVERLAP = 100     # characters shared by neighbouring pieces of a long section
BATCH = 32        # texts per embedding request


def split_long(text):
    """Fixed-size split with overlap. Used only for long sections."""
    if len(text) <= MAX_CHARS:
        return [text]
    step = MAX_CHARS - OVERLAP
    return [text[i:i + MAX_CHARS] for i in range(0, len(text) - OVERLAP, step)]


def chunk_markdown(path):
    """One chunk per '## ' section. Each chunk text starts with 'Doc title > Heading'."""
    title, heading, body, chunks = path.stem, "Intro", [], []
    lines = path.read_text(encoding="utf-8").splitlines() + ["## END"]   # fake heading flushes the last section
    for line in lines:
        if line.startswith("# "):
            title = line[2:].strip()
        elif line.startswith("## "):
            text = "\n".join(body).strip()
            if text:
                for piece in split_long(text):
                    chunks.append({"id": f"{path.name}#{len(chunks)}", "source": path.name,
                                   "heading": heading, "text": f"{title} > {heading}\n{piece}"})
            heading, body = line[3:].strip(), []
        else:
            body.append(line)
    return chunks


def main():
    chunks = [c for path in sorted(DOCS_DIR.glob("*.md")) for c in chunk_markdown(path)]
    if not chunks:   # a clean clone has no rag/docs: the docs are written by a script, not stored in git
        raise SystemExit(f"No docs in {DOCS_DIR}. Run: uv run python -m rag.make_docs && uv run python -m rag.more_docs")
    texts = [DOC_PREFIX + c["text"] for c in chunks]
    vectors = []
    for i in range(0, len(texts), BATCH):
        vectors += embed(texts[i:i + BATCH], provider=EMBED_PROVIDER)

    matrix = np.array(vectors, dtype=np.float32)
    matrix /= np.linalg.norm(matrix, axis=1, keepdims=True)   # unit length, so dot product = cosine

    INDEX_DIR.mkdir(exist_ok=True)
    np.save(INDEX_DIR / "vectors.npy", matrix)
    (INDEX_DIR / "chunks.json").write_text(json.dumps(chunks, indent=1), encoding="utf-8")
    meta = {"embed_provider": EMBED_PROVIDER, "embed_model": EMBED_MODEL, "dims": int(matrix.shape[1]),
            "doc_prefix": DOC_PREFIX, "query_prefix": QUERY_PREFIX, "chunks": len(chunks)}
    (INDEX_DIR / "meta.json").write_text(json.dumps(meta, indent=1), encoding="utf-8")
    print(f"Indexed {len(chunks)} chunks, {matrix.shape[1]} dims, model={EMBED_MODEL}")


if __name__ == "__main__":
    main()
