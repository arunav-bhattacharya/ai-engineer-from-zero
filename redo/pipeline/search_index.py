"""Build the site search index from the live lesson pages.

It reads every web/redo/LID/index.html (what readers see, so the index never drifts from the page) and keeps the
text of each part that has an anchor: the theory parts (#sec-N), the videos (#v-SLUG), the picture, the worked
example, the code, the common mistake, the task, explain it back, the assessment, the recap, the terms and go deeper.
Diagrams (svg), scripts and styles are left out. Each lesson carries its number and section label as the landing page
course map shows them; a learner never sees a week, a day or a lesson id.

Writes two files:
  web/redo/search.json       every live lesson; the worker serves it only to signed-in learners
  web/redo/search-free.json  only the free lessons (web/redo/free.json); public, like those pages
redo/site/search.js loads the first and falls back to the second. golive.sh runs this after landing.py.
usage: python3 redo/pipeline/search_index.py
"""
import html.parser, json, pathlib, re

REPO = pathlib.Path(__file__).resolve().parents[2]
WEB = REPO / "web"
PART = re.compile(r"^(sec-\d+|v-[\w-]+|picture|worked|code|mistake|task|explain|recap|check|terms|deeper)$")
LABEL = {"picture": "The picture to keep", "worked": "Worked example", "code": "The code", "mistake": "Common mistake",
         "task": "Your task", "explain": "Explain it back", "recap": "Recap", "check": "Assessment",
         "terms": "Key terms", "deeper": "Go deeper"}
VOID = {"area", "base", "br", "col", "embed", "hr", "img", "input", "link", "meta", "source", "track", "wbr"}
SKIP = {"script", "style", "svg", "button", "video", "audio", "title"}
SKIPCLS = {"ido-eyebrow", "eyebrow-row", "ido-callout__icon", "ido-callout__title", "ido-tag", "vid__cap", "code__bar", "khead", "ksub"}
BLOCK = {"p", "li", "div", "h1", "h2", "h3", "h4", "pre", "tr", "td", "th", "dt", "dd", "section", "article",
         "details", "summary", "ol", "ul", "table", "figure", "figcaption", "blockquote", "br", "b", "strong"}
OWN_HEAD = re.compile(r"^(sec-\d+|v-[\w-]+|worked|task)$")  # these parts have their own title; the rest use LABEL
CAP, CODE_CAP = 4000, 1200  # characters kept per part; code listings are long, their first lines name the file and tools


class Page(html.parser.HTMLParser):
    def __init__(self):
        super().__init__(convert_charrefs=True)
        self.stack, self.parts, self.cur, self.title, self.in_title, self.skip = [], [], None, "", False, 0

    def gap(self, tag):  # a block edge becomes a space, so words of two paragraphs do not run together
        if tag in BLOCK and self.cur is not None and not self.skip:
            self.cur["x"].append(" ")

    def handle_starttag(self, tag, attrs):
        self.gap(tag)
        if tag in VOID:
            return
        a = dict(attrs)
        skipped = tag in SKIP or bool(SKIPCLS & set((a.get("class") or "").split()))
        self.stack.append((tag, skipped))
        self.skip += skipped
        if tag == "title":
            self.in_title = len(self.stack)
        pid = a.get("id") or ""
        if self.cur is None and PART.match(pid):
            self.cur = {"a": pid, "h": "", "x": [], "depth": len(self.stack), "hd": 0}
        elif self.cur is not None and not self.cur["h"] and tag in ("h3", "b") and not self.cur["hd"] and not self.skip:
            self.cur["hd"] = len(self.stack)
            self.cur["hbuf"] = []

    def handle_endtag(self, tag):
        self.gap(tag)
        if tag in VOID or not self.stack:
            return
        # close up to the matching tag (pages are well formed; this guards against a stray end tag)
        while self.stack:
            t, skipped = self.stack.pop()
            depth = len(self.stack) + 1
            self.skip -= skipped
            if self.in_title == depth:
                self.in_title = False
            if self.cur is not None:
                if self.cur["hd"] == depth:
                    self.cur["h"] = " ".join("".join(self.cur["hbuf"]).split())
                    self.cur["hd"] = -1
                if self.cur["depth"] == depth:
                    self.parts.append(self.cur)
                    self.cur = None
            if t == tag:
                break

    def handle_data(self, d):
        if self.in_title:
            self.title += d
        if self.skip:
            return
        if self.cur is not None:
            self.cur["x"].append(d)
            if self.cur["hd"] and self.cur["hd"] > 0:
                self.cur["hbuf"].append(d)


