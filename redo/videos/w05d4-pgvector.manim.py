"""3Blue1Brown-style twin of "From a numpy array to pgvector" (w05d4-pgvector), Manim CE with LaTeX.
Each scene waits for its narration lines by their start times in the timeline, and is padded to its exact length.
render: TIMELINE=.../w05d4-pgvector.timeline.json manim -r 2560,1440 --fps 30 w05d4-pgvector.manim.py Pgvector"""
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


class Pgvector(Scene):
    def until(self, t):
        dt = t - self.renderer.time
        if dt > 1e-3:
            self.wait(dt)

    def line(self, sid, k):
        return SC[sid]["lines"][k]["start"]

    def go(self, sid, k, *anims, rt=0.8):
        # Late-lines rule: everything is drawn by the scene end minus 2.0 s (latelines needs 1.6 s; frame rounding takes the rest). A draw due later starts early enough,
        # and runs no longer than the room left (at least 0.3 s).
        last = SC[sid]["end"] - 2.0
        self.until(min(self.line(sid, k), last - rt))
        if anims:
            self.play(*anims, run_time=max(0.3, min(rt, last - self.renderer.time)))

    def close(self, sid):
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
        # 1 · The question
        s = "ask"; self.title(1, "The question")
        pages = VGroup(*[page(BLUE, f"chunk {i + 1}", w=1.1, h=1.4, size=22) for i in range(3)]).arrange(RIGHT, buff=0.35).shift(LEFT * 3.6 + UP * 0.4)
        vecs = MathTex(r"\begin{bmatrix} 0.12 & -0.40 & \cdots & 0.07 \end{bmatrix}", font_size=34, color=VIOLET).shift(RIGHT * 2.6 + UP * 0.6)
        a1 = Arrow(pages.get_right(), vecs.get_left(), buff=0.25, stroke_width=4, color=INK, max_tip_length_to_length_ratio=0.1)
        n768 = T("768 numbers per chunk", 28, VIOLET).next_to(vecs, DOWN, buff=0.3)
        self.go(s, 0, FadeIn(pages, shift=RIGHT * 0.2), GrowArrow(a1), Write(vecs), FadeIn(n768))
        ask = T("“Which vector database do we buy?”", 40, GOLD).to_edge(DOWN, buff=1.5)
        shop = VGroup(*[node(f"Vendor {c}", GOLD, w=2.0, h=0.75, size=26) for c in "ABC"]).arrange(RIGHT, buff=0.4).next_to(ask, DOWN, buff=0.35)
        self.go(s, 1, Write(ask), LaggedStart(*[FadeIn(b, shift=UP * 0.2) for b in shop], lag_ratio=0.25), rt=1.2)
        have = T("Before you go shopping: what do you have already?", 32, INK).move_to(ask)
        self.go(s, 2, FadeOut(ask), shop.animate.set_opacity(0.25), FadeIn(have))
        py = node("Python + numpy", GREEN, w=3.2, h=0.85, size=30).next_to(n768, DOWN, buff=0.5)
        self.go(s, 3, FadeIn(py, scale=1.1))
        self.close(s)

        # 2 · One array
        s = "array"; self.title(2, "One array")
        M = Matrix([[r"\text{---}\;\vec{c}_1\;\text{---}"], [r"\text{---}\;\vec{c}_2\;\text{---}"], [r"\text{---}\;\vec{c}_3\;\text{---}"]], element_to_mobject_config={"color": BLUE})
        M.shift(LEFT * 3.2)
        rowlab = T("one row per chunk", 28, BLUE).next_to(M, DOWN, buff=0.4)
        self.go(s, 0, Write(M), FadeIn(rowlab))
        q = MathTex(r"\vec{q}", font_size=56, color=GOLD).next_to(M, RIGHT, buff=0.4)
        eq = MathTex("=", font_size=56, color=INK).next_to(q, RIGHT, buff=0.4)
        qlab = T("the question", 28, GOLD).move_to([q.get_x(), M.get_top()[1] + 0.35, 0])
        self.go(s, 1, Write(q), FadeIn(qlab), Write(eq))
        V = Matrix([["0.82"], ["0.31"], ["0.47"]], element_to_mobject_config={"color": INK}).next_to(eq, RIGHT, buff=0.4)
        slab = T("one score per row", 28, INK).next_to(V, DOWN, buff=0.4)
        self.go(s, 2, Write(V), FadeIn(slab), rt=1.2)
        r0 = V.get_rows()[0]
        box = SurroundingRectangle(r0, color=GREEN, buff=0.12)
        win = T("chunk 1 wins", 30, GREEN).next_to(V, RIGHT, buff=0.5).align_to(r0, UP)
        self.go(s, 3, Create(box), r0.animate.set_color(GREEN), M.get_rows()[0].animate.set_color(GREEN), FadeIn(win))
        ticks = VGroup(*[MathTex(r"\checkmark", color=GREEN, font_size=40).next_to(r, LEFT, buff=0.35).shift(LEFT * 0.4) for r in M.get_rows()])
        ticks.next_to(M, LEFT, buff=0.3)
        miss = T("every row got a score · nothing missed", 30, GREEN).to_edge(DOWN, buff=1.0)
        self.go(s, 4, LaggedStart(*[FadeIn(t) for t in ticks], lag_ratio=0.2), FadeIn(miss), rt=1.0)
        name = T("<b>exact search</b>", 44, VIOLET).to_edge(UP, buff=1.2)
        self.go(s, 5, Write(name))
        self.close(s)

        # 3 · Make a guess
        s = "guess"; self.title(3, "Make a guess")
        grid = VGroup(*[Line(LEFT * 2.2, RIGHT * 2.2, stroke_width=2, color=BLUE, stroke_opacity=0.5).shift(DOWN * i * 0.16) for i in range(18)])
        frame = SurroundingRectangle(grid, color=BLUE, buff=0.18, stroke_width=3)
        arr = VGroup(frame, grid).shift(LEFT * 2.6 + UP * 0.7)
        who = T("Max Woolf: about 32,000 vectors in one array", 32, INK).to_edge(UP, buff=1.2)
        rows = T("32,254 rows", 28, BLUE).next_to(frame, LEFT, buff=0.25).rotate(PI / 2)
        cols = T("768 numbers each", 28, BLUE).next_to(frame, DOWN, buff=0.25)
        self.go(s, 0, Write(who), Create(frame), LaggedStart(*[Create(l) for l in grid], lag_ratio=0.04), FadeIn(rows), rt=1.2)
        lap = node("on a laptop", GOLD, w=2.6, h=0.8, size=28).next_to(frame, RIGHT, buff=1.6)
        self.go(s, 1, FadeIn(cols), FadeIn(lap, shift=LEFT * 0.2))
        how = T("How long does one search take?", 40, GOLD).to_edge(DOWN, buff=0.45)
        self.go(s, 2, Write(how))
        clock = Circle(radius=0.7, color=INK, stroke_width=4).next_to(lap, DOWN, buff=0.4)
        qm = T("?", 60, GOLD).move_to(clock)
        pz = T("pause and guess", 28, DIM).next_to(clock, RIGHT, buff=0.3)
        self.go(s, 3, Create(clock), FadeIn(qm), FadeIn(pz))
        sweep = Line(clock.get_center(), clock.get_top(), color=GOLD, stroke_width=4)
        self.add(sweep)
        left = SC[s]["end"] - 2.0 - self.renderer.time
        if left > 0.3:
            self.play(Rotate(sweep, -TAU, about_point=clock.get_center()), run_time=left, rate_func=linear)
        self.close(s)

        # 4 · The answer
        s = "reveal"; self.title(4, "The answer")
        ms = T("about <b>1 millisecond</b>", 56, GREEN).shift(UP * 1.6)
        self.go(s, 0, Write(ms))
        ax = Axes(x_range=[0, 11, 1], y_range=[0, 11, 1], x_length=5.2, y_length=2.6, tips=False,
                  axis_config={"stroke_color": DIM, "include_ticks": False}).shift(DOWN * 1.0 + LEFT * 1.8)
        xl = T("rows", 26, DIM).next_to(ax.x_axis, DOWN, buff=0.2)
        yl = T("time", 26, DIM).next_to(ax.y_axis, LEFT, buff=0.2)
        ln = ax.plot(lambda x: x, x_range=[0, 10.5], color=BLUE)
        d1, d10 = Dot(ax.c2p(1, 1), color=GREEN), Dot(ax.c2p(10, 10), color=GOLD)
        l1 = T("32,254 rows · about 1 ms", 24, GREEN).next_to(d1, RIGHT, buff=0.25)
        l10 = T("10 times the rows · about 10 times as long", 24, GOLD).next_to(d10, RIGHT, buff=0.25)
        self.go(s, 1, Create(ax), FadeIn(xl), FadeIn(yl), Create(ln), FadeIn(d1), FadeIn(l1), rt=1.0)
        self.play(FadeIn(d10), FadeIn(l10), run_time=0.6)
        point = T("Data not too large? You do not need a vector database.", 32, INK).to_edge(DOWN, buff=0.45)
        self.go(s, 2, Write(point))
        why = T("So why does anybody use one?", 36, GOLD).move_to(point)
        self.go(s, 3, FadeOut(point), FadeIn(why))
        self.close(s)

        # 5 · A month later
        s = "wish"; self.title(5, "A month later")
        core = node("numpy array", BLUE, w=2.6, h=0.9).shift(DOWN * 0.1)
        later = T("the bot, a month later", 30, DIM).to_edge(UP, buff=1.2)
        self.go(s, 0, FadeIn(core), FadeIn(later))
        needs = [
            (node("filter: only AutoPay, only this user", GOLD, w=5.0, h=0.75, size=26), "UL", 1),
            (node("one doc changes", GOLD, w=3.0, h=0.75, size=26), "UR", 2),
            (node("10 app copies read", GOLD, w=3.2, h=0.75, size=26), "DL", 2),
            (node("millions of rows · backups?", GOLD, w=4.4, h=0.75, size=26), "DR", 3),
        ]
        spots = {"UL": LEFT * 3.4 + UP * 1.5, "UR": RIGHT * 3.4 + UP * 1.5, "DL": LEFT * 3.4 + DOWN * 1.6, "DR": RIGHT * 3.4 + DOWN * 1.6}
        dirs = {"UL": UL, "UR": UR, "DL": DL, "DR": DR}
        links = []
        for k in (1, 2, 3):
            group = []
            for n, cn, when in needs:
                if when != k:
                    continue
                corner = dirs[cn]
                n.move_to(spots[cn])
                ln = Line(n[0].get_bottom() if corner[1] > 0 else n[0].get_top(), core[0].get_corner(corner), color=GOLD, stroke_width=3)
                links.append((n, ln))
                group += [FadeIn(n, shift=-corner * 0.15), Create(ln)]
            self.go(s, k, *group, rt=0.9)
        xs = VGroup(*[Cross(ln, stroke_color=RED, stroke_width=4, scale_factor=0.18).move_to(ln.get_center()) for _, ln in links])
        none = T("in memory · it multiplies · that is all", 30, RED).to_edge(DOWN, buff=0.95)
        self.go(s, 4, *[ln.animate.set_color(RED) for _, ln in links], FadeIn(xs), FadeIn(none))
        want = T("want: the vectors next to the rest of your data", 34, GREEN).to_edge(DOWN, buff=0.35)
        self.go(s, 5, FadeOut(later), Write(want))
        self.close(s)

        # 6 · Name it
        s = "pg"; self.title(6, "Name it")
        big = T("<b>pgvector</b>", 64, GREEN).to_edge(UP, buff=1.0)
        sub = T("an add-on for Postgres", 30, INK).next_to(big, DOWN, buff=0.2)
        self.go(s, 0, Write(big), FadeIn(sub))
        cells = VGroup(node("id", BLUE, w=1.2, h=0.7, size=26), node("product", BLUE, w=2.0, h=0.7, size=26),
                       node("embedding <tt>vector(768)</tt>", VIOLET, w=4.4, h=0.7, size=26)).arrange(RIGHT, buff=0.08).next_to(sub, DOWN, buff=0.45)
        rowl = T("each chunk is a normal row", 26, DIM).next_to(cells, DOWN, buff=0.18)
        self.go(s, 1, LaggedStart(*[FadeIn(c) for c in cells], lag_ratio=0.2), FadeIn(rowl), rt=1.0)
        jf = T("joins and filters work as usual", 28, GREEN).next_to(rowl, DOWN, buff=0.2)
        self.go(s, 2, FadeIn(jf))
        nl = NumberLine(x_range=[0, 1, 0.25], length=8, include_numbers=True, font_size=26, color=DIM).to_edge(DOWN, buff=1.2)
        near = T("smaller = closer", 26, GREEN).next_to(nl.n2p(0), UP, buff=0.35)
        ops = T("<tt><=></tt> cosine    <tt><-></tt> Euclidean    <tt><#></tt> negative inner product    <tt><+></tt> L1", 26, INK).next_to(nl, DOWN, buff=0.55)
        self.go(s, 3, FadeOut(jf), FadeOut(rowl), Create(nl), FadeIn(near), FadeIn(ops), rt=1.0)
        dd = Dot(nl.n2p(0.03), color=GREEN, radius=0.11)
        dl = T("distance 0.03 = 1 minus similarity 0.97", 28, GREEN).next_to(dd, UP, buff=0.35).shift(RIGHT * 2.2)
        self.go(s, 4, FadeOut(near), FadeIn(dd, scale=1.4), FadeIn(dl))
        flip = T("<tt><#></tt>: the dot product with its sign flipped", 28, GOLD).next_to(cells, DOWN, buff=0.35)
        rise = Arrow(nl.n2p(0.15), nl.n2p(0.85), buff=0, color=GOLD, stroke_width=4).next_to(nl, UP, buff=0.12)
        rl = T("index scans run in rising order", 24, GOLD).next_to(rise, UP, buff=0.1)
        self.go(s, 5, FadeOut(dl), rt=0.4)   # out first: rl takes the same place, and a cross-fade stacks the two lines
        self.play(FadeIn(flip), GrowArrow(rise), FadeIn(rl), run_time=0.8)
        self.close(s)

        # 7 · The limits
        s = "guard"; self.title(7, "The limits")
        lim = T("Now the limits.", 40, GOLD).to_edge(UP, buff=1.2)
        self.go(s, 0, Write(lim))
        u = 0.5  # one unit = 1,000 numbers
        b1, t1 = bar(16, u * 0.6, VIOLET, "vector column")
        b2, t2 = bar(2, u * 0.6, GOLD, "index")
        b3, t3 = bar(4, u * 0.6, GREEN, "halfvec index")
        for i, (b, t) in enumerate([(b1, t1), (b2, t2), (b3, t3)]):
            b.move_to([-1.6 + b.width / 2, 0.9 - i * 0.85, 0])
            t.next_to(b, LEFT, buff=0.3)
        n1 = T("up to 16,000 numbers", 26, VIOLET).next_to(b1, RIGHT, buff=0.25)
        n2 = T("up to 2,000", 26, GOLD).next_to(b2, RIGHT, buff=0.25)
        n3 = T("up to 4,000", 26, GREEN).next_to(b3, RIGHT, buff=0.25)
        self.go(s, 1, GrowFromEdge(b1, LEFT), FadeIn(t1), FadeIn(n1), rt=0.9)
        self.play(GrowFromEdge(b2, LEFT), FadeIn(t2), FadeIn(n2), run_time=0.8)
        self.go(s, 2, GrowFromEdge(b3, LEFT), FadeIn(t3), FadeIn(n3))
        ver = node("pgvector 0.8.7 or newer", GREEN, w=5.0, h=0.85, size=30).to_edge(DOWN, buff=1.5)
        self.go(s, 3, FadeIn(ver, scale=1.1))
        bug = T("older: a memory bug lets a database user run their own code on the server", 26, RED).next_to(ver, DOWN, buff=0.3)
        self.go(s, 4, Write(bug), rt=1.2)
        self.close(s)

        # 8 · The moral
        s = "moral"; self.title(8, "The moral")
        qq = T("So, which vector database do we buy?", 38, GOLD).to_edge(UP, buff=1.2)
        self.go(s, 0, Write(qq))
        r1 = VGroup(node("numpy array", BLUE, w=3.0, h=0.85), T("a small set · exact search", 30, INK)).arrange(RIGHT, buff=0.6).shift(UP * 0.4)
        self.go(s, 1, FadeIn(r1, shift=RIGHT * 0.2))
        r2 = VGroup(node("a database", VIOLET, w=3.0, h=0.85), T("filters · shared updates · scale", 30, INK)).arrange(RIGHT, buff=0.6).next_to(r1, DOWN, buff=0.5).align_to(r1, LEFT)
        self.go(s, 2, FadeIn(r2, shift=RIGHT * 0.2))
        own = T("often, the one that you already run", 34, GREEN).next_to(r2, DOWN, buff=0.7)
        self.go(s, 3, Write(own), r2[0][0].animate.set_stroke(GREEN), rt=1.0)
        self.close(s)
