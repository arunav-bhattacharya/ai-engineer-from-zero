#!/usr/bin/env python3
"""Check every quiz item of the lessons (the "guess" question and the "check" questions) and report answer bias.

usage: python3 redo/pipeline/quizcheck.py [LID ...] [--list] [--write-baseline]

Reads redo/content/LID.json, lesson records only: tour, narration and video files have no quiz.
An item is invalid if it does not have four distinct choices, a valid answer index, a question and an explanation, or if
a lesson id in its text names no lesson of redo/course.json. The page reads such an id as "Lesson N: title", so an id
that does not resolve shows raw. Positional words ("option B", "the third choice") are invalid too, because the
choices move when a question is rewritten. Invalid items exit 1.

Bias is a report, not a failure. A learner who always picks the longest choice must not win. For each item it counts:
  unique longest   the key is longer than every distractor
  tied longest     the key is as long as the longest distractor, and no choice is longer
  over 10%         the key is more than 10% longer than every distractor
  1.25x mean       the key is at least 1.25 times the mean length of the distractors
and where the key sits (position 1 to 4). Length is the number of characters of the choice as written.
--list prints every item that is uniquely longest, so that a person can review it.

redo/pipeline/quiz_baseline.json holds the bias counts that main had when a person last accepted them, and a list of
accepted items. An accepted item is uniquely longest for a good reason (its "reason" says why). The bias report skips
it, but it must still be valid. With no LID, the report compares the counts with the baseline. If "unique longest"
rises above the baseline, it prints a warning (in GitHub Actions, a warning annotation). It never fails for bias.
--write-baseline saves the counts of all lessons as the new baseline and keeps the accepted list.
"""
import json
import os
import pathlib
import re
import sys
from collections import Counter

REPO = pathlib.Path(__file__).resolve().parent.parent.parent
CONTENT = REPO / "redo" / "content"
BASELINE = REPO / "redo" / "pipeline" / "quiz_baseline.json"
MEASURES = ("unique longest", "tied longest", "over 10%", "1.25x mean")
LID_RE = re.compile(r"\b(w\d\d(?:d\d+|s)?|pyd\d+)\b")
POSITIONAL = re.compile(r"\b(?:option|choice)\s+(?:[A-D]|[1-4])\b|\bthe\s+(?:first|second|third|fourth|last)\s+"
                        r"(?:option|choice)\b", re.I)          # "the first answer" can be content, so only option and choice


def known_lessons():
    return set(json.loads((REPO / "redo" / "course.json").read_text(encoding="utf-8"))["lessons"])


def items(lesson):
    """(place, item) for the guess question and each check question."""
    if isinstance(lesson.get("guess"), dict):
        yield "guess", lesson["guess"]
    for i, q in enumerate(lesson.get("check") or []):
        yield f"check[{i}]", q


def problems(item, lessons):
    """Why the item is invalid. An empty list: it is valid."""
    out = []
    opts = item.get("options")
    if not isinstance(item.get("q"), str) or not item["q"].strip():
        out.append("no question")
    if not isinstance(opts, list) or len(opts) != 4 or not all(isinstance(o, str) and o.strip() for o in opts):
        out.append("not four choices with text")
    elif len({" ".join(o.lower().split()) for o in opts}) != 4:
        out.append("two choices are the same")
    ans = item.get("answer")
    if not isinstance(ans, int) or isinstance(ans, bool) or not 0 <= ans < 4:
        out.append(f"answer {ans!r} is not 0 to 3")
    if not isinstance(item.get("why"), str) or not item["why"].strip():
        out.append("no explanation")
    texts = [t for t in [item.get("q"), item.get("why"), *(opts if isinstance(opts, list) else [])] if isinstance(t, str)]
    for t in texts:
        for lid in LID_RE.findall(t):
            if lid not in lessons:
                out.append(f"lesson id {lid} names no lesson")
        for m in POSITIONAL.findall(t):
            out.append(f"positional reference {m!r}")
    return out


def bias(item):
    """The four length measures for one valid item, and the 1-based key position."""
    key = len(item["options"][item["answer"]])
    other = [len(o) for i, o in enumerate(item["options"]) if i != item["answer"]]
    top, mean = max(other), sum(other) / len(other)
    return {"unique longest": key > top, "tied longest": key == top, "over 10%": key > 1.1 * top,
            "1.25x mean": key >= 1.25 * mean, "position": item["answer"] + 1}


