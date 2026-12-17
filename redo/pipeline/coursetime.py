"""Course-time words in the live lessons: words that assume the reader goes one lesson a day ("yesterday",
"next week", "the last lesson") and lesson numbers ("Lesson 7"). The site names other lessons by id (w08d7)
or by week and day. Counts per lesson and place: page = the published page text; narration, tour and video =
the spoken scripts in redo/content (changing those needs a new take).
Speech and videos may not say a week or day number at all (owner's rules: name the lesson instead):
"weekday" counts them in the Listen and tour scripts, in the video script (spoken) and in the House 3D and
Manim sources (on screen; a fix there needs a new render only).
usage: python3 redo/pipeline/coursetime.py [LID...]      (no LID: every live lesson in web/lessons)"""
import collections, glob, os, re, sys

PAT = re.compile(r"\b(yesterday|tomorrow|next week|last week|earlier this week|later this week|(?:the )?last lesson|"
                 r"(?:the )?next lesson|last time|lesson (?:one|two|three|four|five|six|seven|eight|nine|\d)|"
                 r"(?:the )?(?:last|past|next) (?:two|three|four|few|\d+) (?:days|weeks|lessons))\b", re.I)
# scan the checkout it is run in (a week worktree too); fall back to the one that holds this file
if not os.path.isdir("redo/content"):
    os.chdir(os.path.join(os.path.dirname(os.path.abspath(__file__)), "../.."))
live = sorted(d for d in os.listdir("web/lessons") if re.fullmatch(r"w\d+(d\d+|s)?", d))
want = sys.argv[1:] or live
out = collections.defaultdict(collections.Counter)
for L in want:
    f = next((g for g in (f"redo/sample/{L}/index.html", f"web/lessons/{L}/index.html") if os.path.exists(g)), "")
    if f:
        t = re.sub(r"<script.*?</script>|<style.*?</style>", "", open(f).read(), flags=re.S)
        # builder output, not lesson text: the previous/next buttons, the named links to other lessons and "Lesson N of M" in the top bar
        t = re.sub(r'<nav [^>]*aria-label="Previous and next lesson".*?</nav>|<a class="lid"[^>]*>.*?</a>|<span class="o-top__meta">.*?</span>', " ", t, flags=re.S)
        for m in PAT.findall(re.sub(r"<[^>]+>", " ", t)):
            out[L]["page: " + m.lower()] += 1
    for f in glob.glob(f"redo/content/{L}.narration.json") + glob.glob(f"redo/content/{L}.tour.json") + glob.glob(f"redo/content/videos/{L}-*.json"):
        kind = "video" if "/videos/" in f else f.split(".")[-2]
        for m in PAT.findall(open(f).read()):
            out[L][kind + ": " + m.lower()] += 1
WD = re.compile(r"\b(?:week|day)\s+(?:\d+|one|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve|thirteen|fourteen)\b", re.I)
for L in want:
    for f in glob.glob(f"redo/content/{L}.narration.json") + glob.glob(f"redo/content/{L}.tour.json"):
        for m in WD.findall(open(f).read()):
            out[L][f"{f.split('.')[-2]}-weekday: {m}"] += 1
    for f in glob.glob(f"redo/content/videos/{L}-*.json") + glob.glob(f"redo/videos/{L}-*.iso.js") + glob.glob(f"redo/videos/{L}-*.manim.py"):
        where = "spoken" if f.endswith(".json") else "on screen"
        for m in WD.findall(open(f).read()):
            out[L][f"video-weekday {where}: {m}"] += 1
for L in want:
    if out[L]:
        print(L, ", ".join(f"{k} x{n}" if n > 1 else k for k, n in sorted(out[L].items())))
print(f"{sum(1 for L in want if out[L])} of {len(want)} lessons have course-time words")
