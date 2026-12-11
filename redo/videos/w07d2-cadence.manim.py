"""3Blue1Brown-style twin of "How many traces, and who reads them" (w07d2-cadence), Manim CE with LaTeX.
Each scene waits for its narration lines by their start times in the timeline, and is padded to its exact length.
The left half draws the idea; the right column shows the same short notes as the House 3D video, each on its line.
render: TIMELINE=.../w07d2-cadence.timeline.json manim -r 2560,1440 --fps 30 w07d2-cadence.manim.py TraceCadence"""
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


class TraceCadence(Scene):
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

        # 1 · How many traces?
        s = "pickup"; self.title(1, "How many traces?")
        tr = VGroup(*[page(None, BLUE, w=0.5, h=0.65, lines=2) for _ in range(12)]).arrange_in_grid(2, 6, buff=0.15).move_to([LX, 1.2, 0])
        qq = T("how many? how often?", 28, VIOLET).move_to([LX, -0.8, 0])
        fq = T("the FAQ: numbers to start from", 22, DIM).next_to(qq, DOWN, buff=0.2)
        cues = [(0, .2, [FadeIn(tr)]), (0, .4, [FadeIn(qq)]), (0, .7, [FadeIn(fq)])]
        self.run(s, cues, col=[
            (0, "FAQ: numbers to start from", "violet", 0, .5),
        ])
        self.close(s)

        # 2 · Numbers to start from
        s = "numbers"; self.title(2, "Numbers to start from")
        bs = bars([30, 50, 100], ["first, by you", "big change", "full round"], [VIOLET, BLUE, GREEN], h=2.6, w=1.1, gap=1.2, vals_txt=["30", "20 to 50", "about 100"]).move_to([LX, 0.8, 0])
        fit(bs, 6.6)
        st = T("until no new failure types: theoretical saturation", 20, GREEN).move_to([LX, -1.6, 0])
        fit(st, 6.6)
        cues = [(0, .1, [FadeIn(bs[3])]), (0, .3, [FadeIn(VGroup(bs[0][0], bs[1][0], bs[2][0]))]), (0, .7, [FadeIn(VGroup(bs[0][1], bs[1][1], bs[2][1]))]), (1, .3, [FadeIn(VGroup(bs[0][2], bs[1][2], bs[2][2]))]), (1, .85, [FadeIn(st)])]
        self.run(s, cues, col=[
            (0, "first session: 30, by you", "violet", 0, .3),
            (1, "each big change: 20 to 50", "plain", 0, .7),
            (2, "in about 30 minutes", "plain", 0, .9),
            (4, "full round: about 100", "violet", 1, .3),
            (5, "until no new failure types", "plain", 1, .6),
            (6, "theoretical saturation", "mint", 1, .9),
        ])
        self.close(s)

        # 3 · How often
        s = "cadence"; self.title(3, "How often")
        ax = NumberLine(x_range=[0, 8, 1], length=5.0, color=DIM, include_numbers=False).move_to([LX, 0.6, 0])
        wl = T("weeks", 20, DIM).next_to(ax, DOWN, buff=0.15)
        fr = VGroup(*[node("full round", GREEN, w=1.3, h=0.55, size=18).next_to(ax.n2p(x), UP, buff=0.35) for x in [0, 4, 8]])
        wk = VGroup(*[Dot(ax.n2p(x), radius=0.08, color=GOLD) for x in [1, 2, 3, 5, 6, 7]])
        nt = VGroup(T("full round: after big changes, at least 100 fresh traces", 20, GREEN), T("weekly: 10 to 20 odd traces", 20, GOLD)).arrange(DOWN, buff=0.15).move_to([LX, -1.4, 0])
        fit(nt, 6.6)
        cues = [(0, .2, [Create(ax), FadeIn(wl)]), (0, .5, [FadeIn(fr), FadeIn(nt[0])]), (1, .4, [FadeIn(wk), FadeIn(nt[1])])]
        self.run(s, cues, col=[
            (0, "full round: after big changes", "violet", 0, .3),
            (1, "often every 2 to 4 weeks", "plain", 0, .6),
            (2, "at least 100 fresh traces", "plain", 0, .9),
            (4, "weekly: 10 to 20 odd traces", "mint", 1, .5),
        ])
        self.close(s)

        # 4 · Which traces
        s = "pick"; self.title(4, "Which traces")
        rd = node("random first", GREEN, w=2.6, size=22).move_to([LX, 2.4, 0])
        tg = VGroup(node("clusters", VIOLET, w=2.6, size=22), node("outliers: long, slow", VIOLET, w=2.6, size=20), node("classifier flags", VIOLET, w=2.6, size=22), node("negative feedback", VIOLET, w=2.6, size=22)).arrange_in_grid(2, 2, buff=(0.4, 0.3)).move_to([LX, 0.2, 0])
        fl = T("flag: “mentions a fee”", 20, DIM).next_to(tg, DOWN, buff=0.25)
        cues = [(0, .5, [FadeIn(rd)]), (1, .3, [FadeIn(tg[0])]), (1, .75, [FadeIn(tg[1])]), (2, .3, [FadeIn(tg[2])]), (2, .55, [FadeIn(fl)]), (2, .85, [FadeIn(tg[3])])]
        self.run(s, cues, col=[
            (0, "random first, then targeted", "mint", 0, .5),
            (3, "clusters of similar questions", "violet", 1, .3),
            (4, "outliers: long, slow", "violet", 1, .75),
            (5, "flags from a classifier", "violet", 2, .3),
            (6, "flag: “mentions a fee”", "plain", 2, .55),
            (7, "negative user feedback", "violet", 2, .85),
        ])
        self.close(s)

        # 5 · Keep some random
        s = "random"; self.title(5, "Keep some random")
        tk = VGroup(*[RoundedRectangle(corner_radius=0.05, width=0.55, height=0.4, stroke_color=RED if i in (1, 4, 9) else DIM, stroke_width=2) for i in range(15)]).arrange_in_grid(3, 5, buff=0.15).move_to([LX - 1.0, 1.0, 0])
        lb = VGroup(T("flagged: targeted traces", 22, RED), T("random: the unpredicted ones", 22, GOLD)).arrange(DOWN, buff=0.15, aligned_edge=LEFT).move_to([LX, -1.1, 0])
        rk = VGroup(*[SurroundingRectangle(tk[i], color=GOLD, buff=0.05) for i in (6, 12)])
        ot = T("the outage hour", 20, DIM).next_to(tk, UP, buff=0.15)
        rb = T("random in every batch", 24, GREEN).move_to([LX, -2.3, 0])
        cues = [(0, .25, [FadeIn(tk), FadeIn(ot)]), (0, .55, [Create(rk)]), (1, .2, [FadeIn(lb[0])]), (1, .5, [FadeIn(lb[1])]), (1, .85, [FadeIn(rb)])]
        self.run(s, cues, col=[
            (0, "flagged tickets first", "plain", 0, .25),
            (1, "a few random ones too", "plain", 0, .55),
            (2, "some failures raise no alarm", "sand", 0, .85),
            (4, "flagged: targeted traces", "violet", 1, .2),
            (5, "random: the unpredicted ones", "violet", 1, .5),
            (6, "random in every batch", "mint", 1, .85),
        ])
        self.close(s)

        # 6 · Who owns the labels
        s = "who"; self.title(6, "Who owns the labels")
        ex = person(GOLD, label="the domain expert", size=22).move_to([LX - 1.6, 0.8, 0])
        lb = node("final labels", GREEN, w=2.4, size=22).move_to([LX + 1.6, 0.8, 0])
        a1 = arr(ex[:2], lb)
        bd = T("the benevolent dictator", 26, VIOLET).move_to([LX, -1.1, 0])
        yo = T("for this bot: you", 26, GREEN).move_to([LX, -2.2, 0])
        cues = [(0, .3, [FadeIn(ex)]), (0, .6, [FadeIn(bd)]), (0, .85, [GrowArrow(a1), FadeIn(lb)]), (1, .4, [FadeIn(yo)])]
        self.run(s, cues, col=[
            (0, "who knows right owns labels", "plain", 0, .3),
            (1, "the benevolent dictator", "violet", 0, .6),
            (2, "one expert, the final call", "plain", 0, .85),
            (4, "for this bot: you", "mint", 1, .4),
        ])
        self.close(s)

        # 7 · Never for a model
        s = "never"; self.title(7, "Never for a model")
        nm = node("not the model", RED, w=2.8, size=24).move_to([LX, 2.4, 0])
        ls = VGroup(T("1. the first open coding", 24), T("2. the check of the groups", 24), T("3. hand labels for a judge", 24), T("4. the root-cause search", 24)).arrange(DOWN, buff=0.2, aligned_edge=LEFT).move_to([LX, 0.0, 0])
        cues = [(0, .2, [FadeIn(nm)]), (0, .5, [FadeIn(ls[0])]), (0, .85, [FadeIn(ls[1])]), (1, .4, [FadeIn(ls[2])]), (1, .85, [FadeIn(ls[3])])]
        self.run(s, cues, col=[
            (0, "kept from the model", "danger", 0, .2),
            (1, "1. the first open coding", "plain", 0, .5),
            (2, "2. the check of the groups", "plain", 0, .85),
            (3, "3. hand labels for a judge", "plain", 1, .4),
            (4, "4. the root-cause search", "plain", 1, .85),
        ])
        self.close(s)

        # 8 · Simple tools
        s = "tools"; self.title(8, "Simple tools")
        cv = node("a CSV file + a spreadsheet", GREEN, w=4.4, size=22).move_to([LX, 2.4, 0])
        vw = RoundedRectangle(corner_radius=0.1, width=5.0, height=2.6, stroke_color=VIOLET, stroke_width=2).move_to([LX, -0.3, 0])
        vl = T("a small viewer", 20, VIOLET).next_to(vw, UP, buff=0.08).align_to(vw, LEFT)
        c1 = T("user: when is the late fee charged?", 20).move_to(vw.get_top() + DOWN * 0.45)
        c2 = T("bot: ... [1]", 20).next_to(c1, DOWN, buff=0.15).align_to(c1, LEFT)
        ch = T("[+] 4 chunks, hidden", 20, DIM).next_to(c2, DOWN, buff=0.15).align_to(c1, LEFT)
        ky = T("keys: p = pass, f = fail", 20, GOLD).move_to(vw.get_bottom() + UP * 0.35 + LEFT * 0.9)
        pg = T("45 / 100", 20, GOLD).move_to(vw.get_bottom() + UP * 0.35 + RIGHT * 1.7)
        cues = [(0, .4, [FadeIn(cv)]), (0, .85, [Create(vw), FadeIn(vl)]), (1, .25, [FadeIn(c1), FadeIn(c2)]), (1, .5, [FadeIn(ch)]), (2, .3, [FadeIn(ky)]), (2, .75, [FadeIn(pg)])]
        self.run(s, cues, col=[
            (0, "CSV + spreadsheet: enough", "mint", 0, .4),
            (1, "long traces: a viewer", "plain", 0, .85),
            (3, "conversation first", "violet", 1, .25),
            (4, "chunks hidden until asked", "violet", 1, .5),
            (5, "progressive disclosure", "mint", 1, .85),
            (7, "one-key labels", "violet", 2, .3),
            (8, "progress: 45 of 100", "violet", 2, .75),
        ])
        self.close(s)

        # 9 · review.py and tally.py
        s = "tally"; self.title(9, "review.py and tally.py")
        fl = VGroup(page("review.py", BLUE, w=1.2, h=1.4, lines=3), page("tally.py", VIOLET, w=1.2, h=1.4, lines=3)).arrange(RIGHT, buff=0.6).move_to([LX - 1.6, 1.6, 0])
        fa = arr(fl[0][:2], fl[1][:2])
        bs = bars([5, 4], ["top group", "next group"], [VIOLET, VIOLET], h=1.8, w=1.0, gap=0.8, vmax=6, vals_txt=["5 of 13", "4 of 13"]).move_to([LX + 1.7, 1.3, 0])
        rs = VGroup(T("running share:", 24), T("38%", 30, GREEN), T("→", 28), T("69%", 30, GREEN)).arrange(RIGHT, buff=0.25).move_to([LX, -1.4, 0])
        cues = [(0, .3, [FadeIn(fl[0])]), (0, .75, [GrowArrow(fa), FadeIn(fl[1])]), (1, .2, [FadeIn(bs[3]), FadeIn(VGroup(bs[0][0], bs[1][0], bs[2][0]))]), (1, .45, [FadeIn(VGroup(bs[0][1], bs[1][1], bs[2][1]))]), (1, .7, [FadeIn(rs[:2])]), (1, .85, [FadeIn(rs[2:])])]
        self.run(s, cues, col=[
            (0, "review.py: all three", "plain", 0, .3),
            (1, "tally.py: counts + a share", "plain", 0, .75),
            (3, "top group: 5 of 13", "violet", 1, .2),
            (4, "next group: 4 of 13", "violet", 1, .45),
            (5, "running share: 38%, then 69%", "mint", 1, .85),
        ])
        self.close(s)

        # 10 · The moral
        s = "moral"; self.title(10, "The moral")
        rs = VGroup(node("read 30 yourself", GREEN, w=2.8, size=22), node("random in every batch", GREEN, w=3.2, size=22), node("you own the labels", GREEN, w=2.8, size=22), node("a spreadsheet", GREEN, w=2.6, size=22)).arrange_in_grid(2, 2, buff=(0.3, 0.3)).move_to([LX, 1.0, 0])
        fit(rs, 6.6)
        nx = T("next: Building a test set", 26).move_to([LX, -1.7, 0])
        cues = [(0, .25, [FadeIn(rs[0])]), (0, .5, [FadeIn(rs[1])]), (0, .7, [FadeIn(rs[2])]), (0, .9, [FadeIn(rs[3])]), (1, .4, [FadeIn(nx)])]
        self.run(s, cues, col=[
            (0, "read 30 yourself first", "mint", 0, .25),
            (1, "random in every batch", "mint", 0, .5),
            (2, "you own the labels", "mint", 0, .7),
            (3, "a spreadsheet to start", "mint", 0, .9),
            (5, "next: Building a test set", "plain", 1, .4),
        ])
        self.close(s)
