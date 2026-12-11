"""3Blue1Brown-style twin of "Several trials, two numbers" (w07d1-trials), Manim CE with LaTeX.
Each scene waits for its narration lines by their start times in the timeline, and is padded to its exact length.
The left half draws the idea; the right column shows the same short notes as the House 3D video, each on its line.
render: TIMELINE=.../w07d1-trials.timeline.json manim -r 2560,1440 --fps 30 w07d1-trials.manim.py SeveralTrials"""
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


class SeveralTrials(Scene):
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

        # 1 · One question, several trials
        s = "pickup"; self.title(1, "One question, several trials")
        bx, ar = chain(["same input", "normal code", "same output"], [BLUE, INK, GREEN], w=2.0, buff=0.45)
        g = fit(VGroup(bx, ar), 6.6).move_to([LX, 1.8, 0])
        ok = T("one assertion settles it", 22, GREEN).next_to(g, DOWN, buff=0.2)
        lm = VGroup(node("an LLM", VIOLET, w=1.8, size=24), T("output moves, many right answers", 22, RED)).arrange(RIGHT, buff=0.4).move_to([LX, -1.2, 0])
        fit(lm, 6.6)
        cues = [(0, .3, [FadeIn(bx), Create(ar)]), (0, .75, [FadeIn(ok)]), (1, .3, [FadeIn(lm)])]
        self.run(s, cues, col=[
            (0, "normal code: same in, same out", "plain", 0, .3),
            (1, "one assertion settles it", "mint", 0, .75),
            (3, "an LLM breaks both halves", "danger", 1, .3),
        ])
        self.close(s)

        # 2 · The output moves
        s = "moves"; self.title(2, "The output moves")
        t0 = node("temperature 0", GOLD, w=2.6, size=22).move_to([LX, 2.5, 0])
        bt = VGroup(*[RoundedRectangle(corner_radius=0.05, width=0.5, height=0.4, stroke_color=DIM if i != 2 else VIOLET, stroke_width=2, fill_color=VIOLET, fill_opacity=0.4 if i == 2 else 0) for i in range(6)]).arrange(RIGHT, buff=0.1).move_to([LX, 1.1, 0])
        bl = T("one batch: your request + others", 20, DIM).next_to(bt, DOWN, buff=0.15)
        pk = VGroup(T("“2 days before”", 22, GREEN), T("“two days ahead”", 22, GOLD)).arrange(RIGHT, buff=0.8).move_to([LX, -0.6, 0])
        fl = T("a close pick flips", 22, RED).next_to(pk, DOWN, buff=0.15)
        up = T("providers update models: same code, new behavior", 20, GOLD).move_to([LX, -2.3, 0])
        fit(up, 6.6)
        cues = [(0, .4, [FadeIn(t0)]), (1, .3, [FadeIn(bt), FadeIn(bl)]), (1, .6, [FadeIn(pk[0])]), (1, .8, [FadeIn(pk[1]), FadeIn(fl)]), (2, .4, [FadeIn(up)])]
        self.run(s, cues, col=[
            (0, "temperature 0: not repeatable", "sand", 0, .5),
            (1, "batched with other requests", "plain", 1, .3),
            (2, "rounding flips a close pick", "danger", 1, .75),
            (4, "providers update models", "sand", 2, .2),
            (5, "same code, new behavior", "sand", 2, .7),
        ])
        self.close(s)

        # 3 · Many right answers
        s = "many"; self.title(3, "Many right answers")
        a1 = node("“2 days before the due date”", GREEN, w=5.0, size=22).move_to([LX, 2.2, 0])
        a2 = node("“two days ahead of your due date”", GREEN, w=5.0, size=22).move_to([LX, 1.2, 0])
        ex = T("exact string assert: fails one", 22, RED).move_to([LX, 0.1, 0])
        qs = VGroup(*[node(f"q{i}", BLUE, w=0.8, h=0.6, size=20) for i in range(1, 7)]).arrange(RIGHT, buff=0.15).move_to([LX, -1.2, 0])
        fx = T("fix q2, break q5: fixed questions show it", 20, GOLD).next_to(qs, DOWN, buff=0.2)
        fit(fx, 6.6)
        cues = [(0, .4, [FadeIn(a1)]), (0, .8, [FadeIn(a2)]), (1, .2, [FadeIn(ex)]), (1, .55, [FadeIn(qs), qs[1].animate.set_color(GREEN), qs[4].animate.set_color(RED)]), (1, .85, [FadeIn(fx)])]
        self.run(s, cues, col=[
            (0, "“2 days before the due date”", "mint", 0, .4),
            (1, "two days ahead: also right", "mint", 0, .8),
            (3, "exact string: fails one", "danger", 1, .2),
            (4, "one fix can break another", "sand", 1, .55),
            (5, "fixed questions show it", "violet", 1, .85),
        ])
        self.close(s)

        # 4 · Two numbers
        s = "name"; self.title(4, "Two numbers")
        tr = VGroup(*[node(f"trial {i}", VIOLET, w=1.5, h=0.6, size=20) for i in range(1, 4)]).arrange(RIGHT, buff=0.25).move_to([LX, 2.2, 0])
        p1 = VGroup(T("pass@k", 30, VIOLET), T("at least 1 of k trials passes", 22)).arrange(DOWN, buff=0.12).move_to([LX - 1.6, 0.0, 0])
        p2 = VGroup(T("pass^k", 30, VIOLET), T("all k trials pass", 22)).arrange(DOWN, buff=0.12).move_to([LX + 1.8, 0.0, 0])
        fit(VGroup(p1, p2), 6.6)
        cues = [(0, .3, [FadeIn(tr)]), (1, .35, [FadeIn(p1)]), (1, .8, [FadeIn(p2)])]
        self.run(s, cues, col=[
            (0, "ask several times", "plain", 0, .3),
            (1, "each run: a trial", "violet", 0, .6),
            (3, "pass@k: at least 1 of k passes", "violet", 1, .35),
            (4, "pass^k: all k pass", "violet", 1, .8),
        ])
        self.close(s)

        # 5 · Worked: 75% right
        s = "worked"; self.title(5, "Worked: 75% right")
        gv = T("right 75% of the time, asked 3 times", 24).move_to([LX, 2.4, 0])
        e1 = eq(r"P(\text{all fail}) = 0.25^3 \approx 1.6\%", 34, GOLD).move_to([LX, 1.1, 0])
        e2 = eq(r"\text{pass@}3 \approx 98\%", 36, GREEN).move_to([LX, 0.0, 0])
        e3 = eq(r"\text{pass}^3 = 0.75^3 \approx 42\%", 36, RED).move_to([LX, -1.3, 0])
        sm = T("same bot, same answers, two numbers", 22, VIOLET).move_to([LX, -2.4, 0])
        cues = [(0, .35, [FadeIn(gv)]), (1, .2, [Write(e1)]), (1, .75, [Write(e2)]), (2, .2, [Write(e3)]), (2, .6, [FadeIn(sm)])]
        self.run(s, cues, col=[
            (0, "right 75% of the time", "plain", 0, .35),
            (1, "asked 3 times", "plain", 0, .75),
            (3, "all fail: 0.25 x 0.25 x 0.25", "sand", 1, .2),
            (4, "about 1.6% of the time", "sand", 1, .45),
            (5, "pass@3: about 98%", "mint", 1, .75),
            (7, "pass^3: 0.75 x 0.75 x 0.75", "danger", 2, .2),
            (8, "pass^3: about 42%", "danger", 2, .45),
        ])
        self.close(s)

        # 6 · Three bills, one route
        s = "bills"; self.title(6, "Three bills, one route")
        cu = person(GOLD, label="a customer", size=20).move_to([LX - 2.5, 1.2, 0])
        bl = VGroup(*[page(f"bill {i}", BLUE, w=0.8, h=1.0, lines=2, size=18) for i in range(1, 4)]).arrange(RIGHT, buff=0.3).move_to([LX + 0.8, 1.2, 0])
        r1 = VGroup(T("1 of 3 paid", 24), T("pass@k: a pass", 22, GOLD), T("customer: a failure", 22, RED)).arrange(DOWN, buff=0.1).move_to([LX - 1.6, -1.2, 0])
        r2 = VGroup(T("all 3 paid", 24), T("pass^k: a pass", 22, GREEN), T("customer: a pass", 22, GREEN)).arrange(DOWN, buff=0.1).move_to([LX + 1.6, -1.2, 0])
        cues = [(0, .5, [FadeIn(cu), FadeIn(bl)]), (1, .3, [FadeIn(r1[0]), bl[0].animate.set_color(GREEN), bl[1].animate.set_color(RED), bl[2].animate.set_color(RED)]), (1, .45, [FadeIn(r1[1])]), (1, .85, [FadeIn(r1[2])]), (2, .4, [FadeIn(r2[0]), FadeIn(r2[1]), bl.animate.set_color(GREEN)]), (2, .8, [FadeIn(r2[2])])]
        self.run(s, cues, col=[
            (0, "one route, three bills", "plain", 0, .5),
            (2, "1 of 3 paid: a pass for pass@k", "sand", 1, .45),
            (3, "for the customer: a failure", "danger", 1, .85),
            (5, "all 3 paid: pass^k", "mint", 2, .4),
            (6, "the customer counts this", "mint", 2, .8),
        ])
        self.close(s)

        # 7 · By ten trials
        s = "ten"; self.title(7, "By ten trials")
        tb = table([["75% right each", "pass@k", "pass^k"], ["3 trials", "98%", "42%"], ["10 trials", "about 100%", "about 6%"]], size=26).move_to([LX, 1.0, 0])
        fit(tb, 6.6)
        mn = node("money: right every time, watch pass^k", GREEN, w=5.6, size=22).move_to([LX, -1.6, 0])
        cues = [(0, .2, [FadeIn(tb[0][0]), Create(tb[1]), FadeIn(tb[0][1])]), (0, .6, [FadeIn(tb[0][2][:2]), tb[0][2][1].animate.set_color(GOLD)]), (0, .85, [FadeIn(tb[0][2][2]), tb[0][2][2].animate.set_color(RED)]), (1, .5, [FadeIn(mn)])]
        self.run(s, cues, col=[
            (0, "Anthropic eval guide", "plain", 0, .2),
            (1, "pass@k nears 100%", "sand", 0, .6),
            (2, "pass^k nears 0", "danger", 0, .85),
            (4, "money: right every time", "violet", 1, .3),
            (5, "watch pass^k", "mint", 1, .75),
        ])
        self.close(s)

        # 8 · The same gap in a benchmark
        s = "tau"; self.title(8, "The same gap in a benchmark")
        ag = VGroup(node("an agent", VIOLET, w=2.0, size=22), node("a changed order", BLUE, w=2.6, size=22)).arrange(RIGHT, buff=0.8).move_to([LX, 2.2, 0])
        aa = arr(ag[0], ag[1])
        tn = T("tau-bench: customer service agents", 22, DIM).next_to(ag, DOWN, buff=0.25)
        bs = bars([48, 24], ["tasks solved", "all 8 trials passed"], [GOLD, RED], h=1.8, w=1.1, gap=1.6, vmax=100, vals_txt=["under half", "under 25%"]).move_to([LX, -0.9, 0])
        gl = T("gpt-4o, retail tasks", 20, DIM).next_to(bs, DOWN, buff=0.5)
        cues = [(0, .3, [FadeIn(tn)]), (0, .8, [FadeIn(ag), GrowArrow(aa)]), (1, .3, [FadeIn(bs[3]), FadeIn(VGroup(bs[0][0], bs[1][0], bs[2][0])), FadeIn(gl)]), (1, .85, [FadeIn(VGroup(bs[0][1], bs[1][1], bs[2][1]))])]
        self.run(s, cues, col=[
            (0, "tau-bench: service agents", "plain", 0, .3),
            (1, "agent: a model that acts", "violet", 0, .8),
            (3, "gpt-4o: under half solved", "sand", 1, .3),
            (4, "retail tasks, 8 trials each", "plain", 1, .6),
            (5, "all 8 passed: under 25%", "danger", 1, .85),
        ])
        self.close(s)

        # 9 · The moral
        s = "moral"; self.title(9, "The moral")
        tr = VGroup(*[node(f"trial {i}", VIOLET, w=1.5, h=0.6, size=20) for i in range(1, 4)]).arrange(RIGHT, buff=0.25).move_to([LX, 1.8, 0])
        pk = T("money answers: track pass^k", 26, GREEN).move_to([LX, 0.4, 0])
        nx = T("next: evals and your tests", 26).move_to([LX, -1.6, 0])
        cues = [(0, .55, [FadeIn(tr)]), (0, .85, [FadeIn(pk)]), (1, .4, [FadeIn(nx)])]
        self.run(s, cues, col=[
            (0, "one run proves little", "sand", 0, .25),
            (1, "run several trials", "mint", 0, .55),
            (2, "money answers: track pass^k", "mint", 0, .85),
            (4, "next: evals and your tests", "plain", 1, .4),
        ])
        self.close(s)
