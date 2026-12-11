"""3Blue1Brown-style twin of "Why a filtered top 10 returns 4 rows" (w05d4-filter), Manim CE with LaTeX.
Each scene waits for its narration lines by their start times in the timeline, and is padded to its exact length.
render: TIMELINE=.../w05d4-filter.timeline.json manim -r 2560,1440 --fps 30 w05d4-filter.manim.py FilteredTopTen"""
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


class FilteredTopTen(Scene):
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
        # 1 · A filter
        s = "ask"; self.title(1, "A filter")
        q = card(["<tt>SELECT id, content FROM chunks</tt>", "<tt>WHERE product = 'AutoPay'</tt>", "<tt>ORDER BY embedding &lt;=&gt; :q LIMIT 10;</tt>"], DIM, 28).shift(UP * 1.3)
        self.go(s, 0, FadeIn(q))
        row = VGroup(*[Dot(radius=0.14, color=GOLD if i == 3 else DIM) for i in range(10)]).arrange(RIGHT, buff=0.3).shift(DOWN * 1.0)
        rl = T("one chunk in ten is AutoPay", 26, GOLD).next_to(row, DOWN, buff=0.3)
        self.go(s, 1, FadeIn(row), FadeIn(rl))
        self.close(s)

        # 2 · About four rows
        s = "four"; self.title(2, "About four rows")
        big = VGroup(T("asked for 10", 30, DIM), T("got about 4", 40, RED)).arrange(RIGHT, buff=0.8).shift(UP * 2.3)
        nf = T("nothing failed, so nobody notices", 24, DIM).next_to(big, DOWN, buff=0.2)
        self.go(s, 0, FadeIn(big), FadeIn(nf))
        bx, ar = chain(["index scan", "WHERE filter", "rows"], [BLUE, GOLD, GREEN], w=2.4, buff=0.8, size=26)
        VGroup(bx, ar).shift(UP * 0.6)
        self.go(s, 1, FadeIn(bx), FadeIn(ar))
        grid = VGroup(*[Dot(radius=0.11, color=GOLD if i in (3, 14, 25, 36) else BLUE) for i in range(40)]).arrange_in_grid(4, 10, buff=0.28).shift(DOWN * 1.3)
        gl = T("ef_search: about 40 candidates", 24, BLUE).next_to(grid, LEFT, buff=0.5)
        self.go(s, 2, FadeIn(grid), FadeIn(gl), rt=0.6, tail=0.8)
        self.play(*[grid[i].animate.set_opacity(0.12) for i in range(40) if i not in (3, 14, 25, 36)], run_time=0.8)
        m = MathTex(r"40 \times 10\% \approx 4", font_size=40, color=RED).next_to(grid, RIGHT, buff=0.6)
        self.go(s, 3, Write(m))
        self.close(s)

        # 3 · The fishing net
        s = "net"; self.title(3, "The fishing net")
        net = Arc(radius=3.0, start_angle=PI + 0.56, angle=PI - 1.12, color=DIM, stroke_width=4, arc_center=LEFT * 3.2 + UP * 2.6)
        fish = VGroup(*[Ellipse(width=0.32, height=0.14, color=GOLD if i % 10 == 3 else BLUE, fill_opacity=0.8) for i in range(40)]).arrange_in_grid(5, 8, buff=0.06).move_to(LEFT * 3.2 + UP * 0.5)
        nl = T("the net holds 40; one fish in ten is a salmon", 24, INK).next_to(fish, DOWN, buff=0.75)
        self.go(s, 0, Create(net), FadeIn(fish), FadeIn(nl))
        land = T("one haul: about 4 salmon", 28, GOLD).next_to(nl, DOWN, buff=0.3)
        self.go(s, 1, *[fish[i].animate.set_opacity(0.08) for i in range(40) if i % 10 != 3], FadeIn(land))
        mp = VGroup(T("net = ef_search", 26, VIOLET), T("one haul = one index scan", 26, VIOLET), T("salmon = rows that pass the filter", 26, VIOLET)).arrange(DOWN, aligned_edge=LEFT, buff=0.2).shift(RIGHT * 3.2 + UP * 0.8)
        self.go(s, 2, FadeIn(mp))
        br = T("It breaks: a fisher sees a short catch; your code gets 4 rows and no warning.", 26, RED).to_edge(DOWN, buff=0.4)
        self.go(s, 3, FadeIn(br))
        self.close(s)

        # 4 · The demo
        s = "demo"; self.title(4, "The demo")
        base = Line(LEFT * 4.5, RIGHT * 0.5, color=DIM).shift(DOWN * 1.2)
        sc = 0.3
        ib = Rectangle(width=1.2, height=8 * sc, stroke_width=0, fill_color=BLUE, fill_opacity=0.25).move_to(base.get_start() + RIGHT * 1.4, aligned_edge=DOWN)
        ilo = Rectangle(width=1.2, height=2 * sc, stroke_width=0, fill_color=BLUE, fill_opacity=0.9).move_to(ib, aligned_edge=DOWN)
        eb = Rectangle(width=1.2, height=10 * sc, stroke_width=0, fill_color=GREEN, fill_opacity=0.9).move_to(base.get_start() + RIGHT * 3.6, aligned_edge=DOWN)
        il = VGroup(T("with the index:", 24, BLUE), T("2 to 8 rows", 24, BLUE)).arrange(DOWN, buff=0.1).next_to(ib, DOWN, buff=0.2)
        el = VGroup(T("exact:", 24, GREEN), T("10 rows", 24, GREEN)).arrange(DOWN, buff=0.1).next_to(eb, DOWN, buff=0.2)
        tp = T("our test Postgres", 24, DIM).next_to(VGroup(ib, eb), UP, buff=0.3)
        self.go(s, 0, Create(base), FadeIn(ib), GrowFromEdge(ilo, DOWN), FadeIn(il), FadeIn(tp), rt=0.8)
        rv = T("random vectors: the first count moves on every run", 24, DIM).move_to([3.6, 1.4, 0])
        self.go(s, 1, GrowFromEdge(eb, DOWN), FadeIn(el), FadeIn(rv))
        lo = T("fewer results, and the good ones can be lost", 28, RED).move_to([3.6, 0.3, 0])
        self.go(s, 2, FadeIn(lo))
        ck = node("check the row count of every filtered search", GOLD, h=0.8, size=26).to_edge(DOWN, buff=0.4)
        self.go(s, 3, FadeIn(ck))
        self.close(s)

        # 5 · Keep scanning
        s = "fixes"; self.title(5, "Keep scanning")
        a = T("pgvector README: four fixes. 1: iterative scans, 0.8.0 and later", 28, BLUE).shift(UP * 2.3)
        self.go(s, 0, FadeIn(a))
        code = card(["<tt>SET hnsw.iterative_scan = strict_order;</tt>", "<tt>-- or relaxed_order</tt>"], DIM, 26).shift(UP * 0.8)
        cl = T("scan on until enough rows pass: up to 20,000 rows by default", 24, GOLD).next_to(code, DOWN, buff=0.3)
        self.go(s, 1, FadeIn(code), FadeIn(cl))
        hauls = VGroup(*[T(t, 28, c) for t, c in [("haul again", BLUE), ("and again", BLUE), ("until 10 salmon are on deck", GREEN)]]).arrange(RIGHT, buff=0.6).shift(DOWN * 1.7)
        self.go(s, 2, LaggedStart(*[FadeIn(h) for h in hauls], lag_ratio=0.5), rt=1.2)
        self.close(s)

        # 6 · Narrow first
        s = "narrow"; self.title(6, "Narrow the search first")
        p = card(["<b>2: a partial index</b>, for a few common values", "<tt>CREATE INDEX ... WHERE product = 'AutoPay';</tt>"], GREEN, 26).shift(UP * 1.6)
        self.go(s, 0, FadeIn(p))
        q = card(["<b>3: partitions</b>, for many values", "one partition per tenant: one customer company"], BLUE, 26)
        self.go(s, 1, FadeIn(q))
        r = card(["<b>4: a B-tree on the filter column</b>", "few matching rows: Postgres searches them exactly"], VIOLET, 26).shift(DOWN * 1.8)
        self.go(s, 2, FadeIn(r))
        self.close(s)

        # 7 · The moral
        s = "moral"; self.title(7, "The moral")
        a = T("Top 10 returned 4: the filter ran after the scan.", 34, GOLD).shift(UP * 1.6)
        self.go(s, 0, FadeIn(a))
        bx = VGroup(node("keep scanning", BLUE, w=3.0), node("or narrow first", GREEN, w=3.0), node("check the row count", GOLD, w=3.0)).arrange(RIGHT, buff=0.5)
        self.go(s, 1, LaggedStart(*[FadeIn(b) for b in bx], lag_ratio=0.3), rt=1.0)
        nx = T("Next: The same search in Oracle 26ai", 26, DIM).to_edge(DOWN, buff=0.6)
        self.go(s, 2, FadeIn(nx))
        self.close(s)
        self.until(TL["duration"])
