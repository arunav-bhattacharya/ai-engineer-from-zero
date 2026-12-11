"""3Blue1Brown-style twin of "Hybrid search inside Postgres" (w06d1-postgres), Manim CE with LaTeX.
Each scene waits for its narration lines by their start times in the timeline, and is padded to its exact length.
The left half draws the idea; the right column shows the same short notes as the House 3D video, each on its line.
render: TIMELINE=.../w06d1-postgres.timeline.json manim -r 2560,1440 --fps 30 w06d1-postgres.manim.py HybridPostgres"""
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


class HybridPostgres(Scene):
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

        # 1 · Both searches in the database
        s = "db"; self.title(1, "Both searches in the database")
        q = T("“What does R03 mean?”", 28, INK).move_to([LX, 2.4, 0])
        pg = RoundedRectangle(corner_radius=0.25, width=6.4, height=2.6, stroke_color=BLUE, stroke_width=3, fill_color=BLUE, fill_opacity=0.06).move_to([LX, 0.0, 0])
        pl = T("Postgres", 28, BLUE).next_to(pg, UP, buff=0.12).align_to(pg, LEFT).shift(RIGHT * 0.2)
        kw, vs = node("keyword list", VIOLET, w=2.6), node("vector list", GREEN, w=2.6)
        VGroup(kw, vs).arrange(RIGHT, buff=0.6).move_to(pg)
        a = arr(q, pg)
        out = node("one fused list", GOLD, w=3.0).move_to([LX, -2.6, 0])
        b = Arrow(pg.get_bottom(), out.get_top(), buff=0.1, color=DIM, stroke_width=3)
        cues = [(0, .1, [FadeIn(q)]), (0, .4, [Create(pg), FadeIn(pl), GrowArrow(a)]), (1, .2, [FadeIn(kw), FadeIn(vs)]), (1, .6, [GrowArrow(b), FadeIn(out)])]
        self.run(s, cues, col=[
            (0, "the fusion moves inside", "violet", 0, .2),
            (1, "where the chunks live", "plain", 0, .55),
            (2, "the shape: hybrid.sql", "plain", 0, .85),
            (4, "one ranked list per search", "sand", 1, .3),
            (5, "same R03 question", "plain", 1, .8),
        ])
        self.close(s)

        # 2 · One join, one sum
        s = "join"; self.title(2, "One join, one sum")
        k = table([["keyword", "rank"], ["R03", "1"]], size=24).move_to([LX - 2.0, 1.9, 0])
        v = table([["vector", "rank"], ["R01", "1"], ["R02", "2"], ["R03", "3"], ["late fee", "4"]], size=24).move_to([LX + 1.7, 1.3, 0])
        j = T("<tt>FULL OUTER JOIN</tt> on id", 28, VIOLET).move_to([LX, -0.6, 0])
        f = eq(r"\text{COALESCE}\Big(\tfrac{1}{60+r_k},0\Big) + \text{COALESCE}\Big(\tfrac{1}{60+r_v},0\Big)", 32, GOLD).move_to([LX, -1.7, 0])
        fit(f, 6.8)
        z = T("missing side: 0", 26, GOLD).next_to(f, DOWN, buff=0.3)
        cues = [(0, .1, [FadeIn(k), FadeIn(v)]), (0, .3, [Write(j)]), (0, .8, [Write(f)], 1.0), (1, .3, [FadeIn(z)])]
        self.run(s, cues, col=[
            (0, "FULL OUTER JOIN on id", "violet", 0, .3),
            (1, "found by either: kept", "mint", 0, .55),
            (2, "each side: 1 / (60 + rank)", "plain", 0, .85),
            (4, "missing side: COALESCE to 0", "sand", 1, .3),
            (5, "two lists, one join, one sum", "mint", 1, .8),
        ])
        self.close(s)

        # 3 · A month-end match
        s = "match"; self.title(3, "A month-end match")
        bk = table([["bank statement", ""], ["P101", "40.00"], ["P102", "12.50"], ["P104", "9.99"]], size=24).move_to([LX - 1.8, 0.8, 0])
        ld = table([["your ledger", ""], ["P101", "40.00"], ["P102", "12.50"], ["P103", "22.00"]], size=24).move_to([LX + 1.8, 0.8, 0])
        lk = VGroup(*[DashedLine(bk[0][i].get_right(), ld[0][i].get_left(), color=VIOLET, buff=0.1) for i in (1, 2)])
        z = VGroup(T("P104: 0 in the ledger", 24, GOLD), T("P103: 0 on the statement", 24, GOLD)).arrange(DOWN, buff=0.15).move_to([LX, -1.3, 0])
        mp = T("statements → ranked lists, payment id → chunk id", 24, VIOLET).move_to([LX, -2.6, 0])
        fit(mp, 6.8)
        cues = [(0, .1, [FadeIn(bk), FadeIn(ld)]), (0, .5, [Create(lk)]), (0, .8, [FadeIn(z)]), (1, .3, [FadeIn(mp)])]
        self.run(s, cues, col=[
            (0, "month-end: bank vs ledger", "plain", 0, .2),
            (1, "join on the payment id", "violet", 0, .55),
            (2, "missing on one side: 0", "sand", 0, .85),
            (4, "statements: ranked lists", "violet", 1, .35),
            (5, "payment id: chunk id", "violet", 1, .6),
            (6, "missing: one search missed it", "violet", 1, .85),
        ])
        self.close(s)

        # 4 · The same numbers
        s = "result"; self.title(4, "The same numbers")
        hd = T("the query, in the course Postgres", 26, DIM).move_to([LX, 2.2, 0])
        tb = table([["chunk", "fused score"], ["R03", "0.0323"], ["R01", "0.0164"], ["R02", "0.0161"], ["late fee", "0.0156"]], size=30).move_to([LX, 0.0, 0])
        hl = SurroundingRectangle(tb[0][1], color=GREEN, buff=0.1)
        same = T("the same numbers as by hand", 28, GREEN).next_to(tb, DOWN, buff=0.5)
        cues = [(0, .1, [FadeIn(hd)]), (0, .3, [FadeIn(tb)]), (0, .55, [FadeIn(same)]), (0, .75, [Create(hl)])]
        self.run(s, cues, col=[
            (0, "runs in the course Postgres", "plain", 0, .15),
            (1, "same numbers as by hand", "mint", 0, .4),
            (2, "R03 first: 0.0323", "mint", 0, .75),
        ])
        self.close(s)

        # 5 · Full-text search is not BM25
        s = "trap"; self.title(5, "Full-text search is not BM25")
        hd = eq(r"\text{Postgres full-text search} \neq \text{BM25}", 38, RED).move_to([LX, 2.3, 0])
        fit(hd, 6.8)
        b1 = bars([3.15, 0.69], ["r03", "payment"], [GREEN, GOLD], h=2.0, w=0.8, gap=0.6, size=24, fmt="{:.2f}")
        b2 = bars([1, 1], ["r03", "payment"], [RED, RED], h=1.0, w=0.8, gap=0.6, size=24, vals_txt=["same", "same"])
        VGroup(b1, b2).arrange(RIGHT, buff=1.4, aligned_edge=DOWN).move_to([LX, -0.6, 0])
        c1 = T("BM25: counts all chunks", 24, GREEN).next_to(b1, DOWN, buff=0.25)
        c2 = T("ts_rank: one chunk at a time", 24, RED).next_to(b2, DOWN, buff=0.25)
        cues = [(0, .3, [Write(hd)]), (1, .4, [FadeIn(b2), FadeIn(c2)]), (2, .2, [FadeIn(b1), FadeIn(c1)])]
        self.run(s, cues, col=[
            (0, "Postgres FTS is not BM25", "danger", 0, .5),
            (2, "ts_rank, ts_rank_cd", "plain", 1, .3),
            (3, "no global information", "danger", 1, .75),
            (5, "BM25: counts all chunks", "mint", 2, .3),
            (6, "ts_rank: r03 = payment", "danger", 2, .75),
        ])
        self.close(s)

        # 6 · Traps in the query functions
        s = "funcs"; self.title(6, "Traps in the query functions")
        u = T("raw user input", 26, INK)
        w = node("websearch_to_tsquery", GREEN, w=3.9, size=24)
        VGroup(u, w).arrange(RIGHT, buff=0.7).move_to([LX, 2.0, 0])
        a = arr(u, w)
        p = node("plainto_tsquery", RED, w=3.2, size=24).move_to([LX - 1.7, 0.4, 0])
        pa = T("r03 AND mean", 26, RED).next_to(p, RIGHT, buff=0.5)
        emp = T("keyword list: empty, R03 falls to 3rd (0.0159)", 24, RED).move_to([LX, -0.7, 0])
        fit(emp, 6.8)
        orr = T("the demo: r03 OR mean", 28, GREEN).move_to([LX, -1.9, 0])
        ln = T("length normalization: off by default", 24, GOLD).move_to([LX, -2.8, 0])
        cues = [(0, .2, [FadeIn(u), GrowArrow(a), FadeIn(w)]), (1, .15, [FadeIn(p)]), (1, .35, [FadeIn(pa)]), (1, .7, [FadeIn(emp)]),
                (2, .2, [FadeIn(orr)]), (2, .7, [FadeIn(ln)])]
        self.run(s, cues, col=[
            (0, "use websearch_to_tsquery", "mint", 0, .45),
            (1, "never a syntax error", "mint", 0, .85),
            (3, "plainto_tsquery: AND", "danger", 1, .2),
            (4, "no chunk: r03 AND mean", "danger", 1, .45),
            (5, "R03 falls to 3rd: 0.0159", "danger", 1, .8),
            (7, "the demo: AND to OR", "mint", 2, .2),
            (8, "length norm: off by default", "sand", 2, .7),
        ])
        self.close(s)

        # 7 · True BM25 in Postgres
        s = "ext"; self.title(7, "True BM25 in Postgres")
        pg, ex, out = node("Postgres", BLUE, w=2.0), node("pg_textsearch", VIOLET, w=2.6, size=26), node("BM25 ranks", GREEN, w=2.2)
        fit(VGroup(pg, ex, out).arrange(RIGHT, buff=0.5), 6.6).move_to([LX, 2.0, 0])
        aa = VGroup(arr(pg, ex), arr(ex, out))
        nl = NumberLine(x_range=[-6, 0, 1], length=5.5, color=DIM, include_numbers=False).move_to([LX, 0.0, 0])
        nlab = VGroup(T("-6", 22).next_to(nl.n2p(-6), DOWN), T("0", 22).next_to(nl.n2p(0), DOWN))
        bt = Arrow(nl.n2p(-1), nl.n2p(-5.5), buff=0, color=GREEN, stroke_width=4).shift(UP * 0.45)
        btl = T("lower is better", 24, GREEN).next_to(bt, UP, buff=0.1)
        rd = node("engines with RRF built in: Redis 8.4", VIOLET, w=5.8, size=24).move_to([LX, -1.8, 0])
        ck = T("check the current docs first", 28, GREEN).move_to([LX, -2.9, 0])
        cues = [(0, .2, [FadeIn(pg), Create(aa), FadeIn(ex), FadeIn(out)]), (1, .2, [Create(nl), FadeIn(nlab)]), (1, .35, [GrowArrow(bt), FadeIn(btl)]),
                (1, .7, [FadeIn(rd)]), (2, .2, [FadeIn(ck)])]
        self.run(s, cues, col=[
            (0, "pg_textsearch (Tiger Data)", "violet", 0, .45),
            (1, "v1.0, Postgres 17 and 18", "plain", 0, .85),
            (3, "a special sort operator", "plain", 1, .15),
            (4, "negative scores: lower wins", "sand", 1, .35),
            (5, "engines: RRF built in", "violet", 1, .65),
            (6, "Redis: since 8.4", "plain", 1, .9),
            (8, "check current docs first", "mint", 2, .3),
        ])
        self.close(s)

        # 8 · The moral
        s = "moral"; self.title(8, "The moral")
        k, v = node("keyword list", VIOLET, w=2.5), node("vector list", GREEN, w=2.5)
        VGroup(k, v).arrange(RIGHT, buff=0.8).move_to([LX, 2.0, 0])
        qn = node("one query: fuse by rank", GOLD, w=4.2).move_to([LX, 0.4, 0])
        aa = VGroup(arr(k, qn), arr(v, qn))
        ts = T("built-in ranking is not BM25: use an extension", 24, RED).move_to([LX, -1.0, 0])
        fit(ts, 6.8)
        nx = T("next: Reranking", 28, INK).move_to([LX, -2.5, 0])
        cues = [(0, .1, [FadeIn(k), FadeIn(v), Create(aa), FadeIn(qn)]), (0, .55, [FadeIn(ts)]), (1, .6, [FadeIn(nx)])]
        self.run(s, cues, col=[
            (0, "fuse by rank: one query", "mint", 0, .25),
            (1, "built-in rank: not BM25", "danger", 0, .55),
            (2, "quality: use an extension", "violet", 0, .85),
            (4, "finds R03 and “bounced”", "mint", 1, .2),
            (5, "next: Reranking", "plain", 1, .6),
        ])
        self.close(s)
