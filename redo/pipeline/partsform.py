"""The new form of a lesson page ("form": "one-video" in the lesson record; owner, 2026-12-24).

The page is one flow: the lesson diagram is the map, and each of its steps is one part of the page with the same name and order.
- The lesson video ("video": its slug) stands under the diagram with its list of chapters. Each part shows only its own chapter.
  A part names its steps of the video story in "steps": [from, to] and the moment of its still in "still": "9.6" (step 9, at 60%).
  The first part begins with the opening of the video, so its still is the opening too: the moment before the title comes, when the
  problem is fully there (owner, 2026-12-27: before, it was the last slide of the chapter, which nobody sees after a press on it).
- A lesson whose video is not made yet has no "video". It gets the same page without the video block.
- Each part ends with the question that the next part answers ("next"). Part 1 brings its own question ("q").
build_page.py calls Form(...) and puts the pieces into the page. The styles are site/parts.css, the player is site/parts.js."""
import hashlib, html, json, os, pathlib, re, subprocess

esc = html.escape
PLAY = '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M7.500 5.300v13.400a.9.9 0 0 0 1.370.770l10.900-6.700a.9.9 0 0 0 0-1.540L8.870 4.530A.9.9 0 0 0 7.500 5.300z"/></svg>'
DOWN = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 5v14M6 13l6 6 6-6"/></svg>'
def mss(x): return f"{int(x) // 60}:{int(x) % 60:02d}"
def is_form(L): return L.get("form") == "one-video"


def story_of(repo, slug):
    """The story of a video: redo/videos/story/LID for LID-concept, and redo/videos/story/LID-lesson for LID-lesson."""
    return json.load(open(repo / "redo/videos/story" / slug.removesuffix("-concept") / "story.json"))


def guess(story):
    """The times of the sentences from the number of their words, for a film that is not made yet."""
    at, out = 0, []
    for s in story["steps"]:
        at += .8
        for x in s["lines"]: e = at + len(x.split()) / 212 * 60; out.append((at, e)); at = e + .7
        at += .7
    return out


def step_times(story, vtt):
    """The start of each step of a video, from its captions: one cue for each spoken line."""
    t = lambda x: sum(float(a) * 60 ** i for i, a in enumerate(reversed(x.split(":"))))
    cues = [(t(a), t(b)) for a, b in re.findall(r"(\S+) --> (\S+)", vtt)]; n = sum(len(s["lines"]) for s in story["steps"])
    if len(cues) != n and os.environ.get("LESSON_DRAFT"): cues = guess(story)      # a draft page before its new film is there: only for a look
    if len(cues) != n: raise SystemExit(f"the captions have {len(cues)} cues, but the story has {n} lines")
    out, q = [], 0
    for s in story["steps"]: out.append(max(0, cues[q][0] - .6)); q += len(s["lines"])
    return out


def opening(repo, slug, vtt):
    """The moment before the large title of the opening: scenes0.js names the sentence of the title in "off". None without such an opening."""
    f = repo / "redo/videos/story" / slug.removesuffix("-concept") / "scenes0.js"
    m = re.search(r"\boff:\s*\[(\d+)\s*,", re.sub(r"/\*.*?\*/", "", f.read_text(), flags=re.S)) if f.exists() else None
    if not m or int(m[1]) < 2: return None
    a = re.findall(r"(\S+) --> \S+", vtt)[int(m[1]) - 1]
    return max(.5, sum(float(x) * 60 ** i for i, x in enumerate(reversed(a.split(":")))) - .15)


def has_video(L, out):
    return bool(L.get("video")) and (out / "video" / f'{L["video"]}.mp4').exists()


def chapters(L, out, repo):
    """[{title, from, to}] for each part, or None for a part that the video does not have. Empty without a video."""
    if not has_video(L, out): return [], 0
    slug = L["video"]; secs = json.load(open(out / f"video/{slug}.json"))["secs"]
    at = step_times(story_of(repo, slug), (out / f"video/{slug}.vtt").read_text()); ch, last = [], 0
    if os.environ.get("LESSON_DRAFT"): secs = max(secs, round(at[-1] + 30))
    for s in L["sections"]:
        if not s.get("steps"): ch.append(None); continue
        a, b = s["steps"]
        if not last < a <= b <= len(at): raise SystemExit(f'{L["id"]}: the steps {a} to {b} of "{s["h"]}" do not follow the part before, or the video has only {len(at)} steps')
        ch.append({"title": s["h"], "from": 0 if last == 0 else round(at[a - 1], 2), "to": secs if b == len(at) else round(at[b] - .15, 2)}); last = b
    if not any(ch): raise SystemExit(f'{L["id"]}: no part names its steps of the video {slug}')
    return ch, secs


