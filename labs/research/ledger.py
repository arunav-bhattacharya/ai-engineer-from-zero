# research/ledger.py
"""The evidence ledger (w10d11). One row per piece of evidence: claim id, page id, page version, the exact quote and
its stance (supports or refutes). check_row() accepts a row only when all of this holds:
  1. the page and the version exist                       else: unknown page or version
  2. the quote appears word for word in THAT version      else: quote not found (fabricated or changed)
  3. the version is the current one                       else: stale (the page changed since)
  4. the quote carries the words that the stance needs    else: does not support (or refute) the claim
verdict() then classifies each claim from its accepted rows:
  supported   at least one accepted support, no accepted refute
  refuted     at least one accepted refute, no accepted support
  unresolved  no accepted row, or accepted rows on both sides (the conflict goes to a person)
Run from the repo root:
    uv run python -m research.ledger research/ledger_agent.jsonl
"""
import json
import sys

from research.claims import CLAIMS
from research.pages import P, current


def norm(s):
    return " ".join(s.lower().replace("’", "'").split())


def check_row(row):
    pid, v, q, stance, cid = row["page"], row["version"], row["quote"], row["stance"], row["claim"]
    if cid not in CLAIMS:
        return "unknown claim"
    if pid not in P or v not in P[pid]["versions"]:
        return "unknown page or version"
    if norm(q) not in norm(P[pid]["versions"][v]):
        return "quote not found on the page"
    if v != current(pid):
        return f"stale: {pid} is at version {current(pid)}"
    c, nq = CLAIMS[cid], norm(q)
    if stance == "supports" and not all(norm(t) in nq for t in c["supports"]):
        return "the quote does not support the claim"
    if stance == "refutes" and not any(all(norm(t) in nq for t in ts) for ts in c["refutes"]):
        return "the quote does not refute the claim"
    if stance not in ("supports", "refutes"):
        return "unknown stance"
    return "ok"


def verdict(rows):
    out = {}
    for cid in CLAIMS:
        ok = [r for r in rows if r["claim"] == cid and check_row(r) == "ok"]
        sup, ref = any(r["stance"] == "supports" for r in ok), any(r["stance"] == "refutes" for r in ok)
        out[cid] = "supported" if sup and not ref else "refuted" if ref and not sup else "unresolved"
    return out


def load(path):
    return [json.loads(line) for line in open(path) if line.strip()]


def main(argv=None):
    rows = load((argv or sys.argv[1:])[0])
    print("rows:")
    for r in rows:
        why = check_row(r)
        print(f"  {r['claim']} {r['page']} v{r['version']} {r['stance']:8} {'ACCEPT' if why == 'ok' else 'REJECT: ' + why}")
    v = verdict(rows)
    print("claims:")
    for cid, res in v.items():
        print(f"  {cid} {res:10} {CLAIMS[cid]['text']}")
    counts = {k: sum(1 for x in v.values() if x == k) for k in ("supported", "refuted", "unresolved")}
    rejected = sum(check_row(r) != "ok" for r in rows)
    print(f"{counts['supported']} supported, {counts['refuted']} refuted, {counts['unresolved']} unresolved; {rejected} of {len(rows)} rows rejected")
    return 0


if __name__ == "__main__":
    sys.exit(main())
