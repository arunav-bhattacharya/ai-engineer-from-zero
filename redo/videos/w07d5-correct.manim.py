"""3Blue1Brown-style twin of "Correct the fail rate of the judge" (w07d5-correct), Manim CE with LaTeX.
Each scene waits for its narration lines by their start times in the timeline, and is padded to its exact length.
The left half draws the idea; the right column shows the same short notes as the House 3D video, each on its line.
render: TIMELINE=.../w07d5-correct.timeline.json manim -r 2560,1440 --fps 30 w07d5-correct.manim.py CorrectRate"""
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


class CorrectRate(Scene):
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

        # 1 · The raw fail rate is off
        s = "pickup"; self.title(1, "The raw fail rate is off")
        jd = node("judge: fail", VIOLET, w=2.2, size=22).move_to([LX - 1.8, 0.8, 0])
        so = VGroup(node("real fails caught", GREEN, w=3.0, size=20), node("good answers, failed by mistake", RED, w=3.0, size=18)).arrange(DOWN, buff=0.4).move_to([LX + 1.6, 0.8, 0])
        fit(so, 3.2)
        aa = VGroup(arr(so[0], jd), arr(so[1], jd))
        of = T("its raw fail rate is off", 24, GOLD).move_to([LX, -1.4, 0])
        cues = [(0, .3, [FadeIn(jd)]), (0, .7, [FadeIn(of)]), (1, .35, [FadeIn(so[0]), GrowArrow(aa[0])]), (1, .75, [FadeIn(so[1]), GrowArrow(aa[1])])]
        self.run(s, cues, col=[
            (0, "a good judge still errs", "plain", 0, .3),
            (1, "its raw fail rate is off", "sand", 0, .7),
            (3, "real fails that it catches", "violet", 1, .35),
            (4, "good answers failed by mistake", "danger", 1, .75),
        ])
        self.close(s)

        # 2 · 22 fails, not 20
        s = "hundred"; self.title(2, "22 fails, not 20")
        gd = VGroup(*[Square(0.26, stroke_width=0, fill_color=RED if i < 20 else GREEN, fill_opacity=0.35) for i in range(100)]).arrange_in_grid(5, 20, buff=0.05).move_to([LX, 1.6, 0])
        rt = T("100 answers, 20 real fails;  TPR 90%, TNR 95%", 20, DIM).next_to(gd, UP, buff=0.15)
        fit(rt, 6.6)
        ca = VGroup(*[gd[i].copy().set_fill(RED, 1) for i in range(18)])
        fa = VGroup(*[gd[i].copy().set_fill(GOLD, 1) for i in (25, 41, 63, 88)])
        ls = VGroup(T("caught: 18", 22, GREEN), T("false fails: 4", 22, RED)).arrange(RIGHT, buff=0.8).move_to([LX, 0.1, 0])
        rp = T("reports 22, not 20", 28, GOLD).move_to([LX, -1.3, 0])
        cues = [(0, .3, [FadeIn(gd)]), (0, .75, [FadeIn(rt)]), (1, .25, [FadeIn(ca), FadeIn(ls[0])]), (1, .55, [FadeIn(fa), FadeIn(ls[1])]), (1, .85, [FadeIn(rp)])]
        self.run(s, cues, col=[
            (0, "20 real fails", "plain", 0, .3),
            (1, "TPR 90%, TNR 95%", "violet", 0, .75),
            (3, "catches 18 of 20", "mint", 1, .25),
            (4, "5% of 80 good: 4", "danger", 1, .55),
            (5, "reports 22, not 20", "sand", 1, .85),
        ])
        self.close(s)

        # 3 · Undo it
        s = "formula"; self.title(3, "Undo it")
        fm = eq(r"\text{true rate} = \frac{\text{observed} + \text{TNR} - 1}{\text{TPR} + \text{TNR} - 1}", 40, INK).move_to([LX, 1.0, 0])
        fit(fm, 6.6)
        kn = T("you know both rates", 22, DIM).move_to([LX, 2.6, 0])
        cues = [(0, .25, [FadeIn(kn)]), (0, .75, [Write(fm)]), (1, .8, [Indicate(fm, color=GREEN)])]
        self.run(s, cues, col=[
            (0, "you know both rates", "plain", 0, .25),
            (1, "top: observed + TNR − 1", "violet", 0, .75),
            (2, "bottom: TPR + TNR − 1", "violet", 1, .35),
            (3, "top ÷ bottom: the true rate", "mint", 1, .8),
        ])
        self.close(s)

        # 4 · Run it backwards
        s = "backwards"; self.title(4, "Run it backwards")
        t1 = eq(r"\text{top} = 0.22 + 0.95 - 1 = 0.17", 36, VIOLET).move_to([LX, 2.0, 0])
        t2 = eq(r"\text{bottom} = 0.90 + 0.95 - 1 = 0.85", 36, VIOLET).move_to([LX, 0.8, 0])
        t3 = eq(r"\frac{0.17}{0.85} = 20\%", 48, GREEN).move_to([LX, -1.0, 0])
        cues = [(0, .3, [Write(t1)]), (1, .1, [Write(t2)]), (1, .75, [Write(t3)])]
        self.run(s, cues, col=[
            (0, "top: 0.22 + 0.95 − 1", "violet", 0, .3),
            (1, "top = 0.17", "plain", 0, .85),
            (3, "bottom: 0.90 + 0.95 − 1", "violet", 1, .1),
            (4, "bottom = 0.85", "plain", 1, .3),
            (5, "0.17 ÷ 0.85 = 20%", "mint", 1, .75),
        ])
        self.close(s)

        # 5 · Beat a coin flip
        s = "coin"; self.title(5, "Beat a coin flip")
        nl = NumberLine(x_range=[0, 2, 0.5], length=6.0, color=DIM, include_numbers=True, font_size=22).move_to([LX, 0.8, 0])
        cf = DashedLine(nl.n2p(1) + UP * 0.8, nl.n2p(1), color=GOLD)
        cfl = T("a coin flip: 1", 20, GOLD).next_to(cf, UP, buff=0.1)
        ok = Line(nl.n2p(1), nl.n2p(2), color=GREEN, stroke_width=10, stroke_opacity=0.5)
        jd = Dot(nl.n2p(1.85), color=GREEN, radius=0.12)
        lb = T("TPR + TNR", 22).move_to([LX, -0.6, 0])
        bt = T("the judge must beat a coin flip", 24, GREEN).move_to([LX, -1.7, 0])
        cues = [(0, .3, [Create(nl), FadeIn(lb)]), (0, .8, [Create(cf), FadeIn(cfl), GrowFromEdge(ok, LEFT)]), (1, .5, [FadeIn(jd), FadeIn(bt)])]
        self.run(s, cues, col=[
            (0, "the bottom: above 0", "violet", 0, .3),
            (1, "TPR + TNR must top 1", "plain", 0, .8),
            (3, "the judge beats a coin flip", "mint", 1, .5),
        ])
        self.close(s)

        # 6 · judgy
        s = "judgy"; self.title(6, "judgy")
        pk = node("judgy, by Shreya Shankar", VIOLET, w=4.2, size=22).move_to([LX, 2.2, 0])
        sf = T("same formula, pass as positive", 20, DIM).next_to(pk, DOWN, buff=0.15)
        rs = VGroup(*[VGroup(*[Dot(radius=0.06, color=BLUE) for _ in range(6)]).arrange(RIGHT, buff=0.06) for _ in range(4)]).arrange(DOWN, buff=0.15).move_to([LX - 1.8, -0.5, 0])
        nl = NumberLine(x_range=[0, 40, 10], length=3.0, color=DIM, include_numbers=False).move_to([LX + 1.6, -0.6, 0])
        rg = Line(nl.n2p(14), nl.n2p(27), color=VIOLET, stroke_width=10, stroke_opacity=0.5)
        ra = arr(rs, nl)
        rl = T("a range", 20, VIOLET).next_to(rg, UP, buff=0.2)
        cues = [(0, .3, [FadeIn(pk)]), (0, .75, [FadeIn(sf)]), (1, .3, [Create(nl), GrowFromCenter(rg), FadeIn(rl)]), (1, .7, [FadeIn(rs), GrowArrow(ra)])]
        self.run(s, cues, col=[
            (0, "Shreya Shankar: judgy", "plain", 0, .3),
            (1, "same formula, pass positive", "violet", 0, .75),
            (3, "a bootstrap interval", "violet", 1, .3),
            (4, "redo on random resamples", "plain", 1, .7),
        ])
        self.close(s)

        # 7 · Rare failures
        s = "rare"; self.title(7, "Rare failures")
        bs = bars([18, 49], ["real flags", "false flags"], [GREEN, RED], h=2.4, w=1.3, gap=1.8, vmax=50, vals_txt=["18", "49"]).move_to([LX, 0.8, 0])
        hd = T("1,000 answers, 20 real fails", 22, DIM).move_to([LX, 2.7, 0])
        q = T("about 1 flag in 4 is real", 26, GOLD).move_to([LX, -1.6, 0])
        cues = [(0, .35, [FadeIn(hd), FadeIn(bs[3])]), (0, .85, [FadeIn(bs[0][0]), FadeIn(bs[1][0]), FadeIn(bs[2][0])]), (1, .4, [FadeIn(bs[0][1]), FadeIn(bs[1][1]), FadeIn(bs[2][1])]), (1, .8, [FadeIn(q)])]
        self.run(s, cues, col=[
            (0, "20 real fails in 1,000", "plain", 0, .35),
            (1, "caught: 18", "mint", 0, .85),
            (3, "5% of 980 good: 49", "danger", 1, .4),
            (4, "about 1 flag in 4 is real", "sand", 1, .8),
        ])
        self.close(s)

        # 8 · Alert fatigue
        s = "fatigue"; self.title(8, "Alert fatigue")
        fl = VGroup(*[Square(0.22, stroke_width=0, fill_color=GREEN if i in (3, 11, 19, 24, 30, 38, 45, 52, 59, 66, 7, 15, 27, 34, 41, 49, 56, 62) else RED, fill_opacity=0.8) for i in range(67)]).arrange_in_grid(5, 14, buff=0.06).move_to([LX - 0.6, 1.3, 0])
        rd = person(INK, label="one reader", size=18).next_to(fl, RIGHT, buff=0.5)
        l1 = T("67 flags: most are false alarms", 22, RED).next_to(fl, DOWN, buff=0.3)
        mp = T("a judge flag = an alert; rare fails get buried", 22, GOLD).move_to([LX, -1.6, 0])
        fit(mp, 6.6)
        cues = [(0, .2, [FadeIn(rd)]), (0, .5, [FadeIn(fl)]), (0, .85, [FadeIn(l1)]), (1, .5, [FadeIn(mp)])]
        self.run(s, cues, col=[
            (0, "alert fatigue", "violet", 0, .2),
            (1, "read all 67 flags", "plain", 0, .5),
            (2, "most: false alarms", "danger", 0, .85),
            (4, "a judge flag: an alert", "violet", 1, .25),
            (5, "rare fails: real ones buried", "sand", 1, .75),
        ])
        self.close(s)

        # 9 · The moral
        s = "moral"; self.title(9, "The moral")
        rs = VGroup(T("correct with TPR and TNR", 24, GREEN), T("check: beats a coin flip", 24, GREEN), T("rare fails: many false alarms", 24, GREEN)).arrange(DOWN, buff=0.2).move_to([LX, 0.8, 0])
        nx = T("next: compare two answers", 26).move_to([LX, -1.6, 0])
        cues = [(0, .25, [FadeIn(rs[0])]), (0, .5, [FadeIn(rs[1])]), (0, .85, [FadeIn(rs[2])]), (1, .4, [FadeIn(nx)])]
        self.run(s, cues, col=[
            (0, "correct with TPR and TNR", "mint", 0, .25),
            (1, "check: beats a coin flip", "mint", 0, .5),
            (2, "rare fails: many false alarms", "mint", 0, .85),
            (4, "next: compare two answers", "plain", 1, .4),
        ])
        self.close(s)
