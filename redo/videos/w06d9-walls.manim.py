"""3Blue1Brown-style twin of "Four walls around generated SQL" (w06d9-walls), Manim CE with LaTeX.
Each scene waits for its narration lines by their start times in the timeline, and is padded to its exact length.
The left half draws the idea; the right column shows the same short notes as the House 3D video, each on its line.
render: TIMELINE=.../w06d9-walls.timeline.json manim -r 2560,1440 --fps 30 w06d9-walls.manim.py FourWalls"""
import json, os
from manim import *

TL = json.load(open(os.environ["TIMELINE"]))
SC = {s["id"]: s for s in TL["scenes"]}
BG, INK, DIM = "#0f1013", "#ece6da", "#6b6f7a"
BLUE, GREEN, RED, GOLD, VIOLET = "#58c4dd", "#83c167", "#fc6255", "#f0c674", "#b294f0"
config.background_color = BG

TEX_ESC = {"\\": r"\textbackslash{}", "&": r"\&", "%": r"\%", "$": r"\$", "#": r"\#", "_": r"\_",
           "{": r"\{", "}": r"\}", "~": r"$\sim$", "^": r"\textasciicircum{}"}
TEX_SUB = [("--", "-{}-"), ("<b>", r"\textbf{"), ("</b>", "}"), ("<i>", r"\emph{"), ("</i>", "}"), ("<tt>", r"\texttt{"), ("</tt>", "}"),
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


class FourWalls(Scene):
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

    def at(self, sid, k, frac, rt):  # cue time of a fraction of line k, so that every cue ends 1.7 s before the scene ends (the rule: 1.6 s)
        ln = SC[sid]["lines"][k]
        return min(ln["start"] + frac * (ln["end"] - ln["start"]), SC[sid]["end"] - 1.7 - rt)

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
        rows, end = {}, SC[sid]["end"] - 1.7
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

        # 1 · Input from a stranger
        s = "pickup"; self.title(1, "Input from a stranger")
        cl = person(VIOLET, label="the clerk: the model", size=20).move_to([LX - 2.3, 1.2, 0])
        sq = VGroup(T("SELECT due_amt", 24), T("FROM v_bills", 24)).arrange(DOWN, buff=0.1, aligned_edge=LEFT)
        sb = SurroundingRectangle(sq, color=VIOLET, buff=0.2, corner_radius=0.1)
        qq = VGroup(sb, sq).move_to([LX + 1.2, 1.4, 0])
        er = T("no such column", 22, RED).next_to(qq, DOWN, buff=0.2)
        a1 = arr(cl[:2], qq)
        st = node("SQL from a stranger", RED, w=3.6, size=24).move_to([LX, -1.0, 0])
        ij = T("injected text can steer it", 22, RED).move_to([LX, -2.2, 0])
        cues = [(0, .2, [FadeIn(cl)]), (0, .35, [GrowArrow(a1), FadeIn(qq)]), (0, .55, [FadeIn(er)]), (0, .8, [FadeIn(st)]), (1, .75, [FadeIn(ij)])]
        self.run(s, cues, col=[
            (0, "sure, and wrong", "danger", 0, .35),
            (1, "SQL from a stranger", "violet", 0, .8),
            (3, "it can be wrong", "sand", 1, .3),
            (4, "injected text can steer it", "danger", 1, .75),
        ])
        self.close(s)

        # 2 · Rules in code
        s = "rule"; self.title(2, "Rules in code")
        pr = node("prompt rule: “never write DELETE”", INK, w=5.0, size=22).move_to([LX, 2.2, 0])
        br = T("the model can break it", 22, RED).next_to(pr, DOWN, buff=0.2)
        gd = page("guard.py", GREEN, w=1.3, h=1.5, lines=4).move_to([LX - 1.6, -0.6, 0])
        dbp = node("database permissions", GREEN, w=3.2, size=22).move_to([LX + 1.3, -0.4, 0])
        fw = T("four walls around every query", 24, GREEN).move_to([LX, -2.3, 0])
        cues = [(0, .25, [FadeIn(pr)]), (0, .85, [FadeIn(br)]), (1, .3, [FadeIn(gd)]), (1, .5, [FadeIn(dbp)]), (1, .85, [FadeIn(fw)])]
        self.run(s, cues, col=[
            (0, "“never write DELETE”", "plain", 0, .25),
            (1, "it helps", "mint", 0, .45),
            (2, "the model can break it", "danger", 0, .85),
            (4, "rules in code", "violet", 1, .3),
            (5, "and in the database", "violet", 1, .5),
            (6, "four walls, every query", "mint", 1, .85),
        ])
        self.close(s)

        # 3 · Wall one: check
        s = "wall1"; self.title(3, "Wall one: check")
        wl = VGroup(*[node(t, GREEN if i == 0 else DIM, w=1.55, h=0.6, size=20) for i, t in enumerate(["1. check", "2. read-only", "3. grants", "4. cost"])]).arrange(RIGHT, buff=0.12).move_to([LX, 2.6, 0])
        sq = VGroup(T("WITH x AS (DELETE ...)", 22, RED), T("SELECT * FROM x", 22)).arrange(DOWN, buff=0.1, aligned_edge=LEFT).move_to([LX - 1.7, 0.7, 0])
        tr = VGroup(node("SELECT", INK, w=1.5, h=0.55, size=20), node("WITH", INK, w=1.3, h=0.55, size=20), node("DELETE", RED, w=1.5, h=0.55, size=20)).arrange(DOWN, buff=0.4).move_to([LX + 2.2, 0.5, 0])
        ta = VGroup(arr(tr[0], tr[1]), arr(tr[1], tr[2]))
        a1 = arr(sq, tr)
        sl = T("sqlglot: a tree of its parts", 20, DIM).next_to(sq, DOWN, buff=0.3)
        ok = VGroup(T("one SELECT, three views only", 22, GREEN), T("no LIMIT? it adds one", 22, GREEN)).arrange(DOWN, buff=0.12).move_to([LX, -1.9, 0])
        cues = [(0, .05, [FadeIn(wl)]), (0, .3, [FadeIn(sq)]), (0, .55, [GrowArrow(a1), FadeIn(sl), FadeIn(tr), Create(ta)]), (0, .85, [Indicate(tr[2], color=RED)]), (1, .4, [FadeIn(ok[0])]), (1, .85, [FadeIn(ok[1])])]
        self.run(s, cues, col=[
            (5, "sqlglot: a SQL parser", "plain", 0, .3),
            (6, "sees a DELETE inside WITH", "danger", 0, .85),
            (7, "one SELECT, three views only", "mint", 1, .4),
            (8, "no LIMIT? it adds one", "mint", 1, .85),
        ])
        self.close(s)

        # 4 · Wall two: read-only
        s = "wall2"; self.title(4, "Wall two: read-only")
        wl = VGroup(*[node(t, GREEN if i == 1 else DIM, w=1.55, h=0.6, size=20) for i, t in enumerate(["1. check", "2. read-only", "3. grants", "4. cost"])]).arrange(RIGHT, buff=0.12).move_to([LX, 2.6, 0])
        cn = node("SQLite, mode=ro", BLUE, w=2.8, size=24).move_to([LX + 1.6, 0.6, 0])
        wr = node("a write", RED, w=1.6, size=22).move_to([LX - 2.4, 0.6, 0])
        a1 = arr(wr, cn)
        xx = Cross(a1, stroke_color=RED, stroke_width=4).scale(0.5)
        ms = T("even if the check missed it", 22, VIOLET).move_to([LX, -1.2, 0])
        cues = [(0, .05, [FadeIn(wl)]), (0, .4, [FadeIn(cn)]), (0, .6, [FadeIn(wr), GrowArrow(a1)]), (0, .75, [Create(xx)]), (0, .9, [FadeIn(ms)])]
        self.run(s, cues, col=[
            (5, "the file opens read-only", "plain", 0, .45),
            (6, "a write fails anyway", "mint", 0, .75),
            (7, "even if the check missed it", "violet", 0, .9),
        ])
        self.close(s)

        # 5 · Wall three: narrow grants
        s = "wall3"; self.title(5, "Wall three: narrow grants")
        wl = VGroup(*[node(t, GREEN if i == 2 else DIM, w=1.55, h=0.6, size=20) for i, t in enumerate(["1. check", "2. read-only", "3. grants", "4. cost"])]).arrange(RIGHT, buff=0.12).move_to([LX, 2.6, 0])
        au = node("authorizer", VIOLET, w=2.4, size=24).move_to([LX, 1.4, 0])
        ac = VGroup(T("read a view: allow", 22, GREEN), T("read a base table directly: deny", 22, RED), T("write: deny", 22, RED)).arrange(DOWN, buff=0.12).move_to([LX, -0.1, 0])
        a1 = arr(au, ac)
        vw = VGroup(node("the views", GREEN, w=2.0, size=22), node("base tables", DIM, w=2.0, size=22)).arrange(RIGHT, buff=0.8).move_to([LX, -1.9, 0])
        va = arr(vw[1], vw[0])
        cues = [(0, .05, [FadeIn(wl)]), (0, .45, [FadeIn(au)]), (0, .85, [GrowArrow(a1), FadeIn(ac[0])]), (1, .3, [FadeIn(ac[1:])]), (1, .75, [FadeIn(vw), GrowArrow(va)])]
        self.run(s, cues, col=[
            (5, "authorizer: a function", "plain", 0, .45),
            (6, "allow or deny each action", "violet", 0, .85),
            (7, "reads only", "mint", 1, .3),
            (8, "base tables: via a view", "mint", 1, .75),
        ])
        self.close(s)

        # 6 · Wall four: cap the cost
        s = "wall4"; self.title(6, "Wall four: cap the cost")
        wl = VGroup(*[node(t, GREEN if i == 3 else DIM, w=1.55, h=0.6, size=20) for i, t in enumerate(["1. check", "2. read-only", "3. grants", "4. cost"])]).arrange(RIGHT, buff=0.12).move_to([LX, 2.6, 0])
        tm = VGroup(T("2 s", 40, GOLD), T("time limit", 22, DIM)).arrange(DOWN, buff=0.15).move_to([LX - 1.6, 0.4, 0])
        rw = VGroup(T("50", 40, GOLD), T("rows, at most", 22, DIM)).arrange(DOWN, buff=0.15).move_to([LX + 1.6, 0.4, 0])
        cues = [(0, .05, [FadeIn(wl)]), (0, .55, [FadeIn(tm)]), (0, .9, [FadeIn(rw)])]
        self.run(s, cues, col=[
            (5, "the query stops after 2 s", "mint", 0, .55),
            (6, "the code reads 50 rows, max", "mint", 0, .9),
        ])
        self.close(s)

        # 7 · Holes in different places
        s = "holes"; self.title(7, "Holes in different places")
        sl = VGroup()
        for i, hs in enumerate([[(0.3, 0.5), (-0.4, -0.6)], [(-0.3, 0.2), (0.4, -0.7)], [(0.2, -0.3), (-0.5, 0.7)], [(-0.2, -0.5), (0.5, 0.4)]]):
            r = Rectangle(width=1.1, height=2.6, stroke_color=GOLD, stroke_width=2, fill_color=GOLD, fill_opacity=0.25)
            for hx, hy in hs:
                r = Difference(r, Circle(0.18).move_to([hx * 0.8, hy, 0]), stroke_color=GOLD, stroke_width=2, fill_color=GOLD, fill_opacity=0.25)
            sl.add(r)
        sl.arrange(RIGHT, buff=0.3).move_to([LX + 0.6, 0.7, 0])
        bq = node("bad query", RED, w=1.3, h=0.5, size=18).next_to(sl, LEFT, buff=0.08).shift(UP * 0.5)
        pa = Arrow(bq.get_right(), sl[1].get_left() + UP * 0.5, buff=0.02, color=RED, stroke_width=3)
        st = T("one hole? the next wall stops it", 22, GREEN).move_to([LX, -1.6, 0])
        lb = T("slices: the walls", 22, VIOLET).move_to([LX, -2.4, 0])
        cues = [(0, .3, [FadeIn(sl)]), (0, .6, [FadeIn(bq)]), (1, .15, [FadeIn(lb)]), (1, .5, [GrowArrow(pa)]), (1, .85, [FadeIn(st)])]
        self.run(s, cues, col=[
            (0, "slices of cheese", "sand", 0, .3),
            (1, "each slice has holes", "plain", 0, .5),
            (2, "a path through all: rare", "mint", 0, .85),
            (4, "slices: the walls", "violet", 1, .15),
            (5, "holes in different places", "violet", 1, .45),
            (6, "one hole? the next wall", "mint", 1, .85),
        ])
        self.close(s)

        # 8 · Why parsing is not enough
        s = "why"; self.title(8, "Why parsing is not enough")
        bx, ar = chain(["SQL text", "sqlglot", "parses"], [VIOLET, INK, GREEN], w=1.8, buff=0.5)
        g = fit(VGroup(bx, ar), 6.4).move_to([LX, 2.0, 0])
        tp = T("a transpiler, not a validator", 22, DIM).next_to(g, DOWN, buff=0.2)
        nt = node("your tables: never seen", GOLD, w=3.6, size=22).move_to([LX, 0.1, 0])
        fl = T("parses, then fails", 24, RED).next_to(nt, DOWN, buff=0.2)
        ph = node("database permissions hold", GREEN, w=4.4, size=22).move_to([LX, -2.1, 0])
        cues = [(0, .2, [FadeIn(bx[0]), Create(ar[0]), FadeIn(bx[1]), FadeIn(tp)]), (0, .45, [Create(ar[1]), FadeIn(bx[2])]), (0, .65, [FadeIn(nt)]), (0, .9, [FadeIn(fl)]), (1, .8, [FadeIn(ph)])]
        self.run(s, cues, col=[
            (0, "a transpiler, not a validator", "plain", 0, .2),
            (1, "it translates dialects", "plain", 0, .45),
            (2, "it never sees your tables", "sand", 0, .65),
            (3, "parses, then fails", "danger", 0, .9),
            (5, "text checks can be fooled", "sand", 1, .35),
            (6, "the database permissions hold", "mint", 1, .8),
        ])
        self.close(s)

        # 9 · The same walls on Postgres
        s = "postgres"; self.title(9, "The same walls on Postgres")
        rl = node("a role: SELECT on views", VIOLET, w=3.8, size=22).move_to([LX - 0.6, 2.2, 0])
        to = T("statement_timeout", 22, GREEN).next_to(rl, DOWN, buff=0.15)
        ro = T("read-only default: helps, can be switched off", 20, GOLD).move_to([LX, 0.6, 0])
        fit(ro, 6.6)
        rp = node("read replica", BLUE, w=2.4, size=22).move_to([LX - 1.6, -1.1, 0])
        mn = node("main database: payments", GREEN, w=3.4, size=20).move_to([LX + 1.5, -1.1, 0])
        a1 = arr(mn, rp)
        sl = T("a slow query never slows payments", 22, VIOLET).move_to([LX, -2.3, 0])
        cues = [(0, .3, [FadeIn(rl)]), (0, .8, [FadeIn(to)]), (1, .15, [FadeIn(ro)]), (1, .65, [FadeIn(mn), GrowArrow(a1), FadeIn(rp)]), (1, .9, [FadeIn(sl)])]
        self.run(s, cues, col=[
            (6, "the role reads a replica", "mint", 1, .65),
            (7, "slow query, payments fine", "violet", 1, .9),
            (0, "role: SELECT on views", "violet", 0, .3),
            (1, "statement_timeout on it", "mint", 0, .8),
            (3, "read-only default: helps", "plain", 1, .15),
            (4, "a session can switch it off", "danger", 1, .35),
        ])
        self.close(s)

        # 10 · The moral
        s = "moral"; self.title(10, "The moral")
        wl = VGroup(*[node(t, GREEN, w=1.55, h=0.6, size=20) for t in ["1. check", "2. read-only", "3. grants", "4. cost"]]).arrange(RIGHT, buff=0.12).move_to([LX, 0.6, 0])
        rr = T("rules the model cannot change", 26, VIOLET).move_to([LX, 2.0, 0])
        nx = T("next: the repair loop", 26).move_to([LX, -2.0, 0])
        cues = [(0, .25, [FadeIn(rr)]), (0, .5, [FadeIn(wl[0])]), (0, .75, [FadeIn(wl[1:3])]), (0, .92, [FadeIn(wl[3])]), (1, .3, [FadeIn(nx)])]
        self.run(s, cues, col=[
            (0, "rules the model cannot change", "violet", 0, .25),
            (1, "parse and check the SQL", "mint", 0, .5),
            (2, "read-only, narrow grants", "mint", 0, .75),
            (3, "time and row limits", "mint", 0, .92),
            (5, "next: the repair loop", "plain", 1, .3),
        ])
        self.close(s)
