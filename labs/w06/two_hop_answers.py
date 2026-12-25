# w06/two_hop_answers.py: the same model, with notes from vector search and with notes from the graph. Who names the right bank?
# Run: uv run python w06/two_hop_answers.py      (needs: make up, Ollama; 48 short calls)
from collections import Counter

from llm import chat
from rag import graph_search, graph_store
from rag.graph_facts import BANKS, questions

PROMPT = """Answer from the notes only. If the notes do not connect the payee to a bank, reply: not known.
Reply with the name of the bank, or with: not known.

Notes:
{notes}

Question: {q}"""


def grade(reply, answer):
    named = {b for b in BANKS if b.lower() in reply.lower()}
    return "right" if named == answer else "not known" if not named else "wrong bank"


if __name__ == "__main__":
    asked = [(q, a) for kind, q, a in questions() if kind.startswith("two hops")][::2]
    with graph_store.connect() as conn:
        graph_search.load(conn)
        for name in ("vector", "vector, then graph"):
            result = Counter()
            for q, answer in asked:
                notes = "\n".join(graph_search.METHODS[name](conn, q))
                result[grade(chat([{"role": "user", "content": PROMPT.format(notes=notes, q=q)}], temperature=0), answer)] += 1
            print(f"{name:20} {len(asked)} questions: " + ", ".join(f"{result[k]} {k}" for k in ("right", "wrong bank", "not known")))
