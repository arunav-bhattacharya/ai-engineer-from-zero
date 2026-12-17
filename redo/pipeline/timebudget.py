#!/usr/bin/env python3
"""Time budget of the course: the lesson times of lessontime.py (the one model that the pages use), added up by part.

usage: python3 redo/pipeline/timebudget.py [--lessons] [--check-readme]

Each part is a range, low to high. "listed" is the old `minutes` field of the records, for comparison only: no page shows it.
--check-readme: exit 1 if the counts in README.md do not match the course data.
AFZ_ROOT can point at another checkout (for its redo/sample media files).
"""
import json, os, pathlib, sys

sys.path.insert(0, str(pathlib.Path(__file__).resolve().parent))
import lessontime as LT

REPO = pathlib.Path(__file__).resolve().parents[2]
ROOT = pathlib.Path(os.environ.get("AFZ_ROOT", REPO))
CF = json.load(open(REPO / "redo/course.json"))
weeks = [dict(w, lessons=list(w["lessons"])) for w in CF["weeks"]]
_listed = {l for w in weeks for l in w["lessons"]}
for _lid in sorted(set(CF["lessons"]) - _listed, key=lambda l: CF["lessons"][l].get("k", 0)):
    next(w for w in weeks if w["week"] == CF["lessons"][_lid]["week"])["lessons"].append(_lid)
CORE = [w for w in weeks if w.get("phase") != "appendix"]
APPX = [w for w in weeks if w.get("phase") == "appendix"]


def lesson(lid):
    L = json.load(open(REPO / "redo/content" / f"{lid}.json"))
    media = ROOT / "redo/sample" / lid / "media.json"
    t = LT.time_of(L, json.load(open(media)).get("videos", []) if media.exists() else [])
    return dict(t["parts"], all=(t["low"], t["high"]), listed=(int(L.get("minutes") or 0),) * 2)


COLS = ("listed", *LT.PARTS, "all")


def total(ws):
    rows = {lid: lesson(lid) for w in ws for lid in w["lessons"]}
    return rows, {k: LT.total(r[k] for r in rows.values()) for k in COLS}


def readme_counts():
    core_n = sum(len(w["lessons"]) for w in CORE)
    extra = [f"{w.get('label', 'a Python appendix').lower() if w.get('letter', 'A') != 'A' else 'a Python appendix'} ({len(w['lessons'])} lesson{'' if len(w['lessons']) == 1 else 's'})" for w in APPX]
    return f"{core_n} lessons in {len(CORE)} sections, plus " + " and ".join(extra)


if __name__ == "__main__":
    if "--check-readme" in sys.argv:
        want = readme_counts()
        ok = want in (REPO / "README.md").read_text()
        print(("ok: " if ok else "README.md is out of date. It must say: ") + want)
        sys.exit(0 if ok else 1)
    def rng(t, div, unit):
        a, b = (f"{m / div:.0f}" for m in t)
        return (a if a == b else f"{a}-{b}") + unit
    print(f"Reading {LT.READ_WPM} words a minute. Lab step: the listed minutes, to {LT.LAB_HIGH} min. Task step: {LT.TASK_STEP[0]} to {LT.TASK_STEP[1]} min.\n")
    print(f"{'part':10} {'lessons':>7} " + " ".join(f"{c:>10}" for c in COLS))
    for name, ws in [("core", CORE)] + [(w.get("label", "appendix").split()[0].lower(), [w]) for w in APPX]:
        rows, t = total(ws)
        print(f"{name:10} {len(rows):>7} " + " ".join(f"{rng(t[c], 60, ' h'):>10}" for c in COLS))
        if "--lessons" in sys.argv:
            for lid, r in rows.items():
                print(f"  {lid:16} " + " ".join(f"{rng(r[c], 1, ''):>10}" for c in COLS))
    print("\nREADME line: " + readme_counts())