def scan(lids=None):
    """Every (lid, place, item) in the lesson records, in file order."""
    for path in sorted(CONTENT.glob("*.json")):
        lid = path.stem
        if "." in lid or (lids and lid not in lids):
            continue
        lesson = json.loads(path.read_text(encoding="utf-8"))
        if not isinstance(lesson, dict):
            continue
        for place, item in items(lesson):
            yield lid, place, item


def report(rows):
    """Counts for a list of bias dicts: (n, {measure: count}, Counter of positions)."""
    return len(rows), {k: sum(r[k] for r in rows) for k in MEASURES}, Counter(r["position"] for r in rows)


def load_baseline(path=BASELINE):
    """(counts or None, {"LID.place": reason}, [config problems]). No file: no counts and no accepted items."""
    if not path.exists():
        return None, {}, []
    data = json.loads(path.read_text(encoding="utf-8"))
    accepted, bad = {}, []
    for entry in data.get("accepted") or []:
        name, reason = entry.get("item"), entry.get("reason")
        if not isinstance(name, str) or not isinstance(reason, str) or not reason.strip():
            bad.append(f"accepted entry {entry!r} needs an item and a reason")
        else:
            accepted[name] = reason
    return data.get("counts"), accepted, bad


def warn(text):
    """A warning that does not fail. In GitHub Actions it is also an annotation on the run."""
    prefix = "::warning title=quiz bias::" if os.environ.get("GITHUB_ACTIONS") == "true" else "WARNING: "
    print(prefix + text)


def compare(counts, base):
    """Print the counts next to the baseline. Return True if "unique longest" rose above it."""
    print("baseline  " + "   ".join(f"{k} {base.get(k, '?')} -> {counts[k]}" for k in MEASURES))
    rose = counts["unique longest"] > base.get("unique longest", 0)
    if rose:
        warn(f"unique longest {counts['unique longest']} is above the baseline {base['unique longest']}. "
             "Run quizcheck.py --list and make the distractors plausible, or accept the item in quiz_baseline.json.")
    elif counts["unique longest"] < base.get("unique longest", 0):
        print("note: unique longest is below the baseline. To keep the gain, run quizcheck.py --write-baseline.")
    return rose


def write_baseline(counts, n, accepted, path=BASELINE):
    data = json.loads(path.read_text(encoding="utf-8")) if path.exists() else {}
    data["counts"] = {"items": n, **counts}
    data.setdefault("accepted", [{"item": k, "reason": v} for k, v in accepted.items()])
    path.write_text(json.dumps(data, indent=1, ensure_ascii=False) + "\n", encoding="utf-8")


def main(argv):
    lids = [a for a in argv if not a.startswith("--")]
    lessons = known_lessons()
    base, accepted, bad = load_baseline()
    rows, longest, skipped = {"guess": [], "check": []}, [], {}
    for lid, place, item in scan(lids):
        why = problems(item, lessons)
        if why:
            bad.append(f"{lid}.{place}: " + "; ".join(why))
            continue
        b = bias(item)
        if f"{lid}.{place}" in accepted:          # valid, but left out of the bias report
            skipped[f"{lid}.{place}"] = b["unique longest"]
            continue
        rows["guess" if place == "guess" else "check"].append(b)
        if b["unique longest"]:
            longest.append(f"{lid}.{place}: {item['q'][:90]}")
    for name, part in (("all", rows["guess"] + rows["check"]), ("guess", rows["guess"]), ("check", rows["check"])):
        n, c, pos = report(part)
        if not n:
            continue
        print(f"{name:<6} {n:>4} items   " + "   ".join(f"{k} {v}" for k, v in c.items())
              + "   key position " + " ".join(f"{p}:{pos.get(p, 0)}" for p in (1, 2, 3, 4)))
    if skipped:
        print(f"accepted {len(skipped)} item(s), left out of the bias report: " + ", ".join(skipped))
    for name in accepted:
        if (not lids or name.split(".")[0] in lids) and not skipped.get(name):
            warn(f"accepted item {name} is not a valid, uniquely longest item now. Remove it from quiz_baseline.json.")
    every = rows["guess"] + rows["check"]
    if not lids and not bad:
        if "--write-baseline" in argv:
            write_baseline(report(every)[1], len(every), accepted)
            print(f"baseline written: {BASELINE.relative_to(REPO)}")
        elif base:
            compare(report(every)[1], base)
        else:
            print(f"note: no {BASELINE.relative_to(REPO)}, so no baseline to compare with")
    if "--list" in argv:
        print("\n".join(["", "Key uniquely longest:"] + longest))
    if bad:
        print("\n".join(["", f"INVALID {len(bad)}:"] + bad))
    return 1 if bad else 0


if __name__ == "__main__":
    sys.exit(main(sys.argv[1:]))
