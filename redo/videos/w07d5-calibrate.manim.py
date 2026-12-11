"""3Blue1Brown-style twin of "Measure the judge against your labels" (w07d5-calibrate), Manim CE with LaTeX.
Each scene waits for its narration lines by their start times in the timeline, and is padded to its exact length.
The left half draws the idea; the right column shows the same short notes as the House 3D video, each on its line.
render: TIMELINE=.../w07d5-calibrate.timeline.json manim -r 2560,1440 --fps 30 w07d5-calibrate.manim.py MeasureJudge"""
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


class MeasureJudge(Scene):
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

        # 1 · Measure the judge
        s = "pickup"; self.title(1, "Measure the judge")
        an = VGroup(*[RoundedRectangle(corner_radius=0.05, width=0.5, height=0.35, stroke_color=BLUE, stroke_width=2) for _ in range(4)]).arrange(DOWN, buff=0.12).move_to([LX - 2.4, 1.0, 0])
        jd = node("judge", VIOLET, w=1.6, size=24).move_to([LX, 1.0, 0])
        lb = VGroup(node("pass", GREEN, w=1.2, h=0.5, size=20), node("fail", RED, w=1.2, h=0.5, size=20)).arrange(DOWN, buff=0.3).move_to([LX + 2.3, 1.0, 0])
        aa = VGroup(arr(an, jd), arr(jd, lb[0]), arr(jd, lb[1]))
        cl = T("a classifier", 22, VIOLET).next_to(jd, UP, buff=0.2)
        nv = T("never ship one unmeasured", 24, GOLD).move_to([LX, -1.4, 0])
        cues = [(0, .35, [FadeIn(an), FadeIn(jd), GrowArrow(aa[0]), FadeIn(cl)]), (0, .75, [Create(aa[1:]), FadeIn(lb)]), (1, .5, [FadeIn(nv)])]
        self.run(s, cues, col=[
            (0, "a judge is a classifier", "violet", 0, .35),
            (1, "it sorts: pass or fail", "plain", 0, .75),
            (3, "never ship one unmeasured", "sand", 1, .5),
        ])
        self.close(s)

        # 2 · A fraud model
        s = "fraud"; self.title(2, "A fraud model")
        tb = table([["fraud model", "LLM judge"], ["fraud", "a fail"], ["the fraud model", "the judge"], ["confirmed cases", "your labels"]], size=26).move_to([LX, 0.6, 0])
        q = VGroup(T("real frauds: caught?", 22, VIOLET), T("good payments: let through?", 22, VIOLET)).arrange(DOWN, buff=0.15).move_to([LX, 2.6, 0])
        cues = [(0, .4, [FadeIn(q[0])]), (0, .8, [FadeIn(q[1])]), (1, .1, [FadeIn(tb[0][0]), Create(tb[1])]), (1, .25, [FadeIn(tb[0][1])]), (1, .55, [FadeIn(tb[0][2])]), (1, .85, [FadeIn(tb[0][3])])]
        self.run(s, cues, col=[
            (0, "real frauds: caught?", "violet", 0, .4),
            (1, "good payments: let through?", "violet", 0, .8),
            (3, "a fail: plays the fraud", "mint", 1, .25),
            (4, "the judge: the fraud model", "mint", 1, .55),
            (5, "labels: confirmed cases", "mint", 1, .85),
        ])
        self.close(s)

        # 3 · Two rates
        s = "rates"; self.title(3, "Two rates")
        cm = table([["", "judge: fail", "judge: pass"], ["you: fail", "caught", "missed"], ["you: pass", "false fail", "agreed"]], size=24).move_to([LX, 1.2, 0])
        tp = eq(r"\text{TPR} = \frac{\text{caught}}{\text{your fails}}", 34, VIOLET).move_to([LX - 1.7, -1.4, 0])
        tn = eq(r"\text{TNR} = \frac{\text{agreed}}{\text{your passes}}", 34, VIOLET).move_to([LX + 1.7, -1.4, 0])
        cues = [(0, .2, [FadeIn(cm[0][0]), Create(cm[1])]), (0, .45, [FadeIn(cm[0][1])]), (0, .7, [Write(tp)]), (1, .25, [FadeIn(cm[0][2])]), (1, .7, [Write(tn)])]
        self.run(s, cues, col=[
            (0, "TPR: true positive rate", "violet", 0, .25),
            (1, "of your fails: judge fails too", "plain", 0, .7),
            (3, "TNR: true negative rate", "violet", 1, .25),
            (4, "of your passes: judge passes", "plain", 1, .7),
        ])
        self.close(s)

        # 4 · An example
        s = "example"; self.title(4, "An example")
        f1 = VGroup(*[Dot(radius=0.13, color=RED if i < 8 else DIM) for i in range(10)]).arrange(RIGHT, buff=0.12).move_to([LX - 0.6, 2.0, 0])
        t1 = T("TPR 80%", 26, VIOLET).next_to(f1, RIGHT, buff=0.4)
        f2 = VGroup(*[Square(0.18, stroke_width=0, fill_color=GREEN if i < 95 else DIM, fill_opacity=0.9) for i in range(100)]).arrange_in_grid(5, 20, buff=0.05).move_to([LX - 0.6, -0.2, 0])
        t2 = T("TNR 95%", 26, VIOLET).next_to(f2, RIGHT, buff=0.4)
        c1 = T("8 of 10 real fails caught", 20, DIM).next_to(f1, DOWN, buff=0.15)
        c2 = T("95 of 100 good answers passed", 20, DIM).next_to(f2, DOWN, buff=0.15)
        cues = [(0, .5, [FadeIn(f1), FadeIn(c1)]), (0, .85, [FadeIn(t1)]), (1, .5, [FadeIn(f2), FadeIn(c2)]), (1, .85, [FadeIn(t2)])]
        self.run(s, cues, col=[
            (0, "catches 8 of 10 real fails", "violet", 0, .5),
            (1, "passes 95 of 100 good ones", "violet", 1, .5),
        ])
        self.close(s)

        # 5 · Why not agreement?
        s = "raw"; self.title(5, "Why not agreement?")
        f2 = VGroup(*[Square(0.2, stroke_width=0, fill_color=GREEN if i < 95 else RED, fill_opacity=0.9) for i in range(100)]).arrange_in_grid(5, 20, buff=0.05).move_to([LX, 1.8, 0])
        q = T("say 95% are passes", 22, DIM).next_to(f2, DOWN, buff=0.15)
        pj = node("a judge that passes all", GOLD, w=3.6, size=22).move_to([LX, 0.1, 0])
        rs = VGroup(T("agreement: 95%", 26, GREEN), T("fails caught: 0%", 26, RED)).arrange(RIGHT, buff=0.8).move_to([LX, -1.3, 0])
        cues = [(0, .3, [FadeIn(f2)]), (0, .8, [FadeIn(q)]), (1, .35, [FadeIn(pj), FadeIn(rs[0])]), (1, .8, [FadeIn(rs[1])])]
        self.run(s, cues, col=[
            (0, "why not one agreement score?", "sand", 0, .3),
            (1, "say 95% are passes", "plain", 0, .8),
            (3, "pass all: agrees 95%", "danger", 1, .35),
            (4, "it catches nothing", "danger", 1, .8),
        ])
        self.close(s)

        # 6 · Train, dev, test
        s = "split"; self.title(6, "Train, dev, test")
        w = 6.0
        pr = [("train", 0.15, GOLD, "examples in the prompt"), ("dev", 0.425, BLUE, "where you tune"), ("test", 0.425, GREEN, "once, at the end")]
        bx = VGroup()
        x = LX - w / 2
        for nm, f, c, d in pr:
            r = Rectangle(width=w * f, height=0.9, stroke_color=c, stroke_width=2, fill_color=c, fill_opacity=0.2).move_to([x + w * f / 2, 1.4, 0])
            x += w * f
            bx.add(r)
        nl = VGroup(*[T(p[0], 22, p[2]).move_to(b) for p, b in zip(pr, bx)])
        pc = VGroup(T("10-20%", 18, GOLD).next_to(bx[0], UP, buff=0.1), T("40-45%", 18, BLUE).next_to(bx[1], UP, buff=0.1), T("40-45%", 18, GREEN).next_to(bx[2], UP, buff=0.1))
        ds = VGroup(*[T(p[0] + ": " + p[3], 22, p[2]) for p in pr]).arrange(DOWN, buff=0.2, aligned_edge=LEFT).move_to([LX, -0.9, 0])
        cues = [(0, .2, [FadeIn(bx), FadeIn(nl)]), (0, .7, [FadeIn(pc[0]), FadeIn(ds[0])]), (1, .3, [FadeIn(pc[1]), FadeIn(ds[1])]), (1, .75, [FadeIn(pc[2]), FadeIn(ds[2])])]
        self.run(s, cues, col=[
            (0, "split the labels in three", "violet", 0, .2),
            (1, "train: examples in the prompt", "plain", 0, .7),
            (3, "dev: where you tune", "plain", 1, .3),
            (4, "test: once, at the end", "mint", 1, .75),
        ])
        self.close(s)

        # 7 · How many labels
        s = "counts"; self.title(7, "How many labels")
        fq = node("FAQ: 30-50 passes, 30-50 fails", VIOLET, w=4.8, size=22).move_to([LX, 2.2, 0])
        fi = T("in each of dev and test", 20, DIM).next_to(fq, DOWN, buff=0.12)
        ey = VGroup(Rectangle(width=4.5, height=0.7, stroke_color=BLUE, fill_color=BLUE, fill_opacity=0.2), Rectangle(width=1.5, height=0.7, stroke_color=GREEN, fill_color=GREEN, fill_opacity=0.2)).arrange(RIGHT, buff=0).move_to([LX, 0.0, 0])
        el = VGroup(T("dev 75%", 20, BLUE).move_to(ey[0]), T("test 25%", 20, GREEN).move_to(ey[1]))
        eyl = T("Eugene Yan", 20, DIM).next_to(ey, UP, buff=0.12)
        lk = T("test: untouched until the end", 24, GREEN).move_to([LX, -1.6, 0])
        cues = [(0, .3, [FadeIn(fq)]), (0, .5, [FadeIn(fi)]), (0, .85, [FadeIn(ey), FadeIn(el), FadeIn(eyl)]), (1, .5, [FadeIn(lk)])]
        self.run(s, cues, col=[
            (0, "FAQ: 30-50 passes, 30-50 fails", "violet", 0, .3),
            (1, "in each of dev and test", "plain", 0, .5),
            (2, "Eugene Yan: 75% dev, 25% test", "plain", 0, .85),
            (4, "test: untouched until the end", "mint", 1, .5),
        ])
        self.close(s)

        # 8 · Tune, then test once
        s = "tune"; self.title(8, "Tune, then test once")
        bs = bars([92, 91, 70], ["dev TPR", "dev TNR", "test"], [BLUE, BLUE, RED], h=2.2, w=1.0, gap=1.3, vmax=100, vals_txt=["", "", ""]).move_to([LX, 0.6, 0])
        ln = DashedLine(bs[3].get_left() + UP * 2.2 * 0.9, bs[3].get_right() + UP * 2.2 * 0.9, color=GOLD)
        lnl = T("90%", 18, GOLD).next_to(ln, RIGHT, buff=0.1)
        of = T("test much worse: you fit the dev rows, not the rule", 20, RED).move_to([LX, -1.7, 0])
        fit(of, 6.6)
        cues = [(0, .35, [FadeIn(bs[3]), FadeIn(bs[0][:2]), FadeIn(bs[1][:2]), FadeIn(bs[2][:2]), Create(ln), FadeIn(lnl)]), (0, .8, [FadeIn(bs[0][2]), FadeIn(bs[1][2]), FadeIn(bs[2][2])]), (1, .5, [FadeIn(of)])]
        self.run(s, cues, col=[
            (0, "tune until both pass 90%", "violet", 0, .35),
            (1, "test: run once, at the end", "mint", 0, .8),
            (3, "test much worse than dev?", "danger", 1, .2),
            (4, "you overfit the judge", "danger", 1, .5),
            (5, "fit to dev rows, not the rule", "sand", 1, .85),
        ])
        self.close(s)

        # 9 · Critiques as examples
        s = "honeycomb"; self.title(9, "Critiques as examples")
        hc = T("Honeycomb: agreement with the expert", 20, DIM).move_to([LX, 2.6, 0])
        r1 = node("3 rounds: over 90%", VIOLET, w=3.4, size=22).move_to([LX, 1.5, 0])
        r2 = node("+ expert critiques as examples", GREEN, w=4.4, size=22).move_to([LX, 0.0, 0])
        ra = arr(r1, r2)
        up = T("agreement: up 15% to 20%", 26, GREEN).move_to([LX, -1.5, 0])
        cues = [(0, .3, [FadeIn(hc)]), (0, .75, [FadeIn(r1)]), (1, .35, [GrowArrow(ra), FadeIn(r2)]), (1, .8, [FadeIn(up)])]
        self.run(s, cues, col=[
            (0, "Honeycomb: a judge project", "plain", 0, .3),
            (1, "3 rounds: over 90% agreement", "violet", 0, .75),
            (3, "expert critiques as examples", "mint", 1, .35),
            (4, "agreement: up 15% to 20%", "mint", 1, .8),
        ])
        self.close(s)

        # 10 · Calibrate again
        s = "again"; self.title(10, "Calibrate again")
        ch = VGroup(node("a new judge model", GOLD, w=2.8, size=20), node("a new prompt", GOLD, w=2.8, size=20), node("new traffic", GOLD, w=2.8, size=20)).arrange(DOWN, buff=0.2).move_to([LX - 1.6, 0.8, 0])
        cb = node("calibrate again", VIOLET, w=2.4, size=22).move_to([LX + 2.0, 0.8, 0])
        aa = VGroup(*[arr(c, cb) for c in ch])
        ol = T("an old score: an old judge", 24, GOLD).move_to([LX, -1.6, 0])
        cues = [(0, .35, [FadeIn(ch), FadeIn(cb), Create(aa)]), (0, .8, [FadeIn(ol)])]
        self.run(s, cues, col=[
            (0, "any change: calibrate again", "violet", 0, .35),
            (1, "an old score: an old judge", "sand", 0, .8),
        ])
        self.close(s)

        # 11 · The moral
        s = "moral"; self.title(11, "The moral")
        rs = VGroup(T("two rates, not one", 24, GREEN), T("tune on dev", 24, GREEN), T("touch test once", 24, GREEN)).arrange(DOWN, buff=0.2).move_to([LX, 0.8, 0])
        nx = T("next: correct the fail rate", 26).move_to([LX, -1.6, 0])
        cues = [(0, .25, [FadeIn(rs[0])]), (0, .55, [FadeIn(rs[1])]), (0, .8, [FadeIn(rs[2])]), (1, .4, [FadeIn(nx)])]
        self.run(s, cues, col=[
            (0, "two rates, not one", "mint", 0, .25),
            (1, "tune on dev", "mint", 0, .55),
            (2, "touch test once", "mint", 0, .8),
            (4, "next: correct the fail rate", "plain", 1, .4),
        ])
        self.close(s)
