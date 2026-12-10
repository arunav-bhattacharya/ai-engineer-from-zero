#!/usr/bin/env python3
"""List week and day words that coursetime.py does not match.

Usage: python3 redo/pipeline/weekwords.py [LID ...]

It scans the page, narration, tour and video files of each lesson for
"this week", "the week", "next week", "last week", "Week N", "Day N",
"week five", "today's" and similar words. Each hit prints as
"FILE | text with the [match] in brackets".

A hit is not always a fault. Course time ("this week", "Week 7's judge",
"the Week 12 checkpoint") becomes the lesson or section name. Story time
("its first week in production", "practice this week" in an interview plan)
stays. Decide each hit by reading it.
"""
import glob
import os
import re
import sys

PAT = re.compile(
    r"(.{0,55})\b(this week|all week|the week|whole week|a later week|earlier this week|"
    r"next week|last week|this week's|today's|Week \d+|Day \d+|"
    r"week (?:one|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve|thirteen|fourteen))\b(.{0,45})",
    re.I,
)


def files(lid=None):
    pats = ["redo/content/*.json", "redo/content/videos/*.json"]
    out = sorted(f for p in pats for f in glob.glob(p))
    if lid:
        out = [f for f in out if os.path.basename(f).split(".")[0].split("-")[0] == lid]
    return out


def main():
    lids = sys.argv[1:] or [None]
    total = 0
    for lid in lids:
        for f in files(lid):
            text = open(f, encoding="utf-8").read()
            for m in PAT.finditer(text):
                total += 1
                hit = (m.group(1) + "[" + m.group(2) + "]" + m.group(3)).replace("\\n", " ")
                print(os.path.basename(f).replace(".json", ""), "|", hit)
    print("TOTAL", total)


if __name__ == "__main__":
    main()
