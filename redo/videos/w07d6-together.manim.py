"""3Blue1Brown-style twin of "Read the two scores together" (w07d6-together), Manim CE with LaTeX.
Each scene waits for its narration lines by their start times in the timeline, and is padded to its exact length.
The left half draws the idea; the right column shows the same short notes as the House 3D video, each on its line.
render: TIMELINE=.../w07d6-together.timeline.json manim -r 2560,1440 --fps 30 w07d6-together.manim.py TwoScores"""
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


class TwoScores(Scene):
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

        # 1 · Two results, side by side
        s = "pickup"; self.title(1, "Two results, side by side")
        g = table([["", "answer good", "answer bad"], ["retrieval good", "keep it", "prompt or model"], ["retrieval bad", "hidden failure", "fix search"]], size=24).move_to([LX, 1.0, 0])
        fit(g, 6.6)
        pl = T("the pair: where to look", 22, GREEN).move_to([LX, -1.2, 0])
        nw = T("no fix in the wrong half", 22, GREEN).move_to([LX, -1.9, 0])
        cues = [(0, .35, [FadeIn(g[0][0]), Create(g[1]), FadeIn(g[0][1][0]), FadeIn(g[0][2][0])]), (0, .8, [FadeIn(pl), FadeIn(VGroup(g[0][1][1:], g[0][2][1:]))]), (1, .5, [FadeIn(nw)])]
        self.run(s, cues, col=[
            (0, "put the two results together", "violet", 0, .35),
            (1, "the pair: where to look", "mint", 0, .8),
            (3, "no fix in the wrong half", "mint", 1, .5),
        ])
        self.close(s)

        # 2 · Search good, answer bad
        s = "goodbad"; self.title(2, "Search good, answer bad")
        cell = VGroup(T("retrieval good", 22, GREEN), T("answer bad", 22, RED)).arrange(DOWN, buff=0.12).move_to([LX, 2.2, 0])
        ar = Arrow([LX, 1.6, 0], [LX, 0.9, 0], color=DIM, buff=0)
        pm = node("prompt or model", GOLD, w=3.0, size=22).move_to([LX, 0.4, 0])
        fx = VGroup(T("fix the instructions", 22, GREEN), T("try a stronger model", 22, GREEN)).arrange(DOWN, buff=0.15).move_to([LX, -1.2, 0])
        cues = [(0, .2, [FadeIn(cell)]), (0, .35, [GrowArrow(ar), FadeIn(pm)]), (0, .65, [FadeIn(fx[0])]), (0, .9, [FadeIn(fx[1])])]
        self.run(s, cues, col=[
            (0, "the problem: prompt or model", "sand", 0, .35),
            (1, "fix the instructions", "mint", 0, .65),
            (2, "try a stronger model", "mint", 0, .9),
        ])
        self.close(s)

        # 3 · Both bad
        s = "badbad"; self.title(3, "Both bad")
        cell = VGroup(T("retrieval bad", 22, RED), T("answer bad", 22, RED)).arrange(DOWN, buff=0.12).move_to([LX, 2.2, 0])
        ar = Arrow([LX, 1.6, 0], [LX, 0.9, 0], color=DIM, buff=0)
        fs = node("fix search first", GREEN, w=3.0, size=22).move_to([LX, 0.4, 0])
        un = T("no prompt can use an unseen chunk", 22, GOLD).move_to([LX, -1.1, 0])
        cues = [(0, .1, [FadeIn(cell)]), (0, .3, [GrowArrow(ar), FadeIn(fs)]), (0, .8, [FadeIn(un)])]
        self.run(s, cues, col=[
            (0, "fix search first", "mint", 0, .3),
            (1, "unseen chunk: no prompt helps", "sand", 0, .8),
        ])
        self.close(s)

        # 4 · Search bad, answer good
        s = "badgood"; self.title(4, "Search bad, answer good")
        cell = VGroup(T("retrieval bad", 22, RED), T("answer good", 22, GREEN)).arrange(DOWN, buff=0.12).move_to([LX, 2.2, 0])
        wn = T("a win? no", 26, GOLD).move_to([LX, 1.0, 0])
        mm = node("the model used its memory", RED, w=4.0, size=22).move_to([LX, -0.1, 0])
        hf = T("a hidden failure: memory goes stale", 22, RED).move_to([LX, -1.4, 0])
        cues = [(0, .1, [FadeIn(cell)]), (0, .4, [FadeIn(wn)]), (0, .8, [FadeIn(mm)]), (1, .3, [FadeIn(hf)])]
        self.run(s, cues, col=[
            (0, "a win? no", "sand", 0, .4),
            (1, "the model used its memory", "danger", 0, .8),
            (3, "a hidden failure", "danger", 1, .3),
            (4, "memory goes stale", "plain", 1, .75),
        ])
        self.close(s)

        # 5 · Both good
        s = "goodgood"; self.title(5, "Both good")
        cell = VGroup(T("retrieval good", 22, GREEN), T("answer good", 22, GREEN)).arrange(DOWN, buff=0.12).move_to([LX, 2.2, 0])
        rg = node("keep it: a regression case", GREEN, w=4.0, size=22).move_to([LX, 0.8, 0])
        us = node("unsure? start with retrieval", VIOLET, w=4.0, size=22).move_to([LX, -0.6, 0])
        ch = T("cheaper, often the cause", 20, DIM).next_to(us, DOWN, buff=0.15)
        cues = [(0, .1, [FadeIn(cell)]), (0, .5, [FadeIn(rg)]), (1, .3, [FadeIn(us)]), (1, .75, [FadeIn(ch)])]
        self.run(s, cues, col=[
            (0, "keep it: a regression case", "mint", 0, .5),
            (2, "unsure? start with retrieval", "violet", 1, .3),
            (3, "cheaper, often the cause", "plain", 1, .75),
        ])
        self.close(s)

        # 6 · Time each hop
        s = "hops"; self.title(6, "Time each hop")
        bs = bars([40, 900], ["gateway", "query"], [GREEN, RED], h=2.2, w=1.2, gap=1.8, vmax=900, vals_txt=["fast", "slow"]).move_to([LX, 1.0, 0])
        tq = T("tune the query; the gateway stays", 22, GREEN).move_to([LX, -1.3, 0])
        mp = T("two scores = two hop times", 22, VIOLET).move_to([LX, -2.0, 0])
        cues = [(0, .3, [FadeIn(bs)]), (0, .6, [FadeIn(tq)]), (1, .35, [FadeIn(mp)])]
        self.run(s, cues, col=[
            (0, "fast gateway, slow query", "plain", 0, .3),
            (1, "you tune the query", "mint", 0, .6),
            (2, "the gateway stays", "plain", 0, .9),
            (4, "two scores: two hop times", "violet", 1, .35),
            (5, "they point at the hop to fix", "mint", 1, .8),
        ])
        self.close(s)

        # 7 · The score threshold
        s = "threshold"; self.title(7, "The score threshold")
        sc = VGroup(*[node(f"chunk {i}", GREEN if i <= 2 else DIM, w=1.8, h=0.5, size=18) for i in (1, 2, 3, 4)]).arrange(DOWN, buff=0.12).move_to([LX - 1.0, 0.8, 0])
        th = DashedLine(sc.get_corner(LEFT) + LEFT * 0.3 + DOWN * 0.03, sc.get_corner(RIGHT) + RIGHT * 0.3 + DOWN * 0.03, color=GOLD).move_to(VGroup(sc[1], sc[2]).get_center())
        tl = T("min score", 20, GOLD).next_to(th, RIGHT, buff=0.2)
        nn = T("no chunk clears it: refuse, no model call", 20, GOLD).move_to([LX, -1.3, 0])
        fit(nn, 6.6)
        ls = T("the lowest score that still counts", 22, VIOLET).move_to([LX, -2.0, 0])
        cues = [(0, .25, [FadeIn(sc)]), (0, .5, [Create(th), FadeIn(tl)]), (0, .7, [FadeIn(nn)]), (1, .5, [FadeIn(ls)])]
        self.run(s, cues, col=[
            (0, "any chunks at all?", "plain", 0, .25),
            (1, "none clears it: a refusal", "sand", 0, .7),
            (3, "lowest score that counts", "violet", 1, .5),
        ])
        self.close(s)

        # 8 · Too high, too low
        s = "tradeoff"; self.title(8, "Too high, too low")
        nl = NumberLine(x_range=[0, 1, 0.25], length=5.6, color=DIM, include_numbers=False).move_to([LX, 1.4, 0])
        hi = T("too high: real questions refused", 20, RED).next_to(nl.n2p(0.85), UP, buff=0.4)
        lo = T("too low: off-topic answered", 20, RED).next_to(nl.n2p(0.15), DOWN, buff=0.4)
        mk = VGroup(Triangle(color=GOLD, fill_opacity=1).scale(0.12).rotate(PI).next_to(nl.n2p(0.5), UP, buff=0.05))
        on = T("one number, two failures", 24, VIOLET).move_to([LX, -1.4, 0])
        cues = [(0, .2, [Create(nl), FadeIn(mk), FadeIn(on)]), (0, .6, [FadeIn(hi)]), (1, .4, [FadeIn(lo)])]
        self.run(s, cues, col=[
            (0, "one number, two failures", "violet", 0, .2),
            (1, "too high: no chunks", "danger", 0, .6),
            (2, "real questions refused", "danger", 0, .9),
            (4, "too low: weak chunks", "danger", 1, .4),
            (5, "off-topic answered", "danger", 1, .8),
        ])
        self.close(s)

        # 9 · A sweep
        s = "sweep"; self.title(9, "A sweep")
        ax = Axes(x_range=[0, 1, 0.25], y_range=[0, 100, 50], x_length=5.0, y_length=2.4, tips=False, axis_config={"color": DIM, "include_ticks": False}).move_to([LX, 0.7, 0])
        c1 = ax.plot(lambda x: 100 - 80 * x ** 2, color=GREEN)
        c2 = ax.plot(lambda x: 100 * x ** 0.5, color=VIOLET)
        l1 = T("answer cases: a right chunk", 18, GREEN).next_to(ax, UP, buff=0.1).shift(LEFT * 1.2)
        l2 = T("off-topic: no chunks", 18, VIOLET).next_to(ax, UP, buff=0.1).shift(RIGHT * 1.5)
        xl = T("threshold", 18, DIM).next_to(ax, DOWN, buff=0.1)
        fs = T("search once; each threshold on saved scores: fast", 20, GREEN).move_to([LX, -1.6, 0])
        fit(fs, 6.6)
        cues = [(0, .25, [Create(ax), FadeIn(xl), Create(c1), FadeIn(l1)]), (0, .5, [Create(c2), FadeIn(l2)]), (1, .3, [FadeIn(fs)])]
        self.run(s, cues, col=[
            (0, "answer cases: a right chunk", "violet", 0, .25),
            (1, "off-topic cases: no chunks", "violet", 0, .5),
            (2, "both, for a threshold sweep", "plain", 0, .85),
            (4, "search once per case", "mint", 1, .3),
            (5, "each threshold: saved scores", "mint", 1, .6),
            (6, "the sweep runs fast", "mint", 1, .9),
        ])
        self.close(s)

        # 10 · Pick, then hold
        s = "pick"; self.title(10, "Pick, then hold")
        ax = Axes(x_range=[0, 1, 0.25], y_range=[0, 100, 50], x_length=5.0, y_length=2.4, tips=False, axis_config={"color": DIM, "include_ticks": False}).move_to([LX, 1.0, 0])
        c1 = ax.plot(lambda x: 100 - 80 * x ** 2, color=GREEN)
        c2 = ax.plot(lambda x: 100 * x ** 0.5, color=VIOLET)
        pk = DashedLine(ax.c2p(0.55, 0), ax.c2p(0.55, 100), color=GOLD)
        pl = T("both acceptable", 18, GOLD).next_to(pk, UP, buff=0.1)
        ag = T("new embedder or reranker: sweep again", 22, VIOLET).move_to([LX, -1.4, 0])
        fit(ag, 6.6)
        cues = [(0, .05, [FadeIn(ax), FadeIn(c1), FadeIn(c2)]), (0, .35, [Create(pk), FadeIn(pl)]), (1, .3, [FadeIn(ag)])]
        self.run(s, cues, col=[
            (0, "both numbers acceptable", "mint", 0, .35),
            (1, "keep the cases to hold it", "plain", 0, .8),
            (3, "new embedder or reranker", "sand", 1, .3),
            (4, "sweep again", "violet", 1, .75),
        ])
        self.close(s)

        # 11 · The moral
        s = "moral"; self.title(11, "The moral")
        rs = VGroup(T("read the two as a pair", 24, GREEN), T("fix the half that it shows", 24, GREEN), T("sweep the threshold", 24, GREEN), T("again after each change", 24, GREEN)).arrange(DOWN, buff=0.2).move_to([LX, 0.8, 0])
        nx = T("next: a bigger retrieval set", 26).move_to([LX, -1.8, 0])
        cues = [(0, .2, [FadeIn(rs[0])]), (0, .45, [FadeIn(rs[1])]), (0, .65, [FadeIn(rs[2])]), (0, .9, [FadeIn(rs[3])]), (1, .4, [FadeIn(nx)])]
        self.run(s, cues, col=[
            (0, "read the two as a pair", "mint", 0, .2),
            (1, "fix the half that it shows", "mint", 0, .45),
            (2, "sweep the threshold", "mint", 0, .65),
            (3, "again after each change", "mint", 0, .9),
            (5, "next: a bigger retrieval set", "plain", 1, .4),
        ])
        self.close(s)