# Section and lesson numbers, the same as the landing page course map (landing.py, NUM and week_rows) and the lesson
# pages (build_page.py): from the course plan; a lesson that no section lists joins its own week's section; sections 1 to
# 15 in course order and the Python appendix "A"; lessons 1 to 121 in that order and the appendix lessons A1 to A7.
CF = json.loads((WEB / "data/course-full.json").read_text())
SECS = [dict(w, lessons=list(w["lessons"])) for w in CF["weeks"]]
_listed = {l for w in SECS for l in w["lessons"]}
for _lid in sorted(set(CF["lessons"]) - _listed, key=lambda l: CF["lessons"][l].get("k", 0)):
    next(w for w in SECS if w["week"] == CF["lessons"][_lid]["week"])["lessons"].append(_lid)
CORE = [w for w in SECS if w.get("phase") != "appendix"]
APPX = [w for w in SECS if w.get("phase") == "appendix"]
NUM = ({lid: str(i + 1) for i, lid in enumerate(l for w in CORE for l in w["lessons"])}
       | {lid: f"A{i + 1}" for i, lid in enumerate(l for w in APPX for l in w["lessons"])})
SEC_LABEL = ({lid: f"Section {i + 1} · {w['title']}" for i, w in enumerate(CORE) for lid in w["lessons"]}
             | {lid: "Python appendix" for w in APPX for lid in w["lessons"]})


def label(lid):  # the line under the lesson title in a search result; the number goes in its own chip
    return SEC_LABEL.get(lid, "")


def lesson(lid):
    p = Page()
    p.feed((WEB / "redo" / lid / "index.html").read_text())
    parts = []
    for c in p.parts:
        x = re.sub(r"\s+([.,;:!?)])", r"\1", " ".join("".join(c["x"]).split()))  # "rule ." -> "rule." after a bold edge
        h = (c["h"] if OWN_HEAD.match(c["a"]) else "") or LABEL.get(c["a"], c["h"])
        if c["a"].startswith("v-"):
            h = "Video: " + h
        if h and x.startswith(h):
            x = x[len(h):].lstrip(" ·:")
        if x or h:
            parts.append({"a": c["a"], "h": h, "x": x[:CODE_CAP if c["a"] == "code" else CAP]})
    title = " ".join(p.title.split()).split(" · AI Engineer")[0]
    return {"id": lid, "num": NUM.get(lid, ""), "t": title, "w": label(lid), "p": parts}


def order_key(lid):
    m = re.match(r"^(w|pyd)(\d+)(?:d(\d+)|(s))?$", lid)
    return (m[1] == "pyd", int(m[2]), 0 if m[4] else int(m[3] or 0)) if m else (True, 999, 0)


live = sorted((p.name for p in (WEB / "redo").iterdir() if (p / "index.html").exists()), key=order_key)
idx = [lesson(l) for l in live]
free = set(json.loads((WEB / "redo/free.json").read_text())) if (WEB / "redo/free.json").exists() else set()
for name, rows in (("search.json", idx), ("search-free.json", [r for r in idx if r["id"] in free])):
    out = WEB / "redo" / name
    out.write_text(json.dumps(rows, ensure_ascii=False, separators=(",", ":")))
    print(f"search: {out.relative_to(REPO)} ({len(rows)} lessons, {sum(len(r['p']) for r in rows)} parts, {out.stat().st_size // 1024} KB)")
