"""3Blue1Brown-style twin of "Filters hidden in the question" (w06d3-filters), Manim CE with LaTeX.
Each scene waits for its narration lines by their start times in the timeline, and is padded to its exact length.
The left half draws the idea; the right column shows the same short notes as the House 3D video, each on its line.
render: TIMELINE=.../w06d3-filters.timeline.json manim -r 2560,1440 --fps 30 w06d3-filters.manim.py HiddenFilters"""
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


class HiddenFilters(Scene):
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

        # 1 · A hidden filter
        s = "pickup"; self.title(1, "A hidden filter")
        ex = VGroup(node("multi-query", BLUE, w=2.6), node("HyDE", BLUE, w=2.6)).arrange(RIGHT, buff=0.5).move_to([LX, 1.8, 0])
        ew = T("change the words", 24, DIM).next_to(ex, DOWN, buff=0.2)
        rq = T("“Bills from last March, over $200.”", 30, INK).move_to([LX, -0.6, 0])
        h1 = Underline(rq[0][6:21], color=GOLD, buff=0.05)
        h2 = Underline(rq[0][22:31], color=GOLD, buff=0.05)
        cues = [(0, .1, [FadeIn(ex), FadeIn(ew)]), (1, .1, [Write(rq)]), (1, .4, [Create(h1)]), (1, .8, [Create(h2)])]
        self.run(s, cues, col=[
            (0, "multi-query, HyDE: words", "plain", 0, .3),
            (1, "some questions hide a filter", "violet", 0, .75),
            (3, "“bills from last March”", "sand", 1, .4),
            (4, "“over two hundred dollars”", "sand", 1, .8),
        ])
        self.close(s)

        # 2 · Weak at dates and amounts
        s = "weak"; self.title(2, "Weak at dates and amounts")
        pl = NumberPlane(x_range=[-4, 4, 1], y_range=[-2.5, 2.5, 1], x_length=6.2, y_length=3.8, background_line_style={"stroke_color": DIM, "stroke_opacity": 0.3},
                         axis_config={"stroke_opacity": 0}).move_to([LX, 0.0, 0])
        qd = VGroup(Dot(pl.c2p(-0.5, 0.3), color=GOLD, radius=0.1), T("the request", 22, GOLD).next_to(pl.c2p(-0.5, 0.3), UP, buff=0.15))
        b1 = VGroup(Dot(pl.c2p(0.2, -0.2), color=RED), T("March, wrong year", 22, RED).next_to(pl.c2p(0.2, -0.2), DOWN, buff=0.15))
        b2 = VGroup(Dot(pl.c2p(2.6, 1.6), color=GREEN), T("March, right year", 22, GREEN).next_to(pl.c2p(2.6, 1.6), DOWN, buff=0.15))
        cues = [(0, .1, [Create(pl), FadeIn(qd)]), (0, .5, [FadeIn(b2)]), (0, .75, [FadeIn(b1)])]
        self.run(s, cues, col=[
            (0, "a date range: weak", "danger", 0, .25),
            (1, "an amount: weak", "danger", 0, .45),
            (2, "March, but which year?", "sand", 0, .8),
        ])
        self.close(s)

        # 3 · Self-query
        s = "plan"; self.title(3, "Self-query")
        rq = T("“Bills from last March, over $200.”", 28).move_to([LX, 2.3, 0])
        m = node("the model", VIOLET, w=2.4).move_to([LX, 1.0, 0])
        tb = table([["field", "value"], ["query", "bills"], ["date from", "March 1"], ["date to", "March 31"], ["min amount", "200"]], size=26).move_to([LX, -1.3, 0])
        aa = VGroup(arr(rq, m), arr(m, tb))
        cues = [(0, .1, [FadeIn(rq)]), (0, .3, [GrowArrow(aa[0]), FadeIn(m)]), (0, .7, [GrowArrow(aa[1]), FadeIn(tb[0][0]), Create(tb[1])]),
                (1, .2, [FadeIn(tb[0][1])]), (1, .5, [FadeIn(tb[0][2]), FadeIn(tb[0][3])]), (1, .85, [FadeIn(tb[0][4])])]
        self.run(s, cues, col=[
            (0, "self-query", "violet", 0, .25),
            (1, "search words + filters", "violet", 0, .7),
            (3, "query: bills", "plain", 1, .2),
            (4, "dates: March 1 to 31", "mint", 1, .55),
            (5, "min amount: 200", "mint", 1, .85),
        ])
        self.close(s)

        # 4 · Filter before ranking
        s = "before"; self.title(4, "Filter before ranking")
        bills = VGroup(*[Square(0.45, color=BLUE, fill_opacity=0.3) for _ in range(8)]).arrange(RIGHT, buff=0.15).move_to([LX, 2.0, 0])
        gate = node("filters, in code", VIOLET, w=3.0).move_to([LX, 0.5, 0])
        ok = VGroup(*[Square(0.45, color=GREEN, fill_opacity=0.4) for _ in range(3)]).arrange(RIGHT, buff=0.15).move_to([LX, -1.0, 0])
        rk = node("ranking", GREEN, w=2.4).move_to([LX, -2.4, 0])
        aa = VGroup(arr(bills, gate), arr(gate, ok), arr(ok, rk))
        cues = [(0, .05, [FadeIn(bills)]), (0, .25, [GrowArrow(aa[0]), FadeIn(gate)]), (0, .55, [GrowArrow(aa[1]), FadeIn(ok)]), (0, .8, [GrowArrow(aa[2]), FadeIn(rk)])]
        self.run(s, cues, col=[
            (0, "your code applies filters", "violet", 0, .25),
            (1, "before ranking", "violet", 0, .5),
            (2, "only passing bills get ranked", "mint", 0, .85),
        ])
        self.close(s)

        # 5 · Boxes on the side
        s = "store"; self.title(5, "Boxes on the side")
        sb = VGroup(RoundedRectangle(corner_radius=0.1, width=4.0, height=0.7, color=INK), T("running shoes", 26)).arrange(ORIGIN).move_to([LX + 0.6, 2.0, 0])
        side = VGroup(*[VGroup(Square(0.3, color=GOLD), T(t, 24, GOLD)).arrange(RIGHT, buff=0.2) for t in ["size 10", "under $100"]]).arrange(DOWN, buff=0.3, aligned_edge=LEFT).move_to([LX - 2.4, 0.6, 0])
        ticks = VGroup(*[Line(b[0].get_corner(DL) + RIGHT * 0.05 + UP * 0.12, b[0].get_center() + DOWN * 0.1, color=GREEN, stroke_width=4) for b in side])
        ticks2 = VGroup(*[Line(b[0].get_center() + DOWN * 0.1, b[0].get_corner(UR) + RIGHT * 0.05, color=GREEN, stroke_width=4) for b in side])
        inv = VGroup(Square(0.3, color=RED), T("a box the page never had", 24, RED)).arrange(RIGHT, buff=0.2).move_to([LX - 0.8, -1.4, 0])
        mp = T("box = metadata filter, search box = query words", 24, VIOLET).move_to([LX, -2.6, 0])
        fit(mp, 6.8)
        cues = [(0, .2, [FadeIn(sb)]), (0, .5, [FadeIn(side)]), (0, .75, [Create(ticks), Create(ticks2)]), (1, .3, [FadeIn(mp)]), (1, .88, [FadeIn(inv)])]
        self.run(s, cues, col=[
            (0, "search box: running shoes", "violet", 0, .25),
            (1, "box: size 10", "plain", 0, .55),
            (2, "box: under $100", "plain", 0, .75),
            (4, "search box: the query words", "violet", 1, .2),
            (5, "the boxes: metadata filters", "violet", 1, .45),
            (6, "a shopper: boxes on the page", "plain", 1, .7),
            (7, "a model can invent a box", "danger", 1, .9),
        ])
        self.close(s)

        # 6 · A date and a schema
        s = "rules"; self.title(6, "A date and a schema")
        r1 = node("1. give it the date of today", VIOLET, w=4.6, size=26).move_to([LX, 2.0, 0])
        lm = T("“last March” needs a today", 24, GOLD).next_to(r1, DOWN, buff=0.2)
        code = VGroup(T("<tt>class Plan(BaseModel):</tt>", 24, INK), T('<tt>    model_config = {"extra": "forbid"}</tt>', 24, GREEN),
                      T("<tt>    query: str</tt>", 24, INK)).arrange(DOWN, aligned_edge=LEFT, buff=0.12)
        cb = VGroup(SurroundingRectangle(code, color=DIM, buff=0.2, corner_radius=0.1), code)
        fit(cb, 6.8).move_to([LX, -0.9, 0])
        rj = T("unknown key: rejected", 26, GREEN).next_to(cb, DOWN, buff=0.25)
        cues = [(0, .3, [FadeIn(r1)]), (0, .8, [FadeIn(lm)]), (1, .3, [FadeIn(cb)]), (1, .8, [FadeIn(rj)])]
        self.run(s, cues, col=[
            (0, "four rules", "plain", 0, .15),
            (1, "1. give it the date of today", "violet", 0, .45),
            (2, "“last March” needs it", "sand", 0, .85),
            (4, "2. a fixed schema", "violet", 1, .2),
            (5, "Pydantic: extra=“forbid”", "plain", 1, .5),
            (6, "an unknown key: rejected", "mint", 1, .85),
        ])
        self.close(s)

        # 7 · Checks in code
        s = "values"; self.title(7, "Checks in code")
        pl = T("payee: “Power Co”", 28, INK).move_to([LX - 1.6, 2.0, 0])
        lst = VGroup(T("your payee list", 22, DIM), T("Power Co", 24, GREEN), T("Water Co", 24, INK), T("Phone Co", 24, INK)).arrange(DOWN, buff=0.12).move_to([LX + 1.8, 1.8, 0])
        lk = arr(pl, lst[1], color=GREEN)
        np_ = T("no parse → no filters, still a search", 26, GOLD).move_to([LX, 0.2, 0])
        vt = node("permission filter, in code", RED, w=4.4, size=26).move_to([LX, -1.5, 0])
        nm = T("the model never picks whose data", 24, RED).next_to(vt, DOWN, buff=0.2)
        cues = [(0, .2, [FadeIn(pl), FadeIn(lst)]), (0, .45, [GrowArrow(lk)]), (0, .7, [FadeIn(np_)]), (1, .2, [FadeIn(vt)]), (1, .5, [FadeIn(nm)])]
        self.run(s, cues, col=[
            (0, "3. check the values in code", "violet", 0, .2),
            (1, "payee: from your own list", "plain", 0, .45),
            (2, "no parse: no filters", "sand", 0, .7),
            (3, "never no search", "mint", 0, .9),
            (5, "4. data access: code decides", "danger", 1, .2),
            (6, "a permission filter, in code", "mint", 1, .5),
            (7, "built in Where RAG breaks", "plain", 1, .85),
        ])
        self.close(s)

        # 8 · Frameworks ship it
        s = "frameworks"; self.title(8, "Frameworks ship it")
        tb = table([["framework", "the same idea"], ["LangChain", "SelfQueryRetriever (langchain-classic)"], ["LlamaIndex", "auto-retrieval"],
                    ["LangChain4j", "model writes a SQL WHERE"]], size=24).move_to([LX, 0.8, 0])
        fit(tb, 6.8)
        pf = T("parse fails: no filter", 26, GOLD).move_to([LX, -1.6, 0])
        cues = [(0, .1, [FadeIn(tb[0][0]), Create(tb[1])]), (0, .3, [FadeIn(tb[0][1])]), (0, .85, [FadeIn(tb[0][2])]), (1, .3, [FadeIn(tb[0][3])]), (1, .8, [FadeIn(pf)])]
        self.run(s, cues, col=[
            (0, "LangChain: SelfQueryRetriever", "violet", 0, .3),
            (1, "kept in langchain-classic", "plain", 0, .55),
            (2, "LlamaIndex: auto-retrieval", "violet", 0, .85),
            (4, "LangChain4j: a SQL WHERE", "violet", 1, .3),
            (5, "parse fails: no filter", "sand", 1, .8),
        ])
        self.close(s)

        # 9 · Untrusted input
        s = "untrusted"; self.title(9, "Untrusted input")
        k = node("a crafted filter key", RED, w=3.4, size=26).move_to([LX - 1.6, 2.0, 0])
        sq = node("filter SQL", GOLD, w=2.4, size=26).move_to([LX + 2.0, 2.0, 0])
        a = arr(k, sq, color=RED)
        inj = T("not enough escaping: SQL injection", 26, RED).move_to([LX, 0.9, 0])
        st = T("pgvector and MariaDB stores of LangChain4j", 22, DIM).next_to(inj, DOWN, buff=0.2)
        tot = node("an exact total → SQL", GREEN, w=4.0, size=26).move_to([LX, -1.6, 0])
        cues = [(0, .15, [FadeIn(k)]), (0, .5, [GrowArrow(a), FadeIn(sq), FadeIn(st)]), (0, .85, [FadeIn(inj)]), (1, .35, [FadeIn(tot)])]
        self.run(s, cues, col=[
            (0, "every filter: untrusted", "danger", 0, .15),
            (1, "a security advisory", "plain", 0, .35),
            (2, "LangChain4j stores", "plain", 0, .5),
            (3, "not enough escaping", "danger", 0, .7),
            (4, "a crafted key: SQL injection", "danger", 0, .9),
            (6, "an exact total: use SQL", "mint", 1, .35),
            (7, "in RAG beyond text", "plain", 1, .8),
        ])
        self.close(s)

        # 10 · The moral
        s = "moral"; self.title(10, "The moral")
        bx, ar = chain(["request", "filters", "check", "rank"], [INK, VIOLET, GREEN, GREEN], w=1.5, buff=0.35)
        g = fit(VGroup(bx, ar), 6.8).move_to([LX, 1.2, 0])
        nx = T("next: Citations and grounding", 26, INK).move_to([LX, -1.4, 0])
        cues = [(0, .1, [FadeIn(bx[0])]), (0, .25, [GrowArrow(ar[0]), FadeIn(bx[1])]), (0, .55, [GrowArrow(ar[1]), FadeIn(bx[2])]), (0, .85, [GrowArrow(ar[2]), FadeIn(bx[3])]),
                (1, .4, [FadeIn(nx)])]
        self.run(s, cues, col=[
            (0, "dates, amounts: filters", "violet", 0, .2),
            (1, "check them in code", "mint", 0, .55),
            (2, "filter before ranking", "mint", 0, .85),
            (4, "next: Citations and grounding", "plain", 1, .4),
        ])
        self.close(s)
