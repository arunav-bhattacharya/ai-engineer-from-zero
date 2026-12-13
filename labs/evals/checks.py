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
MONEY_RE = re.compile(r"\$\s?(\d{1,3}(?:,\d{3})+|\d+)(?:\.(\d{2}))?(?!\d)")   # $30, $30.00, $10,000
NOT_RE = re.compile(r"\b(?:not|never|no)\b|n't\b", re.I)
CLAUSE_RE = re.compile(r"[.;:,!?\n]|\bbut\b", re.I)          # a negation counts only inside the same clause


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


def amounts(text):
    """Every dollar amount in the text, in cents, with True if a negation comes before it in its clause.
    'The fee is not $30' gives [(3000, True)]. A heuristic: it reads words, not meaning."""
    found = []
    for m in MONEY_RE.finditer(text):
        clause = CLAUSE_RE.split(text[:m.start()])[-1]
        found.append((int(m.group(1).replace(",", "")) * 100 + int(m.group(2) or 0), bool(NOT_RE.search(clause))))
    return found


def says_amount(amount, answer, passages=None):
    """The answer states the amount (same cents, not negated), and a cited passage states it too.
    passages=None means the output has no citations to check (the multi-agent system in mas/)."""
    want = amounts(amount)[0][0]
    stated = [cents for cents, negated in amounts(answer) if not negated]
    if want not in stated:
        return False, f"does not state {amount}"
    if passages is not None and not any(want in [cents for cents, _ in amounts(p)] for p in passages):
        return False, f"no cited passage states {amount}"
    return True, "ok"


def includes_facts(case, out):
    """Each must_include item must appear. 'a|b' means either a or b is fine.
    A dollar amount is compared in cents, and a cited chunk must state it (see says_amount)."""
    cited = [c["text"] for c in out["chunks"] if c["id"] in out.get("cited", [])] if "chunks" in out else None
    missing = []
    for item in case.get("must_include", []):
        # (?<!\d) and (?!\d) stop "30 days" from matching "130 days"
        if not any(says_amount(alt, out["answer"], cited)[0] if MONEY_RE.fullmatch(alt) else
                   re.search(r"(?<!\d)" + re.escape(alt) + r"(?!\d)", out["answer"], re.I)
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
