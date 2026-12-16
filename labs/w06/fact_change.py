# w06/fact_change.py: a payee moves to another network. What do the two memories say, today and for an old payment?
# Run: uv run python w06/fact_change.py      (needs: make up, Ollama with nomic-embed-text)
from rag import graph_search, graph_store, ingest_events

QUESTION = "Which network carries the payments to Metro Water?"
NEW = (500, "Since 15 November 2026, payments to Metro Water go through TrustWire.")

if __name__ == "__main__":
    with graph_store.connect() as conn:
        graph_search.load(conn)
        vector = graph_search.vec(ingest_events.embed_texts([NEW[1]])[0])
        conn.execute("INSERT INTO notes VALUES (%s, %s, %s::vector)", (*NEW, vector))
        graph_store.replace_link(conn, "Metro Water", "PAID_THROUGH", "TrustWire", NEW[0], "2026-11-15")

        print("vector search, top 2:")
        for note in graph_search.vector_notes(conn, QUESTION, 2):
            print("  ", note)
        start = graph_store.named_in(conn, QUESTION)
        for day in ("2026-12-01", "2026-10-01"):
            print(f"graph on {day}:")
            for name, depth, notes, path in graph_store.walk(conn, start, hops=2, day=day):
                if depth:
                    print(f"   {' -> '.join(path)}   (note {notes[-1]})")
