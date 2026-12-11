"""3Blue1Brown-style twin of "Bi-encoders and cross-encoders" (w06d2-cross), Manim CE with LaTeX.
Each scene waits for its narration lines by their start times in the timeline, and is padded to its exact length.
The left half draws the idea; the right column shows the same short notes as the House 3D video, each on its line.
render: TIMELINE=.../w06d2-cross.timeline.json manim -r 2560,1440 --fps 30 w06d2-cross.manim.py CrossEncoders"""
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


class CrossEncoders(Scene):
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

    def at(self, sid, k, frac, rt):  # cue time of a fraction of line k, so that every cue ends 1.6 s before the scene ends
        ln = SC[sid]["lines"][k]
        return min(ln["start"] + frac * (ln["end"] - ln["start"]), SC[sid]["end"] - 1.6 - rt)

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
        rows, end = {}, SC[sid]["end"] - 1.6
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

        # 1 · Inside the interview
        s = "pickup"; self.title(1, "Inside the interview")
        rec, itv = person(GOLD, label="resume screen"), person(GREEN, label="the interview")
        VGroup(rec, itv).arrange(RIGHT, buff=2.2).move_to([LX, 0.8, 0])
        a = arr(rec[:2], itv[:2])
        emb = node("your embedding model", BLUE, w=4.0).move_to([LX, -1.8, 0])
        cues = [(0, .1, [FadeIn(rec), FadeIn(itv), GrowArrow(a)]), (0, .3, [Indicate(itv, color=GREEN)]), (0, .6, [FadeIn(emb)])]
        self.run(s, cues, col=[
            (0, "the reranker: the interview", "violet", 0, .2),
            (1, "start: your embedding model", "plain", 0, .65),
        ])
        self.close(s)

        # 2 · Two texts, read apart
        s = "bi"; self.title(2, "Two texts, read apart")
        q, c = node("question", INK, w=2.0), node("chunk", BLUE, w=2.0)
        VGroup(q, c).arrange(DOWN, buff=1.0).move_to([LX - 2.3, 0.6, 0])
        e1, e2 = node("encoder", VIOLET, w=1.8, h=0.7, size=24), node("encoder", VIOLET, w=1.8, h=0.7, size=24)
        e1.next_to(q, RIGHT, buff=0.6); e2.next_to(c, RIGHT, buff=0.6)
        v1, v2 = eq(r"\vec q", 40, INK).next_to(e1, RIGHT, buff=0.6), eq(r"\vec c", 40, BLUE).next_to(e2, RIGHT, buff=0.6)
        aa = VGroup(arr(q, e1), arr(c, e2), arr(e1, v1), arr(e2, v2))
        ing = T("at ingest, once", 22, DIM).next_to(e2, DOWN, buff=0.15)
        cs = eq(r"\cos(\vec q, \vec c)", 40, GREEN).move_to([LX, -2.0, 0])
        wall = DashedLine(LEFT * 3.2, RIGHT * 3.2, color=RED).move_to([LX, 0.6, 0])
        cues = [(0, .1, [FadeIn(q), FadeIn(e1), Create(aa[0]), Create(aa[2]), FadeIn(v1)]), (0, .5, [FadeIn(c), FadeIn(e2), Create(aa[1]), Create(aa[3]), FadeIn(v2)]),
                (0, .85, [FadeIn(ing)]), (1, .2, [Write(cs)]), (1, .65, [Create(wall)])]
        self.run(s, cues, col=[
            (0, "bi-encoder: two vectors", "violet", 0, .2),
            (1, "question and chunk apart", "plain", 0, .55),
            (2, "chunk vectors: at ingest", "plain", 0, .85),
            (4, "compare two vectors: fast", "mint", 1, .25),
            (5, "they never see each other", "danger", 1, .7),
        ])
        self.close(s)

        # 3 · Nearly a tie
        s = "tie"; self.title(3, "Nearly a tie")
        q = T("“What does R02 mean?”", 30).move_to([LX, 2.3, 0])
        b = bars([0.81, 0.80], ["R01 chunk", "R02 chunk"], [RED, GREEN], h=3.0, w=1.4, gap=1.6, size=28, vmax=0.85, fmt="{:.2f}").move_to([LX, -0.3, 0])
        cap = T("cosine, made-up numbers", 24, DIM).next_to(b, DOWN, buff=0.3)
        crown = T("wins", 28, RED).next_to(b[2][0], UP, buff=0.15)
        cues = [(0, .05, [FadeIn(q)]), (0, .4, [Create(b[3]), GrowFromEdge(b[0][0], DOWN), FadeIn(b[1][0]), FadeIn(b[2][0]), FadeIn(cap)]),
                (0, .8, [GrowFromEdge(b[0][1], DOWN), FadeIn(b[1][1]), FadeIn(b[2][1])]), (1, .3, [FadeIn(crown), Indicate(b[0][0], color=RED)])]
        self.run(s, cues, col=[
            (0, "made-up numbers", "plain", 0, .1),
            (1, "R01 chunk: cosine 0.81", "sand", 0, .55),
            (2, "R02 chunk: cosine 0.80", "sand", 0, .85),
            (4, "the wrong chunk wins", "danger", 1, .4),
        ])
        self.close(s)

        # 4 · Two texts, read together
        s = "cross"; self.title(4, "Two texts, read together")
        inp = VGroup(T("what does R02 mean", 26, INK), T("[SEP]", 24, DIM), T("R02 account closed ...", 26, BLUE)).arrange(RIGHT, buff=0.25)
        box = SurroundingRectangle(inp, color=VIOLET, buff=0.2, corner_radius=0.12)
        g = VGroup(inp, box)
        fit(g, 6.8).move_to([LX, 2.0, 0])
        lines = VGroup(*[Line(inp[0].get_bottom() + RIGHT * (i - 1) * 0.6, inp[2].get_bottom() + RIGHT * (j - 1) * 0.6, color=VIOLET, stroke_width=1.5, stroke_opacity=0.5).shift(DOWN * 0.15)
                         for i in range(3) for j in range(3)])
        m = node("cross-encoder", VIOLET, w=3.0).move_to([LX, 0.0, 0])
        hl = VGroup(SurroundingRectangle(inp[0][0][8:11], color=GREEN, buff=0.04), SurroundingRectangle(inp[2][0][0:3], color=GREEN, buff=0.04))
        sc = node("one score for the pair", GREEN, w=4.0).move_to([LX, -2.0, 0])
        aa = VGroup(arr(box, m), arr(m, sc))
        cues = [(0, .1, [FadeIn(g)]), (0, .5, [Create(aa[0]), FadeIn(m)]), (0, .8, [Create(lines)]), (1, .3, [Create(hl)]), (1, .7, [GrowArrow(aa[1]), FadeIn(sc)])]
        self.run(s, cues, col=[
            (0, "cross-encoder: one input", "violet", 0, .25),
            (1, "question + chunk together", "violet", 0, .5),
            (2, "every word sees every word", "plain", 0, .85),
            (4, "R02 lines up with R02", "mint", 1, .35),
            (5, "one score for the pair", "mint", 1, .8),
        ])
        self.close(s)

        # 5 · Screen and interview
        s = "hiring"; self.title(5, "Screen and interview")
        pile = VGroup(*[page(None, BLUE, w=0.9, h=1.1, lines=3).shift(RIGHT * 0.07 * k + UP * 0.07 * k) for k in range(4)])
        rec, itv = person(GOLD, label="resume screen"), person(GREEN, label="the interview")
        VGroup(pile, rec, itv).arrange(RIGHT, buff=1.2).move_to([LX, 1.0, 0])
        aa = VGroup(arr(pile, rec[:2]), arr(rec[:2], itv[:2]))
        b1 = T("bi-encoder: summaries made in advance", 24, GOLD).move_to([LX, -1.2, 0])
        b2 = T("cross-encoder: this person, this job", 24, GREEN).move_to([LX, -2.0, 0])
        cues = [(0, .1, [FadeIn(pile), FadeIn(rec), FadeIn(itv), Create(aa)]), (0, .4, [FadeIn(b1)]), (1, .25, [FadeIn(b2)])]
        self.run(s, cues, col=[
            (0, "bi-encoder: the screen", "violet", 0, .35),
            (1, "summaries made in advance", "plain", 0, .75),
            (3, "cross-encoder: the interview", "violet", 1, .2),
            (4, "one person, this exact job", "plain", 1, .45),
            (5, "slower, far more careful", "mint", 1, .8),
        ])
        self.close(s)

        # 6 · The price of care
        s = "price"; self.title(6, "The price of care")
        nt = T("nothing ahead of time: the question is in the input", 24, RED).move_to([LX, 2.4, 0])
        fit(nt, 6.8)
        hd = T("10,000 sentences", 28, DIM).move_to([LX, 1.4, 0])
        b = bars([65 * 3600, 5], ["cross-encoder", "bi-encoder"], [RED, GREEN], h=2.8, w=1.4, gap=1.8, size=26, vals_txt=["about 65 hours", "about 5 seconds"]).move_to([LX, -1.0, 0])
        src = T("Redis guide, citing the SBERT docs", 22, DIM).next_to(b, DOWN, buff=0.2)
        cues = [(0, .4, [FadeIn(nt)]), (1, .1, [FadeIn(hd), FadeIn(src)]), (1, .45, [Create(b[3]), GrowFromEdge(b[0][0], DOWN), FadeIn(b[1][0]), FadeIn(b[2][0])], 1.0),
                (1, .8, [GrowFromEdge(b[0][1], DOWN), FadeIn(b[1][1]), FadeIn(b[2][1])])]
        self.run(s, cues, col=[
            (0, "nothing ahead of time", "danger", 0, .5),
            (2, "Redis guide, citing SBERT docs", "plain", 1, .15),
            (3, "cross: every pair, ~65 h", "danger", 1, .5),
            (4, "bi: embed all, ~5 s", "mint", 1, .85),
        ])
        self.close(s)

        # 7 · Use both
        s = "both"; self.title(7, "Use both")
        bx, ar = chain(["all chunks", "about 20", "best 4"], [BLUE, VIOLET, GREEN], w=2.0, buff=0.45)
        g = VGroup(bx, ar).move_to([LX, 1.4, 0])
        l1 = T("BM25 + vectors pick", 24, DIM).next_to(g, DOWN, buff=0.3).align_to(g, LEFT)
        l2 = T("the cross-encoder scores", 24, DIM).next_to(g, DOWN, buff=0.3).align_to(g, RIGHT)
        sp = T("about 1,800 docs a second", 28, INK).move_to([LX, -0.8, 0])
        fr = T("20 chunks: a small part of 1 s", 28, GREEN).move_to([LX, -1.7, 0])
        cues = [(0, .1, [FadeIn(bx[0])]), (0, .3, [GrowArrow(ar[0]), FadeIn(l1), FadeIn(bx[1])]), (0, .6, [GrowArrow(ar[1]), FadeIn(l2)]), (0, .85, [FadeIn(bx[2])]),
                (1, .4, [FadeIn(sp)]), (1, .8, [FadeIn(fr)])]
        self.run(s, cues, col=[
            (0, "first: about 20 candidates", "violet", 0, .3),
            (1, "cross-encoder: 20 pairs", "violet", 0, .6),
            (2, "keep the best 4", "mint", 0, .9),
            (4, "about 1,800 docs a second", "plain", 1, .45),
            (5, "20 chunks: a fraction of 1 s", "mint", 1, .85),
        ])
        self.close(s)

        # 8 · The model in the course
        s = "setup"; self.title(8, "The model in the course")
        mac, m, gpu = node("your Mac", INK, w=2.0), node("small cross-encoder", VIOLET, w=3.2, size=24), node("Apple GPU", GREEN, w=2.0)
        fit(VGroup(mac, m, gpu).arrange(RIGHT, buff=0.45), 6.8).move_to([LX, 2.0, 0])
        aa = VGroup(arr(mac, m), arr(m, gpu))
        sz = T("about 90 MB", 26, INK).move_to([LX, 0.7, 0])
        st = T("sentence-transformers 6.2 or newer, with PyTorch", 24, INK).move_to([LX, 0.0, 0])
        fit(st, 6.8)
        mt = T("Metal: no setting", 26, GREEN).move_to([LX, -0.7, 0])
        ws = T("learned from English web search questions", 24, GOLD).move_to([LX, -1.9, 0])
        ts = T("test it on your bill payment questions", 26, VIOLET).move_to([LX, -2.7, 0])
        cues = [(0, .1, [FadeIn(mac), FadeIn(m), FadeIn(gpu), Create(aa)]), (0, .15, [FadeIn(sz)]), (0, .4, [FadeIn(st)]), (0, .85, [FadeIn(mt)]),
                (1, .3, [FadeIn(ws)]), (1, .75, [FadeIn(ts)])]
        self.run(s, cues, col=[
            (0, "about 90 MB", "plain", 0, .15),
            (1, "sentence-transformers >= 6.2", "plain", 0, .35),
            (2, "pulls in PyTorch", "plain", 0, .55),
            (3, "Apple GPU: no setting", "mint", 0, .85),
            (5, "learned: English web search", "sand", 1, .3),
            (6, "test it on your questions", "violet", 1, .75),
        ])
        self.close(s)

        # 9 · The moral
        s = "moral"; self.title(9, "The moral")
        tb = table([["", "speed", "reads the texts"], ["bi-encoder", "fast", "apart"], ["cross-encoder", "slow", "together"]], size=28).move_to([LX, 1.4, 0])
        bx, ar = chain(["pick 20", "rerank to 4"], [VIOLET, GREEN], w=2.6, buff=0.8)
        g = VGroup(bx, ar).move_to([LX, -1.0, 0])
        nx = T("next: rent or run your own", 26, INK).move_to([LX, -2.6, 0])
        cues = [(0, .1, [FadeIn(tb[0][0]), Create(tb[1])]), (0, .2, [FadeIn(tb[0][1])]), (0, .5, [FadeIn(tb[0][2])]), (0, .85, [FadeIn(g)]), (1, .4, [FadeIn(nx)])]
        self.run(s, cues, col=[
            (0, "bi-encoder: fast, apart", "violet", 0, .2),
            (1, "cross-encoder: slow, together", "violet", 0, .5),
            (2, "pick 20, rerank to 4", "mint", 0, .85),
            (4, "next: rent or run your own", "plain", 1, .4),
        ])
        self.close(s)
