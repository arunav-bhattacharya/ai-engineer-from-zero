#!/usr/bin/env python3
"""The videos that are older than their text (RETROFIT section 12, item 10): writes redo/site/videos_older.json.

A video follows one part of its lesson ("after" in redo/content/videos/SLUG.json). The video is older when somebody wrote
that part again after the last change of the video script. A small edit does not count: the rule compares the words of the
part at the time of the script with the words now, and marks a video when they agree for less than SAME. In the course,
a rewrite agrees for 0.67 or less, and an edit for 0.8 or more. A part can move, so the best match in the lesson counts.
build_page.py puts the mark on the video card and in the playlists. golive.sh runs this before it builds the pages. So a
mark goes away without more work when the new script of a video is committed or taken.
It reads the git history, so a shallow clone is not enough: then it stops and leaves the file as it is.
usage: python3 redo/pipeline/videoage.py [--list]      (--list prints each marked video and its agreement)"""
import difflib, json, pathlib, re, subprocess, sys

REPO = pathlib.Path(__file__).resolve().parents[2]
OUT = REPO / "redo/site/videos_older.json"
SAME = 0.7


def git(*a):
    return subprocess.run(["git", *a], cwd=REPO, capture_output=True, text=True, check=True).stdout


def words(body):
    return re.findall(r"[a-z0-9']+", re.sub(r"```.*?```", "", body.lower(), flags=re.S))


def agreement(old, parts):
    """The best agreement (0 to 1) of the old words of a part with the parts of the lesson now."""
    best = 0.0
    for new in parts:
        m = difflib.SequenceMatcher(None, old, new, autojunk=False)
        if m.real_quick_ratio() > best and m.quick_ratio() > best:
            best = max(best, m.ratio())
        if best == 1.0: break
    return best


def bodies(record):
    return [words(s.get("body") or "") for s in record["sections"]]


def older():
    if git("rev-parse", "--is-shallow-repository").strip() == "true":
        sys.exit("videoage: a shallow clone has no history; nothing written")
    made, commit = {}, None   # script path: the last commit that changed it
    for line in git("log", "--format=@%H", "--name-only", "--", "redo/content/videos").splitlines():
        if line.startswith("@"): commit = line[1:]
        elif line: made.setdefault(line, commit)
    new_now = set(git("diff", "--name-only", "HEAD", "--", "redo/content/videos").splitlines())   # taken, not yet committed
    then, out = {}, {}
    for f in sorted((REPO / "redo/content/videos").glob("*.json")):
        path = str(f.relative_to(REPO))
        if path not in made or path in new_now: continue
        v = json.loads(f.read_text()); lid = v["slug"].split("-")[0]
        rec, key = REPO / f"redo/content/{lid}.json", (made[path], lid)
        if not rec.exists(): continue
        if key not in then:
            try: then[key] = bodies(json.loads(git("show", f"{made[path]}:redo/content/{lid}.json")))
            except (subprocess.CalledProcessError, ValueError, KeyError): then[key] = None
        if not then[key]: continue
        a = agreement(then[key][min(v["after"], len(then[key]) - 1)], bodies(json.loads(rec.read_text())))
        if a < SAME: out[v["slug"]] = round(a, 2)
    return out


if __name__ == "__main__":
    o = older()
    OUT.write_text(json.dumps({"_about": "Videos older than the text of their part; redo/pipeline/videoage.py writes this file.", "older": sorted(o)}, indent=1) + "\n")
    if "--list" in sys.argv:
        for s, a in sorted(o.items()): print(f"  {s:24} {a:.2f}")
    print(f"videoage: {len(o)} videos in {len({s.split('-')[0] for s in o})} lessons are older than their text")
