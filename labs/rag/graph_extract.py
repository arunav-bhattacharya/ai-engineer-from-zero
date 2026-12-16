# rag/graph_extract.py
"""Let a local model write the links, and let code check each one. Then compare them with the true links.
Run from the repo root: uv run python -m rag.graph_extract             (Ollama only, no Postgres; 106 short calls)
"""
import json
import re
from collections import Counter

from llm import chat
from rag.graph_facts import BANKS, NETWORKS, PAYEES, notes

RELATIONS = {"PAID_THROUGH": "payments to a payee go through a network",
             "SETTLES_AT": "a network settles its payments at a bank"}
NAMES = [p["name"] for p in PAYEES] + NETWORKS + BANKS      # the names from your own tables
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


def to_known(link, names=NAMES):
    """Replace "Payments to Metro Water" with the known name in it. None if a side has no known name, or more than one."""
    src, rel, dst = link
    ends = [[n for n in names if n in text] for text in (src, dst)]
    return (ends[0][0], rel, ends[1][0]) if len(ends[0]) == len(ends[1]) == 1 else None


if __name__ == "__main__":
    rows = [(note, set(true), *parse(ask(note), note)) for _, note, true in notes()]
    total = sum(len(true) for _, true, _, _ in rows)
    print(f"{total} true links. Links refused, because the note does not hold them: {sum(r[3] for r in rows)}")
    for label, fix in (("names as the model wrote them", lambda x: x), ("names from your tables", to_known)):
        count, wrong = Counter(), []
        for _, true, links, _ in rows:
            found = {fix(link) for link in links} - {None}
            count.update(right=len(found & true), wrong=len(found - true))
            wrong += found - true
        print(f"{label:30} {count['right']} right, {count['wrong']} wrong", *(f"   {w}" for w in wrong[:2]), sep="\n")
