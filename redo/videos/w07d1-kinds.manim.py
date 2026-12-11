"""3Blue1Brown-style twin of "Evals next to your tests, in two kinds" (w07d1-kinds), Manim CE with LaTeX.
Each scene waits for its narration lines by their start times in the timeline, and is padded to its exact length.
The left half draws the idea; the right column shows the same short notes as the House 3D video, each on its line.
render: TIMELINE=.../w07d1-kinds.timeline.json manim -r 2560,1440 --fps 30 w07d1-kinds.manim.py EvalKinds"""
import json, os
from manim import *

TL = json.load(open(os.environ["TIMELINE"]))
SC = {s["id"]: s for s in TL["scenes"]}
BG, INK, DIM = "#0f1013", "#ece6da", "#6b6f7a"
BLUE, GREEN, RED, GOLD, VIOLET = "#58c4dd", "#83c167", "#fc6255", "#f0c674", "#b294f0"
config.background_color = BG

TEX_ESC = {"\\": r"\textbackslash{}", "&": r"\&", "%": r"\%", "$": r"\$", "#": r"\#", "_": r"\_",
           "{": r"\{", "}": r"\}", "~": r"$\sim$", "^": r"\textasciicircum{}"}
TEX_SUB = [(r"\textasciicircum{}k", "$^k$"), (r"\textasciicircum{}3", "$^3$"), (r"\textasciicircum{}10", "$^{10}$"), ("--", "-{}-"), ("<b>", r"\textbf{"), ("</b>", "}"), ("<i>", r"\emph{"), ("</i>", "}"), ("<tt>", r"\texttt{"), ("</tt>", "}"),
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


class EvalKinds(Scene):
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

        # 1 · Tests you already write
        s = "pickup"; self.title(1, "Tests you already write")
        fe = VGroup(T("fixed questions", 26, VIOLET), T("several trials", 26, VIOLET), T("a score", 26, VIOLET)).arrange(RIGHT, buff=0.5).move_to([LX, 2.3, 0])
        fit(fe, 6.6)
        bx, ar = chain(["fixed accounts", "the fee function", "assert"], [BLUE, VIOLET, GREEN], w=2.6, buff=0.4)
        g = fit(VGroup(bx, ar), 6.6).move_to([LX, 0.2, 0])
        tl = T("a test you already write", 22, DIM).next_to(g, DOWN, buff=0.25)
        cues = [(0, .3, [FadeIn(fe)]), (0, .75, [FadeIn(tl)]), (1, .2, [FadeIn(bx[0])]), (1, .5, [Create(ar[0]), FadeIn(bx[1])]), (1, .8, [Create(ar[1]), FadeIn(bx[2])])]
        self.run(s, cues, col=[
            (0, "fixed questions, trials, score", "violet", 0, .3),
            (1, "you write these already", "plain", 0, .75),
            (3, "load fixed accounts", "plain", 1, .2),
            (4, "call the function", "plain", 1, .5),
            (5, "assert on the result", "mint", 1, .8),
        ])
        self.close(s)

        # 2 · Test by test
        s = "map"; self.title(2, "Test by test")
        tb = table([["test", "eval"], ["unit test", "code check"], ["integration test", "whole-bot run"], ["regression suite", "regression eval"], ["fixtures", "the test set"]], size=26).move_to([LX, 0.0, 0])
        fit(tb, 6.6)
        df = T("an eval: fixed inputs, a score each, a pass rate", 22, VIOLET).move_to([LX, 2.4, 0])
        fit(df, 6.6)
        cues = [(0, .3, [FadeIn(df)]), (0, .85, [FadeIn(tb[0][0]), Create(tb[1])]), (1, .3, [FadeIn(tb[0][1])]), (1, .75, [FadeIn(tb[0][2])]), (2, .3, [FadeIn(tb[0][3])]), (2, .75, [FadeIn(tb[0][4])])]
        self.run(s, cues, col=[
            (0, "an eval: a repeatable test", "violet", 0, .25),
            (1, "fixed inputs, a score each", "plain", 0, .6),
            (2, "a pass rate to track", "plain", 0, .85),
            (4, "unit test: a code check", "mint", 1, .3),
            (5, "integration: a whole-bot run", "mint", 1, .75),
            (6, "regression suite: past bugs", "mint", 2, .3),
            (7, "fixtures: the test set", "mint", 2, .75),
        ])
        self.close(s)

        # 3 · Assert on the text?
        s = "assert"; self.title(3, "Assert on the text?")
        an = node("“The late fee is thirty dollars.”", INK, w=5.4, size=24).move_to([LX, 2.0, 0])
        ex = VGroup(T("exact assert: == “$30”", 24), T("fail (a false fail)", 24, RED)).arrange(DOWN, buff=0.12).move_to([LX - 1.6, 0.0, 0])
        ck = VGroup(T("check: the fee is $30", 24), T("pass, any wording", 24, GREEN)).arrange(DOWN, buff=0.12).move_to([LX + 1.6, 0.0, 0])
        fit(VGroup(ex, ck), 6.6)
        aa = VGroup(arr(an, ex), arr(an, ck))
        cues = [(0, .3, [FadeIn(an)]), (0, .6, [GrowArrow(aa[0]), FadeIn(ex[0])]), (0, .8, [FadeIn(ex[1])]), (1, .3, [GrowArrow(aa[1]), FadeIn(ck[0])]), (1, .75, [FadeIn(ck[1])])]
        self.run(s, cues, col=[
            (0, "“$30” vs “thirty dollars”", "plain", 0, .35),
            (1, "exact assert: a false fail", "danger", 0, .75),
            (3, "check the one fact", "mint", 1, .3),
            (4, "any wording passes", "mint", 1, .75),
        ])
        self.close(s)

        # 4 · Three warnings
        s = "warn"; self.title(4, "Three warnings")
        ws = VGroup(node("1. below 100% can be normal", VIOLET, w=5.0, size=22), node("2. a case can flip per run", VIOLET, w=5.0, size=22), node("3. a grader can be wrong", VIOLET, w=5.0, size=22)).arrange(DOWN, buff=0.3).move_to([LX, 0.8, 0])
        sv = T("70%: evals that really test the system", 22, GREEN).move_to([LX, -1.6, 0])
        cues = [(0, .25, [FadeIn(ws[0])]), (0, .7, [FadeIn(sv)]), (1, .3, [FadeIn(ws[1])]), (1, .75, [FadeIn(ws[2])])]
        self.run(s, cues, col=[
            (0, "1. below 100% can be normal", "violet", 0, .25),
            (1, "70%: evals that really test", "plain", 0, .7),
            (3, "2. a case can flip per run", "violet", 1, .3),
            (4, "3. a grader can be wrong", "violet", 1, .75),
        ])
        self.close(s)

        # 5 · Three levels, by cost
        s = "levels"; self.title(5, "Three levels, by cost")
        lv = VGroup(node("1. assertions: every change", GREEN, w=5.0, size=22), node("2. trace reviews: scheduled", GOLD, w=5.0, size=22), node("3. A/B tests: a mature product", RED, w=5.0, size=22)).arrange(DOWN, buff=0.3).move_to([LX + 0.3, 0.6, 0])
        cs = Arrow([LX - 2.9, 1.6, 0], [LX - 2.9, -0.4, 0], color=DIM, stroke_width=3)
        cl = T("cost", 22, DIM).next_to(cs, LEFT, buff=0.1)
        cues = [(0, .4, [GrowArrow(cs), FadeIn(cl)]), (1, .3, [FadeIn(lv[0])]), (1, .6, [FadeIn(lv[1])]), (1, .85, [FadeIn(lv[2])])]
        self.run(s, cues, col=[
            (0, "three levels, by cost", "violet", 0, .4),
            (2, "1. assertions: every change", "plain", 1, .3),
            (3, "2. trace reviews: scheduled", "plain", 1, .6),
            (4, "3. A/B tests: a mature product", "plain", 1, .85),
        ])
        self.close(s)

        # 6 · 40% or 100%?
        s = "two"; self.title(6, "40% or 100%?")
        rp = T("Monday report", 24, DIM).move_to([LX, 2.4, 0])
        bs = bars([40, 100], ["eval A", "eval B"], [GOLD, GREEN], h=2.4, w=1.2, gap=1.4, vals_txt=["40%", "100%"]).move_to([LX, 0.4, 0])
        qq = T("which one is bad news?", 26, VIOLET).move_to([LX, -1.9, 0])
        cues = [(0, .3, [FadeIn(rp)]), (0, .6, [FadeIn(bs)]), (1, .2, [FadeIn(qq)])]
        self.run(s, cues, col=[
            (0, "one rate hides a question", "sand", 0, .25),
            (2, "which one is bad news?", "violet", 1, .2),
            (3, "it depends on the question", "plain", 1, .7),
        ])
        self.close(s)

        # 7 · Two kinds of eval
        s = "kinds"; self.title(7, "Two kinds of eval")
        ax = Axes(x_range=[0, 4, 1], y_range=[0, 100, 50], x_length=5.0, y_length=2.8, tips=False, axis_config={"color": DIM, "include_ticks": False}).move_to([LX, 0.6, 0])
        cp = ax.plot(lambda x: 20 + 15 * x, x_range=[0, 4], color=VIOLET)
        rg = ax.plot(lambda x: 98, x_range=[0, 4], color=GREEN)
        lc = T("capability: a hill to climb", 22, VIOLET).move_to(ax.c2p(2.9, 35))
        lr = T("regression: near 100%", 22, GREEN).next_to(ax.c2p(0.2, 98), DR, buff=0.12)
        cues = [(0, .2, [Create(ax)]), (0, .55, [Create(cp)]), (0, .8, [FadeIn(lc)]), (1, .3, [Create(rg)]), (1, .75, [FadeIn(lr)])]
        self.run(s, cues, col=[
            (0, "capability: what is weak?", "violet", 0, .3),
            (1, "starts low: a hill to climb", "plain", 0, .8),
            (3, "regression: still works?", "violet", 1, .3),
            (4, "stays near 100%", "mint", 1, .8),
        ])
        self.close(s)

        # 8 · Two payment routes
        s = "routes"; self.title(8, "Two payment routes")
        pl = VGroup(T("new route: a pilot", 24, VIOLET), T("climbs month by month", 20, DIM)).arrange(DOWN, buff=0.1).move_to([LX - 1.7, 2.1, 0])
        ol = VGroup(T("old route: real money", 24, GREEN), T("must never drop", 20, DIM)).arrange(DOWN, buff=0.1).move_to([LX + 1.7, 2.1, 0])
        tb = table([["bill-pay bot", "eval", "score"], ["two-part answers", "capability", "40%"], ["the $30 late fee", "regression", "100%"]], size=24).move_to([LX, 0.0, 0])
        fit(tb, 6.6)
        bd = T("40%: a plan.  Below 100% on the fee: bad news.", 22, RED).move_to([LX, -2.0, 0])
        fit(bd, 6.6)
        cues = [(0, .3, [FadeIn(pl)]), (0, .75, [FadeIn(ol)]), (1, .2, [FadeIn(tb[0][0]), Create(tb[1])]), (1, .45, [FadeIn(tb[0][1])]), (1, .85, [FadeIn(tb[0][2])]), (2, .4, [FadeIn(bd)])]
        self.run(s, cues, col=[
            (0, "pilot: success rate climbs", "plain", 0, .3),
            (1, "old route: must never drop", "plain", 0, .75),
            (3, "pilot: a capability eval", "violet", 1, .3),
            (4, "old route: a regression eval", "mint", 1, .7),
            (6, "40%: a plan", "violet", 2, .25),
            (7, "below 100%: the bad news", "danger", 2, .7),
        ])
        self.close(s)

        # 9 · Saturated
        s = "saturate"; self.title(9, "Saturated")
        bs = bars([30, 80], ["at first", "a year on"], [VIOLET, GOLD], h=2.4, w=1.2, gap=1.4, vmax=100, vals_txt=["about 30%", "over 80%"]).move_to([LX, 0.9, 0])
        sw = T("SWE-bench Verified, a public coding test", 22, DIM).next_to(bs, DOWN, buff=0.55)
        mv = node("at 100%: saturated, move to regression", GREEN, w=5.6, size=22).move_to([LX, -2.2, 0])
        cues = [(0, .2, [FadeIn(mv)]), (1, .3, [FadeIn(sw), FadeIn(bs[3])]), (1, .55, [FadeIn(VGroup(bs[0][0], bs[1][0], bs[2][0]))]), (1, .85, [FadeIn(VGroup(bs[0][1], bs[1][1], bs[2][1]))])]
        self.run(s, cues, col=[
            (0, "at 100%: saturated", "sand", 0, .2),
            (1, "no hill left to climb", "plain", 0, .5),
            (2, "move it to regression", "mint", 0, .8),
            (4, "about 30% to over 80%", "violet", 1, .65),
            (5, "in about a year", "plain", 1, .9),
        ])
        self.close(s)

        # 10 · Benchmarks are not evals
        s = "bench"; self.title(10, "Benchmarks are not evals")
        bm = VGroup(T("benchmarks", 28, INK), T("MMLU, GPQA Diamond", 22, DIM), T("pick a starting model", 22)).arrange(DOWN, buff=0.15)
        pe = VGroup(T("product evals", 28, GREEN), T("your prompts, retrieval, code", 22, DIM), T("your $30 fee", 22)).arrange(DOWN, buff=0.15)
        VGroup(bm, pe).arrange(RIGHT, buff=0.8).move_to([LX, 0.8, 0])
        fit(VGroup(bm, pe), 6.6)
        kp = T("knows physics, forgets the $30 fee", 22, GOLD).move_to([LX, -1.8, 0])
        cues = [(0, .3, [FadeIn(bm[0])]), (0, .55, [FadeIn(bm[1])]), (0, .85, [FadeIn(bm[2])]), (1, .25, [FadeIn(pe[0])]), (1, .55, [FadeIn(pe[1:])]), (1, .85, [FadeIn(kp)])]
        self.run(s, cues, col=[
            (0, "benchmarks: general tasks", "plain", 0, .3),
            (1, "such as MMLU, GPQA Diamond", "plain", 0, .55),
            (2, "use: pick a starting model", "plain", 0, .85),
            (4, "product evals: your task", "mint", 1, .25),
            (5, "prompts, retrieval and code", "mint", 1, .55),
            (6, "knows physics, forgets $30", "sand", 1, .85),
        ])
        self.close(s)

        # 11 · The moral
        s = "moral"; self.title(11, "The moral")
        hl = VGroup(node("a hill to climb", VIOLET, w=2.8, size=24), node("a floor that holds", GREEN, w=2.8, size=24)).arrange(RIGHT, buff=0.5).move_to([LX, 1.2, 0])
        nx = T("next: when to write evals", 26).move_to([LX, -1.6, 0])
        cues = [(0, .6, [FadeIn(hl[0])]), (0, .85, [FadeIn(hl[1])]), (1, .4, [FadeIn(nx)])]
        self.run(s, cues, col=[
            (0, "map evals onto your tests", "mint", 0, .3),
            (1, "capability: a hill to climb", "mint", 0, .6),
            (2, "regression: a floor to hold", "mint", 0, .85),
            (4, "next: when to write evals", "plain", 1, .4),
        ])
        self.close(s)
