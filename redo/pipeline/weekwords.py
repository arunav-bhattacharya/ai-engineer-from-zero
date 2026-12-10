#!/usr/bin/env python3
"""List week and day words that coursetime.py does not match.

Usage: python3 redo/pipeline/weekwords.py [LID ...]   (no LID: every lesson)

It scans every string of the page, narration, tour and video files of each lesson
(decoded, so a hit at the start of a paragraph or a code line is found), plus the
tour scenes (redo/site/scenes/LID.js) and the video sources (redo/videos/LID-*.iso.js
and .manim.py), whose text shows on screen. Each hit prints as
"FILE | key | text with the [match] in brackets". (Decoded scan and the scene and
video files: from Week 5 and Week 6.)

A hit is not always a fault. Course time ("this week", "Week 7's judge",
"the Week 12 checkpoint") becomes the lesson or section name. Story time
("its first week in production", "practice this week" in an interview plan,
the days of an example log) stays. Decide each hit by reading it.
"""
import glob
import json
import os
import re
import sys

PAT = re.compile(
    r"(.{0,55})\b(this week|all week|the week|whole week|a later week|earlier this week|"
    r"next week|last week|this week's|today's|Week \d+|Day \d+|"
    r"week (?:one|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve|thirteen|fourteen))\b(.{0,45})",
    re.I,
)


def strings(node, path=""):
    if isinstance(node, str):
        yield path, node
    elif isinstance(node, dict):
        for k, v in node.items():
            yield from strings(v, f"{path}.{k}" if path else k)
    elif isinstance(node, list):
        for i, v in enumerate(node):
            yield from strings(v, f"{path}[{i}]")


def lid_of(f):
    return os.path.basename(f).split(".")[0].split("-")[0]


def main():
    want = set(sys.argv[1:])
    keep = lambda f: not want or lid_of(f) in want
    total = 0

    def show(f, key, text):
        nonlocal total
        for m in PAT.finditer(text.replace("\n", " ")):
            total += 1
            print(os.path.basename(f), "|", key, "|", m.group(1) + "[" + m.group(2) + "]" + m.group(3))

    for f in sorted(glob.glob("redo/content/*.json") + glob.glob("redo/content/videos/*.json")):
        if keep(f):
            for key, s in strings(json.load(open(f, encoding="utf-8"))):
                show(f, key, s)
    for f in sorted(glob.glob("redo/site/scenes/*.js") + glob.glob("redo/videos/*.iso.js") + glob.glob("redo/videos/*.manim.py")):
        if keep(f):
            show(f, "code", open(f, encoding="utf-8").read())
    print("TOTAL", total)


if __name__ == "__main__":
    main()
