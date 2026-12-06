"""Shared voice helpers: sentence split, TTS text, lecture pacing, and the timeline for videos and podcasts.

Pacing follows the isometric-lesson-diagrams skill:
  after a sentence 0.55 s, after a short one (4 words or fewer) 0.75 s, after a question 0.95 s,
  plus 0.2 s before a sentence that starts with So, Now, But, Then or Notice.
  Between lines 0.95 s, 1.4 s after a question line, 3.2 s after "make a guess".
  Scene start 0.8 s, scene end 1.2 s.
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


def gap_after_line(line):
    l = line.lower()
    if "make a guess" in l:
        return 3.2
    if line.rstrip().endswith(("?", "...")):
        return 1.4
    return 0.95


def video_jobs(video, prefix="V"):
    """One TTS job per sentence of a video script. ids: V_<slug>_<scene>_<line>_<sentence>."""
    jobs = []
    for si, sc in enumerate(video["scenes"]):
        for li, line in enumerate(sc["lines"]):
            for k, s in enumerate(sentences(line)):
                jobs.append({"id": f"{prefix}_{video['slug']}_{si:02d}_{li:02d}_{k}", "text": tts_text(s), "cap": s})
    return jobs


def podcast_jobs(lid, chapters):
    """One TTS job per sentence of the Listen narration. ids: P_<lid>_<chapter>_<paragraph>_<sentence>."""
    jobs = []
    for ci, ch in enumerate(chapters):
        for pi, para in enumerate([p for p in ch["text"].split("\n\n") if p.strip()]):
            for k, s in enumerate(sentences(para)):
                jobs.append({"id": f"P_{lid}_{ci:02d}_{pi:02d}_{k:02d}", "text": tts_text(s), "cap": s})
    return jobs
