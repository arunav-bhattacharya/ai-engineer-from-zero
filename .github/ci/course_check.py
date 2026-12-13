#!/usr/bin/env python3
"""course_check.py: check the source JSON and the lesson order of the course.

  python3 .github/ci/course_check.py json     every JSON and JSONL source file parses
  python3 .github/ci/course_check.py order    lesson order, content files and prerequisites agree

Standard library only. It prints one line per problem and exits 1 if there is a problem.
"""
import json
import subprocess
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
CONTENT = ROOT / "redo" / "content"


def tracked(*patterns):
    """The files that git tracks and that are in this checkout."""
    out = subprocess.run(["git", "-C", str(ROOT), "ls-files", "--", *patterns],
                         capture_output=True, text=True, check=True).stdout.split()
    return [ROOT / p for p in out if (ROOT / p).exists()]


def check_json():
    problems = []
    files = tracked("redo/*.json", "redo/content/*.json", "labs/*.json", "labs/**/*.json")
    lines = tracked("labs/**/*.jsonl", "labs/*.jsonl")
    for f in files:
        try:
            json.loads(f.read_text())
        except (ValueError, UnicodeDecodeError) as e:
            problems.append(f"{f.relative_to(ROOT)}: {e}")
    for f in lines:
        for n, line in enumerate(f.read_text().splitlines(), 1):
            if line.strip():
                try:
                    json.loads(line)
                except ValueError as e:
                    problems.append(f"{f.relative_to(ROOT)}:{n}: {e}")
    return problems, f"{len(files)} JSON files and {len(lines)} JSONL files"


def check_order():
    problems = []
    course = json.loads((ROOT / "redo" / "course.json").read_text())
    lessons, order = course["lessons"], course["order"]
    appendix = [lid for w in course["weeks"] if w.get("phase") == "appendix" for lid in w["lessons"]]
    if len(set(order)) != len(order):
        problems.append("course.json order lists a lesson more than one time")
    for lid in order + appendix:
        if lid not in lessons:
            problems.append(f"{lid}: in the order but not in course.json lessons")
    for lid in set(lessons) - set(order) - set(appendix):
        problems.append(f"{lid}: in course.json lessons but not in the order or the appendix")
    pos = {lid: i for i, lid in enumerate(order)}
    for lid in order + appendix:
        path = CONTENT / f"{lid}.json"
        if not path.exists():
            problems.append(f"{lid}: no redo/content/{lid}.json")
            continue
        page = json.loads(path.read_text())
        if page.get("id") != lid:
            problems.append(f"{lid}: the content file has id {page.get('id')!r}")
        for before in page.get("before") or []:
            need = before.get("id") if isinstance(before, dict) else before
            if need not in lessons:
                problems.append(f"{lid}: prerequisite {need} is not a lesson")
            elif lid in pos and need in pos and pos[need] >= pos[lid]:
                problems.append(f"{lid}: prerequisite {need} comes after it in the order")
    return problems, f"{len(order)} lessons in order and {len(appendix)} in the appendix"


if __name__ == "__main__":
    if len(sys.argv) != 2 or sys.argv[1] not in ("json", "order"):
        sys.exit(__doc__)
    problems, what = check_json() if sys.argv[1] == "json" else check_order()
    for p in problems:
        print("FAIL", p)
    print(f"{sys.argv[1]}: {len(problems)} problems in {what}")
    sys.exit(1 if problems else 0)
