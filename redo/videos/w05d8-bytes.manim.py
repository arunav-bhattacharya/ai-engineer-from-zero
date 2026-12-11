"""3Blue1Brown-style twin of "Outgrowing RAM, and one byte per number" (w05d8-bytes), Manim CE with LaTeX.
Each scene waits for its narration lines by their start times in the timeline, and is padded to its exact length.
render: TIMELINE=.../w05d8-bytes.timeline.json manim -r 2560,1440 --fps 30 w05d8-bytes.manim.py OneBytePerNumber"""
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


class OneBytePerNumber(Scene):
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
        M = lambda s, size=36, color=INK: MathTex(s, font_size=size, color=color)

        # 1 · One more thing
        s = "ask"; self.title(1, "One more thing")
        pm = VGroup(person(VIOLET), T("“Search every support ticket from the last ten years.”", 26, VIOLET)).arrange(DOWN, buff=0.2).shift(UP * 1.4)
        self.go(s, 0, FadeIn(pm))
        a = node("about 1 billion chunks", RED, w=3.6).shift(LEFT * 3.0 + DOWN * 0.8)
        b = node("50,000 chunks: very little storage", DIM, w=3.6, size=24).shift(RIGHT * 3.0 + DOWN * 0.8)
        self.go(s, 1, FadeIn(a), FadeIn(b))
        q = T("Does the index still fit in memory?", 32, GOLD).to_edge(DOWN, buff=0.6)
        self.go(s, 2, Write(q))
        self.close(s)

        # 2 · The new math
        s = "math"; self.title(2, "The new math")
        m = M(r"10^9 \times 768 \times 4\ \text{bytes} \approx 3.07\ \text{TB}", 44, GOLD).shift(UP * 1.8)
        self.go(s, 0, Write(m))
        l = M(r"\text{HNSW links per vector: } M \times 2 \times 4\ \text{bytes}", 34, BLUE).shift(UP * 0.4)
        lf = T("the Faiss guide", 22, DIM).next_to(l, DOWN, buff=0.15)
        self.go(s, 1, FadeIn(l), FadeIn(lf))
        r = T("M = 32 links: about 3.3 TB of RAM, for a help center", 32, RED).shift(DOWN * 1.6)
        self.go(s, 2, FadeIn(r))
        self.close(s)

        # 3 · Four ways to shrink
        s = "four"; self.title(3, "Four ways to shrink")
        a = T("quantize: store each number with fewer bits", 30, INK).shift(UP * 2.4)
        tl = T("one test index: 20,000 vectors", 24, DIM).next_to(a, DOWN, buff=0.15)
        self.go(s, 0, FadeIn(a), FadeIn(tl))
        def rw(name, what, x, c):
            return VGroup(node(name, c, w=2.6, h=0.7, size=26), T(what, 24, c), T(x, 26, c)).arrange(RIGHT, buff=0.5)
        r1 = rw("int8", "one byte per number", "4× smaller", GREEN)
        r2 = rw("binary", "one bit per number", "32× smaller", BLUE)
        r3 = rw("PQ", "product quantization", "32× smaller", VIOLET)
        r4 = rw("Matryoshka cut", "fewer numbers", "", GOLD)
        tb = VGroup(r1, r2, r3, r4).arrange(DOWN, aligned_edge=LEFT, buff=0.18).shift(DOWN * 0.3)
        self.go(s, 1, FadeIn(r1), FadeIn(r2))
        self.go(s, 2, FadeIn(r3), FadeIn(r4))
        rc = T("each loses some recall@10: the share of the true top 10 that a search returns", 24, RED).to_edge(DOWN, buff=0.4)
        self.go(s, 3, FadeIn(rc), Indicate(r1, color=GREEN))
        self.close(s)

        # 4 · A narrow range
        s = "range"; self.title(4, "A narrow range")
        nl = NumberLine(x_range=[-0.12, 0.12, 0.04], length=10.0, color=DIM, include_numbers=True, font_size=24, decimal_number_config={"num_decimal_places": 2, "color": DIM}).shift(UP * 0.6)
        lab = T("number 3 of each vector, across your chunks", 26, BLUE).next_to(nl, UP, buff=0.6)
        import random
        rnd = random.Random(3)
        dots = VGroup(*[Dot(nl.n2p(max(-0.118, min(0.118, rnd.gauss(0, 0.04)))) + UP * 0.25, radius=0.05, color=BLUE) for _ in range(40)])
        self.go(s, 0, Create(nl), FadeIn(lab), FadeIn(dots))
        ticks = VGroup(*[Line(nl.n2p(-0.12 + 0.24 * i / 64) + DOWN * 0.7, nl.n2p(-0.12 + 0.24 * i / 64) + DOWN * 1.0, color=GOLD, stroke_width=1.5) for i in range(65)])
        a = T("float32: 4 bytes for this narrow range", 26, RED).shift(DOWN * 1.8)
        b = T("256 levels instead: the level fits in one byte", 28, GREEN).next_to(a, DOWN, buff=0.3)
        self.go(s, 1, FadeIn(a), Create(ticks), FadeIn(b), rt=1.0)
        self.close(s)

        # 5 · The kitchen scale
        s = "scale"; self.title(5, "The kitchen scale")
        dial = Arc(radius=2.0, start_angle=PI * 0.9, angle=-PI * 0.8, color=INK, stroke_width=4).shift(LEFT * 3.4 + DOWN * 0.6)
        mk = VGroup(*[Line(dial.point_from_proportion(i / 32), dial.point_from_proportion(i / 32) + (dial.point_from_proportion(i / 32) - dial.get_arc_center()) * 0.08, color=DIM, stroke_width=2) for i in range(33)])
        nd = Line(dial.get_arc_center(), dial.point_from_proportion(0.62), color=RED, stroke_width=4)
        dl = T("256 marks: write the nearest one", 24, INK).next_to(dial, DOWN, buff=0.9)
        self.go(s, 0, Create(dial), FadeIn(mk), Create(nd), FadeIn(dl))
        mp = VGroup(T("dial = the range of one number", 26, VIOLET), T("a mark = a level, in one byte", 26, VIOLET), T("off by less than half a mark", 26, VIOLET)).arrange(DOWN, aligned_edge=LEFT, buff=0.22).shift(RIGHT * 3.2 + UP * 0.6)
        self.go(s, 1, FadeIn(mp))
        br = T("It breaks: a vector adds up small errors over 768 numbers.", 26, RED).to_edge(DOWN, buff=0.45)
        self.go(s, 2, FadeIn(br))
        self.close(s)

        # 6 · Scalar quantization
        s = "steps"; self.title(6, "Scalar quantization")
        s1 = node("1  measure the range of each number on a calibration set", BLUE, h=0.7, size=24).shift(UP * 1.8)
        self.go(s, 0, FadeIn(s1))
        s2 = node("2  cut each range into 255 equal steps", GREEN, h=0.7, size=24).shift(UP * 0.7)
        s3 = node("3  store the step of each value: 0 to 255", GREEN, h=0.7, size=24).shift(DOWN * 0.4)
        self.go(s, 1, FadeIn(s2), FadeIn(s3))
        hf = T("Hugging Face: too few calibration vectors clip the values outside the range,", 24, RED).shift(DOWN * 1.8)
        hf2 = T("like a weight past the end of the dial", 24, RED).next_to(hf, DOWN, buff=0.15)
        self.go(s, 2, FadeIn(hf), FadeIn(hf2))
        self.close(s)

        # 7 · Follow one value
        s = "trace"; self.title(7, "Follow one value")
        a = M(r"\text{step} = 0.24 / 255 \approx 0.00094", 44, GOLD).shift(UP * 1.8)
        self.go(s, 0, Write(a))
        b = M(r"0.031 \;\rightarrow\; \text{step } 160", 44, BLUE).shift(UP * 0.4)
        self.go(s, 1, Write(b))
        c = M(r"\text{step } 160 \;\rightarrow\; 0.0306", 44, GREEN).shift(DOWN * 0.9)
        e = T("the error is less than half a step", 28, GREEN).next_to(c, DOWN, buff=0.4)
        self.go(s, 2, Write(c), FadeIn(e))
        self.close(s)

        # 8 · The test index
        s = "test"; self.title(8, "The test index")
        q = T("Each error is tiny. How much recall is lost?", 30, VIOLET).shift(UP * 2.4)
        self.go(s, 0, FadeIn(q))
        sc = 3.0 / 61.4
        b1 = Rectangle(width=1.2, height=61.4 * sc, stroke_width=0, fill_color=DIM, fill_opacity=0.8)
        b2 = Rectangle(width=1.2, height=15.4 * sc, stroke_width=0, fill_color=GREEN, fill_opacity=0.9)
        bb = VGroup(b1, b2).arrange(RIGHT, buff=0.8, aligned_edge=DOWN).shift(LEFT * 3.6 + DOWN * 0.6)
        l1 = T("61.4 MB", 24, DIM).next_to(b1, UP, buff=0.1); l2 = T("15.4 MB", 24, GREEN).next_to(b2, UP, buff=0.1)
        n1 = T("float32", 22, DIM).next_to(b1, DOWN, buff=0.15); n2 = T("int8", 22, GREEN).next_to(b2, DOWN, buff=0.15)
        rc = M(r"\text{recall@10} = 0.915", 40, GOLD).move_to([2.8, 0.8, 0])
        self.go(s, 1, FadeIn(b1), GrowFromEdge(b2, DOWN), FadeIn(l1), FadeIn(l2), FadeIn(n1), FadeIn(n2), Write(rc), rt=1.0)
        on = T("about 1 true neighbor in 12 drops out", 28, RED).next_to(rc, DOWN, buff=0.4)
        self.go(s, 2, FadeIn(on))
        tr = T("small errors add up: close neighbors trade places. Synthetic vectors: yours will differ.", 22, DIM).to_edge(DOWN, buff=0.45)
        self.go(s, 3, FadeIn(tr))
        self.close(s)

        # 9 · Cousins
        s = "cousins"; self.title(9, "Cousins")
        a = VGroup(node("pgvector halfvec: 2 bytes per number", BLUE, size=24, h=0.7), node("Oracle VECTOR: an INT8 format", BLUE, size=24, h=0.7)).arrange(RIGHT, buff=0.5).shift(UP * 1.2)
        self.go(s, 0, FadeIn(a))
        q = T("Qdrant: int8 is a 4× compression with minimal accuracy loss", 26, VIOLET).shift(DOWN * 0.4)
        g = node("RAM is the limit? Try int8 first.", GREEN, h=0.8, size=28).shift(DOWN * 1.8)
        self.go(s, 1, FadeIn(q), FadeIn(g))
        self.close(s)

        # 10 · The moral
        s = "moral"; self.title(10, "The moral")
        a = T("A billion tickets: int8 is 4× smaller, and loses a little recall.", 32, GOLD).shift(UP * 1.2)
        self.go(s, 0, FadeIn(a))
        b = T("Measure that loss on your own vectors.", 34, GREEN).shift(DOWN * 0.2)
        nx = T("Next: One bit per number, and a second look", 26, DIM).to_edge(DOWN, buff=0.6)
        self.go(s, 1, FadeIn(b), FadeIn(nx))
        self.close(s)
        self.until(TL["duration"])
