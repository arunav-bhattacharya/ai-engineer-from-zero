"""3Blue1Brown-style twin of "Trace one doc through ingest" (w05d6-ingest), Manim CE with LaTeX.
Each scene waits for its narration lines by their start times in the timeline, and is padded to its exact length.
render: TIMELINE=.../w05d6-ingest.timeline.json manim -r 2560,1440 --fps 30 w05d6-ingest.manim.py Ingest"""
import json, os
from manim import *

TL = json.load(open(os.environ["TIMELINE"]))
SC = {s["id"]: s for s in TL["scenes"]}
BG, INK, DIM = "#0f1013", "#ece6da", "#6b6f7a"
BLUE, GREEN, RED, GOLD, VIOLET = "#58c4dd", "#83c167", "#fc6255", "#f0c674", "#b294f0"
config.background_color = BG

# Scripts write plain text with a little markup; tex() turns it into LaTeX, so "$3" stays a price, not math.
TEX_ESC = {"\\": r"\textbackslash{}", "&": r"\&", "%": r"\%", "$": r"\$", "#": r"\#", "_": r"\_",
           "{": r"\{", "}": r"\}", "~": r"\textasciitilde{}", "^": r"\textasciicircum{}"}
TEX_SUB = [("<b>", r"\textbf{"), ("</b>", "}"), ("<i>", r"\emph{"), ("</i>", "}"), ("<tt>", r"\texttt{"), ("</tt>", "}"),
           ("“", "``"), ("”", "''"), ("’", "'"), ("→", r"$\rightarrow$"), ("⇒", r"$\Rightarrow$"), ("≈", r"$\approx$"), ("×", r"$\times$"), ("    ", r"\quad ")]


def tex(s):
    s = "".join(TEX_ESC.get(c, c) for c in s)
    for a, b in TEX_SUB:
        s = s.replace(a, b)
    return s


def T(s, size=36, color=INK):
    return Tex(tex(s), font_size=size, color=color)


def node(label, color, w=2.3, h=0.9, size=30):
    box = RoundedRectangle(corner_radius=0.18, width=w, height=h, stroke_color=color, stroke_width=3, fill_color=color, fill_opacity=0.12)
    return VGroup(box, T(label, size)).arrange(ORIGIN)


def arrow(a, b, color=INK, buff=0.12):
    return Arrow(a.get_right() if a.get_x() < b.get_x() else a.get_left(), b.get_left() if a.get_x() < b.get_x() else b.get_right(),
                 buff=buff, stroke_width=4, color=color, max_tip_length_to_length_ratio=0.12)


def page(color, label, w=1.5, h=1.9, size=24):
    """A document as a page with a few text lines in its section colour."""
    sheet = RoundedRectangle(corner_radius=0.08, width=w, height=h, stroke_color=color, stroke_width=3, fill_color=color, fill_opacity=0.08)
    lines = VGroup(*[Line(LEFT * (w / 2 - 0.22), RIGHT * (w / 2 - 0.22 - (0.35 if i % 2 else 0)), stroke_width=4, color=color, stroke_opacity=0.6) for i in range(4)]).arrange(DOWN, buff=0.22)
    lines.move_to(sheet).shift(UP * 0.1)
    return VGroup(sheet, lines, T(label, size).next_to(sheet, DOWN, buff=0.18))


def bar(value, unit, color, label, h=0.5):
    """A horizontal bar of length value * unit with its label to the left and the number to the right."""
    r = Rectangle(width=max(0.05, value * unit), height=h, stroke_color=color, stroke_width=3, fill_color=color, fill_opacity=0.25)
    return r, T(label, 28).next_to(r, LEFT, buff=0.3)


