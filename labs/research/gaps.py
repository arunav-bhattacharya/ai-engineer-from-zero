# research/gaps.py: which current pages have the same words as a claim, but no good row in the ledger?
# With --ask, a local model reads each of these pages, one page and one question at a time.
import json
import sys
import urllib.request

from research.claims import CLAIMS
from research.ledger import check_row, load
from research.pages import P, current, text

WORDS = {"C01": ["city power", "late fee"], "C07": ["aqua water", "late fee"], "C10": ["bill rules board", "late fee"]}   # add your claims


def gaps(rows):
    out = []
    for cid, words in WORDS.items():
        cited = {r["page"] for r in rows if r["claim"] == cid and check_row(r) == "ok"}
        for pid in P:
            page = f"{P[pid]['title']} {text(pid)}".lower()
            if pid not in cited and all(w in page for w in words):
                out.append((cid, pid))
    return out


def ask(cid, pid):
    prompt = (f"Page: {P[pid]['title']}\n{text(pid)}\n\nClaim: {CLAIMS[cid]['text']}\n\n"
              "Does this page support the claim, refute it, or say nothing about it? Copy the exact sentence that shows it.")
    schema = {"type": "object", "required": ["stance", "quote"], "properties": {
        "stance": {"type": "string", "enum": ["supports", "refutes", "nothing"]}, "quote": {"type": "string"}}}
    body = {"model": "qwen3.5:4b", "think": False, "stream": False, "format": schema, "messages": [{"role": "user", "content": prompt}]}
    req = urllib.request.Request("http://localhost:11434/api/chat", json.dumps(body).encode(), {"Content-Type": "application/json"})
    answer = json.loads(json.load(urllib.request.urlopen(req, timeout=120))["message"]["content"])
    return {"claim": cid, "page": pid, "version": current(pid), **answer}


if __name__ == "__main__":
    for cid, pid in gaps(load(sys.argv[1])):
        print(f"{cid}: no good row for {pid} v{current(pid)}, {P[pid]['title']}")
        if "--ask" in sys.argv:
            row = ask(cid, pid)
            print(json.dumps(row), "->", check_row(row))
