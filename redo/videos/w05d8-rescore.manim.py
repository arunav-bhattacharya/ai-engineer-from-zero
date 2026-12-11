"""3Blue1Brown-style twin of "One bit per number, and a second look" (w05d8-rescore), Manim CE with LaTeX.
Each scene waits for its narration lines by their start times in the timeline, and is padded to its exact length.
render: TIMELINE=.../w05d8-rescore.timeline.json manim -r 2560,1440 --fps 30 w05d8-rescore.manim.py SecondLook"""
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


class SecondLook(Scene):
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

    def bitrow(self, bits, color=BLUE, hl=()):
        return VGroup(*[node(str(b), RED if i in hl else color, w=0.5, h=0.55, size=24) for i, b in enumerate(bits)]).arrange(RIGHT, buff=0.08)

    def construct(self):
        M = lambda s, size=36, color=INK: MathTex(s, font_size=size, color=color)

        # 1 · One bit
        s = "ask"; self.title(1, "One bit")
        a = T("int8: 4× smaller. Now the hardest cut: one bit per number.", 30, INK).shift(UP * 2.3)
        self.go(s, 0, FadeIn(a))
        vals = [0.31, -0.12, 0.05, -0.4, 0.2, -0.01, 0.9, -0.3]
        vr = VGroup(*[node(f"{v:.2f}", INK, w=0.95, h=0.6, size=22) for v in vals]).arrange(RIGHT, buff=0.1).shift(UP * 0.9)
        br = self.bitrow([1 if v > 0 else 0 for v in vals]).next_to(vr, DOWN, buff=0.8)
        for b, v in zip(br, vr): b.set_x(v.get_x())
        ars = VGroup(*[Arrow(v.get_bottom(), b.get_top(), buff=0.06, color=DIM, stroke_width=2, max_tip_length_to_length_ratio=0.2) for v, b in zip(vr, br)])
        rl = T("above zero: 1; all others: 0", 26, BLUE).next_to(br, DOWN, buff=0.3)
        self.go(s, 1, FadeIn(vr), Create(ars), FadeIn(br), FadeIn(rl), rt=1.0)
        c = T("768 numbers become 96 bytes: 32× smaller. The sign keeps each direction.", 26, GREEN).to_edge(DOWN, buff=0.5)
        self.go(s, 2, FadeIn(c))
        self.close(s)

        # 2 · Hamming distance
        s = "hamming"; self.title(2, "Hamming distance")
        a = [1, 0, 1, 1, 0, 1, 0, 0]; b = [1, 1, 1, 0, 0, 1, 1, 0]
        diff = [i for i in range(8) if a[i] != b[i]]
        ra = self.bitrow(a).shift(UP * 1.4); rb = self.bitrow(b).next_to(ra, DOWN, buff=0.25)
        self.go(s, 0, FadeIn(ra), FadeIn(rb), rt=0.6, tail=1.0)
        hs = VGroup(*[SurroundingRectangle(VGroup(ra[i], rb[i]), color=RED, buff=0.06) for i in diff])
        hl = T("3 bits differ: the Hamming distance", 28, RED).next_to(rb, DOWN, buff=0.4)
        self.play(Create(hs), FadeIn(hl), run_time=1.0)
        op = T("a CPU: an XOR, then a bit count", 28, GOLD).shift(DOWN * 1.4)
        qd = T("Qdrant: up to 40× faster than the original vectors", 24, VIOLET).next_to(op, DOWN, buff=0.25)
        self.go(s, 1, FadeIn(op), FadeIn(qd))
        self.close(s)

        # 3 · The break
        s = "break"; self.title(3, "The break")
        nl = NumberLine(x_range=[0, 1, 0.1], length=10.0, color=DIM, include_numbers=True, font_size=22, decimal_number_config={"num_decimal_places": 1, "color": DIM}).shift(DOWN * 0.2)
        bar = Rectangle(width=nl.n2p(0.422)[0] - nl.n2p(0)[0], height=0.6, stroke_width=0, fill_color=RED, fill_opacity=0.8).move_to(nl.n2p(0), aligned_edge=LEFT).shift(UP * 0.5)
        bl = T("binary index: recall@10 = 0.422", 28, RED).next_to(bar, UP, buff=0.25).align_to(bar, LEFT)
        self.go(s, 0, Create(nl), GrowFromEdge(bar, LEFT), FadeIn(bl), rt=0.9)
        g = T("more than half of the true top ten is gone", 28, RED).shift(DOWN * 1.4)
        self.go(s, 1, FadeIn(g))
        o = M(r"0.9 \rightarrow 1 \qquad 0.01 \rightarrow 1", 40, GOLD).shift(DOWN * 2.4)
        self.go(s, 2, Write(o))
        self.close(s)

        # 4 · A first filter
        s = "wish"; self.title(4, "A first filter")
        a = VGroup(T("a poor final judge", 32, RED), T("a good first filter", 32, GREEN)).arrange(RIGHT, buff=1.2).shift(UP * 1.4)
        self.go(s, 0, FadeIn(a))
        bx = VGroup(node("the bits find the candidates", BLUE, w=4.2, size=26), node("the full vectors pick the winners", GREEN, w=4.2, size=26)).arrange(RIGHT, buff=1.0).shift(DOWN * 0.6)
        self.go(s, 1, FadeIn(bx), Create(arrow(bx[0], bx[1])))
        self.close(s)

        # 5 · The parts store
        s = "store"; self.title(5, "The parts store")
        th = VGroup(*[Square(0.35, color=BLUE, fill_opacity=0.25) for _ in range(24)]).arrange_in_grid(4, 6, buff=0.08).shift(LEFT * 4.0 + UP * 0.8)
        tl = T("front desk: thumbnails", 24, BLUE).next_to(th, UP, buff=0.2)
        bk = card(["<b>back room</b>", "exact measurements"], GOLD, 24).shift(RIGHT * 3.8 + UP * 0.8)
        self.go(s, 0, FadeIn(th), FadeIn(tl), FadeIn(bk))
        pick = [1, 4, 8, 13, 17, 22]
        hl = VGroup(*[SurroundingRectangle(th[i], color=GOLD, buff=0.03) for i in pick])
        cl = T("30 likely parts, checked in the back", 24, GOLD).move_to([0, 0.8, 0])
        self.go(s, 1, Create(hl), FadeIn(cl))
        mp = T("thumbnails = small codes in RAM    back room = full vectors on disk    second look = the rescore", 22, VIOLET).shift(DOWN * 1.4)
        self.go(s, 2, FadeIn(mp))
        br = T("It breaks: a clerk sees a bad thumbnail; a quantized vector gives no sign of what it lost.", 22, RED).to_edge(DOWN, buff=0.45)
        self.go(s, 3, FadeIn(br))
        self.close(s)

        # 6 · Three steps
        s = "steps"; self.title(6, "Three steps")
        def fun(n, x, c, lab):
            d = VGroup(*[Dot(radius=0.06, color=c) for _ in range(n)]).arrange_in_grid(cols=6 if n > 6 else n, buff=0.1).move_to([x, 0.6, 0])
            return d, T(lab, 22, c).next_to(d, DOWN, buff=0.3).set_y(-0.9)
        d1, t1 = fun(36, -4.4, BLUE, "1  search the bits: 3 × k candidates")
        ov = T("oversampling", 24, GOLD).next_to(t1, DOWN, buff=0.15)
        self.go(s, 0, FadeIn(d1), FadeIn(t1), FadeIn(ov))
        d2, t2 = fun(12, 0.0, VIOLET, "2  read their full float32 vectors")
        self.go(s, 1, FadeIn(d2), FadeIn(t2), Create(Arrow([-2.6, 0.6, 0], [-1.0, 0.6, 0], color=DIM, buff=0)))
        d3, t3 = fun(4, 4.2, GREEN, "3  rank again, keep the top k")
        self.go(s, 2, FadeIn(d3), FadeIn(t3), Create(Arrow([1.2, 0.6, 0], [3.4, 0.6, 0], color=DIM, buff=0)))
        self.close(s)

        # 7 · The result
        s = "result"; self.title(7, "The result")
        nl = NumberLine(x_range=[0, 1, 0.1], length=10.0, color=DIM, include_numbers=True, font_size=22, decimal_number_config={"num_decimal_places": 1, "color": DIM}).shift(UP * 0.0)
        def hb(v, c, y):
            return Rectangle(width=nl.n2p(v)[0] - nl.n2p(0)[0], height=0.45, stroke_width=0, fill_color=c, fill_opacity=0.85).move_to(nl.n2p(0), aligned_edge=LEFT).shift(UP * y)
        b1 = hb(0.422, RED, 1.6); b2 = hb(0.881, GREEN, 0.9)
        l1 = T("bits only: 0.422", 22, RED).next_to(b1, RIGHT, buff=0.2); l2 = T("with a rescore: 0.881", 22, GREEN).next_to(b2, RIGHT, buff=0.2)
        self.go(s, 0, Create(nl), FadeIn(b1), FadeIn(l1), GrowFromEdge(b2, LEFT), FadeIn(l2), rt=1.0)
        hf = T("Hugging Face, real data: about 92.5% of retrieval performance without, about 96% with", 22, VIOLET).shift(DOWN * 1.4)
        self.go(s, 1, FadeIn(hf))
        pg = T("pgvector did the same work with <tt>binary_quantize</tt> and a subquery", 22, BLUE).next_to(hf, DOWN, buff=0.3)
        self.go(s, 2, FadeIn(pg))
        self.close(s)

        # 8 · Keep the full vectors
        s = "guard"; self.title(8, "Keep the full vectors")
        a = T("small codes find, full vectors rank: keep them, on disk when RAM is short", 26, GREEN).shift(UP * 2.3)
        self.go(s, 0, FadeIn(a))
        sc = 3.0 / 100
        def vb(lo, hi, c):
            return VGroup(Rectangle(width=1.4, height=lo * sc, stroke_width=0, fill_color=c, fill_opacity=0.85), Rectangle(width=1.4, height=(hi - lo) * sc, stroke_width=0, fill_color=c, fill_opacity=0.4)).arrange(UP, buff=0)
        b1 = vb(76, 77, GREEN); b2 = vb(53, 55, RED)
        VGroup(b1, b2).arrange(RIGHT, buff=1.4, aligned_edge=DOWN).shift(DOWN * 0.8)
        l1 = T("3,072 numbers: 76 to 77%", 24, GREEN).next_to(b1, UP, buff=0.15)
        q = T("Qdrant test, no rescore: the share of the exact top results kept", 24, DIM).next_to(VGroup(b1, b2), DOWN, buff=0.3)
        self.go(s, 1, GrowFromEdge(b1, DOWN), FadeIn(l1), FadeIn(q))
        l2 = T("512 numbers: 53 to 55%", 24, RED).next_to(b2, UP, buff=0.15)
        self.go(s, 2, GrowFromEdge(b2, DOWN), FadeIn(l2))
        self.close(s)

        # 9 · The moral
        s = "moral"; self.title(9, "The moral")
        a = T("A billion tickets: bits alone lose more than half the top ten; a rescore gets most of it back.", 26, GOLD).shift(UP * 1.4)
        self.go(s, 0, FadeIn(a))
        b = T("Keep the full vectors. Measure recall@10 before you ship.", 32, GREEN).shift(DOWN * 0.1)
        nx = T("Next: Codes that learn, fewer numbers, and the order to choose", 26, DIM).to_edge(DOWN, buff=0.6)
        self.go(s, 1, FadeIn(b), FadeIn(nx))
        self.close(s)
        self.until(TL["duration"])