class Ingest(Scene):
    def until(self, t):
        dt = t - self.renderer.time
        if dt > 1e-3:
            self.wait(dt)

    def line(self, sid, k):
        return SC[sid]["lines"][k]["start"]

    def go(self, sid, k, *anims, rt=0.8):
        # Late-lines rule: everything is drawn by the scene end minus 1.6 s. A draw due later starts early enough,
        # and runs no longer than the room left (at least 0.3 s).
        last = SC[sid]["end"] - 1.65
        self.until(min(self.line(sid, k), last - rt))
        if anims:
            self.play(*anims, run_time=max(0.3, min(rt, last - self.renderer.time)))

    def close(self, sid):
        self.until(SC[sid]["end"] - 0.55)
        if self.mobjects:
            self.play(*[FadeOut(m) for m in self.mobjects], run_time=0.45)
        self.until(SC[sid]["end"])

    def title(self, n, text):
        self.add(T(f"<b>{n}</b>    {text}", 28, DIM).to_corner(UL, buff=0.45))

    def travel(self, a, color=GOLD, rt=0.9):  # a dot along an arrow
        d = Dot(color=color, radius=0.1).move_to(a.get_start())
        self.add(d)
        self.play(MoveAlongPath(d, Line(a.get_start(), a.get_end())), run_time=rt)
        self.remove(d)


    def construct(self):
        # 1 · The question
        s = "ask"; self.title(1, "The question")
        q = T("“Can you waive my late fee?”", 40, GOLD).shift(UP * 2.0)
        bot = node("help bot", BLUE, w=2.4).shift(LEFT * 3.2 + DOWN * 0.2)
        self.go(s, 0, Write(q), FadeIn(bot))
        docs = VGroup(*[page(VIOLET if i != 3 else GOLD, "", w=0.7, h=0.9) for i in range(7)]).arrange(RIGHT, buff=0.18).shift(RIGHT * 2.2 + DOWN * 0.2)
        one = T("one sentence · one section · one doc", 28, GOLD).next_to(docs, DOWN, buff=0.35)
        self.go(s, 1, FadeIn(docs), Indicate(docs[3], color=GOLD), FadeIn(one))
        fast = T("a few microseconds. How?", 34, INK).to_edge(DOWN, buff=1.4)
        self.go(s, 2, Write(fast))
        later = T("no docs read at question time: the work happens <b>earlier</b>", 30, GREEN).next_to(fast, DOWN, buff=0.35)
        self.go(s, 3, docs.animate.set_opacity(0.25), FadeIn(later))
        self.close(s)

        # 2 · The book index
        s = "book"; self.title(2, "The book index")
        book = RoundedRectangle(corner_radius=0.1, width=2.4, height=3.0, stroke_color=INK, stroke_width=3).shift(LEFT * 4.2 + DOWN * 0.2)
        idx = VGroup(*[T(w, 22, DIM) for w in ["fee, late ...... 41", "waiver ........ 42", "AutoPay ....... 17", "refund ........ 63"]]).arrange(DOWN, aligned_edge=LEFT, buff=0.15).move_to(book)
        lab = T("Index", 26, INK).next_to(book, UP, buff=0.2)
        self.go(s, 0, Create(book), FadeIn(lab), FadeIn(idx))
        w = T("written once, slowly, before anyone reads", 30, VIOLET).shift(RIGHT * 1.4 + UP * 1.4)
        self.go(s, 1, Write(w))
        r = T("a reader looks up a word, and turns to the page", 30, GOLD).next_to(w, DOWN, buff=0.4)
        self.go(s, 2, Write(r), Indicate(idx[1], color=GOLD))
        m1 = T("writer  →  <b>ingest</b>", 34, GREEN)
        m2 = T("reader  →  <b>retrieve</b>", 34, GREEN)
        m3 = T("page  →  <b>chunk</b>", 34, GREEN)
        maps = VGroup(m1, m2, m3).arrange(DOWN, aligned_edge=LEFT, buff=0.3).next_to(r, DOWN, buff=0.6).align_to(w, LEFT)
        self.go(s, 3, FadeIn(m1), FadeIn(m2))
        self.go(s, 4, FadeIn(m3))
        self.close(s)

        # 3 · Three files
        s = "files"; self.title(3, "Three files")
        files = VGroup(node("<tt>make_docs.py</tt>", BLUE, w=3.0, size=26), node("<tt>ingest.py</tt>", GREEN, w=3.0, size=26), node("<tt>retrieve.py</tt>", GOLD, w=3.0, size=26)).arrange(RIGHT, buff=0.9).shift(UP * 1.0)
        self.go(s, 0, FadeIn(files))
        d7 = T("7 help docs · Acme BillPay, a fake product", 28, BLUE).next_to(files[0], DOWN, buff=0.5)
        self.go(s, 1, Indicate(files[0], color=BLUE), FadeIn(d7))
        ix = T("a saved index", 28, GREEN).next_to(files[1], DOWN, buff=1.2)
        self.go(s, 2, Indicate(files[1], color=GREEN), FadeIn(ix))
        sr = T("searches it", 28, GOLD).next_to(files[2], DOWN, buff=0.5)
        self.go(s, 3, Indicate(files[2], color=GOLD), FadeIn(sr))
        f1 = T("follow one doc: <tt>late-fees.md</tt>", 34, INK).to_edge(DOWN, buff=1.0)
        self.go(s, 4, Write(f1))
        self.close(s)

        # 4 · Cut at headings
        s = "cut"; self.title(4, "Cut at headings")
        heads = ["# Late fees", "## When a late fee applies", "## Fee amount", "## Courtesy waiver", "## Credit reporting"]
        doc = VGroup(*[T("<tt>" + h + "</tt>", 24, INK if i == 0 else [VIOLET, BLUE, GREEN, GOLD][i - 1]) for i, h in enumerate(heads)]).arrange(DOWN, aligned_edge=LEFT, buff=0.32).shift(LEFT * 3.4 + DOWN * 0.1)
        frame = SurroundingRectangle(doc, buff=0.3, color=DIM, corner_radius=0.1)
        name_ = T("<tt>late-fees.md</tt>: 1 title, 4 sections", 28, GOLD).next_to(frame, UP, buff=0.25)
        self.go(s, 0, FadeIn(frame), FadeIn(doc), FadeIn(name_))
        cards = VGroup(*[node(str(i), c, w=0.9, h=1.1, size=30) for i, c in enumerate([VIOLET, BLUE, GREEN, GOLD])]).arrange(RIGHT, buff=0.35).shift(RIGHT * 3.0 + DOWN * 0.1)
        arr = Arrow(frame.get_right(), cards.get_left(), buff=0.25, color=INK, stroke_width=4)
        one = T("one chunk per section", 28, GREEN).next_to(cards, UP, buff=0.4)
        self.go(s, 1, GrowArrow(arr), LaggedStart(*[FadeIn(c) for c in cards], lag_ratio=0.25), FadeIn(one))
        rule = T("over 800 characters: pieces with 100 characters of overlap", 28, GOLD).to_edge(DOWN, buff=1.2)
        self.go(s, 2, FadeIn(rule))
        ns = T("all four are short: <b>no split</b>", 30, GREEN).next_to(cards, DOWN, buff=0.4)
        self.go(s, 3, FadeIn(ns))
        self.close(s)

        # 5 · One chunk
        s = "chunk"; self.title(5, "One chunk")
        js = ['{"id": "late-fees.md#2",', ' "source": "late-fees.md",', ' "heading": "Courtesy waiver",', ' "text": "Late fees > Courtesy waiver', ' You can ask us to waive one late fee', ' every 12 months. ..."}']
        code = VGroup(*[T("<tt>" + l + "</tt>", 26, INK) for l in js]).arrange(DOWN, aligned_edge=LEFT, buff=0.18).shift(DOWN * 0.2)
        box = SurroundingRectangle(code, buff=0.35, color=DIM, corner_radius=0.12)
        cap = T("the third chunk, in <tt>chunks.json</tt>", 28, DIM).next_to(box, UP, buff=0.3)
        self.go(s, 0, FadeIn(box), FadeIn(cap), LaggedStart(*[FadeIn(l) for l in code], lag_ratio=0.15))
        hl = SurroundingRectangle(code[3], buff=0.06, color=VIOLET)
        hd = T("header line: the doc title, then the heading", 26, VIOLET).next_to(box, DOWN, buff=0.3)
        self.go(s, 1, Create(hl), FadeIn(hd))
        al = T("it makes sense alone", 26, GREEN).next_to(hd, DOWN, buff=0.2)
        self.go(s, 2, FadeIn(al))
        hi = SurroundingRectangle(code[0], buff=0.06, color=GOLD)
        idn = T("the id: file name + position · replace this doc later", 26, GOLD).next_to(cap, UP, buff=0.2)
        self.go(s, 3, Create(hi), FadeIn(idn))
        self.close(s)

        # 6 · The prefix
        s = "prefix"; self.title(6, "The prefix")
        ch = node("chunk", GREEN, w=2.0).shift(LEFT * 4.4)
        to_m = T("<tt><b>search_document:</b> Late fees > Courtesy waiver ...</tt>", 26, VIOLET).shift(RIGHT * 1.6 + UP * 1.2)
        to_s = T("<tt>Late fees > Courtesy waiver ...</tt>", 26, GREEN).shift(RIGHT * 1.6 + DOWN * 1.2)
        a1 = Arrow(ch.get_right(), to_m.get_left(), buff=0.2, color=VIOLET, stroke_width=4)
        a2 = Arrow(ch.get_right(), to_s.get_left(), buff=0.2, color=GREEN, stroke_width=4)
        self.go(s, 0, FadeIn(ch), GrowArrow(a1), Write(to_m))
        m = T("only in the text for the model", 26, DIM).next_to(to_m, DOWN, buff=0.25)
        self.go(s, 1, FadeIn(m))
        sv = T("saved clean, for the prompt", 26, DIM).next_to(to_s, DOWN, buff=0.25)
        self.go(s, 2, GrowArrow(a2), Write(to_s), FadeIn(sv))
        self.close(s)

        # 7 · Embed and save
        s = "embed"; self.title(7, "Embed and save")
        b32 = T("batches of 32 texts per request", 30, INK).to_edge(UP, buff=1.1)
        self.go(s, 0, Write(b32))
        req = MathTex(r"27 \text{ chunks} \;\Rightarrow\; 1 \text{ request, not } 27", font_size=40, color=GREEN).next_to(b32, DOWN, buff=0.35)
        self.go(s, 1, Write(req))
        vec = MathTex(r"v = (v_1, v_2, \ldots, v_{768})", font_size=42, color=VIOLET).shift(LEFT * 3.2 + DOWN * 0.4)
        self.go(s, 2, Write(vec))
        nrm = MathTex(r"\hat v = \frac{v}{\lVert v \rVert}, \quad \lVert \hat v \rVert = 1", font_size=42, color=GREEN).next_to(vec, DOWN, buff=0.5)
        self.go(s, 3, Write(nrm))
        rows = VGroup(*[Rectangle(width=2.6, height=0.28, stroke_color=DIM, stroke_width=2) for _ in range(9)]).arrange(DOWN, buff=0.06).shift(RIGHT * 2.2 + DOWN * 0.9)
        rl = T("<tt>vectors.npy</tt>", 24, DIM).next_to(rows, UP, buff=0.2)
        r14 = rows[4].copy().set_fill(GOLD, 0.5).set_stroke(GOLD)
        t14 = T("row 14", 24, GOLD).next_to(rows[4], LEFT, buff=0.2)
        self.go(s, 4, FadeIn(rows), FadeIn(rl), FadeIn(r14), FadeIn(t14))
        items = VGroup(*[Rectangle(width=1.6, height=0.28, stroke_color=DIM, stroke_width=2) for _ in range(9)]).arrange(DOWN, buff=0.06).next_to(rows, RIGHT, buff=1.2)
        il = T("<tt>chunks.json</tt>", 24, DIM).next_to(items, UP, buff=0.2)
        i14 = items[4].copy().set_fill(GOLD, 0.5).set_stroke(GOLD)
        ln = DashedLine(rows[4].get_right(), items[4].get_left(), color=GOLD)
        srt = T("sorted order: row 14 = item 14", 26, GOLD).next_to(VGroup(rows, items), DOWN, buff=0.3)
        self.go(s, 5, FadeIn(items), FadeIn(il), FadeIn(i14), Create(ln), FadeIn(srt))
        self.close(s)

        # 8 · Make a guess
        s = "guess"; self.title(8, "Make a guess")
        idx = node("index: 768 numbers", GREEN, w=3.6).shift(RIGHT * 3.2 + DOWN * 0.2)
        built = T("built with <tt>nomic-embed-text</tt>", 26, GREEN).next_to(idx, DOWN, buff=0.25)
        self.go(s, 0, FadeIn(idx), FadeIn(built))
        hm = node("hosted model", GOLD, w=3.0).shift(LEFT * 3.2 + DOWN * 0.2)
        one = T("one setting changes", 28, GOLD).next_to(hm, UP, buff=0.3)
        self.go(s, 1, FadeIn(hm), FadeIn(one))
        qa = arrow(hm, idx, GOLD)
        qq = T("each question", 26, DIM).next_to(qa, UP, buff=0.15)
        self.go(s, 2, GrowArrow(qa), FadeIn(qq))
        wh = T("What happens?", 40, INK).to_edge(DOWN, buff=1.3)
        self.go(s, 3, Write(wh))
        self.go(s, 4, Indicate(wh))
        self.close(s)

        # 9 · The mix-up
        s = "bug"; self.title(9, "The mix-up")
        sz = MathTex(r"1536 \;\neq\; 768", font_size=64, color=RED).shift(UP * 1.4)
        self.go(s, 0, Write(sz))
        err = T("<tt>ValueError</tt>: rebuild the index · the lucky case", 30, GOLD).next_to(sz, DOWN, buff=0.4)
        self.go(s, 1, FadeIn(err))
        eq = MathTex(r"768 \;=\; 768", font_size=64, color=INK).shift(DOWN * 0.6)
        nc = T("nothing crashes", 28, DIM).next_to(eq, DOWN, buff=0.25)
        self.go(s, 2, Write(eq), FadeIn(nc))
        noise = T("each model lays out meaning its own way: <b>the scores are noise</b>", 30, RED).next_to(nc, DOWN, buff=0.45)
        self.go(s, 3, FadeIn(noise))
        wp = T("the wrong page, and it sounds sure", 30, RED).to_edge(DOWN, buff=0.7)
        self.go(s, 4, Write(wp))
        self.close(s)

        # 10 · Name it
        s = "meta"; self.title(10, "Name it")
        mj = T("<b><tt>meta.json</tt></b>", 48, GREEN).to_edge(UP, buff=1.0)
        self.go(s, 0, Write(mj))
        rec = T("records what built the index", 28, DIM).next_to(mj, DOWN, buff=0.25)
        self.go(s, 1, FadeIn(rec))
        fields = VGroup(*[T("<tt>" + f + "</tt>", 26, VIOLET) for f in ['"provider": "ollama"', '"model": "nomic-embed-text"', '"dims": 768', '"doc_prefix": "search_document: "', '"query_prefix": "search_query: "', '"count": 27']]).arrange(DOWN, aligned_edge=LEFT, buff=0.14).next_to(rec, DOWN, buff=0.4)
        self.go(s, 2, LaggedStart(*[FadeIn(f) for f in fields], lag_ratio=0.2))
        rule = T("<b>Read the model and the prefixes from the index, never from the environment.</b>", 28, GREEN).to_edge(DOWN, buff=1.5)
        self.go(s, 3, Write(rule))
        chk = T("size check: a mismatch stops with a clear error", 26, GOLD).next_to(rule, DOWN, buff=0.3)
        self.go(s, 4, FadeIn(chk))
        self.go(s, 5, Indicate(chk, color=GOLD))
        self.close(s)

        # 11 · The moral
        s = "moral"; self.title(11, "The moral")
        bk = T("the index at the back of the book", 32, VIOLET).to_edge(UP, buff=1.1)
        self.go(s, 0, Write(bk))
        steps = [("load", BLUE), ("cut", BLUE), ("header + prefix", BLUE), ("embed", GREEN), ("normalize", GREEN), ("save", GREEN)]
        boxes = VGroup(*[node(t, c, w=1.45 if len(t) < 10 else 2.3, h=0.75, size=22) for t, c in steps]).arrange(RIGHT, buff=0.6).shift(DOWN * 0.1)
        arrs = VGroup(*[arrow(boxes[i], boxes[i + 1], buff=0.05) for i in range(5)])
        self.go(s, 1, LaggedStart(*[FadeIn(b) for b in boxes[:3]], lag_ratio=0.3), *[GrowArrow(a) for a in arrs[:2]])
        self.go(s, 2, LaggedStart(*[FadeIn(b) for b in boxes[3:]], lag_ratio=0.3), *[GrowArrow(a) for a in arrs[2:]])
        last = T("<b>three files, built once · and again after every doc edit</b>", 32, GOLD).to_edge(DOWN, buff=1.0)
        self.go(s, 3, Write(last))
        self.close(s)
