"""One model for the time of a lesson (RETROFIT section 12, item 9). Every page and every total uses it.

A time is an estimate from the lesson record. No learner was timed. It is a range, (low, high) in minutes, and has five parts:
- read:  the words that a learner reads on the page, at READ_WPM. Code boxes and "Go deeper" are left out.
- labs:  the steps of the Try it boxes. Low: the minutes that the box shows. High: LAB_HIGH minutes for each step.
- task:  the steps of "Your task", at TASK_STEP minutes for each step.
- check: the questions of the assessment, at CHECK_Q minutes for each question, and EXPLAIN minutes for "Explain it back".
- video: the full length of the lesson video.
The Listen track reads the same text as the page, so it does not count again. "Go deeper" is optional and does not count.
Each end is rounded to 5 minutes. A total is the sum of the rounded times, so it agrees with the lessons that a reader can add up.
It reads the records and never changes them: the `minutes` field of a record is not used.
usage: time_of(record, secs) -> {"low", "high", "parts"}; secs is the length of the lesson video, 0 without one."""
import json, math, pathlib, re

READ_WPM = 130          # words per minute: study speed (the owner agreed to it)
LAB_HIGH = 2            # minutes for a lab step, high end; the low end is the listed minutes (about 1.3 for each step)
TASK_STEP = (2, 4)      # minutes for a task step
CHECK_Q, EXPLAIN = 1, 2
READ_KEYS = ("goal", "guess", "analogy", "worked", "mistake", "tie_in", "recap", "check", "explain_back")
PARTS = ("read", "labs", "task", "check", "video")


def words(x):
    """The words of a record value; code, links and ids are left out."""
    if isinstance(x, str):
        x = re.sub(r"```.*?```|`[^`]*`|\[([^\]]*)\]\([^)]*\)", lambda m: m.group(1) or " code ", x, flags=re.S)
        return len(re.findall(r"[A-Za-z0-9$%][\w'.,$%-]*", x))
    if isinstance(x, list):
        return sum(words(v) for v in x)
    if isinstance(x, dict):
        return sum(words(v) for k, v in x.items() if k not in ("code", "src", "run", "url", "id", "answer", "refs", "lang"))
    return 0


def read_words(L):
    return words([L.get(k) for k in READ_KEYS]) + sum(words({"h": s.get("h"), "body": s.get("body")}) for s in L.get("sections", []))


def five(m):
    return max(5, 5 * math.floor(m / 5 + 0.5))


def time_of(L, secs=0):
    tries = [s["try"] for s in L.get("sections", []) if isinstance(s.get("try"), dict)]
    listed = [t.get("minutes") or 3 for t in tries]
    read = read_words(L) / READ_WPM
    steps = len((L.get("task") or {}).get("steps") or [])
    check = CHECK_Q * len(L.get("check") or []) + (EXPLAIN if L.get("explain_back") else 0)
    video = secs / 60
    parts = {"read": (read, read),
             "labs": (sum(listed), sum(max(m, LAB_HIGH * len(t["steps"])) for m, t in zip(listed, tries))),
             "task": (TASK_STEP[0] * steps, TASK_STEP[1] * steps),
             "check": (check, check), "video": (video, video)}
    low, high = (five(sum(p[i] for p in parts.values())) for i in (0, 1))
    return {"low": low, "high": high, "parts": parts}


def video_secs(L, folder):
    """The length of the lesson video in seconds, from video/SLUG.json in the lesson's folder. 0 when the lesson has none yet."""
    f = pathlib.Path(folder) / "video" / f'{L.get("video")}.json'
    return json.loads(f.read_text())["secs"] if L.get("video") and f.exists() else 0


def lesson_time(lid, content, web):
    """The time of a lesson from its record (content/LID.json) and the length of its video (web/LID/video/SLUG.json), as (low, high)."""
    L = json.loads((pathlib.Path(content) / f"{lid}.json").read_text())
    t = time_of(L, video_secs(L, pathlib.Path(web) / lid))
    return t["low"], t["high"]


# The words of a time, the same on every page
def mins_txt(lo, hi):
    return f"{lo} min" if lo == hi else f"{lo} to {hi} min"


def total(times):
    times = list(times)
    return sum(t[0] for t in times), sum(t[1] for t in times)


def hours_txt(t):
    """(low, high) minutes -> "9.5 to 12.5 hours"; each end is rounded to a half hour."""
    a, b = (round(m / 30) / 2 for m in t)
    return f"{a:g} hour{'' if a == 1 else 's'}" if a == b else f"{a:g} to {b:g} hours"


def parts_txt(t):
    """One line for the tag of a lesson page: what the time is made of."""
    n = lambda p: mins_txt(*(int(x + 0.5) for x in p))
    p = t["parts"]
    out = [f"read {n(p['read'])}", f"labs {n(p['labs'])}", f"task {n(p['task'])}", f"questions {n(p['check'])}"]
    if p["video"][1] >= 0.5: out.append(f"video {n(p['video'])}")
    return "Estimate: " + ", ".join(out)
