# rag/graph_extract.py
"""Let a local model write the links, and let code check each one. Then compare them with the true links.
Run from the repo root: uv run python -m rag.graph_extract             (Ollama only, no Postgres; 106 short calls)
"""
import json
import re
from collections import Counter

from llm import chat
from rag.graph_facts import notes

RELATIONS = {"PAID_THROUGH": "payments to a payee go through a network",
             "SETTLES_AT": "a network settles its payments at a bank"}
PROMPT = """Find the links in the note. Use only these relations:
{relations}

Reply with JSON only: a list of objects with the keys "src", "rel" and "dst".
Copy the names exactly from the note. If the note has no such link, reply with [].

Note: {note}"""


def ask(note):
    relations = "\n".join(f"- {name}: {what}" for name, what in RELATIONS.items())
    return chat([{"role": "user", "content": PROMPT.format(relations=relations, note=note)}], temperature=0)


def parse(reply, note):
    """Keep a link only if its relation is on the list and both names are in the note. Returns (links, number refused)."""
    try:
        rows = json.loads(re.search(r"\[.*\]", reply, re.DOTALL).group(0))
    except (AttributeError, ValueError):
        return [], 1
    links = [(r.get("src"), r.get("rel"), r.get("dst")) for r in rows if isinstance(r, dict)]
    good = [(s, r, d) for s, r, d in links if r in RELATIONS and s and d and s != d and str(s) in note and str(d) in note]
    return good, len(rows) - len(good)


if __name__ == "__main__":
    count = Counter()
    for _, note, true in notes():
        links, refused = parse(ask(note), note)
        count.update(true=len(true), found=len(set(links) & set(true)), extra=len(set(links) - set(true)), refused=refused)
        for link in set(links) - set(true):
            print("  extra:", link, "from:", note)
    print(f"{count['true']} true links. The model found {count['found']}, and added {count['extra']} that are not true. "
          f"The check refused {count['refused']}.")
