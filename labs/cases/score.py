"""w14d9 design case practice: five 20-minute designs and one 10-minute talk.

Each design has five parts: Assumptions, Flow, Tests, Failures and Cost. Each part scores 0, 1 or 2:
  2  the part has the general signal (numbers, steps, tests...) and the point that this case needs
  1  only the general signal
  0  the part is missing or says nothing checkable
A design passes at 7 of 10 with no part at 0. Two cases come earlier in the course; a case that passed there is
credited once: it is not scored again and saves its 20 minutes. The score matches words, so read every line as a
prompt to look again, not as a grade.

  python -m cases.score                                   # score the examples
  python -m cases.score --designs cases/designs --done w13d10,w13d4
  python -m cases.score --file cases/examples/code-review-weak.md --case code-review
  python -m cases.score --extra                           # also the two extra cases: a large search, a paper-to-code agent
"""
import argparse
import json
import re
import sys
from pathlib import Path

HERE = Path(__file__).resolve().parent
DATA = json.loads((HERE / "cases.json").read_text())
CASES = {c["id"]: c for c in DATA["cases"]}
PARTS = ["assumptions", "flow", "tests", "failures", "cost"]
LABELS = {"w13d10": "Roll back a bad release", "w13d4": "Write the README"}


def sections(text):
    """'## Part' headings -> the text under each, lower case."""
    out, cur = {}, None
    for line in text.splitlines():
        m = re.match(r"##\s+(\w+)", line)
        if m:
            cur = m.group(1).lower()
            out[cur] = ""
        elif cur:
            out[cur] += line.lower() + "\n"
    return out


def score(text, case):
    sec, c, parts = sections(text), CASES[case], {}
    for p in PARTS:
        body = sec.get(p, "")
        gen = bool(body.strip()) and re.search(DATA["generic"][p], body) is not None
        spec = re.search(c["specific"][p], body) is not None
        parts[p] = 2 if gen and spec else 1 if gen or spec else 0
    total = sum(parts.values())
    return {"case": case, "parts": parts, "total": total, "ok": total >= DATA["pass"] and 0 not in parts.values()}


def talk(text):
    """Three parts with minute marks that add up to 10 or less."""
    mins = [int(m) for m in re.findall(r"^-\s*(\d+)\s*min", text, re.M)]
    return {"parts": len(mins), "minutes": sum(mins), "ok": len(mins) == 3 and 0 < sum(mins) <= DATA["minutes"]["talk"]}


def plan(folder, done=frozenset(), extra=False):
    """Score each case, credit earlier cases once, and add up the minutes. extra: also the cases marked "extra"."""
    folder, used, rows = Path(folder), set(), []
    cases = [c for c in DATA["cases"] if extra or not c.get("extra")]
    for c in cases:
        f = folder / f"{c['id']}.md"
        lid = c["earlier"]
        if lid and lid in done and lid not in used and f.exists() and score(f.read_text(), c["id"])["ok"]:
            used.add(lid)                    # one earlier lesson credits one case, once
            rows.append({"case": c["id"], "credited": lid, "minutes": 0, "ok": True})
            continue
        r = score(f.read_text(), c["id"]) if f.exists() else {"case": c["id"], "parts": {}, "total": 0, "ok": False}
        rows.append({**r, "credited": None, "minutes": DATA["minutes"]["case"]})
    t = folder / "talk.md"
    tk = talk(t.read_text()) if t.exists() else {"parts": 0, "minutes": 0, "ok": False}
    minutes = sum(r["minutes"] for r in rows) + DATA["minutes"]["talk"]
    full = len(cases) * DATA["minutes"]["case"] + DATA["minutes"]["talk"]
    return {"rows": rows, "talk": tk, "minutes": minutes, "full": full, "ok": all(r["ok"] for r in rows) and tk["ok"]}


def show(r, out=print):
    for row in r["rows"]:
        if row["credited"]:
            out(f"  {row['case']:12} credited once: {LABELS.get(row['credited'], row['credited'])}")
        else:
            p = "  ".join(f"{k} {v}" for k, v in row["parts"].items()) or "no design"
            out(f"  {row['case']:12} {row['total']:2}/10  {'pass' if row['ok'] else 'FAIL'}  {p}")
    tk = r["talk"]
    out(f"  {'talk':12} {tk['parts']} parts, {tk['minutes']} min  {'ok' if tk['ok'] else 'FAIL'}")
    out(f"time: {r['minutes']} min ({r['full']} min with no credit)")


def main(argv=None):
    ap = argparse.ArgumentParser()
    ap.add_argument("--designs", default=str(HERE / "examples"))
    ap.add_argument("--done", default="", help="finished lessons, comma separated, e.g. w13d10,w13d4")
    ap.add_argument("--extra", action="store_true", help="also score the two extra cases")
    ap.add_argument("--file")
    ap.add_argument("--case", choices=sorted(CASES))
    a = ap.parse_args(argv)
    if a.file:
        r = score(Path(a.file).read_text(), a.case)
        print(f"{a.case}: {r['total']}/10 {'pass' if r['ok'] else 'FAIL'}  " + "  ".join(f"{k} {v}" for k, v in r["parts"].items()))
        return 0 if r["ok"] else 1
    r = plan(a.designs, frozenset(x for x in a.done.split(",") if x), a.extra)
    show(r)
    return 0 if r["ok"] else 1


if __name__ == "__main__":
    sys.exit(main())
