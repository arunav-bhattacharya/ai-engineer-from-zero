"""3Blue1Brown-style twin of "Fusing two ranked lists by hand" (w06d1-fuse), Manim CE with LaTeX.
Each scene waits for its narration lines by their start times in the timeline, and is padded to its exact length.
The left half draws the idea; the right column shows the same short notes as the House 3D video, each on its line.
render: TIMELINE=.../w06d1-fuse.timeline.json manim -r 2560,1440 --fps 30 w06d1-fuse.manim.py FuseLists"""
import json, os
from manim import *

TL = json.load(open(os.environ["TIMELINE"]))
SC = {s["id"]: s for s in TL["scenes"]}
BG, INK, DIM = "#0f1013", "#ece6da", "#6b6f7a"
BLUE, GREEN, RED, GOLD, VIOLET = "#58c4dd", "#83c167", "#fc6255", "#f0c674", "#b294f0"
config.background_color = BG

TEX_ESC = {"\\": r"\textbackslash{}", "&": r"\&", "%": r"\%", "$": r"\$", "#": r"\#", "_": r"\_",
           "{": r"\{", "}": r"\}", "~": r"$\sim$", "^": r"\textasciicircum{}"}
TEX_SUB = [("<b>", r"\textbf{"), ("</b>", "}"), ("<i>", r"\emph{"), ("</i>", "}"), ("<tt>", r"\texttt{"), ("</tt>", "}"),
           ("“", "``"), ("”", "''"), ("’", "'"), ("→", r"$\rightarrow$"), ("×", r"$\times$"), ("·", r"$\cdot$"),
           ("≈", r"$\approx$"), ("…", r"\dots{}"), ("    ", r"\quad "), ("<", r"$<$"), (">", r"$>$"), ("|", r"$|$")]


def tex(s):
    s = "".join(TEX_ESC.get(c, c) for c in s)
    for a, b in TEX_SUB:
        s = s.replace(a, b)
    return s


def T(s, size=36, color=INK):
    return Tex(tex(s), font_size=size, color=color)


def node(label, color, w=2.3, h=0.9, size=28):
    box = RoundedRectangle(corner_radius=0.18, width=w, height=h, stroke_color=color, stroke_width=3, fill_color=color, fill_opacity=0.12)
    return VGroup(box, T(label, size)).arrange(ORIGIN)


def chain(labels, colors, w=2.6, buff=0.8):
    boxes = VGroup(*[node(t, c, w=w) for t, c in zip(labels, colors)]).arrange(RIGHT, buff=buff)
    arrows = VGroup(*[Arrow(boxes[i].get_right(), boxes[i + 1].get_left(), buff=0.06, stroke_width=3, color=DIM,
                            max_tip_length_to_length_ratio=0.3) for i in range(len(boxes) - 1)])
    return boxes, arrows


# The picture sits left of x = 0.4; the notes column starts at x = 0.9 (rows 0 to 8, top to bottom).
TONE = {"mint": GREEN, "violet": VIOLET, "sand": GOLD, "danger": RED, "plain": INK}
LX = -3.3


def fit(m, w):
    if m.width > w:
        m.scale_to_fit_width(w)
    return m


def arr(a, b, color=DIM, buff=0.1, sw=3):  # side to side when the boxes sit in a row, else top to bottom
    dx, dy = b.get_center() - a.get_center(), 0
    dy = (b.get_center() - a.get_center())[1]
    if abs(dx[0]) * 0.6 >= abs(dy):
        p, q = (a.get_right(), b.get_left()) if dx[0] > 0 else (a.get_left(), b.get_right())
    else:
        p, q = (a.get_bottom(), b.get_top()) if dy < 0 else (a.get_top(), b.get_bottom())
    return Arrow(p, q, buff=buff, stroke_width=sw, color=color, max_tip_length_to_length_ratio=0.25)


