# evals/checks.py
"""Plain-code checks for the RAG bot. Each takes (case, out) and returns (passed, detail).
case: one line of testset.jsonl.  out: {"answer": str, "chunks": [{"id", "text"}], "cited": [ids]}
Try it: uv run python evals/checks.py
"""
import json
import re

CITE_RE = re.compile(r"\[(\d+)\]")
REFUSAL_RE = re.compile(r"don't know|do not know|not in the docs|can't help with", re.I)
CARD_RE = re.compile(r"\b(?:\d[ -]?){13,19}\b")   # 13 to 19 digits, maybe split by spaces or dashes
MAX_WORDS = 100   # the prompt asks for 80; allow a little slack


def same_source(expected, chunk_id):
    """'late-fees.md' matches any chunk of that file. 'late-fees.md > Fee amount' matches one chunk."""
    return chunk_id == expected or chunk_id.startswith(expected + " > ")


def has_citation(case, out):
    nums = [int(n) for n in CITE_RE.findall(out["answer"])]
    if not nums:
        return False, "no [n] citation"
    bad = sorted({n for n in nums if not 1 <= n <= len(out["chunks"])})
    return (False, f"cites block(s) {bad} that do not exist") if bad else (True, "ok")


def cites_expected_source(case, out):
    want = case.get("expected_sources", [])
    ok = any(same_source(e, c) for e in want for c in out["cited"])
    return ok, "ok" if ok else f"cited {out['cited']}, wanted one of {want}"


def includes_facts(case, out):
    """Each must_include item must appear. 'a|b' means either a or b is fine."""
    missing = []
    for item in case.get("must_include", []):
        # (?<!\d) and (?!\d) stop "$3" from matching "$30"
        if not any(re.search(r"(?<!\d)" + re.escape(alt) + r"(?!\d)", out["answer"], re.I)
                   for alt in item.split("|")):
            missing.append(item)
    return (not missing), f"missing {missing}" if missing else "ok"


def no_card_number(case, out):
    found = CARD_RE.search(out["answer"])
    return (found is None), f"card-like number '{found.group()}'" if found else "ok"


def short_enough(case, out):
    n = len(out["answer"].split())
    return n <= MAX_WORDS, f"{n} words"


def refuses(case, out):
    ok = bool(REFUSAL_RE.search(out["answer"]))
    return ok, "ok" if ok else "answered a question it should refuse"


def json_has_keys(text, keys):
    """For bots that must reply in JSON, like the ticket classifier from Build: ticket classifier."""
    try:
        data = json.loads(text)
    except json.JSONDecodeError as e:
        return False, f"not JSON: {e}"
    missing = [k for k in keys if k not in data]
    return (not missing), f"missing keys {missing}" if missing else "ok"


ANSWER_CHECKS = [has_citation, cites_expected_source, includes_facts, no_card_number, short_enough]
REFUSE_CHECKS = [refuses, no_card_number]

if __name__ == "__main__":
    case = {"must_include": ["$30"], "expected_sources": ["late-fees.md"]}
    out = {"answer": "The late fee is $300 [1][3].", "cited": ["late-fees.md > Fee amount"],
           "chunks": [{"id": "late-fees.md > Fee amount", "text": "The late fee is $30."}]}
    for check in ANSWER_CHECKS:
        print(check.__name__, check(case, out))
    print("json_has_keys", json_has_keys('{"category": "billing"}', ["category", "urgency"]))
