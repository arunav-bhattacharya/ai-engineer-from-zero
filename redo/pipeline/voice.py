"""Shared voice helpers: sentence split, TTS text, lecture pacing, and the jobs of the Listen track.

Pacing follows the isometric-lesson-diagrams skill:
  after a sentence 0.55 s, after a short one (4 words or fewer) 0.75 s, after a question 0.95 s,
  plus 0.2 s before a sentence that starts with So, Now, But, Then or Notice.
The Listen track and the tour use it. The lesson videos have a pacing of their own (conceptvideo.py).
"""
import re

PIVOTS = ("So", "Now", "But", "Then", "Notice")


def sentences(text):
    """Split a line or paragraph into sentences. '...' marks a thinking pause and stays on its sentence."""
    text = re.sub(r"\s+", " ", text.strip())
    parts = re.split(r"(?<=[.!?])\s+(?=[A-Z0-9\"'])", text)
    out = []
    for p in parts:
        p = p.strip()
        if not p:
            continue
        if p in ("...", "…") and out:
            out[-1] += " ..."
            continue
        out.append(p)
    return out


def tts_text(s):
    """What the voice model reads. Captions keep the original sentence."""
    t = s.replace("...", "").replace("…", "").strip()
    t = re.sub(r"\bRAG\b", "rag", t)
    t = re.sub(r"\bAI\b", "A I", t)
    t = re.sub(r"\bLLMs?\b", lambda m: "L L M" + ("s" if m.group(0).endswith("s") else ""), t)
    t = t.replace("$", " dollars ")  # only used if a script slips a symbol through
    return re.sub(r"\s+", " ", t).strip()


def gap_after_sentence(s, nxt=None):
    w = len(re.findall(r"[A-Za-z0-9']+", s))
    if s.rstrip().endswith(("?", "? ...", "...")):
        g = 0.95
    elif w <= 4:
        g = 0.75
    else:
        g = 0.55
    if nxt and nxt.split(" ", 1)[0].strip(",.:") in PIVOTS:
        g += 0.2
    return g


def podcast_jobs(lid, chapters):
    """One TTS job per sentence of the Listen narration. ids: P_<lid>_<chapter>_<paragraph>_<sentence>."""
    jobs = []
    for ci, ch in enumerate(chapters):
        for pi, para in enumerate([p for p in ch["text"].split("\n\n") if p.strip()]):
            for k, s in enumerate(sentences(para)):
                jobs.append({"id": f"P_{lid}_{ci:02d}_{pi:02d}_{k:02d}", "text": tts_text(s), "cap": s})
    return jobs


# Takes: the voice reads a whole passage at once, so it knows where the story goes and no sentence sounds like the last one.
# A take is one tour step or one Listen paragraph. align.py cuts each take back into its sentences,
# and the assemblers lay those sentences on the timeline with the pauses above, as before.
TAKE_WORDS = 90   # longer passages are split at a sentence end near the middle


def take_of(cid):
    """The take a sentence job belongs to: T_lesson_step or P_lid_chapter_paragraph."""
    p = cid.split("_")
    return "_".join(p[:4] if p[0] == "P" else p[:3])


def takes(jobs):
    """Group sentence jobs (from podcast_jobs, tour.jobs_of) into takes: {"id", "text", "segs": [jobs]}."""
    groups = []
    for j in jobs:
        k = take_of(j["id"])
        if groups and groups[-1][0] == k: groups[-1][1].append(j)
        else: groups.append((k, [j]))
    out = []
    for k, g in groups:
        parts = _split(g)
        for n, p in enumerate(parts):
            out.append({"id": k + (f"_t{n}" if len(parts) > 1 else ""), "text": " ".join(s["text"] for s in p), "segs": p})
    return out


def _split(g):
    n = [len(s["text"].split()) for s in g]
    if sum(n) <= TAKE_WORDS or len(g) == 1: return [g]
    half, acc, best = sum(n) / 2, 0, 1
    for i in range(1, len(g)):
        acc += n[i - 1]
        if abs(acc - half) < abs(sum(n[:best]) - half): best = i
    return _split(g[:best]) + _split(g[best:])