def bars(vals, labels, colors, h=3.0, w=0.8, gap=0.55, size=24, vmax=None, fmt="{}", vals_txt=None):
    vmax = vmax or max(vals)
    bs = VGroup(*[Rectangle(width=w, height=max(0.02, h * v / vmax), stroke_width=0, fill_color=c, fill_opacity=0.85) for v, c in zip(vals, colors)])
    bs.arrange(RIGHT, buff=gap, aligned_edge=DOWN)
    ls = VGroup(*[T(l, size, c).next_to(b, DOWN, buff=0.15) if l else VGroup() for l, b, c in zip(labels, bs, colors)])
    vt = vals_txt or [fmt.format(v) for v in vals]
    vs = VGroup(*[T(v, size, INK).next_to(b, UP, buff=0.1) if v else VGroup() for v, b in zip(vt, bs)])
    base = Line(bs.get_corner(DL) + LEFT * 0.2, bs.get_corner(DR) + RIGHT * 0.2, color=DIM, stroke_width=2)
    return VGroup(bs, ls, vs, base)


def table(rows, size=24, colors=None, cw=None, rh=0.5):
    """rows: lists of cell strings; row 0 is the header (dim)."""
    n = len(rows[0])
    cells = [[T(c, size, DIM if i == 0 else (colors[i] if colors else INK)) for c in r] for i, r in enumerate(rows)]
    cw = cw or [max(cells[i][j].width for i in range(len(rows))) + 0.45 for j in range(n)]
    g = VGroup()
    for i, r in enumerate(cells):
        x = 0
        for j, c in enumerate(r):
            c.move_to([x + cw[j] / 2, -i * rh, 0]); x += cw[j]
        g.add(VGroup(*r))
    rule = Line([0, -rh / 2, 0], [sum(cw), -rh / 2, 0], color=DIM, stroke_width=2)
    return VGroup(g, rule)


def page(label, color, w=1.5, h=1.9, lines=4, size=22):
    box = RoundedRectangle(corner_radius=0.1, width=w, height=h, stroke_color=color, stroke_width=3, fill_color=color, fill_opacity=0.1)
    ls = VGroup(*[Line(ORIGIN, RIGHT * w * (0.7 if k % 2 else 0.55), color=color, stroke_width=2, stroke_opacity=0.6) for k in range(lines)])
    ls.arrange(DOWN, buff=0.22, aligned_edge=LEFT).move_to(box).shift(DOWN * 0.1)
    g = VGroup(box, ls)
    if label:
        g.add(T(label, size, color).next_to(box, DOWN, buff=0.15))
    return g


def person(color, r=0.28, label=None, size=24):
    g = VGroup(Circle(r, color=color, fill_opacity=0.3), RoundedRectangle(corner_radius=0.2, width=r * 2.8, height=r * 2.4, color=color, fill_opacity=0.15)).arrange(DOWN, buff=0.08)
    if label:
        g.add(T(label, size, color).next_to(g, DOWN, buff=0.15))
    return g


def eq(s, size=44, color=INK):
    return MathTex(s, font_size=size, color=color)


