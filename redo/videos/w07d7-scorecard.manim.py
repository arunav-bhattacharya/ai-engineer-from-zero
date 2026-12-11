"""3Blue1Brown-style twin of "Read the scorecard, and run it in CI" (w07d7-scorecard), Manim CE with LaTeX.
Each scene waits for its narration lines by their start times in the timeline, and is padded to its exact length.
The left half draws the idea; the right column shows the same short notes as the House 3D video, each on its line.
render: TIMELINE=.../w07d7-scorecard.timeline.json manim -r 2560,1440 --fps 30 w07d7-scorecard.manim.py Scorecard"""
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


class Scorecard(Scene):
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

        # 1 · Not the big number
        s = "pickup"; self.title(1, "Not the big number")
        ln = VGroup(*[Line(LEFT * (1.6 + 0.9 * ((i * 7) % 5) / 4), RIGHT * 1.6, color=DIM, stroke_width=3) for i in range(8)]).arrange(DOWN, buff=0.14, aligned_edge=LEFT).move_to([LX + 0.9, 1.4, 0])
        bn = T("the big number", 34, GOLD).next_to(ln, DOWN, buff=0.35)
        ey = T("your eye goes to the bottom", 20, GOLD).next_to(bn, DOWN, buff=0.15)
        br = Brace(ln, LEFT, color=GREEN)
        bl = T("what, and why", 20, GREEN).next_to(br, LEFT, buff=0.1)
        cues = [(0, .3, [FadeIn(ln)]), (0, .7, [FadeIn(bn), FadeIn(ey)]), (1, .8, [GrowFromCenter(br), FadeIn(bl)])]
        self.run(s, cues, col=[
            (0, "your eye goes to the bottom", "sand", 0, .7),
            (2, "big number: something moved", "plain", 1, .4),
            (3, "lines above: what, and why", "mint", 1, .8),
        ])
        self.close(s)

        # 2 · Read from the top
        s = "order"; self.title(2, "Read from the top")
        sc = VGroup(T("1. FAIL lines + reasons", 22, RED), T("2. a rate for each check", 22, VIOLET), T("3. a rate for each tag: multi-chunk weak", 22, VIOLET), T("4. FLIP lines: since the last run", 22, GOLD)).arrange(DOWN, buff=0.25, aligned_edge=LEFT).move_to([LX, 0.8, 0])
        fit(sc, 6.4)
        bx = SurroundingRectangle(sc, color=DIM, buff=0.25, corner_radius=0.1)
        cues = [(0, .2, [Create(bx)]), (0, .3, [FadeIn(sc[0])]), (0, .75, [FadeIn(sc[1])]), (1, .3, [FadeIn(sc[2])]), (1, .8, [FadeIn(sc[3])])]
        self.run(s, cues, col=[
            (0, "1. FAIL lines + reasons", "violet", 0, .3),
            (1, "2. a rate for each check", "violet", 0, .75),
            (2, "3. a rate for each tag", "violet", 1, .3),
            (3, "weak spot: multi-chunk", "plain", 1, .45),
            (4, "4. FLIP lines: since last run", "violet", 1, .8),
        ])
        self.close(s)

        # 3 · The last lines
        s = "bottom"; self.title(3, "The last lines")
        sc = VGroup(T("5. judge: raw fail rate, corrected rate", 22, VIOLET), T("6. pass rate ± margin", 22, VIOLET), T("BLOCKED: the reason", 22, RED)).arrange(DOWN, buff=0.25, aligned_edge=LEFT).move_to([LX, 0.8, 0])
        fit(sc, 6.4)
        bx = SurroundingRectangle(sc, color=DIM, buff=0.25, corner_radius=0.1)
        cues = [(0, .2, [Create(bx)]), (0, .35, [FadeIn(sc[0])]), (1, .4, [FadeIn(sc[1])]), (1, .8, [FadeIn(sc[2])])]
        self.run(s, cues, col=[
            (0, "5. judge: raw fail rate", "violet", 0, .35),
            (1, "calibrated: corrected rate", "plain", 0, .8),
            (3, "6. pass rate ± margin", "violet", 1, .4),
            (4, "last: any BLOCKED reason", "danger", 1, .8),
        ])
        self.close(s)

        # 4 · Test-set fixes first
        s = "typos"; self.title(4, "Test-set fixes first")
        fl = node("fail: a fact typed unlike the doc", GOLD, w=4.8, size=20).move_to([LX, 2.2, 0])
        c1 = VGroup(node("commit 1: test-set fixes", GREEN, w=3.4, size=20), node("commit 2: bot fixes", GREEN, w=3.4, size=20)).arrange(DOWN, buff=0.3).move_to([LX, 0.3, 0])
        ba = T("each change: its own before and after", 20, DIM).next_to(c1, DOWN, buff=0.3)
        cues = [(0, .3, [FadeIn(fl)]), (1, .3, [FadeIn(c1[0])]), (1, .65, [FadeIn(c1[1])]), (1, .9, [FadeIn(ba)])]
        self.run(s, cues, col=[
            (0, "some fails: the test set", "sand", 0, .3),
            (1, "a fact typed unlike the doc", "plain", 0, .8),
            (3, "fix those first, commit alone", "mint", 1, .3),
            (4, "bot fixes: their own commit", "mint", 1, .65),
            (5, "each change: before, after", "plain", 1, .9),
        ])
        self.close(s)

        # 5 · The judge advises
        s = "advisory"; self.title(5, "The judge advises")
        jd = node("judge line: shown", VIOLET, w=2.6, size=22).move_to([LX - 1.8, 1.6, 0])
        bd = node("build: never failed by it", GREEN, w=3.2, size=20).move_to([LX + 1.6, 1.6, 0])
        un = T("until TPR and TNR both pass 90%", 22, GREEN).move_to([LX, 0.0, 0])
        cues = [(0, .3, [FadeIn(jd)]), (0, .55, [FadeIn(bd)]), (0, .85, [FadeIn(un)])]
        self.run(s, cues, col=[
            (0, "shown on the scorecard", "plain", 0, .3),
            (1, "never fails the build", "violet", 0, .55),
            (2, "until TPR, TNR pass 90%", "mint", 0, .85),
        ])
        self.close(s)

        # 6 · Layer by layer
        s = "layers"; self.title(6, "Layer by layer")
        ly = VGroup(node("unit: the checks, no model", VIOLET, w=4.6, size=20), node("lint: broken cases", VIOLET, w=4.6, size=20), node("integration: a local model", VIOLET, w=4.6, size=20), node("regression: must-pass tags block", RED, w=4.6, size=20)).arrange(DOWN, buff=0.18).move_to([LX, 0.4, 0])
        bk = T("next to your backend tests", 20, DIM).next_to(ly, UP, buff=0.2)
        cues = [(0, .2, [FadeIn(bk)]), (0, .45, [FadeIn(ly[0])]), (0, .85, [FadeIn(ly[1])]), (1, .3, [FadeIn(ly[2])]), (1, .65, [FadeIn(ly[3])])]
        self.run(s, cues, col=[
            (0, "next to your backend tests", "plain", 0, .2),
            (1, "unit: the checks, no model", "violet", 0, .45),
            (2, "lint: broken cases", "violet", 0, .85),
            (3, "integration: a local model", "violet", 1, .3),
            (4, "regression: the test set", "violet", 1, .65),
            (5, "must-pass tags block", "danger", 1, .9),
        ])
        self.close(s)

        # 7 · Your Mac first
        s = "local"; self.title(7, "Your Mac first")
        bx = VGroup(*[node(t, VIOLET, w=1.35, size=20) for t in ["unit", "lint", "integration", "regression"]]).arrange(RIGHT, buff=0.4).move_to([LX, 2.0, 0])
        ar = VGroup(*[arr(bx[i], bx[i + 1]) for i in range(3)])
        g = VGroup(bx, ar)
        lc = T("ci_local.sh: same steps, same order", 20, VIOLET).next_to(g, DOWN, buff=0.2)
        st = T("stops at the first failure", 20, DIM).next_to(lc, DOWN, buff=0.12)
        mc = VGroup(node("your Mac: Ollama on its GPU", GREEN, w=3.0, size=18), node("a standard runner: no GPU", GOLD, w=3.0, size=18)).arrange(RIGHT, buff=0.3).move_to([LX, -1.3, 0])
        cues = [(0, .25, [FadeIn(bx), Create(ar)]), (0, .6, [FadeIn(lc)]), (0, .9, [FadeIn(st)]), (1, .45, [FadeIn(mc[0])]), (1, .85, [FadeIn(mc[1])])]
        self.run(s, cues, col=[
            (0, "run it before you push", "violet", 0, .25),
            (1, "same steps, same order", "plain", 0, .6),
            (2, "stops at the first failure", "plain", 0, .9),
            (4, "Ollama on your Mac: GPU", "mint", 1, .45),
            (5, "a standard runner: no GPU", "sand", 1, .85),
        ])
        self.close(s)

        # 8 · The nightly run
        s = "nightly"; self.title(8, "The nightly run")
        pr = node("each pull request: the free parts", GREEN, w=4.6, size=20).move_to([LX, 2.2, 0])
        nt = node("nightly: 3 trials + the judge on Claude", VIOLET, w=4.6, size=20).move_to([LX, 1.0, 0])
        cs = T("18 judge calls a night: usually under 5 cents", 22, GREEN).move_to([LX, -0.6, 0])
        fit(cs, 6.6)
        cues = [(0, .3, [FadeIn(pr)]), (0, .8, [FadeIn(nt)]), (1, .35, [FadeIn(cs)])]
        self.run(s, cues, col=[
            (0, "pull requests: the free parts", "mint", 0, .3),
            (1, "nightly: 3 trials + judge", "violet", 0, .8),
            (3, "18 judge calls a night", "plain", 1, .35),
            (4, "usually under 5 cents", "mint", 1, .8),
        ])
        self.close(s)

        # 9 · Never lower the gate
        s = "pack"; self.title(9, "Never lower the gate")
        rl = node("a release fails", RED, w=2.6, size=22).move_to([LX - 1.9, 2.2, 0])
        fx = VGroup(T("fix the code", 22, GREEN), T("or prove a test wrong", 22, GREEN)).arrange(DOWN, buff=0.12).move_to([LX + 1.6, 2.2, 0])
        aa = arr(rl, fx)
        mp = eq(r"\text{MIN\_PASS} = 0.70", 34, GOLD).move_to([LX, 0.4, 0])
        xx = Cross(mp, stroke_color=RED, stroke_width=4)
        nv = T("never lower the gate", 26, GREEN).move_to([LX, -1.2, 0])
        cues = [(0, .35, [FadeIn(rl)]), (0, .8, [GrowArrow(aa), FadeIn(fx)]), (1, .5, [Write(mp)]), (1, .85, [Create(xx), FadeIn(nv)])]
        self.run(s, cues, col=[
            (0, "nobody edits the pass mark", "violet", 0, .35),
            (1, "fix the code, or prove a test", "mint", 0, .8),
            (3, "pass mark: MIN_PASS", "violet", 1, .2),
            (4, "tempting: MIN_PASS = 0.70", "danger", 1, .5),
            (5, "never lower the gate", "mint", 1, .85),
        ])
        self.close(s)

        # 10 · Raise it instead
        s = "raise"; self.title(10, "Raise it instead")
        ax = Axes(x_range=[0, 4, 1], y_range=[0, 1, 0.5], x_length=4.6, y_length=1.8, tips=False, axis_config={"color": DIM, "include_ticks": False}).move_to([LX, 1.4, 0])
        sp = VGroup(*[Line(ax.c2p(i, 0.7 + 0.05 * i), ax.c2p(i + 1, 0.7 + 0.05 * i), color=GREEN, stroke_width=4) for i in range(4)])
        sl = T("MIN_PASS, raised over time", 20, GREEN).next_to(ax, DOWN, buff=0.15)
        nb = T("new bug: a new case, in the fix's pull request", 20, VIOLET).move_to([LX, -1.3, 0])
        fit(nb, 6.6)
        cues = [(0, .3, [FadeIn(ax), Create(sp), FadeIn(sl)]), (0, .75, [FadeIn(nb)])]
        self.run(s, cues, col=[
            (0, "raise MIN_PASS over time", "mint", 0, .3),
            (1, "new bug: a new case", "mint", 0, .6),
            (2, "in the pull request of the fix", "plain", 0, .9),
        ])
        self.close(s)

        # 11 · The moral
        s = "moral"; self.title(11, "The moral")
        rs = VGroup(T("read from the top", 24, GREEN), T("test-set fixes: apart", 24, GREEN), T("same steps: Mac and CI", 24, GREEN)).arrange(DOWN, buff=0.2).move_to([LX, 0.8, 0])
        nx = T("next: a grid of settings", 26).move_to([LX, -1.6, 0])
        cues = [(0, .2, [FadeIn(rs[0])]), (0, .5, [FadeIn(rs[1])]), (0, .85, [FadeIn(rs[2])]), (1, .4, [FadeIn(nx)])]
        self.run(s, cues, col=[
            (0, "read from the top", "mint", 0, .2),
            (1, "test-set fixes: apart", "mint", 0, .5),
            (2, "same steps: Mac and CI", "mint", 0, .85),
            (4, "next: a grid of settings", "plain", 1, .4),
        ])
        self.close(s)
