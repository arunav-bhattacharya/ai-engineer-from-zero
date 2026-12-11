"""3Blue1Brown-style twin of "Two gates in code" (w06d4-gates), Manim CE with LaTeX.
Each scene waits for its narration lines by their start times in the timeline, and is padded to its exact length.
The left half draws the idea; the right column shows the same short notes as the House 3D video, each on its line.
render: TIMELINE=.../w06d4-gates.timeline.json manim -r 2560,1440 --fps 30 w06d4-gates.manim.py TwoGates"""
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


class TwoGates(Scene):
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

        # 1 · Checks in code
        s = "pickup"; self.title(1, "Checks in code")
        bx, ar = chain(["gate 1", "model", "gate 2"], [GOLD, VIOLET, GOLD], w=1.9, buff=0.7)
        g = VGroup(bx, ar).move_to([LX, 0.6, 0])
        fn = T("checks in code, like finance", 26, GREEN).move_to([LX, 2.2, 0])
        st = T("a gate can stop an answer", 24, DIM).next_to(g, DOWN, buff=0.4)
        cues = [(0, .7, [FadeIn(fn)]), (1, .2, [FadeIn(bx[1]), FadeIn(st)]), (1, .55, [FadeIn(bx[0]), GrowArrow(ar[0])]), (1, .85, [FadeIn(bx[2]), GrowArrow(ar[1])])]
        self.run(s, cues, col=[
            (0, "small models break rules", "danger", 0, .3),
            (1, "checks in code, like finance", "mint", 0, .75),
            (3, "a gate: can stop an answer", "violet", 1, .25),
            (4, "gate 1: before the model", "plain", 1, .55),
            (5, "gate 2: after the model", "plain", 1, .85),
        ])
        self.close(s)

        # 2 · Search always returns something
        s = "france"; self.title(2, "Search always returns something")
        q = T("“What is the capital of France?”", 28).move_to([LX, 2.3, 0])
        ch = VGroup(*[page(None, DIM, w=0.8, h=1.0, lines=3) for _ in range(4)]).arrange(RIGHT, buff=0.3).move_to([LX, 0.8, 0])
        cl = T("4 chunks, none about France", 22, DIM).next_to(ch, DOWN, buff=0.2)
        m = node("model: its own knowledge", RED, w=4.4, size=26).move_to([LX, -1.3, 0])
        fl = T("fluent, nothing behind it", 26, RED).next_to(m, DOWN, buff=0.25)
        cues = [(0, .1, [FadeIn(q)]), (0, .4, [FadeIn(ch), FadeIn(cl)]), (1, .3, [FadeIn(m)]), (1, .75, [FadeIn(fl)])]
        self.run(s, cues, col=[
            (0, "search always returns chunks", "sand", 0, .2),
            (1, "something is always closest", "sand", 0, .75),
            (3, "the model: its own knowledge", "danger", 1, .3),
            (4, "fluent, nothing behind it", "danger", 1, .75),
        ])
        self.close(s)

        # 3 · Gate 1
        s = "gate1"; self.title(3, "Gate 1")
        nl = NumberLine(x_range=[0, 1, 0.25], length=6.0, color=DIM).move_to([LX, 0.8, 0])
        nlab = VGroup(T("0", 22).next_to(nl.n2p(0), DOWN), T("1", 22).next_to(nl.n2p(1), DOWN), T("best cosine", 22, DIM).next_to(nl, UP, buff=0.5))
        th = DashedLine(nl.n2p(0.55) + DOWN * 0.5, nl.n2p(0.55) + UP * 0.5, color=GOLD)
        tl = T("MIN_SCORE", 22, GOLD).next_to(th, DOWN, buff=0.1)
        rf = VGroup(T("refuse at once", 24, GREEN), T("no model call", 22, GREEN)).arrange(DOWN, buff=0.1).next_to(nl.n2p(0.2), DOWN, buff=1.1)
        an = T("answer", 24, INK).next_to(nl.n2p(0.85), DOWN, buff=1.1)
        ys = T("set with your own questions", 24, VIOLET).move_to([LX, -2.4, 0])
        cues = [(0, .25, [Create(nl), FadeIn(nlab)]), (0, .5, [Create(th), FadeIn(tl)]), (0, .7, [FadeIn(rf), FadeIn(an)]), (1, .8, [FadeIn(ys)])]
        self.run(s, cues, col=[
            (0, "best cosine of the chunks", "violet", 0, .3),
            (1, "below the threshold: refuse", "mint", 0, .6),
            (2, "and save a model call", "mint", 0, .9),
            (4, "reuses MIN_SCORE", "plain", 1, .3),
            (5, "from your first RAG bot", "plain", 1, .55),
            (6, "set with your questions", "violet", 1, .85),
        ])
        self.close(s)

        # 4 · Tune the threshold
        s = "tune"; self.title(4, "Tune the threshold")
        nl = NumberLine(x_range=[0.2, 0.9, 0.1], length=6.2, color=DIM).move_to([LX, 0.2, 0])
        import random
        random.seed(4)
        ins = VGroup(*[Dot(nl.n2p(v), color=GREEN, radius=0.07).shift(UP * (0.25 + 0.18 * (i % 3))) for i, v in enumerate([0.62, 0.66, 0.7, 0.72, 0.75, 0.68, 0.8, 0.64, 0.77, 0.71])])
        out = VGroup(*[Dot(nl.n2p(v), color=RED, radius=0.07).shift(UP * (0.25 + 0.18 * (i % 3))) for i, v in enumerate([0.3, 0.35, 0.41, 0.38, 0.45, 0.33, 0.48, 0.4, 0.36, 0.43])])
        li = T("10 in scope", 22, GREEN).next_to(ins, UP, buff=0.2)
        lo = T("10 out of scope", 22, RED).next_to(out, UP, buff=0.2)
        gp = DashedLine(nl.n2p(0.55) + DOWN * 0.3, nl.n2p(0.55) + UP * 1.3, color=GOLD)
        gl = T("the gap", 22, GOLD).next_to(gp, DOWN, buff=0.15)
        hi = T("too high: refuses real questions", 24, RED).move_to([LX, -1.6, 0])
        lw = T("too low: junk gets through", 24, RED).move_to([LX, -2.3, 0])
        nt = T("example values", 20, DIM).move_to([LX, 2.4, 0])
        cues = [(0, .2, [Create(nl), FadeIn(nt)]), (0, .45, [FadeIn(ins), FadeIn(out), FadeIn(li), FadeIn(lo)]), (0, .85, [Create(gp), FadeIn(gl)]), (1, .3, [FadeIn(hi)]), (1, .75, [FadeIn(lw)])]
        self.run(s, cues, col=[
            (0, "print the best cosine", "violet", 0, .2),
            (1, "10 in scope, 10 out of scope", "plain", 0, .5),
            (2, "pick a value in the gap", "mint", 0, .85),
            (4, "too high: refuses real ones", "danger", 1, .3),
            (5, "too low: junk gets through", "danger", 1, .75),
        ])
        self.close(s)

        # 5 · Check your framework
        s = "frameworks"; self.title(5, "Check your framework")
        tb = table([["framework", "default"], ["LangChain4j", "minScore 0: always chunks"], ["Spring AI", "nothing found: no answer"]], size=26).move_to([LX, 1.0, 0])
        fit(tb, 6.8)
        tb[0][1][1].set_color(RED); tb[0][2][1].set_color(GREEN)
        rr = node("a reranker score can be the gate", VIOLET, w=5.4, size=24).move_to([LX, -1.4, 0])
        cues = [(0, .2, [FadeIn(tb[0][0]), Create(tb[1])]), (0, .55, [FadeIn(tb[0][1])]), (1, .3, [FadeIn(tb[0][2])]), (1, .8, [FadeIn(rr)])]
        self.run(s, cues, col=[
            (0, "frameworks differ: check", "sand", 0, .2),
            (1, "LangChain4j: minScore 0", "danger", 0, .55),
            (2, "always returns chunks", "danger", 0, .85),
            (4, "Spring AI: nothing, no answer", "mint", 1, .3),
            (5, "reranker score: a gate too", "violet", 1, .8),
        ])
        self.close(s)

        # 6 · Gate 2, on one reply
        s = "reply"; self.title(6, "Gate 2, on one reply")
        q = T("“Can I turn AutoPay off the day before it runs?”", 24).move_to([LX, 2.4, 0])
        fit(q, 6.8)
        ok = VGroup(*[node(f"autopay.md#{i}", GREEN, w=2.0, h=0.55, size=20) for i in (1, 2, 3)]).arrange(RIGHT, buff=0.2).move_to([LX, 1.4, 0])
        okl = T("sent: allowed ids", 20, GREEN).next_to(ok, DOWN, buff=0.1)
        ss = VGroup(T("sentence 1 [autopay.md#1]", 22), T("sentence 2 [autopay.md#2, autopay.md#3]", 22), T("sentence 3 [autopay.md#4]", 22)).arrange(DOWN, aligned_edge=LEFT, buff=0.12).move_to([LX, -0.6, 0])
        fit(ss, 6.8)
        bad = SurroundingRectangle(ss[2], color=RED, buff=0.06)
        nv = T("never sent, not in the index", 24, RED).next_to(ss, DOWN, buff=0.35)
        cues = [(0, .1, [FadeIn(q)]), (0, .6, [FadeIn(ok), FadeIn(okl)]), (1, .25, [FadeIn(ss)]), (2, .3, [Create(bad), ss[2].animate.set_color(RED)]), (2, .75, [FadeIn(nv)])]
        self.run(s, cues, col=[
            (0, "“off the day before it runs?”", "plain", 0, .2),
            (1, "search sent 3 chunks", "violet", 0, .6),
            (2, "only those ids are allowed", "mint", 0, .9),
            (4, "each sentence ends with an id", "plain", 1, .25),
            (5, "brackets, split on commas", "plain", 1, .7),
            (7, "autopay.md#4: never sent", "danger", 2, .3),
            (8, "not even in the index", "danger", 2, .75),
        ])
        self.close(s)

        # 7 · Three rules
        s = "rules"; self.title(7, "Three rules")
        r = node("generate(): three rules", VIOLET, w=4.4, size=26).move_to([LX, 2.2, 0])
        rs = VGroup(T("1. the refusal sentence → refuse", 24), T("2. no citations → refuse", 24), T("3. an id never sent → refuse", 24, RED)).arrange(DOWN, aligned_edge=LEFT, buff=0.25).move_to([LX, 0.3, 0])
        lg = node("log the raw reply first", GREEN, w=4.4, size=26).move_to([LX, -1.9, 0])
        cues = [(0, .4, [FadeIn(r)]), (1, .15, [FadeIn(rs[0])]), (1, .45, [FadeIn(rs[1])]), (1, .8, [FadeIn(rs[2])]), (2, .3, [FadeIn(lg)])]
        self.run(s, cues, col=[
            (0, "return the refusal + a note", "violet", 0, .3),
            (2, "refusal sentence: refuse", "plain", 1, .15),
            (3, "no citations: refuse", "plain", 1, .45),
            (4, "an id never sent: refuse", "danger", 1, .8),
            (6, "log the raw reply first", "mint", 2, .3),
        ])
        self.close(s)

        # 8 · Citation laundering
        s = "laundering"; self.title(8, "Citation laundering")
        s3 = T("sentence 3: “turn it off any time” [autopay.md#3]", 24, INK).move_to([LX, 2.2, 0])
        fit(s3, 6.8)
        ps = T("a real chunk: gate 2 passes", 24, GOLD).next_to(s3, DOWN, buff=0.25)
        ck = VGroup(T("autopay.md#3 says:", 22, DIM), T("“turn AutoPay off at least 3 days ahead”", 24, GREEN)).arrange(DOWN, buff=0.1).move_to([LX, 0.0, 0])
        fit(ck, 6.8)
        ne = eq(r"\text{any time} \neq \text{3 days ahead}", 36, RED).move_to([LX, -1.3, 0])
        nm = T("citation laundering", 30, RED).move_to([LX, -2.4, 0])
        cues = [(0, .35, [FadeIn(s3)]), (0, .8, [FadeIn(ps)]), (1, .25, [FadeIn(ck)]), (1, .45, [Write(ne)]), (1, .75, [Write(nm)])]
        self.run(s, cues, col=[
            (0, "real receipt, wrong amount", "danger", 2, .3),
            (1, "a support check catches it", "mint", 2, .6),
            (2, "the evals lessons build it", "plain", 2, .85),
            (0, "cites autopay.md#3 instead", "violet", 0, .35),
            (1, "a real chunk: gate 2 passes", "sand", 0, .8),
            (3, "the chunk: 3 days ahead", "plain", 1, .25),
            (4, "the sentence: any time", "danger", 1, .45),
            (5, "citation laundering", "danger", 1, .75),
        ])
        self.close(s)

        # 9 · Show sources with care
        s = "display"; self.title(9, "Show sources with care")
        ch = VGroup(*[page(f"chunk {i}", c, w=0.9, h=1.0, lines=3, size=20) for i, c in zip(range(1, 5), [GREEN, DIM, GREEN, DIM])]).arrange(RIGHT, buff=0.35).move_to([LX, 1.6, 0])
        sh = T("show only the cited ones", 24, GREEN).next_to(ch, DOWN, buff=0.2)
        days = [3, 4, 3, 2, 4, 3, 14]
        b = bars(days, [""] * 7, [BLUE] * 6 + [RED], h=1.6, w=0.45, gap=0.25, size=20, vals_txt=[""] * 7).move_to([LX, -1.3, 0])
        bl = T("refusals per day: a jump", 22, GOLD).next_to(b, DOWN, buff=0.15)
        cues = [(0, .3, [FadeIn(ch), FadeIn(sh)]), (0, .55, [ch[1].animate.set_opacity(0.2), ch[3].animate.set_opacity(0.2)]), (1, .2, [Create(b[3]), FadeIn(b[0][:6]), FadeIn(bl)]),
                (1, .6, [GrowFromEdge(b[0][6], DOWN)])]
        self.run(s, cues, col=[
            (0, "show only the cited chunks", "mint", 0, .3),
            (1, "not every chunk from search", "danger", 0, .55),
            (2, "a refusal: no sources", "violet", 0, .85),
            (4, "count refusals per day", "violet", 1, .2),
            (5, "a jump: a missing doc?", "sand", 1, .6),
            (6, "or a stale index?", "sand", 1, .85),
        ])
        self.close(s)

        # 10 · The moral
        s = "moral"; self.title(10, "The moral")
        bx, ar = chain(["gate 1", "model", "gate 2"], [GOLD, VIOLET, GOLD], w=1.9, buff=0.7)
        g = VGroup(bx, ar).move_to([LX, 1.4, 0])
        l1 = T("not similar: refuse", 22, GOLD).next_to(bx[0], DOWN, buff=0.2)
        l2 = T("check every id", 22, GOLD).next_to(bx[2], DOWN, buff=0.2)
        vp = eq(r"\text{valid pointer} \neq \text{proof}", 38, RED).move_to([LX, -0.8, 0])
        nx = T("next: Claude cites for you", 26, INK).move_to([LX, -2.4, 0])
        cues = [(0, .15, [FadeIn(g), FadeIn(l1)]), (0, .45, [FadeIn(l2)]), (0, .8, [Write(vp)]), (1, .4, [FadeIn(nx)])]
        self.run(s, cues, col=[
            (0, "gate 1: not similar? refuse", "violet", 0, .2),
            (1, "gate 2: check the ids after", "violet", 0, .5),
            (2, "a valid pointer is not proof", "danger", 0, .85),
            (4, "next: Claude cites for you", "plain", 1, .4),
        ])
        self.close(s)