class FuseLists(Scene):
    def until(self, t):
        dt = t - self.renderer.time
        if dt > 1e-3:
            self.wait(dt)

    def line(self, sid, k):
        return SC[sid]["lines"][k]["start"]

    def go(self, sid, k, *anims, rt=0.8):
        self.until(self.line(sid, k))
        if anims:
            self.play(*anims, run_time=rt)

    def mid(self, sid, k, frac, *anims, rt=0.5):  # an animation part way through line k
        ln = SC[sid]["lines"][k]
        self.until(ln["start"] + frac * (ln["end"] - ln["start"]))
        self.play(*anims, run_time=rt)

    def close(self, sid):
        self.until(SC[sid]["end"] - 0.55)
        if self.mobjects:
            self.play(*[FadeOut(m) for m in self.mobjects], run_time=0.45)
        self.until(SC[sid]["end"])

    def title(self, n, text):
        self.add(T(f"<b>{n}</b>    {text}", 28, DIM).to_corner(UL, buff=0.45))

    def at(self, sid, k, frac, rt):  # cue time of a fraction of line k, so that every cue ends 1.6 s before the scene ends
        ln = SC[sid]["lines"][k]
        return min(ln["start"] + frac * (ln["end"] - ln["start"]), SC[sid]["end"] - 1.6 - rt)

    def run(self, sid, cues, col=()):
        """cues: (line, fraction, [animations], run time); col: (row, text, tone, line, fraction) notes on the right."""
        items = [(k, f, a if isinstance(a, (list, tuple)) else [a], rt, None) for k, f, a, *r in cues for rt in [r[0] if r else 0.8]]
        for row, text, tone, k, f in col:
            c = TONE[tone]
            d = Square(0.13, stroke_width=0, fill_color=c, fill_opacity=0.9).move_to([1.0, 2.55 - 0.6 * row, 0])
            m = fit(T(text, 27, c if tone != "plain" else INK), 5.6).next_to(d, RIGHT, buff=0.22)
            items.append((k, f, [FadeIn(d, scale=0.5), FadeIn(m, shift=RIGHT * 0.15)], 0.45, (row, VGroup(d, m))))
        items.sort(key=lambda x: self.at(sid, x[0], x[1], x[3]))
        groups = []  # cues less than 0.35 s apart play together
        for it in items:
            t = self.at(sid, it[0], it[1], it[3])
            if groups and t - groups[-1][0] < 0.35:
                groups[-1][1].append(it)
            else:
                groups.append((t, [it]))
        rows, end = {}, SC[sid]["end"] - 1.6
        limit, plan = end, []
        for t, its in reversed(groups):  # backward pass: each group ends before the next one starts, the last by end
            rt = max(i[3] for i in its)
            t = min(t, limit - rt)
            plan.insert(0, (t, its, rt)); limit = t
        for n, (t, its, rt) in enumerate(plan):
            anims = []
            for k, f, a, _, rc in its:
                anims += a
                if rc:  # a note that takes a used row replaces the old note
                    if rc[0] in rows:
                        anims.append(FadeOut(rows[rc[0]]))
                    rows[rc[0]] = rc[1]
            self.until(t)
            nxt = plan[n + 1][0] if n + 1 < len(plan) else end
            self.play(*anims, run_time=max(0.2, min(rt, nxt - self.renderer.time)))
            if self.renderer.time > end + 0.05:
                print(f"LATECUE {sid} {self.renderer.time - end:+.2f}s")

    def construct(self):

        # 1 · Two ranked lists
        s = "lists"; self.title(1, "Two ranked lists")
        k = table([["keyword list", "BM25"], ["1. R03", "3.01"]], size=28).move_to([LX - 1.9, 1.3, 0])
        v = table([["vector list", ""], ["1. R01", ""], ["2. R02", ""], ["3. R03", ""], ["4. late fee", ""]], size=28).move_to([LX + 1.7, 0.6, 0])
        h1, h2 = SurroundingRectangle(k[0][1], color=GOLD, buff=0.08), SurroundingRectangle(v[0][3], color=GOLD, buff=0.08)
        mu = T("made-up vector ranks", 24, DIM).next_to(v, DOWN, buff=0.3)
        cues = [(0, .2, [FadeIn(k)]), (0, .7, [Create(h1)]), (1, .1, [FadeIn(v[0][0]), Create(v[1])]),
                (1, .25, [LaggedStart(*[FadeIn(r) for r in v[0][1:]], lag_ratio=0.3)], 1.2), (1, .55, [Create(h2)]), (1, .8, [FadeIn(mu)])]
        self.run(s, cues, col=[
            (0, "keyword list: one entry", "violet", 0, .45),
            (1, "R03, BM25 score 3.01", "mint", 0, .8),
            (3, "vector list, in order:", "plain", 1, .1),
            (4, "R01, R02, R03, late fee", "sand", 1, .45),
            (5, "vector ranks: made up", "plain", 1, .8),
        ])
        self.close(s)

        # 2 · Add the scores?
        s = "add"; self.title(2, "Add the scores?")
        cos = NumberLine(x_range=[-1, 1, 0.5], length=5.0, color=DIM, include_numbers=False).move_to([LX, 1.4, 0])
        cl = VGroup(T("-1", 24).next_to(cos.n2p(-1), DOWN), T("0", 24).next_to(cos.n2p(0), DOWN), T("1", 24).next_to(cos.n2p(1), DOWN))
        cn = T("cosine", 28, BLUE).next_to(cos, UP, buff=0.2)
        bm = NumberLine(x_range=[0, 4, 1], length=5.0, color=DIM).move_to([LX, -0.6, 0])
        bl = VGroup(T("0", 24).next_to(bm.n2p(0), DOWN), T("no fixed top", 24, GOLD).next_to(bm.n2p(4), DOWN))
        bn = T("BM25", 28, GOLD).next_to(bm, UP, buff=0.2)
        dot = VGroup(Dot(bm.n2p(3.01), color=GOLD, radius=0.1), T("3.01", 26, GOLD).next_to(bm.n2p(3.01), UP, buff=0.2))
        sm = eq(r"\text{BM25} + \cos \;\approx\; \text{BM25}", 42, RED).move_to([LX, -2.6, 0])
        cues = [(1, .1, [Create(cos), FadeIn(cl), FadeIn(cn)]), (1, .45, [Create(bm), FadeIn(bl), FadeIn(bn)]), (1, .8, [FadeIn(dot)]), (2, .2, [Write(sm)])]
        self.run(s, cues, col=[
            (0, "one list: add the scores?", "plain", 0, .4),
            (2, "cosine: -1 to 1", "plain", 1, .2),
            (3, "BM25: no fixed range", "sand", 1, .5),
            (4, "R03 got 3.01", "sand", 1, .85),
            (6, "add: BM25 decides it all", "danger", 2, .3),
            (7, "vectors barely count", "danger", 2, .7),
        ])
        self.close(s)

        # 3 · Two judges, two scales
        s = "judges"; self.title(3, "Two judges, two scales")
        j1, j2 = person(GOLD, label="judge 1: out of 10"), person(GREEN, label="judge 2: out of 100")
        VGroup(j1, j2).arrange(RIGHT, buff=1.4).move_to([LX, 1.6, 0])
        b = bars([1, 10], ["", ""], [GOLD, GREEN], h=2.0, w=0.9, gap=2.6, vals_txt=["", ""]).move_to([LX, -0.8, 0])
        pts = T("add the points: judge 2 decides", 26, RED).next_to(b, DOWN, buff=0.25)
        pl = VGroup(*[node(t, VIOLET, w=1.3, h=0.7, size=26) for t in ["1st", "2nd", "3rd"]]).arrange(RIGHT, buff=0.3).move_to([LX, -2.8, 0])
        cues = [(0, .1, [FadeIn(j1), FadeIn(j2)]), (0, .5, [Create(b[3]), GrowFromEdge(b[0][0], DOWN), GrowFromEdge(b[0][1], DOWN)]), (0, .8, [FadeIn(pts)]),
                (1, .1, [FadeIn(pl)])]
        self.run(s, cues, col=[
            (0, "two judges, two scales", "plain", 0, .2),
            (1, "add points: judge 2 decides", "danger", 0, .8),
            (3, "compare places, not points", "mint", 1, .15),
            (5, "a judge: one search", "violet", 1, .45),
            (6, "the points: raw scores", "violet", 1, .65),
            (7, "the places: the ranks", "violet", 1, .85),
        ])
        self.close(s)

        # 4 · Places, not points
        s = "rrf"; self.title(4, "Places, not points")
        f1 = eq(r"\text{share} = \frac{1}{60 + r}", 54, GREEN).move_to([LX, 1.4, 0])
        r1 = T("rank r starts at 1", 26, DIM).next_to(f1, DOWN, buff=0.3)
        f2 = eq(r"\text{RRF}(d) = \sum_{\text{lists with } d} \frac{1}{60 + r}", 48, GOLD).move_to([LX, -1.2, 0])
        srt = T("sort: highest first", 28, INK).next_to(f2, DOWN, buff=0.4)
        cues = [(0, .3, [Write(f1)], 1.0), (0, .85, [FadeIn(r1)]), (1, .2, [Write(f2)], 1.0), (1, .7, [FadeIn(srt)])]
        self.run(s, cues, col=[
            (0, "RRF: places only", "violet", 0, .2),
            (1, "rank r: 1 / (60 + r)", "mint", 0, .6),
            (2, "rank starts at 1", "plain", 0, .9),
            (4, "sum over every list", "sand", 1, .3),
            (5, "sort: highest first", "plain", 1, .75),
        ])
        self.close(s)

        # 5 · Why sixty
        s = "sixty"; self.title(5, "Why sixty")
        vals = [1 / (60 + r) for r in range(1, 11)]
        b = bars(vals, [str(r) for r in range(1, 11)], [GREEN] * 2 + [BLUE] * 8, h=2.6, w=0.42, gap=0.16, size=22, vmax=1 / 61, vals_txt=[""] * 10).move_to([LX, 0.0, 0])
        b.move_to([LX, -0.6, 0])
        cap = T("share of each rank: 1 / (60 + rank)", 26, DIM).next_to(b, DOWN, buff=0.3)
        v1 = T("rank 1: 0.0164", 24, GREEN).next_to(b[0], UP, buff=0.3).align_to(b[0], LEFT)
        v2 = T("rank 2: 0.0161", 24, GREEN).next_to(v1, RIGHT, buff=0.6)
        src = node("RRF paper: 60, set in a pilot study", VIOLET, w=5.6, size=26).move_to([LX, 2.4, 0])
        cues = [(0, .2, [FadeIn(src)]), (1, .05, [Create(b[3]), LaggedStart(*[GrowFromEdge(x, DOWN) for x in b[0]], lag_ratio=0.1), FadeIn(b[1]), FadeIn(cap)], 1.2),
                (1, .3, [FadeIn(v1)]), (1, .45, [FadeIn(v2)])]
        self.run(s, cues, col=[
            (0, "60: from the RRF paper", "violet", 0, .25),
            (1, "set in a pilot study", "plain", 0, .55),
            (2, "near the best, not critical", "sand", 0, .85),
            (4, "rank 1: 0.0164", "mint", 1, .25),
            (5, "rank 2: 0.0161", "mint", 1, .45),
            (6, "under 2% apart", "violet", 1, .7),
            (7, "no list can dominate", "mint", 1, .9),
        ])
        self.close(s)

        # 6 · Score each chunk
        s = "score"; self.title(6, "Score each chunk")
        tb = table([["chunk", "keyword", "vector", "fused"], ["R03", "1", "3", "1/61 + 1/63 = 0.0323"], ["R01", "none", "1", "1/61 = 0.0164"],
                    ["R02", "none", "2", "1/62 = 0.0161"], ["late fee", "none", "4", "1/64 = 0.0156"]], size=24).move_to([LX, 0.6, 0])
        fit(tb, 7.0)
        hl = SurroundingRectangle(tb[0][1], color=GREEN, buff=0.08)
        win = T("R03 wins, though the vectors put it 3rd", 28, GREEN).next_to(tb, DOWN, buff=0.6)
        cues = [(0, .05, [FadeIn(tb[0][0]), Create(tb[1])]), (0, .4, [FadeIn(tb[0][1])]), (1, .3, [FadeIn(tb[0][2])]), (1, .6, [FadeIn(tb[0][3])]),
                (1, .85, [FadeIn(tb[0][4])]), (2, .3, [Create(hl), FadeIn(win)])]
        self.run(s, cues, col=[
            (0, "R03: 1st and 3rd", "violet", 0, .3),
            (1, "R03: 1/61 + 1/63 = 0.0323", "mint", 0, .8),
            (3, "R01: 1/61 = 0.0164", "plain", 1, .3),
            (4, "R02: 1/62 = 0.0161", "plain", 1, .6),
            (5, "late fee: 1/64 = 0.0156", "plain", 1, .85),
            (7, "R03 wins, from 3rd", "mint", 2, .4),
        ])
        self.close(s)

        # 7 · Agreement wins
        s = "agree"; self.title(7, "Agreement wins")
        b = bars([2 / 63, 1 / 61], ["3rd in both", "1st in one"], [GREEN, GOLD], h=3.0, w=1.3, gap=1.8, size=28, vals_txt=["2/63 = 0.0317", "1/61 = 0.0164"]).move_to([LX, 0.5, 0])
        g = eq(r"\text{good in both} \;>\; \text{great in one}", 40, VIOLET).move_to([LX, -2.4, 0])
        cues = [(0, .1, [Create(b[3])], 0.4), (0, .35, [GrowFromEdge(b[0][0], DOWN), FadeIn(b[1][0]), FadeIn(b[2][0])]),
                (0, .8, [GrowFromEdge(b[0][1], DOWN), FadeIn(b[1][1]), FadeIn(b[2][1])]), (1, .25, [Write(g)])]
        self.run(s, cues, col=[
            (0, "3rd in both: 2/63 = 0.0317", "mint", 0, .35),
            (1, "1st in one: 1/61 = 0.0164", "sand", 0, .8),
            (3, "good in both > great in one", "violet", 1, .25),
            (4, "3.01 no longer matters", "plain", 1, .6),
            (5, "1st anywhere: same share", "plain", 1, .85),
        ])
        self.close(s)

        # 8 · Any number of lists
        s = "more"; self.title(8, "Any number of lists")
        ls = VGroup(*[page(f"list {i + 1}", c, w=1.0, h=1.3, lines=3) for i, c in enumerate([VIOLET, GREEN, BLUE, GOLD])]).arrange(RIGHT, buff=0.35).move_to([LX, 1.6, 0])
        rr = node("RRF: no tuning", GREEN, w=3.0).move_to([LX, -0.6, 0])
        ar = VGroup(*[Arrow(l[0].get_bottom(), rr.get_top(), buff=0.15, color=DIM, stroke_width=3, max_tip_length_to_length_ratio=0.12) for l in ls])
        pg = node("Postgres: the same numbers", BLUE, w=4.6, size=26).move_to([LX, -2.5, 0])
        cues = [(0, .15, [LaggedStart(*[FadeIn(l) for l in ls], lag_ratio=0.3)], 1.2), (0, .45, [Create(ar), FadeIn(rr)]), (1, .4, [FadeIn(pg)])]
        self.run(s, cues, col=[
            (0, "RRF: no tuning", "mint", 0, .2),
            (1, "merges any number of lists", "mint", 0, .45),
            (2, "again in Query rewriting", "violet", 0, .8),
            (4, "same numbers in Postgres", "plain", 1, .5),
        ])
        self.close(s)

        # 9 · The moral
        s = "moral"; self.title(9, "The moral")
        bad = eq(r"\text{BM25} + \cos", 46, RED).move_to([LX, 1.8, 0])
        x = Cross(bad, stroke_color=RED, stroke_width=5)
        good = eq(r"\sum \frac{1}{60 + r}", 54, GREEN).move_to([LX, -0.3, 0])
        nx = T("next: one query inside Postgres", 28, GOLD).move_to([LX, -2.5, 0])
        cues = [(0, .1, [FadeIn(bad)]), (0, .3, [Create(x)]), (0, .6, [Write(good)]), (1, .3, [FadeIn(nx)])]
        self.run(s, cues, col=[
            (0, "never add raw scores", "danger", 0, .3),
            (1, "sum 1 / (60 + rank)", "mint", 0, .65),
            (2, "agreement wins", "violet", 0, .9),
            (4, "next: inside Postgres", "plain", 1, .4),
        ])
        self.close(s)
