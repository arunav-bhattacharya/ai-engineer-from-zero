"""3Blue1Brown-style twin of "Where test cases come from" (w07d3-sources), Manim CE with LaTeX.
Each scene waits for its narration lines by their start times in the timeline, and is padded to its exact length.
The left half draws the idea; the right column shows the same short notes as the House 3D video, each on its line.
render: TIMELINE=.../w07d3-sources.timeline.json manim -r 2560,1440 --fps 30 w07d3-sources.manim.py CaseSources"""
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


class CaseSources(Scene):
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

        # 1 · Where cases come from
        s = "pickup"; self.title(1, "Where cases come from")
        ru = node("real use", GREEN, w=2.2, size=24).move_to([LX - 2.0, 1.0, 0])
        src = VGroup(node("bug reports", RED, w=2.4, size=22), node("support tickets", GOLD, w=2.4, size=22)).arrange(DOWN, buff=0.3).move_to([LX + 0.6, 1.0, 0])
        tk = node("tasks", VIOLET, w=1.4, size=22).move_to([LX + 2.8, 1.0, 0])
        aa = VGroup(arr(src[0], tk), arr(src[1], tk))
        cc = T("code checks need cases", 22, DIM).move_to([LX, -1.2, 0])
        cues = [(0, .25, [FadeIn(cc)]), (0, .8, [FadeIn(ru)]), (1, .4, [FadeIn(src[0])]), (1, .75, [FadeIn(src[1]), FadeIn(tk), Create(aa)])]
        self.run(s, cues, col=[
            (0, "code checks need cases", "plain", 0, .25),
            (1, "best: from real use", "mint", 0, .8),
            (3, "bug reports become tasks", "violet", 1, .4),
            (4, "tickets become tasks", "violet", 1, .75),
        ])
        self.close(s)

        # 2 · Sources, in order
        s = "order"; self.title(2, "Sources, in order")
        od = VGroup(node("1. error analysis fails", GREEN, w=4.4, size=22), node("2. bug reports, tickets", GREEN, w=4.4, size=22), node("3. common log questions: golden", INK, w=4.4, size=22), node("4. edge, synthetic: gaps", GOLD, w=4.4, size=22)).arrange(DOWN, buff=0.25).move_to([LX, 0.6, 0])
        cues = [(0, .35, [FadeIn(od[0])]), (0, .75, [FadeIn(od[1])]), (1, .3, [FadeIn(od[2])]), (1, .85, [FadeIn(od[3])])]
        self.run(s, cues, col=[
            (0, "1. error analysis fails", "mint", 0, .35),
            (1, "2. bug reports, tickets", "mint", 0, .75),
            (2, "3. common log questions", "plain", 1, .3),
            (3, "common ones: golden cases", "violet", 1, .5),
            (4, "4. edge, synthetic: gaps", "sand", 1, .85),
        ])
        self.close(s)

        # 3 · Why an account exists
        s = "accounts"; self.title(3, "Why an account exists")
        cu = person(GOLD, label="a real customer", size=20).move_to([LX - 2.6, 1.4, 0])
        bg = node("a real bug", RED, w=1.8, size=22).move_to([LX - 0.5, 1.4, 0])
        ac = node("past-due account", BLUE, w=2.4, size=22).move_to([LX + 2.1, 1.4, 0])
        aa = VGroup(arr(cu[:2], bg), arr(bg, ac))
        mp = VGroup(node("a real failure", RED, w=2.4, size=22), node("a case", GREEN, w=1.8, size=22)).arrange(RIGHT, buff=0.8).move_to([LX, -0.8, 0])
        ma = arr(mp[0], mp[1])
        inv = T("invented ones come last", 22, DIM).move_to([LX, -2.2, 0])
        cues = [(0, .3, [FadeIn(cu), GrowArrow(aa[0]), FadeIn(bg)]), (0, .75, [GrowArrow(aa[1]), FadeIn(ac)]), (1, .35, [FadeIn(mp), GrowArrow(ma)]), (1, .8, [FadeIn(inv)])]
        self.run(s, cues, col=[
            (0, "a real customer hit a bug", "plain", 0, .5),
            (1, "the bug made the account", "sand", 0, .85),
            (3, "real failure: a case", "violet", 1, .35),
            (4, "invented ones come last", "plain", 1, .8),
        ])
        self.close(s)

        # 4 · Sources, by privacy
        s = "privacy"; self.title(4, "Sources, by privacy")
        pr = VGroup(node("1. data you may inspect", GREEN, w=4.4, size=22), node("2. experts who may see it", GREEN, w=4.4, size=22), node("3. redacted traces", INK, w=4.4, size=22), node("4. synthetic data", GOLD, w=4.4, size=22)).arrange(DOWN, buff=0.25).move_to([LX, -0.1, 0])
        pd = T("payment data: sensitive", 24, RED).move_to([LX, 2.7, 0])
        rd = T("names, numbers removed", 18, DIM).next_to(pr[2], RIGHT, buff=0.1)
        cues = [(0, .2, [FadeIn(pd)]), (0, .55, [FadeIn(pr[0])]), (0, .85, [FadeIn(pr[1])]), (1, .2, [FadeIn(pr[2])]), (1, .85, [FadeIn(pr[3])])]
        self.run(s, cues, col=[
            (0, "payment data: sensitive", "danger", 0, .2),
            (1, "1. data you may inspect", "mint", 0, .55),
            (2, "2. experts who may see it", "mint", 0, .85),
            (3, "3. redacted traces", "plain", 1, .2),
            (4, "names, numbers removed", "plain", 1, .55),
            (5, "4. synthetic data, last", "sand", 1, .85),
        ])
        self.close(s)

        # 5 · Fake docs only
        s = "fake"; self.title(5, "Fake docs only")
        dc = page("Acme docs (fake)", VIOLET, w=1.6, h=1.9, lines=4).move_to([LX - 1.6, 0.6, 0])
        rm = VGroup(page("real messages", RED, w=1.6, h=1.9, lines=4)).move_to([LX + 1.6, 0.6, 0])
        xx = Cross(rm[0][0], stroke_color=RED, stroke_width=4)
        cues = [(0, .3, [FadeIn(dc)]), (0, .75, [FadeIn(rm), Create(xx)])]
        self.run(s, cues, col=[
            (0, "fake Acme BillPay docs only", "violet", 0, .3),
            (1, "no real customer messages", "danger", 0, .75),
        ])
        self.close(s)

        # 6 · A clear verdict
        s = "verdict"; self.title(6, "A clear verdict")
        ex = VGroup(person(BLUE, label="expert 1", size=20), person(BLUE, label="expert 2", size=20)).arrange(RIGHT, buff=1.6).move_to([LX, 1.4, 0])
        v1 = VGroup(node("pass", GREEN, w=1.2, h=0.5, size=20).next_to(ex[0], DOWN, buff=0.2), node("pass", GREEN, w=1.2, h=0.5, size=20).next_to(ex[1], DOWN, buff=0.2))
        v2 = VGroup(node("pass", GREEN, w=1.2, h=0.5, size=20).next_to(ex[0], DOWN, buff=0.2), node("fail", RED, w=1.2, h=0.5, size=20).next_to(ex[1], DOWN, buff=0.2))
        uc = T("unclear: it measures nothing", 24, RED).move_to([LX, -1.6, 0])
        cues = [(0, .2, [FadeIn(ex)]), (0, .6, [FadeIn(v1)]), (1, .3, [ReplacementTransform(v1, v2)]), (1, .75, [FadeIn(uc)])]
        self.run(s, cues, col=[
            (0, "two experts, one verdict", "mint", 0, .6),
            (2, "they disagree: unclear case", "sand", 1, .3),
            (3, "unclear: it measures nothing", "danger", 1, .75),
        ])
        self.close(s)

        # 7 · Suspect the case
        s = "suspect"; self.title(7, "Suspect the case")
        rs = VGroup(*[node(f"run {i}: fail", RED, w=1.8, h=0.5, size=18) for i in range(1, 4)]).arrange(RIGHT, buff=0.2).move_to([LX, 2.0, 0])
        cs = node("case: one wrong fact", GOLD, w=3.4, size=22).move_to([LX, 0.4, 0])
        sp = T("suspect the case before the bot", 24, VIOLET).move_to([LX, -1.2, 0])
        cues = [(0, .2, [FadeIn(rs)]), (0, .5, [FadeIn(sp)]), (0, .85, [FadeIn(cs)])]
        self.run(s, cues, col=[
            (0, "fails every run?", "sand", 0, .2),
            (1, "suspect the case first", "violet", 0, .5),
            (2, "wrong fact: right answers fail", "danger", 0, .85),
        ])
        self.close(s)

        # 8 · The moral
        s = "moral"; self.title(8, "The moral")
        rs = VGroup(T("real failures first", 24, GREEN), T("tickets and logs next", 24, GREEN), T("no real customer data", 24, GREEN), T("every verdict clear", 24, GREEN)).arrange(DOWN, buff=0.2).move_to([LX, 0.8, 0])
        nx = T("next: odd messages", 26).move_to([LX, -1.8, 0])
        cues = [(0, .2, [FadeIn(rs[0])]), (0, .4, [FadeIn(rs[1])]), (0, .6, [FadeIn(rs[2])]), (0, .85, [FadeIn(rs[3])]), (1, .4, [FadeIn(nx)])]
        self.run(s, cues, col=[
            (0, "real failures first", "mint", 0, .2),
            (1, "tickets and logs next", "mint", 0, .4),
            (2, "no real customer data", "mint", 0, .6),
            (3, "every verdict clear", "mint", 0, .85),
            (5, "next: odd messages", "plain", 1, .4),
        ])
        self.close(s)
