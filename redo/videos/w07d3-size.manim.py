"""3Blue1Brown-style twin of "How many cases, and an honest set" (w07d3-size), Manim CE with LaTeX.
Each scene waits for its narration lines by their start times in the timeline, and is padded to its exact length.
The left half draws the idea; the right column shows the same short notes as the House 3D video, each on its line.
render: TIMELINE=.../w07d3-size.timeline.json manim -r 2560,1440 --fps 30 w07d3-size.manim.py CaseCount"""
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
           ("≈", r"$\approx$"), ("√", r"$\surd$"), ("−", r"$-$"), ("÷", r"$\div$"), ("±", r"$\pm$"), ("≥", r"$\geq$"), ("≤", r"$\leq$"), ("≠", r"$\neq$"), ("…", r"\dots{}"), ("    ", r"\quad "), ("<", r"$<$"), (">", r"$>$"), ("|", r"$|$")]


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


class CaseCount(Scene):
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

        # 1 · How many cases?
        s = "pickup"; self.title(1, "How many cases?")
        bs = bars([35, 100], ["to start", "in CI, later"], [VIOLET, GREEN], h=2.4, w=1.2, gap=1.6, vals_txt=["20 to 50", "100+"]).move_to([LX, 1.0, 0])
        ci = T("CI: a test run on each change", 22, DIM).move_to([LX, -1.3, 0])
        cues = [(0, .3, [FadeIn(bs[3]), FadeIn(VGroup(bs[0][0], bs[1][0], bs[2][0]))]), (1, .4, [FadeIn(ci)]), (1, .8, [FadeIn(VGroup(bs[0][1], bs[1][1], bs[2][1]))])]
        self.run(s, cues, col=[
            (0, "start small, then grow", "violet", 0, .2),
            (1, "Anthropic: 20 to 50 tasks", "plain", 0, .5),
            (2, "early changes: big effects", "plain", 0, .85),
            (4, "CI: a test run on each change", "violet", 1, .4),
            (5, "grows to 100 cases or more", "mint", 1, .8),
        ])
        self.close(s)

        # 2 · Error bars
        s = "bars"; self.title(2, "Error bars")
        nl = NumberLine(x_range=[0, 100, 10], length=6.0, color=DIM, include_numbers=False).move_to([LX, 0.6, 0])
        lo, hi, mv = 62, 98, 80
        iv = Line(nl.n2p(lo), nl.n2p(hi), color=VIOLET, stroke_width=10, stroke_opacity=0.5)
        md = Dot(nl.n2p(mv), color=GOLD, radius=0.1)
        ml = T("measured", 20, GOLD).next_to(md, UP, buff=0.2)
        il = T("95% interval: the true rate, probably", 22, VIOLET).next_to(nl, DOWN, buff=0.35)
        br = BraceBetweenPoints(nl.n2p(mv), nl.n2p(hi), UP, color=GREEN).shift(UP * 0.35)
        bl = T("margin: half the width", 20, GREEN).next_to(br, UP, buff=0.1)
        cues = [(0, .1, [Create(nl)]), (0, .3, [GrowFromCenter(iv)]), (0, .5, [FadeIn(md), FadeIn(ml)]), (0, .85, [FadeIn(il)]), (1, .3, [GrowFromCenter(br), FadeIn(bl)])]
        self.run(s, cues, col=[
            (0, "small sets: wide error bars", "sand", 0, .1),
            (1, "confidence interval", "violet", 0, .3),
            (2, "where the true rate lies", "plain", 0, .5),
            (3, "95%: right 95 times in 100", "plain", 0, .85),
            (5, "margin: half its width", "violet", 1, .3),
            (6, "truth, either side of you", "plain", 1, .75),
        ])
        self.close(s)

        # 3 · A worked case
        s = "eugene"; self.title(3, "A worked case")
        nl = NumberLine(x_range=[0, 7, 1], length=6.0, color=DIM, include_numbers=True, font_size=22).move_to([LX, 0.6, 0])
        iv = Line(nl.n2p(0.6), nl.n2p(5.4), color=VIOLET, stroke_width=10, stroke_opacity=0.5)
        md = Dot(nl.n2p(3), color=GOLD, radius=0.1)
        tg = DashedLine(nl.n2p(5) + UP * 0.8, nl.n2p(5) + DOWN * 0.4, color=RED)
        tl = T("target: under 5%", 20, RED).next_to(tg, UP, buff=0.1)
        gv = T("200 samples, 3% defects: 0.6% to 5.4%", 24, VIOLET).move_to([LX, 2.4, 0])
        fit(gv, 6.6)
        nc = T("the range crosses 5%: no claim", 24, RED).move_to([LX, -1.3, 0])
        cues = [(0, .2, [Create(nl)]), (0, .4, [FadeIn(gv), FadeIn(md)]), (0, .8, [GrowFromCenter(iv)]), (1, .3, [Create(tg), FadeIn(tl)]), (1, .75, [FadeIn(nc)])]
        self.run(s, cues, col=[
            (0, "Eugene Yan: a worked case", "plain", 0, .15),
            (1, "200 samples, 3% defects", "violet", 0, .35),
            (2, "95%: 0.6% to 5.4%", "violet", 0, .8),
            (4, "the range crosses 5%", "danger", 1, .3),
            (5, "no claim: under 5%", "danger", 1, .75),
        ])
        self.close(s)

        # 4 · Why 4x only halves it
        s = "formula"; self.title(4, "Why 4x only halves it")
        fm = eq(r"\text{margin} \approx 2\sqrt{\frac{r(1-r)}{n}}", 48, VIOLET).move_to([LX, 1.6, 0])
        lg = T("r: the rate,  n: the cases", 22, DIM).next_to(fm, DOWN, buff=0.3)
        f2 = eq(r"n \to 4n: \quad \sqrt{4} = 2, \text{ so the margin halves}", 32, GREEN).move_to([LX, -1.0, 0])
        fit(f2, 6.6)
        cues = [(0, .3, [Write(fm)]), (0, .75, [FadeIn(lg)]), (1, .3, [Indicate(fm, color=GOLD)]), (1, .75, [FadeIn(f2)])]
        self.run(s, cues, col=[
            (0, "margin ≈ 2 × √(r(1−r) ÷ n)", "violet", 0, .3),
            (1, "r: the rate, n: the cases", "plain", 0, .75),
            (3, "n sits under a square root", "sand", 1, .3),
            (4, "4x the cases: half the margin", "mint", 1, .75),
        ])
        self.close(s)

        # 5 · Twenty cases
        s = "twenty"; self.title(5, "Twenty cases")
        gv = T("20 cases, 16 pass: 80%", 26, VIOLET).move_to([LX, 2.4, 0])
        mg = eq(r"2\sqrt{\frac{0.8 \times 0.2}{20}} \approx 0.18", 40, INK).move_to([LX, 1.1, 0])
        nl = NumberLine(x_range=[50, 100, 10], length=6.0, color=DIM, include_numbers=True, font_size=22).move_to([LX, -0.8, 0])
        iv = Line(nl.n2p(62), nl.n2p(98), color=GOLD, stroke_width=10, stroke_opacity=0.5)
        p8 = Dot(nl.n2p(80), color=VIOLET, radius=0.1)
        p9 = Dot(nl.n2p(90), color=GREEN, radius=0.1)
        nt = T("80% or 90%? no telling", 22, RED).next_to(nl, DOWN, buff=0.5)
        cues = [(0, .3, [FadeIn(gv)]), (0, .8, [Write(mg)]), (1, .3, [Create(nl), GrowFromCenter(iv), FadeIn(p8)]), (1, .8, [FadeIn(p9), FadeIn(nt)])]
        self.run(s, cues, col=[
            (0, "20 cases, 16 pass: 80%", "violet", 0, .3),
            (1, "margin: about 0.18", "plain", 0, .8),
            (3, "18 points either way", "sand", 1, .3),
            (4, "80% vs 90%: no telling", "danger", 1, .8),
        ])
        self.close(s)

        # 6 · Tuned by accident
        s = "holdout"; self.title(6, "Tuned by accident")
        tw = node("prompt tweaks", GOLD, w=2.4, size=22).move_to([LX - 1.8, 1.8, 0])
        cs = VGroup(*[node("pass", GREEN, w=1.0, h=0.5, size=18) for _ in range(6)]).arrange_in_grid(2, 3, buff=0.12).move_to([LX + 1.6, 1.8, 0])
        a1 = arr(tw, cs)
        ex = VGroup(person(BLUE, size=20), page("the practice exam", BLUE, w=1.2, h=1.4, lines=3, size=20)).arrange(RIGHT, buff=0.4).move_to([LX - 1.0, -0.6, 0])
        hl = node("a holdout catches it", GREEN, w=3.2, size=22).move_to([LX, -2.3, 0])
        cues = [(0, .45, [FadeIn(tw)]), (0, .85, [GrowArrow(a1), FadeIn(cs)]), (1, .4, [FadeIn(ex)]), (1, .9, [FadeIn(hl)])]
        self.run(s, cues, col=[
            (0, "error bars: noise only", "plain", 0, .2),
            (1, "not a set tuned by accident", "sand", 0, .45),
            (2, "tweak until every case passes", "sand", 0, .85),
            (4, "the prompt fits those cases", "danger", 1, .3),
            (5, "a memorized practice exam", "danger", 1, .6),
            (6, "a holdout catches this", "mint", 1, .9),
        ])
        self.close(s)

        # 7 · The holdout
        s = "howto"; self.title(7, "The holdout")
        al = VGroup(*[Square(0.4, stroke_color=BLUE if i % 5 else GOLD, stroke_width=2, fill_color=BLUE if i % 5 else GOLD, fill_opacity=0.25) for i in range(20)]).arrange_in_grid(2, 10, buff=0.08).move_to([LX, 2.0, 0])
        mn = page("main set: 4/5", BLUE, w=1.5, h=1.6, lines=4).move_to([LX - 1.7, -0.2, 0])
        ho = page("holdout.jsonl: 1/5", GOLD, w=1.5, h=1.6, lines=4).move_to([LX + 1.7, -0.2, 0])
        vs = T("compare pass rates", 20, DIM).move_to([LX, -0.1, 0])
        gp = T("a big gap: fixes help only studied cases", 22, RED).move_to([LX, -2.2, 0])
        fit(gp, 6.6)
        cues = [(0, .1, [FadeIn(al)]), (0, .3, [FadeIn(mn), FadeIn(ho)]), (0, .9, [FadeIn(vs)]), (1, .4, [FadeIn(gp)])]
        self.run(s, cues, col=[
            (0, "a fifth: holdout.jsonl", "violet", 0, .2),
            (1, "rarely look at it", "plain", 0, .4),
            (2, "run it before a release", "plain", 0, .65),
            (3, "compare the two pass rates", "plain", 0, .9),
            (5, "gap: fixes help studied cases", "danger", 1, .4),
        ])
        self.close(s)

        # 8 · Keep it current
        s = "accounts"; self.title(8, "Keep it current")
        qa = VGroup(node("a new bug", RED, w=2.2, size=22), node("a new account", BLUE, w=2.4, size=22)).arrange(RIGHT, buff=0.7).move_to([LX, 2.0, 0])
        qaa = arr(qa[0], qa[1])
        cr = VGroup(node("a user bug report", RED, w=2.6, size=22), node("a new case", GREEN, w=2.2, size=22)).arrange(RIGHT, buff=0.7).move_to([LX, 0.3, 0])
        cra = arr(cr[0], cr[1])
        dc = VGroup(node("a changed doc", GOLD, w=2.4, size=22), node("its cases, same PR", GREEN, w=2.8, size=22)).arrange(RIGHT, buff=0.5).move_to([LX, -1.4, 0])
        dca = arr(dc[0], dc[1])
        cues = [(0, .35, [FadeIn(qa), GrowArrow(qaa)]), (1, .3, [FadeIn(cr), GrowArrow(cra)]), (1, .65, [FadeIn(dc[0])]), (1, .9, [GrowArrow(dca), FadeIn(dc[1])])]
        self.run(s, cues, col=[
            (0, "a new bug: a new account", "plain", 0, .35),
            (1, "a changed rule: same release", "plain", 0, .8),
            (3, "each reported bug: a case", "mint", 1, .3),
            (4, "doc change: update its cases", "mint", 1, .65),
            (5, "in the same pull request", "mint", 1, .9),
        ])
        self.close(s)

        # 9 · Test the test set
        s = "core"; self.title(9, "Test the test set")
        bs = bars([42, 95], ["first", "after fixes"], [RED, GREEN], h=2.6, w=1.2, gap=1.6, vmax=100, vals_txt=["42%", "95%"]).move_to([LX, 0.7, 0])
        cb = T("CORE-Bench: one model, one test", 22, DIM).next_to(bs, DOWN, buff=0.55)
        fx = T("grader bugs fixed, a less strict setup", 22, GOLD).move_to([LX, -2.3, 0])
        cues = [(0, .4, [FadeIn(bs[3]), FadeIn(bs[0][0]), FadeIn(bs[1][0]), FadeIn(bs[2][0]), FadeIn(cb)]), (1, .4, [FadeIn(fx)]), (1, .85, [FadeIn(bs[0][1]), FadeIn(bs[1][1]), FadeIn(bs[2][1])])]
        self.run(s, cues, col=[
            (0, "test the test set too", "violet", 0, .2),
            (1, "CORE-Bench: tests AI agents", "plain", 0, .55),
            (3, "grader bugs fixed", "sand", 1, .3),
            (4, "a less strict setup", "sand", 1, .5),
            (5, "score: 42% to 95%", "mint", 1, .85),
        ])
        self.close(s)

        # 10 · lint_testset.py
        s = "lint"; self.title(10, "lint_testset.py")
        bx, ar = chain(["testset.jsonl", "lint_testset.py", "the bot"], [BLUE, VIOLET, DIM], w=2.4, buff=0.4)
        g = fit(VGroup(bx, ar), 6.6).move_to([LX, 1.6, 0])
        er = VGroup(T("a missing heading", 24, RED), T("a fact not in its source", 24, RED)).arrange(DOWN, buff=0.2).move_to([LX, -0.6, 0])
        cues = [(0, .3, [FadeIn(bx), Create(ar)]), (1, .35, [FadeIn(er[0])]), (1, .75, [FadeIn(er[1])])]
        self.run(s, cues, col=[
            (0, "runs before the bot runs", "plain", 0, .3),
            (1, "linter: checks simple mistakes", "violet", 0, .75),
            (3, "a missing heading", "danger", 1, .35),
            (4, "a fact not in its source", "danger", 1, .75),
        ])
        self.close(s)

        # 11 · The moral
        s = "moral"; self.title(11, "The moral")
        rs = VGroup(node("20 to 50", GREEN, w=2.0, size=22), node("error bars", GREEN, w=2.0, size=22), node("a holdout", GREEN, w=2.0, size=22), node("keep current", GREEN, w=2.0, size=22), node("test the set", GREEN, w=2.0, size=22)).arrange_in_grid(2, 3, buff=0.2).move_to([LX, 1.0, 0])
        fit(rs, 6.6)
        nx = T("next: Code checks", 26).move_to([LX, -1.6, 0])
        cues = [(0, .15, [FadeIn(rs[0])]), (0, .35, [FadeIn(rs[1])]), (0, .5, [FadeIn(rs[2])]), (0, .7, [FadeIn(rs[3])]), (0, .9, [FadeIn(rs[4])]), (1, .4, [FadeIn(nx)])]
        self.run(s, cues, col=[
            (0, "start with 20 to 50", "mint", 0, .15),
            (1, "read the error bars", "mint", 0, .35),
            (2, "keep a holdout", "mint", 0, .5),
            (3, "keep the set current", "mint", 0, .7),
            (4, "test the test set", "mint", 0, .9),
            (6, "next: Code checks", "plain", 1, .4),
        ])
        self.close(s)
