"""Shared voice helpers: sentence split, TTS text, lecture pacing, and the timeline for videos and podcasts.

Pacing follows the isometric-lesson-diagrams skill:
  after a sentence 0.55 s, after a short one (4 words or fewer) 0.75 s, after a question 0.95 s,
  plus 0.2 s before a sentence that starts with So, Now, But, Then or Notice.
  Between lines 0.95 s, 1.4 s after a question line, 3.2 s after "make a guess".
  Scene start 0.8 s, scene end 1.2 s.
The Listen track and the tour keep that pacing. Videos use a tighter one (video_gap_*): the owner found the videos choppy,
with about a third of each track silent and a median pause of 1.2 s. Every clip already carries 30 ms of air before it and
120 ms after it (assemble_lib.clip), and the timing voice adds 0.15 s of slack, so a video pause is about 0.3 s longer
than the set gap: after a sentence 0.2 s (about 0.5 s heard), after a short one 0.3 s, after a question 0.45 s, plus 0.1 s
before a pivot word. Between lines 0.4 s, 0.7 s after a question line, 2.3 s after a guess prompt. Scene start 0.4 s,
scene end 0.6 s (assemble.py). The faint score fills the pauses (music.py).
A guess prompt is "make a guess" or "pause and guess" (GUESS). The viewer gets 2.3 s wherever the guess ends (guess_stop):
between two lines; inside a line, when the answer follows in the same line; and at a scene end, where assemble.py makes
the scene end 1.9 s, so that with the next scene's 0.4 s start the pause is 2.3 s too.
"""
import re

PIVOTS = ("So", "Now", "But", "Then", "Notice")
GUESS = re.compile(r"\bmake a guess\b|\bpause,? and guess\b", re.I)
VIDEO_GUESS_GAP = 2.3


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


def video_gap_after_sentence(s, nxt=None):
    """The video pause after a sentence (see the module note): tighter than the Listen track."""
    w = len(re.findall(r"[A-Za-z0-9']+", s))
    if s.rstrip().endswith(("?", "? ...", "...")):
        g = 0.45
    elif w <= 4:
        g = 0.3
    else:
        g = 0.2
    if nxt and nxt.split(" ", 1)[0].strip(",.:") in PIVOTS:
        g += 0.1
    return g


def is_question(s):
    return s.rstrip().endswith(("?", "? ..."))


def guess_stop(ss):
    """Where the guess pause goes in a line (its sentences): the index of the sentence the pause follows, or None.
    The viewer must hear the whole question first. So when the prompt comes before the question, the pause follows
    the first question after the prompt, and any questions right after that one ("Pause, and make a guess. The new prompt
    fails on ten notes. Which stage failed?"). Otherwise it follows the prompt ("How long? Pause, and make a guess.").
    When the line goes on with the answer, the answer comes after the pause."""
    for i, s in enumerate(ss):
        if GUESS.search(s):
            j = i
            if not is_question(s):
                j = next((k for k in range(i + 1, len(ss)) if is_question(ss[k])), i)
            while j + 1 < len(ss) and is_question(ss[j + 1]):
                j += 1
            return j
    return None


def ends_on_guess(line):
    """True when a line ends on its guess, so the guess pause goes after the line."""
    ss = sentences(line)
    return bool(ss) and guess_stop(ss) == len(ss) - 1


def video_gap_after_line(line, nxt=None):
    """The video pause between two lines of a scene, plus 0.1 s before a pivot word."""
    if ends_on_guess(line):
        g = VIDEO_GUESS_GAP
    elif line.rstrip().endswith(("?", "...")):
        g = 0.7
    else:
        g = 0.4
    if nxt and nxt.split(" ", 1)[0].strip(",.:") in PIVOTS:
        g += 0.1
    return g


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


# Takes: the voice reads a whole passage at once, so it knows where the story goes and no sentence sounds like the last one.
# A take is one video scene, one tour step or one Listen paragraph. align.py cuts each take back into its sentences,
# and the assemblers lay those sentences on the timeline with the pauses above, as before.
TAKE_WORDS = 90   # longer passages are split at a sentence end near the middle


def take_of(cid):
    """The take a sentence job belongs to: V_slug_scene, T_lesson_step or P_lid_chapter_paragraph."""
    p = cid.split("_")
    return "_".join(p[:4] if p[0] == "P" else p[:3])


def takes(jobs):
    """Group sentence jobs (from video_jobs, podcast_jobs, tour.jobs_of) into takes: {"id", "text", "segs": [jobs]}."""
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
