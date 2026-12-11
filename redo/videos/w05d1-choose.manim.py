"""3Blue1Brown-style twin of "Picking an approach with a size rule" (w05d1-choose), Manim CE with LaTeX.
Each scene waits for its narration lines by their start times in the timeline, and is padded to its exact length.
render: TIMELINE=.../w05d1-choose.timeline.json manim -r 2560,1440 --fps 30 w05d1-choose.manim.py SizeRule"""
import json, os
from manim import *

TL = json.load(open(os.environ["TIMELINE"]))
SC = {s["id"]: s for s in TL["scenes"]}
BG, INK, DIM = "#0f1013", "#ece6da", "#6b6f7a"
BLUE, GREEN, RED, GOLD, VIOLET = "#58c4dd", "#83c167", "#fc6255", "#f0c674", "#b294f0"
config.background_color = BG

# Scripts write plain text with a little markup; tex() turns it into LaTeX, so "$142.50" stays a price, not math.
TEX_ESC = {"\\": r"\textbackslash{}", "&": r"\&", "%": r"\%", "$": r"\$", "#": r"\#", "_": r"\_",
           "{": r"\{", "}": r"\}", "~": r"\textasciitilde{}", "^": r"\textasciicircum{}"}
TEX_SUB = [("<b>", r"\textbf{"), ("</b>", "}"), ("<i>", r"\emph{"), ("</i>", "}"), ("<tt>", r"\texttt{"), ("</tt>", "}"),
           ("“", "``"), ("”", "''"), ("’", "'"), ("→", r"$\rightarrow$"), ("←", r"$\leftarrow$"), ("⇒", r"$\Rightarrow$"),
           ("×", r"$\times$"), ("·", r"$\cdot$"), ("≈", r"$\approx$"), ("≠", r"$\neq$"), ("≤", r"$\leq$"), ("≥", r"$\geq$"), ("…", r"\dots{}"),
           ("✓", r"$\checkmark$"), ("✗", r"$\times$"), ("    ", r"\quad "), ("\x01", r"\textless{}"), ("\x02", r"\textgreater{}")]
MAXW = 13.0  # the frame is 14.2 wide: a long line shrinks to fit


def tex(s):
    s = s.replace("&lt;", "\x01").replace("&gt;", "\x02")  # angle brackets as text, after the escapes
    s = "".join(TEX_ESC.get(c, c) for c in s)
    for a, b in TEX_SUB:
        s = s.replace(a, b)
    return s


def T(s, size=36, color=INK):
    m = Tex(r"\mbox{" + tex(s) + "}", font_size=size, color=color)  # one line: LaTeX never wraps it
    if m.width > MAXW:
        m.scale_to_fit_width(MAXW)
    return m


def node(label, color, w=2.3, h=0.9, size=28):
    t = T(label, size)
    w = max(w, t.width + 0.4)
    box = RoundedRectangle(corner_radius=0.18, width=w, height=h, stroke_color=color, stroke_width=3, fill_color=color, fill_opacity=0.12)
    return VGroup(box, t).arrange(ORIGIN)


def arrow(a, b, color=DIM, buff=0.12, sw=3):
    if abs(a.get_x() - b.get_x()) >= abs(a.get_y() - b.get_y()):
        p, q = (a.get_right(), b.get_left()) if a.get_x() < b.get_x() else (a.get_left(), b.get_right())
    else:
        p, q = (a.get_bottom(), b.get_top()) if a.get_y() > b.get_y() else (a.get_top(), b.get_bottom())
    return Arrow(p, q, buff=buff, stroke_width=sw, color=color, max_tip_length_to_length_ratio=0.15)


def chain(labels, colors, w=2.4, buff=0.9, size=28):
    boxes = VGroup(*[node(t, c, w=w, size=size) for t, c in zip(labels, colors)]).arrange(RIGHT, buff=buff)
    arrows = VGroup(*[arrow(boxes[i], boxes[i + 1]) for i in range(len(boxes) - 1)])
    return boxes, arrows


def person(color, r=0.3):
    return VGroup(Circle(r, color=color, fill_opacity=0.3), RoundedRectangle(corner_radius=0.2, width=r * 2.8, height=r * 2.6, color=color, fill_opacity=0.15)).arrange(DOWN, buff=0.08)


def card(lines, color=DIM, size=26, buff=0.25, tcolor=INK):  # a framed block of text lines
    body = VGroup(*[T(l, size, tcolor) if isinstance(l, str) else l for l in lines]).arrange(DOWN, aligned_edge=LEFT, buff=0.16)
    return VGroup(SurroundingRectangle(body, color=color, buff=buff, corner_radius=0.12, stroke_width=2.5), body)


