# rag/graph_search.py
"""Plain vector search, graph search, and the two together, on the same 106 notes.
Run from the repo root: uv run python -m rag.graph_search              (needs: make up, Ollama with nomic-embed-text)
                        uv run python -m rag.graph_search "Which bank settles the payments to Metro Water?"
"""
import os
import sys
from collections import Counter

from rag import graph_facts, graph_store, ingest_events

ingest_events.EMBED = os.getenv("EMBED", "ollama")
K = int(os.getenv("K", "5"))         # notes in the prompt for plain vector search


def vec(v):
    return "[" + ",".join(f"{x:.6f}" for x in v) + "]"


def load(conn):
    """Save the notes with their vectors, and the true links. rag/graph_extract.py gets the links from a model."""
    graph_store.reset(conn)
    rows = graph_facts.notes()
    for (nid, text, _), v in zip(rows, ingest_events.embed_texts([text for _, text, _ in rows])):
        conn.execute("INSERT INTO notes VALUES (%s, %s, %s::vector)", (nid, text, vec(v)))
    for nid, _, links in rows:
        for src, rel, dst in links:
            graph_store.add_link(conn, src, rel, dst, nid)


def vector_notes(conn, question, k=K):
    q = vec(ingest_events.embed_texts([question], kind="query")[0])
    return [r[0] for r in conn.execute("SELECT body FROM notes ORDER BY embedding <=> %s::vector, id LIMIT %s", (q, k)).fetchall()]


def graph_notes(conn, question, vector_start=False, hops=2):
    """The notes behind each link of the walk. With vector_start, the nearest note gives the start when no name matches."""
    start, first = graph_store.named_in(conn, question), []
    if not start and vector_start:
        first = vector_notes(conn, question, 1)
        start = graph_store.named_in(conn, first[0])
    back = "which payees" in question.lower()        # a real system lets the model choose the direction, from two tools
    ids = {n for _, _, notes, _ in graph_store.walk(conn, start, hops, back) for n in notes}
    return first + [r[0] for r in conn.execute("SELECT body FROM notes WHERE id = ANY(%s) ORDER BY id", (list(ids),)).fetchall()]


METHODS = {"vector": vector_notes, "graph": graph_notes,
           "vector, then graph": lambda conn, q: graph_notes(conn, q, vector_start=True)}


def complete(notes, question_kind, question, answer):
    """True if the notes hold each link that the answer needs. A bank with no path from the payee does not count."""
    text = " ".join(notes)
    payees = answer if question_kind.startswith("all") else [p["name"] for p in graph_facts.PAYEES if p["name"] in question or p["what"] in question]
    for p in (p for p in graph_facts.PAYEES if p["name"] in payees):
        need = [f"{p['name']} go through {p['network']}"]
        if question_kind != "one hop":
            need.append(f"{p['network']} settles its payments at {graph_facts.BANK_OF[p['network']]}")
        if not all(n in text for n in need):
            return False
    return True


if __name__ == "__main__":
    with graph_store.connect() as conn:
        load(conn)
        if sys.argv[1:]:
            for name, method in METHODS.items():
                print(name, *(f"   {n}" for n in method(conn, " ".join(sys.argv[1:]))), sep="\n")
            raise SystemExit
        print(f"Questions with all the needed notes. Plain vector search gets {K} notes.")
        total = Counter(kind for kind, _, _ in graph_facts.questions())
        print(f"{'':22}" + "".join(f"{m:>20}" for m in METHODS))
        good, size = Counter(), Counter()
        for kind, q, answer in graph_facts.questions():
            for name, method in METHODS.items():
                found = method(conn, q)
                good[kind, name] += complete(found, kind, q, answer)
                size[name] += len(found)
        for kind, n in total.items():
            print(f"{kind:22}" + "".join(f"{good[kind, m]:>13} of {n:>3}" for m in METHODS))
        print(f"{'notes for a question':22}" + "".join(f"{size[m] / total.total():>20.1f}" for m in METHODS))
