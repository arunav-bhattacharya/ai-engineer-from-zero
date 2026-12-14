"""w14d8 career workshop: link each résumé statement to a run, map ten postings to that evidence, find three gaps
and write a four-week plan. Everything stays on this machine: the module has no way to send anything.

  python -m career.check                       # the résumé check, the map, the gaps and the plan
  python -m career.check --resume career/resume_draft.json
  python -m career.check --run                 # first run each project's clean-folder check (labs/portfolio)
"""
import argparse
import json
import re
import sys
from pathlib import Path

HERE = Path(__file__).resolve().parent
LESSON = {  # a gap -> the lesson that builds it (course titles)
    "tracing": "Tracing", "cost": "Cost control and model routing", "ci": "CI/CD: eval gates and deploy",
    "workflow": "Durable agents with Temporal", "sql": "RAG beyond text: tables, SQL and images", "fine-tuning": "Build: small fine-tune",
    "kotlin": "Reading Python as a Kotlin developer"}
NUM = re.compile(r"\d+(?:\.\d+)?")


def load(name):
    return json.loads((HERE / name).read_text())


def reviewed_projects(done=frozenset(), run=False):
    """The projects that passed the clean-folder check. Without --run, every project that is not locked counts."""
    from portfolio import check as pf
    names = [n for n in ("helper", "retrieval", "research") if not pf.locked(pf.PROJECTS[n], done)]
    if run:
        names = [n for n in names if pf.check(n, done, lambda _: None)["ok"]]
    return set(names)


def usable(evidence, reviewed):
    """A run counts only if its project passed review (portfolio.clean is a run of the check itself)."""
    return {e["id"]: e for e in evidence if e["project"] is None or e["project"] in reviewed}


def check_statement(s, ev):
    e = ev.get(s.get("evidence"))
    if e is None:
        return "no run" if not s.get("evidence") else f"run {s['evidence']} is not from a reviewed project"
    extra = sorted(set(NUM.findall(s["text"])) - set(NUM.findall(e["line"])))
    if extra:
        return f"number not in the run: {', '.join(extra)} (the run prints: {e['line'].strip()})"
    if e["data"] == "synthetic" and "synthetic" not in s["text"].lower():
        return "synthetic data not marked"
    return None


def coverage(postings, ev):
    have = {k: sorted(i for i, e in ev.items() if k in e["skills"]) for p in postings for k in p["must"]}
    return [{"id": p["id"], "role": p["role"], "covered": [k for k in p["must"] if have[k]],
             "missing": [k for k in p["must"] if not have[k]]} for p in postings]


def gaps(postings, rows, n=3):
    must = {}
    for r in rows:
        for k in r["missing"]:
            must[k] = must.get(k, 0) + 1
    nice = {}
    for p in postings:
        for k in p["nice"]:
            nice[k] = nice.get(k, 0) + 1
    return sorted(must, key=lambda k: (-must[k], -nice.get(k, 0), k))[:n], must


def plan(top):
    weeks = [{"week": i + 1, "gap": g, "lesson": LESSON.get(g, "(choose a lesson)"),
              "deliverable": f"one {g} run that prints a result line in a clean folder; add it to evidence.json"}
             for i, g in enumerate(top)]
    weeks.append({"week": len(top) + 1, "gap": None, "lesson": "Final mock",
                  "deliverable": "rerun the portfolio check, add the new lines to the résumé, run this check again"})
    return weeks


def check_plan(weeks, top):
    fails = []
    if len(weeks) != 4:
        fails.append(f"{len(weeks)} weeks, not 4")
    if sorted(w["gap"] for w in weeks if w["gap"]) != sorted(top):
        fails.append("each gap must have exactly one week")
    if any(not w.get("deliverable") for w in weeks):
        fails.append("a week has no deliverable")
    return fails


def run_all(resume="resume.json", done=frozenset({"w10d11", "w10d12"}), run=False, out=print):
    reviewed = reviewed_projects(done, run)
    if not reviewed:
        out("Finish one reviewed project first (labs/portfolio): the career check needs evidence.")
        return {"ok": False, "reviewed": reviewed}
    ev = usable(load("evidence.json")["evidence"], reviewed)
    path = Path(resume) if Path(resume).exists() else HERE / resume  # career/resume.json or resume.json
    stm = json.loads(path.read_text())["statements"]
    fails = [(s["text"], check_statement(s, ev)) for s in stm]
    bad = [f for f in fails if f[1]]
    out(f"résumé: {len(stm) - len(bad)} of {len(stm)} statements link to a run")
    for t, why in bad:
        out(f"  FAIL  {t[:60]}  ({why})")
    postings = load("postings.json")["postings"]
    rows = coverage(postings, ev)
    out(f"map: {len(postings)} postings, reviewed projects: {', '.join(sorted(reviewed))}")
    for r in rows:
        out(f"  {r['id']}  {len(r['covered'])}/{len(r['covered']) + len(r['missing'])}  missing: {', '.join(r['missing']) or '-'}")
    top, count = gaps(postings, rows)
    out("gaps: " + ", ".join(f"{g} ({count[g]} postings)" for g in top))
    weeks = plan(top)
    for w in weeks:
        out(f"  week {w['week']}: {w['lesson']}: {w['deliverable']}")
    pf = check_plan(weeks, top)
    out("nothing was sent: drafts and plans stay on this machine")
    return {"ok": not bad and not pf, "reviewed": reviewed, "fails": dict(bad), "gaps": top, "plan": weeks, "rows": rows}


def main(argv=None):
    ap = argparse.ArgumentParser()
    ap.add_argument("--resume", default="resume.json")
    ap.add_argument("--done", default="w10d11,w10d12", help="finished lessons, comma separated")
    ap.add_argument("--run", action="store_true", help="run each project's clean-folder check first")
    a = ap.parse_args(argv)
    r = run_all(a.resume, frozenset(x for x in a.done.split(",") if x), a.run)
    return 0 if r["ok"] else 1


if __name__ == "__main__":
    sys.exit(main())
