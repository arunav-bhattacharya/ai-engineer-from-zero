# evals/runcheck.py
"""Check an eval run before anyone trusts its numbers. No model and no database: plain data in, problems out.
run_helper.py and run_evals.py call these before they start and before they write a scorecard.
Every function returns a list of problems. An empty list means valid.
"""
HELPER_ROUTES = ("policy", "account", "other")          # the keys of PATHS in helper/main.py
HELPER_FIELDS = {"id", "message", "route", "tags"}
HELPER_ASSERTS = {"cite", "refuse", "must_include", "amounts", "tool", "must_show_due", "expect", "request"}
REQUEST_FIELDS = {"payee", "full", "amount_cents", "on_due_date"}
RAG_FIELDS = {"id", "question", "type"}
RAG_OPTIONAL = {"must_include", "expected_sources", "tags"}


def trial_problems(trials):
    return [] if isinstance(trials, int) and trials >= 1 else [f"trials must be 1 or more, not {trials}"]


def _common(cases, need, known):
    if not cases:
        return ["the task set is empty"]
    problems = [f"{c.get('id', '?')}: missing {k}" for c in cases for k in sorted(need) if k not in c]
    problems += [f"{c.get('id', '?')}: unknown field {k}" for c in cases for k in sorted(set(c) - known)]
    ids = [c.get("id") for c in cases]
    problems += [f"{i}: id used twice" for i in sorted({i for i in ids if ids.count(i) > 1}, key=str)]
    return problems


def helper_case_problems(cases):
    """A capstone task needs an id, a message, a known route, tags and at least one outcome check.
    The route is the outcome only for route 'other' (a handoff). A payment request must name its payee,
    one amount rule (full or amount_cents) and its date rule."""
    problems = _common(cases, HELPER_FIELDS, HELPER_FIELDS | HELPER_ASSERTS)
    for c in cases:
        cid = c.get("id", "?")
        if "route" in c and c["route"] not in HELPER_ROUTES:
            problems.append(f"{cid}: unknown route {c['route']}")
        if c.get("route") != "other" and not HELPER_ASSERTS & set(c):
            problems.append(f"{cid}: no assertions: add a check such as request, tool, cite or must_include")
        req = c.get("request")
        if isinstance(req, dict):
            problems += [f"{cid}: request has unknown field {k}" for k in sorted(set(req) - REQUEST_FIELDS)]
            if "payee" not in req:
                problems.append(f"{cid}: request has no payee")
            if bool(req.get("full")) == ("amount_cents" in req):
                problems.append(f"{cid}: request needs exactly one amount rule: full or amount_cents")
            if not req.get("on_due_date"):
                problems.append(f"{cid}: request has no date rule (on_due_date)")
    return problems


def rag_case_problems(cases):
    """A RAG case needs an id, a question and a type. An answer case needs facts and sources to check."""
    problems = _common(cases, RAG_FIELDS, RAG_FIELDS | RAG_OPTIONAL)
    for c in cases:
        cid = c.get("id", "?")
        if "type" in c and c["type"] not in ("answer", "refuse"):
            problems.append(f"{cid}: unknown type {c['type']}")
        if c.get("type") == "answer" and not (c.get("must_include") and c.get("expected_sources")):
            problems.append(f"{cid}: no assertions: an answer case needs must_include and expected_sources")
    return problems


def completeness_problems(rows, case_ids, trials):
    """Every case ran every trial exactly once and every trial finished with checks.
    23 cases x 3 trials need 69 unique (case, trial) pairs: no fewer, no repeats, no extras."""
    want = {(cid, t) for cid in case_ids for t in range(trials)}
    seen, problems = [], []
    for row in rows:
        for t in row.get("trials", []):
            pair = (row.get("id"), t.get("trial"))
            seen.append(pair)
            if not (t.get("checks") or t.get("results")):
                problems.append(f"{pair[0]} trial {pair[1]}: did not finish (no checks)")
    problems += [f"{p[0]} trial {p[1]}: ran twice" for p in sorted({p for p in seen if seen.count(p) > 1}, key=str)]
    problems += [f"{p[0]} trial {p[1]}: missing" for p in sorted(want - set(seen), key=str)]
    problems += [f"{p[0]} trial {p[1]}: not in the task set" for p in sorted(set(seen) - want, key=str)]
    if not problems and len(seen) != len(want):
        problems.append(f"{len(seen)} trials, expected {len(want)}")
    return problems