def stills(L, out, repo, main=None):
    """One picture for each chapter, video/parts/part-N.jpg, from the video (lesson.py LID stills makes them).
    main: the same lesson folder in the main checkout, for a worktree that does not hold the videos."""
    slug = L.get("video"); src = next((d for d in (out, main) if d and slug and has_video(L, d)), None)
    if not src: raise SystemExit(f'{L["id"]}: no video {slug} in {out / "video"}' + (f" or {main / 'video'}" if main else ""))
    vtt = (src / f"video/{slug}.vtt").read_text(); at = step_times(story_of(repo, slug), vtt)
    at.append(json.load(open(src / f"video/{slug}.json"))["secs"]); d = out / "video/parts"; d.mkdir(parents=True, exist_ok=True)
    for i, s in enumerate(L["sections"]):
        if not s.get("steps"): continue
        k, f = (str(s.get("still") or f'{s["steps"][0]}.8').split(".") + ["8"])[:2]; k = int(k); t = at[k - 1] + (at[k] - at[k - 1]) * float("0." + f)
        if s["steps"][0] == 1: t = opening(repo, slug, vtt) or t
        subprocess.run(["ffmpeg", "-v", "error", "-y", "-ss", f"{t:.2f}", "-i", src / f"video/{slug}.mp4", "-frames:v", "1", "-vf", "scale=1280:-2", "-q:v", "4", d / f"part-{i + 1}.jpg"], check=True)
        print(f"  part {i + 1}: still at {mss(t)}")


class Form:
    def __init__(self, L, out, repo, inline):
        self.L, self.inline, self.S = L, inline, L["sections"]
        self.ch, self.secs = chapters(L, out, repo); self.slug = L.get("video")
        self.claim = story_of(repo, self.slug)["claim"] if self.ch else ""
        self.out = out; self.live = [c for c in self.ch if c]                       # the chapters in the order of the video; a part without one has no still

    def pic(self, name):
        """The address of a picture with its version: browsers keep it for a week, and a new film brings new pictures under the same name."""
        f = self.out / name
        return name + (f"?v={hashlib.sha1(f.read_bytes()).hexdigest()[:8]}" if f.exists() else "")

    def video_card(self, watch_btn):
        rows = "".join(f'<li><button class="chap" type="button" data-top="{i}"><span class="no" aria-hidden="true">{self.ch.index(c) + 1}</span><span>{esc(c["title"])}</span><time>{mss(c["from"])}</time></button></li>' for i, c in enumerate(self.live))
        whole = f'Watch the full video, {mss(self.secs)}'
        return (f'<section class="cvid ido-card" id="concept" aria-labelledby="concept-h"><div class="cvid__head"><h2 class="ido-eyebrow" id="concept-h">Lesson video</h2><span class="group__meta">{len(self.live)} chapters, {mss(self.secs)}</span></div>'
                f'<p class="cvid__claim">{esc(self.claim)}</p><div id="park" class="is-on"><div class="cvid__frame" data-cv="{self.slug}"><video controls preload="metadata" playsinline poster="{self.pic(f'video/{self.slug}.jpg')}"></video></div>'
                f'<button class="still" type="button" data-whole aria-label="{whole} minutes"><span class="still__pic"><img src="{self.pic(f'video/{self.slug}.jpg')}" width="1280" height="720" alt="" loading="lazy"></span><span class="still__go">{PLAY}{whole}</span></button></div>'
                f'<ol class="chaps" aria-label="Chapters of the lesson video">{rows}</ol><div class="cvid__foot"><p class="whole">Each chapter is also in its part below.</p>{watch_btn}</div></section>')

    def still(self, i):
        c = self.ch[i] if self.ch else None
        if not c: return ""
        k = self.live.index(c); dur = mss(c["to"] - c["from"])
        nxt = self.live[k + 1] if k + 1 < len(self.live) else None
        more = f'<button class="pbtn" type="button" data-ch="{k + 1}" data-nextpart>{PLAY}Watch part {self.ch.index(nxt) + 1}</button>' if nxt else ""
        return (f'<div class="slot" data-part="{i + 1}"><button class="still" type="button" data-ch="{k}" aria-label="Watch part {i + 1}, {esc(c["title"])}, {dur} minutes"><span class="still__pic"><img src="{self.pic(f'video/parts/part-{i + 1}.jpg')}" width="1280" height="720" alt="" loading="lazy"></span>'
                f'<span class="still__go">{PLAY}Watch this part, {dur}</span></button><div class="slot__foot"><button class="pbtn" type="button" data-again="{k}">Play part {i + 1} again</button>{more}</div></div>')

    def part(self, i, rest):
        """One part: the number and the name, its chapter, the facts, the lab, and the question that the next part answers.
        The name of the next part is the answer, so the question stands one time only."""
        s, end = self.S[i], i + 1 == len(self.S)
        lead, last, to = ("Now do it yourself", self.L["task"]["title"], "#practice") if end else ("Next question", s["next"], f"#sec-{i + 2}")
        return (f'<article class="sec ido-card" id="sec-{i + 1}" data-sec="{i}"><h3 class="part__h"><span class="no" aria-hidden="true">{i + 1}</span><span>{esc(s["h"])}</span></h3>'
                + (f'<p class="part__q">{self.inline(s["q"])}</p>' if not i and s.get("q") else "") + self.still(i) + rest
                + f'<a class="nextq" href="{to}"><small>{lead}</small><b><span>{self.inline(last)}</span></b><i>{DOWN}</i></a></article>')

    def data(self):
        return {"chapters": [dict(c, part=self.ch.index(c) + 1) for c in self.live]}
