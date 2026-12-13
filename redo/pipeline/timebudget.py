#!/usr/bin/env python3
"""Time budget of the course, from the lesson data (Phase 6, task 6.5). Reading, practice and optional viewing apart.

usage: python3 redo/pipeline/timebudget.py [--lessons] [--check-readme]

- Reading: the words that a learner reads on the page (sections, goal, analogy, worked example, mistake, recap and
  the closing questions), divided by READ_WPM. The code boxes and "Go deeper" are left out.
- Practice: the minutes of each Try and of the task, as the lesson lists them.
- Optional viewing: the length of the lesson videos (web/redo/LID/media.json). The Listen track reads the same page
  aloud, so it is an alternative format: it is counted once, as reading, and not added again.
- Go deeper: its listed minutes, optional, shown apart.
READ_WPM is a placeholder until the pilot (task 6.7) measures a real rate. The listed minutes of each lesson stay
what the lesson says; this report puts the measured parts next to them.
--check-readme: exit 1 if the counts in README.md do not match the course data.
AFZ_ROOT can point at another checkout (for its web/redo media files).
"""
import json, os, pathlib, re, sys

REPO = pathlib.Path(__file__).resolve().parents[2]
ROOT = pathlib.Path(os.environ.get("AFZ_ROOT", REPO))
READ_WPM = 200                      # words per minute, a placeholder until the pilot measures it
CF = json.load(open(REPO / "redo/course.json"))
weeks = [dict(w, lessons=list(w["lessons"])) for w in CF["weeks"]]
_listed = {l for w in weeks for l in w["lessons"]}
for _lid in sorted(set(CF["lessons"]) - _listed, key=lambda l: CF["lessons"][l].get("k", 0)):
    next(w for w in weeks if w["week"] == CF["lessons"][_lid]["week"])["lessons"].append(_lid)
CORE = [w for w in weeks if w.get("phase") != "appendix"]
APPX = [w for w in weeks if w.get("phase") == "appendix"]


def words(x):
    if isinstance(x, str):
        x = re.sub(r"```.*?```|`[^`]*`|\[([^\]]*)\]\([^)]*\)", lambda m: m.group(1) or " code ", x, flags=re.S)
        return len(re.findall(r"[A-Za-z0-9$%][\w'.,$%-]*", x))
    if isinstance(x, list):
        return sum(words(v) for v in x)
    if isinstance(x, dict):
        return sum(words(v) for k, v in x.items() if k not in ("code", "src", "run", "url", "id", "answer", "refs", "lang"))
    return 0


def lesson(lid):
    L = json.load(open(REPO / "redo/content" / f"{lid}.json"))
    read = words([L.get(k) for k in ("goal", "guess", "analogy", "worked", "mistake", "tie_in", "recap", "check", "explain_back")])
    read += sum(words({"h": s.get("h"), "body": s.get("body")}) for s in L.get("sections", []))
    tries = sum(int((s.get("try") or {}).get("minutes") or 0) for s in L.get("sections", []) if isinstance(s.get("try"), dict))
    task = int((L.get("task") or {}).get("minutes") or 0)
    media = ROOT / "web/redo" / lid / "media.json"
    video = sum(v.get("duration", 0) for v in json.load(open(media)).get("videos", [])) / 60 if media.exists() else 0
    return {"listed": int(L.get("minutes") or 0), "read": read / READ_WPM, "practice": tries + task,
            "video": video, "deeper": int((L.get("deeper") or {}).get("minutes") or 0), "words": read}


def total(ws):
    rows = {lid: lesson(lid) for w in ws for lid in w["lessons"]}
    t = {k: sum(r[k] for r in rows.values()) for k in ("listed", "read", "practice", "video", "deeper", "words")}
    return rows, t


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
    h = lambda m: f"{m / 60:,.1f} h"
    print(f"Reading rate {READ_WPM} words per minute (placeholder until the pilot). Listen is counted once, as reading.\n")
    print(f"{'part':10} {'lessons':>7} {'listed':>9} {'reading':>9} {'practice':>9} {'videos':>9} {'deeper':>9}")
    for name, ws in [("core", CORE)] + [(w.get("label", "appendix").split()[0].lower(), [w]) for w in APPX]:
        rows, t = total(ws)
        print(f"{name:10} {len(rows):>7} {h(t['listed']):>9} {h(t['read']):>9} {h(t['practice']):>9} {h(t['video']):>9} {h(t['deeper']):>9}")
        if "--lessons" in sys.argv:
            for lid, r in rows.items():
                print(f"  {lid:8} listed {r['listed']:>3}  reading {r['read']:5.1f}  practice {r['practice']:>3}  videos {r['video']:5.1f}  deeper {r['deeper']:>3}")
    print("\nREADME line: " + readme_counts())