def rows(items, size=30, buff=0.4):  # [(text, color)] as a left-aligned list
    return VGroup(*[T(t, size, c) for t, c in items]).arrange(DOWN, aligned_edge=LEFT, buff=buff)


def bars(vals, colors, labels, maxh=3.0, w=1.0, buff=0.8, size=26):  # a bar chart on a base line, labels below
    top = max(vals)
    bs = VGroup(*[Rectangle(width=w, height=max(0.04, maxh * v / top), stroke_width=0, fill_color=c, fill_opacity=0.85) for v, c in zip(vals, colors)])
    bs.arrange(RIGHT, buff=buff, aligned_edge=DOWN)
    ls = VGroup(*[T(l, size).next_to(b, DOWN, buff=0.2) for l, b in zip(labels, bs)])
    return bs, ls


class SizeRule(Scene):
    def until(self, t):
        dt = t - self.renderer.time
        if dt > 1e-3:
            self.wait(dt)

    def line(self, sid, k):
        return SC[sid]["lines"][k]["start"]

    def go(self, sid, k, *anims, rt=0.8, tail=0.0):  # at the start of line k; this play and `tail` seconds of plays after it end by the scene end minus 2 s
        self.until(min(self.line(sid, k), SC[sid]["end"] - 2.0 - (rt if anims else 0) - tail))
        if anims:
            self.play(*anims, run_time=rt)

    def mid(self, sid, k, frac, *anims, rt=0.5):  # an animation part way through line k
        ln = SC[sid]["lines"][k]
        self.until(min(ln["start"] + frac * (ln["end"] - ln["start"]), SC[sid]["end"] - 2.0 - rt))
        self.play(*anims, run_time=rt)

    def close(self, sid):
        # Split the last wait at end - 2 s: x264 puts a keyframe every 250 frames inside one long still wait,
        # and a keyframe inside the last 1.6 s reads as a late change to latelines.py. The split moves it earlier.
        self.until(SC[sid]["end"] - 2.0)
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
        # 1 · The Friday meeting
        s = "ask"; self.title(1, "The Friday meeting")
        a = VGroup(person(GOLD), T("“Long context won. RAG is old news.”", 28, GOLD)).arrange(DOWN, buff=0.25).shift(LEFT * 3.4 + UP * 0.4)
        h = T("the support bot needs the AutoPay facts", 26, DIM).shift(UP * 2.4)
        self.go(s, 0, FadeIn(h), FadeIn(a))
        b = VGroup(person(BLUE), T("“RAG is still the answer.”", 28, BLUE)).arrange(DOWN, buff=0.25).shift(RIGHT * 3.4 + UP * 0.4)
        r = node("a size rule helps them pick", GREEN, w=5.0).shift(DOWN * 1.8)
        self.go(s, 1, FadeIn(b), rt=0.5, tail=0.5)
        self.play(FadeIn(r), run_time=0.5)
        self.close(s)

        # 2 · No silver bullet
        s = "data"; self.title(2, "No silver bullet")
        lr = card(["<b>LaRA benchmark</b>", "11 models, long context vs. RAG"], BLUE, 28).shift(UP * 1.6)
        self.go(s, 0, FadeIn(lr))
        nb = T("“No Silver Bullet”: no single option wins", 32, GOLD).next_to(lr, DOWN, buff=0.4)
        self.go(s, 1, Write(nb))
        fs = VGroup(*[node(t, VIOLET, w=2.8, h=0.65, size=24) for t in ["the model", "context length", "task type", "the retrieval"]]).arrange(RIGHT, buff=0.3).shift(DOWN * 0.8)
        self.go(s, 2, LaggedStart(*[FadeIn(f) for f in fs], lag_ratio=0.3), rt=1.2)
        u = T("A useful “it depends” names the questions, and their order.", 28, GREEN).to_edge(DOWN, buff=0.5)
        self.go(s, 3, FadeIn(u))
        self.close(s)

        # 3 · The exam desk
        s = "desk"; self.title(3, "The exam desk")
        desk = Rectangle(width=4.0, height=0.3, color=GOLD, fill_opacity=0.5).shift(LEFT * 4.0 + DOWN * 0.4)
        pages = VGroup(*[Rectangle(width=0.5, height=0.7, color=INK, fill_opacity=0.2) for _ in range(6)]).arrange(RIGHT, buff=0.08).next_to(desk, UP, buff=0.05)
        dl = T("one desk, only so many pages", 24, GOLD).next_to(desk, DOWN, buff=0.2)
        self.go(s, 0, FadeIn(desk), FadeIn(pages), FadeIn(dl))
        qs = VGroup(*[T(t, 26) for t in ["1. Does the book fit on the desk?", "2. A new edition every week?", "3. Page numbers with each answer?", "4. The facts, or the handwriting?"]]).arrange(DOWN, aligned_edge=LEFT, buff=0.18).shift(RIGHT * 2.0 + UP * 1.4)
        self.go(s, 1, FadeIn(qs[0]), FadeIn(qs[1]))
        self.go(s, 2, FadeIn(qs[2]), FadeIn(qs[3]))
        mp = VGroup(T("desk = the 200,000-token line", 24, VIOLET), T("new edition = a doc change", 24, VIOLET), T("page numbers = citations", 24, VIOLET), T("handwriting = style and format", 24, VIOLET)).arrange(DOWN, aligned_edge=LEFT, buff=0.12).next_to(qs, DOWN, buff=0.45).align_to(qs, LEFT)
        self.go(s, 3, FadeIn(mp[0]), FadeIn(mp[1]))
        self.go(s, 4, FadeIn(mp[2]), FadeIn(mp[3]))
        br = T("It breaks: a model charges for every token, and uses a long prompt less well.", 26, RED).to_edge(DOWN, buff=0.4)
        self.go(s, 5, FadeIn(br))
        self.close(s)

        # 4 · Size first
        s = "size"; self.title(4, "Size first")
        f = T("pages × about 800 tokens (a safe high guess)", 32, GOLD).shift(UP * 2.4)
        self.go(s, 0, Write(f))
        fq = T("60-page FAQ", 28, BLUE).shift(LEFT * 4.5 + UP * 1.2); dr = T("10,000 pages of dispute rules", 28, RED).shift(RIGHT * 2.6 + UP * 1.2)
        self.go(s, 1, FadeIn(fq), FadeIn(dr))
        ax = NumberLine(x_range=[0, 8_000_000, 1_000_000], length=11.0, color=DIM, include_numbers=False).shift(DOWN * 0.8)
        line = DashedLine(ax.n2p(200_000) + UP * 1.4, ax.n2p(200_000) + DOWN * 0.3, color=GOLD)
        ll = T("200,000-token line", 22, GOLD).next_to(line.get_top(), RIGHT, buff=0.15)
        b1 = Rectangle(width=ax.n2p(48_000)[0] - ax.n2p(0)[0] + 0.03, height=0.5, stroke_width=0, fill_color=BLUE, fill_opacity=0.9).move_to(ax.n2p(0), aligned_edge=LEFT).shift(UP * 0.5)
        l1 = T("48,000: fits easily", 24, BLUE).next_to(b1, RIGHT, buff=0.5)
        self.go(s, 2, Create(ax), Create(line), FadeIn(ll), GrowFromEdge(b1, LEFT), FadeIn(l1), rt=0.9)
        b2 = Rectangle(width=11.0, height=0.5, stroke_width=0, fill_color=RED, fill_opacity=0.8).move_to(ax.n2p(0), aligned_edge=LEFT).shift(DOWN * 0.5)
        l2 = T("8,000,000: 40 times the line", 26, RED).next_to(b2, DOWN, buff=0.15)
        self.go(s, 3, GrowFromEdge(b2, LEFT), FadeIn(l2), rt=0.9)
        n = T("Rough numbers are fine: the two cases are so far apart.", 26, DIM).to_edge(DOWN, buff=0.3)
        self.go(s, 4, FadeIn(n))
        self.close(s)

        # 5 · How often it changes
        s = "change"; self.title(5, "How often it changes")
        fq = card(["<b>FAQ</b>", "changes monthly, fits"], BLUE, 28).shift(LEFT * 3.6 + UP * 1.2)
        self.go(s, 0, FadeIn(fq))
        cp = node("all of it in a cached system prompt", BLUE, w=5.4).next_to(fq, DOWN, buff=0.4)
        nl = T("no chunking, no vector store: less to build, less to break", 24, GREEN).next_to(cp, DOWN, buff=0.2)
        self.go(s, 1, FadeIn(cp), FadeIn(nl))
        dr = card(["<b>dispute rules</b>", "weekly, 40 times too big"], RED, 28).shift(RIGHT * 3.6 + UP * 1.2)
        rg = node("RAG: a change = re-index the changed files", RED, w=5.6).next_to(dr, DOWN, buff=0.4)
        self.go(s, 2, FadeIn(dr), FadeIn(rg))
        self.close(s)

        # 6 · Sources, then style
        s = "sources"; self.title(6, "Sources, then style")
        r1 = node("RAG: every answer can cite its rule", GREEN, w=6.0).shift(UP * 2.0)
        self.go(s, 0, FadeIn(r1))
        r2 = node("RAG controls what enters each prompt: access rules", GREEN, w=7.0).next_to(r1, DOWN, buff=0.3)
        self.go(s, 1, FadeIn(r2))
        st = card(["house tone, a fixed 3-line format"], GOLD, 28).shift(DOWN * 0.6)
        stl = T("a request about behavior", 24, GOLD).next_to(st, UP, buff=0.15)
        self.go(s, 2, FadeIn(st), FadeIn(stl))
        ch, ar = chain(["a clear prompt with examples", "fine-tune only if that fails"], [GREEN, VIOLET], w=4.6, buff=0.9)
        VGroup(ch, ar).to_edge(DOWN, buff=0.5)
        self.go(s, 3, FadeIn(ch), Create(ar))
        self.close(s)

        # 7 · Write it down
        s = "record"; self.title(7, "Write it down")
        ln = card(["RAG: 8 million tokens, weekly changes, citations"], GREEN, 28).shift(UP * 2.2)
        self.go(s, 0, FadeIn(ln))
        n = T("numbers change? the reason tells you if the choice holds", 26, DIM).next_to(ln, DOWN, buff=0.2)
        self.go(s, 1, FadeIn(n))
        mk = node("the usual mistake: fine-tune to teach it the docs", RED, w=7.4).shift(UP * 0.2)
        self.go(s, 2, FadeIn(mk))
        bad = T("blurry facts · a training run per doc change · no source for an answer", 26, RED).next_to(mk, DOWN, buff=0.25)
        self.go(s, 3, FadeIn(bad))
        two = VGroup(card(["<b>long context, RAG</b>", "what the model reads on this call"], BLUE, 24), card(["<b>fine-tuning</b>", "how it behaves on every call"], VIOLET, 24)).arrange(RIGHT, buff=0.8).to_edge(DOWN, buff=0.4)
        self.go(s, 4, FadeIn(two))
        self.close(s)

        # 8 · Measure your folders
        s = "try"; self.title(8, "Measure your folders")
        f = T("tokens ≈ characters / 4 (English text and code)", 30, GOLD).shift(UP * 2.3)
        self.go(s, 0, Write(f))
        ax = NumberLine(x_range=[0, 14_000_000, 1_000_000], length=11.0, color=DIM, include_numbers=False).shift(DOWN * 0.6)
        line = DashedLine(ax.n2p(200_000) + UP * 1.6, ax.n2p(200_000) + DOWN * 0.3, color=GOLD)
        ll = T("200,000", 22, GOLD).next_to(line, UP, buff=0.1)
        b1 = Rectangle(width=0.06, height=0.5, stroke_width=0, fill_color=GREEN, fill_opacity=1).move_to(ax.n2p(0), aligned_edge=LEFT).shift(UP * 0.5)
        l1 = T("week folder: a few thousand tokens, long context works", 24, GREEN).next_to(b1, RIGHT, buff=0.6).shift(UP * 0.4)
        self.go(s, 1, Create(ax), Create(line), FadeIn(ll), FadeIn(b1), FadeIn(l1))
        b2 = Rectangle(width=ax.n2p(13_000_000)[0] - ax.n2p(0)[0], height=0.5, stroke_width=0, fill_color=RED, fill_opacity=0.8).move_to(ax.n2p(0), aligned_edge=LEFT).shift(DOWN * 0.5)
        l2 = T("installed libraries: about 13 million tokens, RAG", 24, RED).next_to(b2, DOWN, buff=0.15)
        self.go(s, 2, GrowFromEdge(b2, LEFT), FadeIn(l2))
        self.close(s)

        # 9 · The moral
        s = "moral"; self.title(9, "The moral")
        m = T("Both are half right. It depends, and the order picks.", 34).shift(UP * 2.0)
        self.go(s, 0, Write(m))
        st, ar = chain(["size", "change", "sources", "style"], [GOLD, BLUE, GREEN, VIOLET], w=2.2, buff=0.8)
        VGroup(st, ar).shift(UP * 0.4)
        self.go(s, 1, LaggedStart(*[FadeIn(x) for x in st], lag_ratio=0.3), Create(ar), rt=1.2)
        c = T("The options combine: RAG with a well-prompted, or fine-tuned, model.", 28, GREEN).shift(DOWN * 1.0)
        self.go(s, 2, FadeIn(c))
        nx = T("Next: Loading and chunking docs", 28, DIM).to_edge(DOWN, buff=0.5)
        self.go(s, 3, FadeIn(nx))
        self.close(s)
        self.until(TL["duration"])
