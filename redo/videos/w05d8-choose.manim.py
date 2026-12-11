"""3Blue1Brown-style twin of "Codes that learn, fewer numbers, and the order to choose" (w05d8-choose), Manim CE with LaTeX.
Each scene waits for its narration lines by their start times in the timeline, and is padded to its exact length.
render: TIMELINE=.../w05d8-choose.timeline.json manim -r 2560,1440 --fps 30 w05d8-choose.manim.py ChooseAFormat"""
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


class ChooseAFormat(Scene):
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

    def recall(self, y=0.0):
        return NumberLine(x_range=[0, 1, 0.1], length=10.0, color=DIM, include_numbers=True, font_size=22,
                          decimal_number_config={"num_decimal_places": 1, "color": DIM}).shift(UP * y)

    def hbar(self, nl, v, c, y, h=0.45):
        return Rectangle(width=nl.n2p(v)[0] - nl.n2p(0)[0], height=h, stroke_width=0, fill_color=c, fill_opacity=0.85).move_to(nl.n2p(0), aligned_edge=LEFT).shift(UP * y)

    def construct(self):
        # 1 · Codes that learn
        s = "ask"; self.title(1, "Codes that learn")
        a = card(["<b>binary codes</b>", "one fixed rule: one bit per number", "the rule never looks at your data"], BLUE, 26).shift(LEFT * 3.4 + UP * 0.6)
        self.go(s, 0, FadeIn(a))
        b = card(["<b>the same 96 bytes</b>", "codes that learn from your vectors", "do they keep more of the top ten?"], GREEN, 26).shift(RIGHT * 3.4 + UP * 0.6)
        self.go(s, 1, FadeIn(b), Create(arrow(a, b)))
        self.close(s)

        # 2 · Pieces and a codebook
        s = "pieces"; self.title(2, "Pieces and a codebook")
        vec = VGroup(*[Rectangle(width=0.7, height=0.5, color=VIOLET if i % 2 else BLUE, fill_opacity=0.3) for i in range(12)]).arrange(RIGHT, buff=0.04).shift(UP * 2.0)
        dots = T("...", 30, DIM).next_to(vec, RIGHT, buff=0.15)
        vl = T("PQ: 96 pieces of 8 numbers", 26, INK).next_to(vec, UP, buff=0.2)
        self.go(s, 0, FadeIn(vec), FadeIn(dots), FadeIn(vl))
        import random
        rnd = random.Random(5)
        pts = VGroup(*[Dot([rnd.uniform(-6.0, -1.2), rnd.uniform(-2.6, 0.6), 0], radius=0.04, color=DIM) for _ in range(70)])
        ctr = VGroup(*[Cross(scale_factor=0.1, stroke_color=GOLD, stroke_width=4).move_to([x, y, 0]) for x, y in [(-5.2, 0.0), (-3.6, -0.4), (-2.0, 0.2), (-4.6, -1.8), (-2.6, -1.9)]])
        kl = T("k-means: 256 centers per piece position = the codebook", 24, GOLD).move_to([2.8, 0.4, 0])
        self.go(s, 1, FadeIn(pts), FadeIn(ctr), FadeIn(kl))
        pc = Rectangle(width=0.7, height=0.5, color=BLUE, fill_opacity=0.3).move_to([1.0, -1.2, 0])
        cd = node("center 37", GOLD, w=1.8, h=0.5, size=22).move_to([3.4, -1.2, 0])
        by = T("1 byte", 22, GOLD).next_to(cd, RIGHT, buff=0.2)
        ab = T("a vector = 96 bytes; the whole index shares one codebook", 24, GREEN).to_edge(DOWN, buff=0.45)
        self.go(s, 2, FadeIn(pc), Create(arrow(pc, cd)), FadeIn(cd), FadeIn(by), FadeIn(ab))
        self.close(s)

        # 3 · A lookup table
        s = "table"; self.title(3, "A lookup table")
        cb = card(["<b>codebook</b>", "<tt>id | center</tt>", "<tt>36 | ...</tt>", "<tt>37 | ...</tt>", "<tt>38 | ...</tt>"], GOLD, 26).shift(RIGHT * 3.0)
        rw = card(["<b>a stored vector</b>", "<tt>piece 1 = 37</tt>", "<tt>piece 2 = 12</tt>", "<tt>...</tt>"], BLUE, 26).shift(LEFT * 3.0)
        fk = Arrow(rw[1][1].get_right(), cb[1][3].get_left(), color=GOLD, buff=0.15, stroke_width=3)
        fl = T("each code: a foreign key into the codebook", 26, GOLD).to_edge(DOWN, buff=0.8)
        self.go(s, 0, FadeIn(cb), FadeIn(rw), Create(fk), FadeIn(fl))
        self.close(s)

        # 4 · Search without decoding
        s = "search"; self.title(4, "Search without decoding")
        q = T("for a question: one table per piece, the distance to each center", 26, VIOLET).shift(UP * 2.3)
        tbs = VGroup(*[VGroup(*[Rectangle(width=0.5, height=0.22, color=VIOLET, fill_opacity=0.1 + 0.08 * ((i * 7 + j * 3) % 9)) for j in range(6)]).arrange(DOWN, buff=0.02) for i in range(8)]).arrange(RIGHT, buff=0.25).shift(UP * 0.4)
        self.go(s, 0, FadeIn(q), FadeIn(tbs))
        picks = [2, 4, 1, 5, 0, 3, 2, 4]
        hl = VGroup(*[SurroundingRectangle(tbs[i][j], color=GOLD, buff=0.02) for i, j in enumerate(picks)])
        sm = MathTex(r"d \approx \sum_{p=1}^{96} \text{table}_p[\text{code}_p]", font_size=38, color=GOLD).shift(DOWN * 1.4)
        asy = T("the question keeps full precision: asymmetric distance", 24, GREEN).to_edge(DOWN, buff=0.45)
        self.go(s, 1, Create(hl), Write(sm), FadeIn(asy), rt=1.0)
        self.close(s)

        # 5 · Same bytes, more recall
        s = "result"; self.title(5, "Same bytes, more recall")
        nl = self.recall(-0.6)
        b1 = self.hbar(nl, 0.422, BLUE, 1.9); b2 = self.hbar(nl, 0.551, VIOLET, 1.3)
        l1 = T("binary: 0.422", 22, BLUE).next_to(b1, RIGHT, buff=0.2); l2 = T("PQ: 0.551", 22, VIOLET).next_to(b2, RIGHT, buff=0.2)
        self.go(s, 0, Create(nl), GrowFromEdge(b1, LEFT), GrowFromEdge(b2, LEFT), FadeIn(l1), FadeIn(l2), rt=1.0)
        b3 = self.hbar(nl, 0.965, GREEN, 0.7)
        l3 = T("PQ + rescore: 0.965", 22, BG).move_to(b3).align_to(b3, RIGHT).shift(LEFT * 0.2)
        qd = T("Qdrant: PQ up to 64× smaller; slower distance math than int8, and it loses accuracy", 22, DIM).to_edge(DOWN, buff=0.5)
        self.go(s, 1, GrowFromEdge(b3, LEFT), FadeIn(l3), FadeIn(qd))
        self.close(s)

        # 6 · Fewer numbers
        s = "cut"; self.title(6, "Fewer numbers")
        ns = card(["<b>Main facts in the first line.</b>", "details ...", "more details ...", "background ..."], GOLD, 24).shift(LEFT * 4.0 + UP * 0.8)
        mv = VGroup(*[Rectangle(width=0.14, height=0.5, stroke_width=0, fill_color=BLUE, fill_opacity=0.95 - 0.015 * i) for i in range(48)]).arrange(RIGHT, buff=0.02).shift(RIGHT * 2.2 + UP * 1.4)
        ml = T("a Matryoshka model: the most useful meaning first", 24, BLUE).next_to(mv, UP, buff=0.2)
        self.go(s, 0, FadeIn(ns), FadeIn(mv), FadeIn(ml))
        ct = DashedLine(mv[15].get_right() + UP * 0.45 + RIGHT * 0.01, mv[15].get_right() + DOWN * 0.45 + RIGHT * 0.01, color=RED)
        cl = T("cut, then normalize again", 24, RED).next_to(mv, DOWN, buff=0.3)
        hf = T("Hugging Face: the nomic model keeps 95.8% at 3× compression", 24, VIOLET).next_to(cl, DOWN, buff=0.3)
        self.go(s, 1, Create(ct), mv[16:].animate.set_opacity(0.12), FadeIn(cl), FadeIn(hf))
        tv = T("the test vectors copy this shape only weakly: first 256 numbers, recall 0.77", 24, GOLD).to_edge(DOWN, buff=0.5)
        self.go(s, 2, FadeIn(tv))
        self.close(s)

        # 7 · A trap at scale
        s = "trap"; self.title(7, "A trap at scale")
        a = T("50,000 rows, the short list kept at 3 × k", 28, INK).shift(UP * 2.3)
        self.go(s, 0, FadeIn(a))
        nl = self.recall(-1.0)
        b1 = self.hbar(nl, 0.881, GREEN, 1.6); b2 = self.hbar(nl, 0.549, RED, 1.0)
        l1 = T("20,000 rows: 0.881", 22, GREEN).next_to(b1, RIGHT, buff=0.2); l2 = T("50,000 rows: 0.549", 22, RED).next_to(b2, RIGHT, buff=0.2)
        mr = T("more rows, more close neighbors in competition", 24, RED).next_to(a, DOWN, buff=0.25)
        self.go(s, 1, Create(nl), FadeIn(b1), FadeIn(l1), GrowFromEdge(b2, LEFT), FadeIn(l2), FadeIn(mr), rt=1.0)
        b3 = self.hbar(nl, 0.994, GREEN, 0.4)
        l3 = T("oversample 10: 0.994", 22, BG).move_to(b3).align_to(b3, RIGHT).shift(LEFT * 0.2)
        ms = T("recall moves with your data: measure it", 24, GOLD).to_edge(DOWN, buff=0.4)
        self.go(s, 2, GrowFromEdge(b3, LEFT), FadeIn(l3), FadeIn(ms))
        self.close(s)

        # 8 · The order to choose
        s = "order"; self.title(8, "The order to choose")
        o1 = node("1  under a few million vectors: float32 or halfvec, all in RAM", BLUE, h=0.7, size=24).shift(UP * 1.8)
        self.go(s, 0, FadeIn(o1))
        o2 = node("2  RAM is the limit: int8 first", GREEN, h=0.7, size=24).shift(UP * 0.7)
        o3 = node("3  32× smaller: binary or PQ codes, and always rescore", VIOLET, h=0.7, size=24).shift(DOWN * 0.4)
        self.go(s, 1, FadeIn(o2), FadeIn(o3))
        o4 = node("codes in RAM, full vectors on disk; recall@10 against exact search", GOLD, h=0.7, size=24).shift(DOWN * 1.8)
        self.go(s, 2, FadeIn(o4))
        self.close(s)

        # 9 · The moral
        s = "moral"; self.title(9, "The moral")
        sc = 1.6 / 3072
        def hb(gb, c, y):
            return Rectangle(width=max(0.05, gb * sc * 6.0), height=0.6, stroke_width=0, fill_color=c, fill_opacity=0.85).move_to([-5.0, y, 0], aligned_edge=LEFT)
        r1 = hb(3072, RED, 1.6); r2 = hb(96, GREEN, 0.6)
        t1 = T("full vectors: about 3 TB", 24, RED).next_to(r1, UP, buff=0.12).align_to(r1, LEFT)
        t2 = T("binary codes: about 96 GB of RAM", 24, GREEN).next_to(r2, RIGHT, buff=0.2)
        self.go(s, 0, FadeIn(r1), FadeIn(t1), GrowFromEdge(r2, LEFT), FadeIn(t2))
        r3 = hb(256, GOLD, -0.4)
        t3 = T("HNSW links: about 256 GB, more than the codes", 24, GOLD).next_to(r3, RIGHT, buff=0.2)
        nx = T("Next: Inside a vector database", 26, DIM).to_edge(DOWN, buff=0.6)
        self.go(s, 1, GrowFromEdge(r3, LEFT), FadeIn(t3), FadeIn(nx))
        self.close(s)
        self.until(TL["duration"])
