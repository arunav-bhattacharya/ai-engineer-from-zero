"""3Blue1Brown-style twin of "Search is a sort: read the sign" (w05d5-sign), Manim CE with LaTeX.
Each scene waits for its narration lines by their start times in the timeline, and is padded to its exact length.
render: TIMELINE=.../w05d5-sign.timeline.json manim -r 2560,1440 --fps 30 w05d5-sign.manim.py Sign"""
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


class Sign(Scene):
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
        q = T("“When does automatic payment happen?”", 36, GOLD).shift(UP * 1.8)
        db = node("Postgres", VIOLET, w=2.6, h=0.9).shift(LEFT * 2.5 + DOWN * 0.4)
        self.go(s, 0, Write(q), FadeIn(db))
        num = MathTex("0.18", font_size=72, color=INK).shift(RIGHT * 2.0 + DOWN * 0.4)
        a1 = arrow(db, num)
        lab = T("best chunk", 26, DIM).next_to(num, DOWN, buff=0.2)
        self.go(s, 1, GrowArrow(a1), Write(num), FadeIn(lab))
        gb = T("good, or bad?", 40, INK).to_edge(DOWN, buff=1.3)
        self.go(s, 2, Write(gb))
        np_ = T("start from the numpy code", 28, GREEN).next_to(gb, DOWN, buff=0.3)
        self.go(s, 3, FadeIn(np_))
        self.close(s)

        # 2 · Search is a sort
        s = "sort"; self.title(2, "Search is a sort")
        big = T("<b>Search is a sort.</b>", 48, INK).to_edge(UP, buff=1.2)
        self.go(s, 0, Write(big))
        steps = [("embed", BLUE), ("score", VIOLET), ("sort, top k", GOLD), ("drop weak", GREEN)]
        boxes = VGroup(*[node(t, c, w=2.2, h=0.85, size=28) for t, c in steps]).arrange(RIGHT, buff=1.1).shift(DOWN * 0.2)
        arrs = VGroup(*[arrow(boxes[i], boxes[i + 1]) for i in range(3)])
        self.go(s, 1, FadeIn(boxes[0]), FadeIn(boxes[1]), GrowArrow(arrs[0]))
        self.go(s, 2, GrowArrow(arrs[1]), FadeIn(boxes[2]))
        self.go(s, 3, GrowArrow(arrs[2]), FadeIn(boxes[3]))
        ten = T("the whole retriever: about 10 lines", 32, GREEN).next_to(boxes, DOWN, buff=0.9)
        self.go(s, 4, Write(ten))
        self.close(s)

        # 3 · Two hikers
        s = "compass"; self.title(3, "Two hikers")
        p = NumberPlane(x_range=[-1, 6, 1], y_range=[-1, 4, 1], x_length=7, y_length=5,
                        background_line_style={"stroke_color": DIM, "stroke_opacity": 0.3, "stroke_width": 1}, axis_config={"stroke_color": DIM, "stroke_opacity": 0.6}).shift(LEFT * 1.8 + DOWN * 0.3)
        hk = T("two hikers walk north-east", 32, INK).to_edge(UP, buff=1.0)
        self.go(s, 0, Create(p), Write(hk))
        short = Arrow(p.c2p(0, 0), p.c2p(0.8, 0.8), buff=0, color=GOLD, stroke_width=6, max_tip_length_to_length_ratio=0.3)
        long_ = Arrow(p.c2p(0, 0), p.c2p(3.6, 3.6), buff=0, color=BLUE, stroke_width=4, max_tip_length_to_length_ratio=0.08)
        ls = T("2 km", 26, GOLD).next_to(short.get_end(), RIGHT, buff=0.15)
        ll = T("10 km", 26, BLUE).next_to(long_.get_end(), RIGHT, buff=0.15)
        self.go(s, 1, GrowArrow(long_), GrowArrow(short), FadeIn(ls), FadeIn(ll))
        same = T("the same way", 30, GREEN).next_to(p, RIGHT, buff=0.3).shift(UP * 1.2)
        self.go(s, 2, FadeIn(same))
        m1 = T("length = distance walked", 28, BLUE).next_to(same, DOWN, buff=0.5).align_to(same, LEFT)
        m2 = T("direction = heading", 28, GOLD).next_to(m1, DOWN, buff=0.3).align_to(same, LEFT)
        self.go(s, 3, FadeIn(m1), FadeIn(m2))
        mean = T("the heading carries the meaning", 30, VIOLET).next_to(m2, DOWN, buff=0.5).align_to(same, LEFT)
        self.go(s, 4, Write(mean), m2.animate.set_color(VIOLET))
        self.close(s)

        # 4 · Name it
        s = "three"; self.title(4, "Name it")
        c = Circle(radius=1.6, color=DIM, stroke_width=2).shift(LEFT * 3.6 + DOWN * 0.3)
        o = c.get_center()
        vq = Arrow(o, o + 1.6 * np.array([np.cos(0.35), np.sin(0.35), 0]), buff=0, color=GOLD, stroke_width=5)
        va = Arrow(o, o + 1.6 * np.array([np.cos(1.05), np.sin(1.05), 0]), buff=0, color=BLUE, stroke_width=5)
        ang = Angle(Line(o, vq.get_end()), Line(o, va.get_end()), radius=0.55, color=INK)
        th = MathTex(r"\theta", font_size=34).move_to(o + 0.85 * np.array([np.cos(0.7), np.sin(0.7), 0]))
        f1 = MathTex(r"\cos\theta = \frac{q \cdot a}{|q|\,|a|}", font_size=40, color=INK).shift(RIGHT * 2.2 + UP * 1.6)
        self.go(s, 0, Create(c), GrowArrow(vq), GrowArrow(va), Create(ang), FadeIn(th), Write(f1), rt=1.0)
        f2 = MathTex(r"q \cdot a = \textstyle\sum_i q_i\, a_i", font_size=40, color=GOLD).next_to(f1, DOWN, buff=0.45)
        self.go(s, 1, Write(f2))
        f3 = MathTex(r"|q| = |a| = 1 \;\Rightarrow\; q \cdot a = \cos\theta", font_size=40, color=GREEN).next_to(f2, DOWN, buff=0.45)
        self.go(s, 2, Write(f3))
        gap = DashedLine(vq.get_end(), va.get_end(), color=VIOLET)
        f4 = MathTex(r"|q - a|^2 = 2 - 2\cos\theta", font_size=40, color=VIOLET).next_to(f3, DOWN, buff=0.45)
        self.go(s, 3, Create(gap), Write(f4))
        one = T("length 1: one ranking for all three", 30, GREEN).to_edge(DOWN, buff=0.6)
        self.go(s, 4, FadeIn(one))
        vb = Arrow(o, o + 3.4 * np.array([np.cos(-0.45), np.sin(-0.45), 0]), buff=0, color=RED, stroke_width=5)
        bl = T("B: long", 26, RED).next_to(vb.get_end(), DOWN, buff=0.1)
        raw = T("raw vectors: length wins · normalize first", 30, RED).move_to(one)
        self.go(s, 5, FadeOut(one), rt=0.4)   # out first: raw takes the same place, and a cross-fade stacks the two lines
        self.play(GrowArrow(vb), FadeIn(bl), FadeIn(raw), run_time=0.8)
        self.close(s)

        # 5 · Make a guess  and  6 · The bug
        def grid():
            hdr = VGroup(T("chunk", 28, DIM), T("similarity", 28, GREEN), T("distance", 28, GOLD))
            rows = [VGroup(T(r[0], 30), MathTex(r[1], font_size=36), MathTex(r[2], font_size=36)) for r in (("A", "0.96", "0.04"), ("B", "0.80", "0.20"), ("C", "0.36", "0.64"))]
            g = VGroup(hdr, *rows)
            for r in g:
                for j, m in enumerate(r):
                    m.move_to([-3.0 + j * 2.6, 0, 0])
            for i, r in enumerate(g):
                r.shift(UP * (1.3 - i * 0.8))
            return g
        s = "guess"; self.title(5, "Make a guess")
        g = grid()
        self.go(s, 0, FadeIn(g[0][0]), *[FadeIn(r[0]) for r in g[1:]])
        self.go(s, 1, FadeIn(g[0][1]), *[Write(r[1]) for r in g[1:]])
        self.go(s, 2, FadeIn(g[0][2]), *[Write(r[2]) for r in g[1:]])
        rule = T("keep each chunk above 0.5 · on the distance column", 32, INK).to_edge(DOWN, buff=1.4)
        self.go(s, 3, Write(rule), g[0][2].animate.scale(1.15))
        pz = T("Which chunks survive? Pause and guess.", 30, GOLD).next_to(rule, DOWN, buff=0.35)
        self.go(s, 4, FadeIn(pz))
        self.close(s)

        s = "bug"; self.title(6, "The bug")
        g = grid(); self.add(g)
        c_row = SurroundingRectangle(g[3], color=RED, buff=0.15)
        only = T("only C: the worst chunk", 34, RED).to_edge(DOWN, buff=1.2)
        self.go(s, 0, Create(c_row), FadeIn(only))
        sim = VGroup(SurroundingRectangle(g[1][1], color=GREEN, buff=0.1), SurroundingRectangle(g[2][1], color=GREEN, buff=0.1))
        x3 = Cross(g[3][1], stroke_color=RED, stroke_width=4, scale_factor=0.6)
        self.go(s, 1, FadeOut(c_row), FadeOut(only), Create(sim), Create(x3), g[1][0].animate.set_color(GREEN), g[2][0].animate.set_color(GREEN))
        dist = SurroundingRectangle(g[3][2], color=RED, buff=0.1)
        x12 = VGroup(Cross(g[1][2], stroke_color=RED, stroke_width=4, scale_factor=0.6), Cross(g[2][2], stroke_color=RED, stroke_width=4, scale_factor=0.6))
        self.go(s, 2, Create(dist), Create(x12))
        quiet = T("nothing fails · the answers just get worse", 32, INK).to_edge(DOWN, buff=1.0)
        self.go(s, 3, Write(quiet))
        self.close(s)

        # 7 · Read the sign
        s = "guard"; self.title(7, "Read the sign")
        head = T("<b>Read the sign before you sort.</b>", 44, INK).to_edge(UP, buff=1.1)
        self.go(s, 0, Write(head))
        left = VGroup(node("distance", GOLD, w=3.0), MathTex(r"\downarrow\ \text{lower is better}", font_size=36, color=GOLD)).arrange(DOWN, buff=0.35).shift(LEFT * 3.2 + DOWN * 0.1)
        right = VGroup(node("similarity", GREEN, w=3.0), MathTex(r"\uparrow\ \text{higher is better}", font_size=36, color=GREEN)).arrange(DOWN, buff=0.35).shift(RIGHT * 3.2 + DOWN * 0.1)
        dbl = T("databases", 26, DIM).next_to(left, UP, buff=0.3)
        npl = T("your numpy code", 26, DIM).next_to(right, UP, buff=0.3)
        self.go(s, 1, FadeIn(left), FadeIn(dbl))
        self.go(s, 2, FadeIn(right), FadeIn(npl))
        conv = MathTex(r"\text{similarity} = 1 - \text{distance}", font_size=40, color=VIOLET).shift(DOWN * 1.9)
        one = T("name each column · convert in one place", 28, VIOLET).next_to(conv, DOWN, buff=0.3)
        self.go(s, 3, Write(conv), FadeIn(one))
        orc = T("Oracle COSINE: check it on two known vectors", 28, GOLD).move_to(one)
        self.go(s, 4, FadeOut(one), rt=0.4)   # out first: orc takes the same place
        self.play(FadeIn(orc), run_time=0.6)
        self.go(s, 5, Indicate(orc, color=GOLD))
        self.close(s)

        # 8 · The moral
        s = "moral"; self.title(8, "The moral")
        n18 = MathTex("0.18", font_size=72, color=INK).shift(UP * 1.4)
        qq = T("good, or bad?", 32, DIM).next_to(n18, DOWN, buff=0.25)
        self.go(s, 0, Write(n18), FadeIn(qq))
        ans = MathTex(r"\text{distance } 0.18 \;\Rightarrow\; \text{similarity } 0.82", font_size=44, color=GREEN).next_to(qq, DOWN, buff=0.5)
        close_ = T("close", 32, GREEN).next_to(ans, DOWN, buff=0.25)
        self.go(s, 1, FadeOut(qq), Write(ans), FadeIn(close_))
        rules = T("similarity: higher is better    distance: lower is better", 30, INK).next_to(close_, DOWN, buff=0.6)
        self.go(s, 2, FadeIn(rules))
        last = T("<b>Read the sign before you sort.</b>", 40, GOLD).to_edge(DOWN, buff=0.7)
        self.go(s, 3, Write(last))
        self.close(s)
