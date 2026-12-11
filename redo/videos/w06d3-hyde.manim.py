"""3Blue1Brown-style twin of "HyDE, and what the evidence says" (w06d3-hyde), Manim CE with LaTeX.
Each scene waits for its narration lines by their start times in the timeline, and is padded to its exact length.
The left half draws the idea; the right column shows the same short notes as the House 3D video, each on its line.
render: TIMELINE=.../w06d3-hyde.timeline.json manim -r 2560,1440 --fps 30 w06d3-hyde.manim.py HydeEvidence"""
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


class HydeEvidence(Scene):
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

        # 1 · Search with an answer
        s = "pickup"; self.title(1, "Search with an answer")
        q = node("question", INK, w=2.2)
        m = node("model", VIOLET, w=1.8)
        fa = page("made-up answer", GOLD, w=1.2, h=1.4, lines=3)
        vs = node("vector search", GREEN, w=2.6)
        q.move_to([LX - 1.8, 1.6, 0]); m.move_to([LX + 1.4, 1.6, 0]); fa.move_to([LX + 1.4, -0.5, 0]); vs.move_to([LX - 1.8, -0.5, 0])
        aa = VGroup(arr(q, m), arr(m, fa[0]), arr(fa[0], vs))
        cues = [(0, .1, [FadeIn(q)]), (0, .6, [GrowArrow(aa[0]), FadeIn(m)]), (1, .3, [GrowArrow(aa[1]), FadeIn(fa)]), (1, .75, [GrowArrow(aa[2]), FadeIn(vs)])]
        self.run(s, cues, col=[
            (0, "multi-query: rephrase", "plain", 0, .3),
            (1, "HyDE: sounds backwards", "sand", 0, .75),
            (3, "the model makes up an answer", "violet", 1, .3),
            (4, "search with that answer", "violet", 1, .75),
        ])
        self.close(s)

        # 2 · One word: fees
        s = "fees"; self.title(2, "One word: fees")
        q = T("“fees”", 40, INK).move_to([LX, 2.2, 0])
        par = VGroup(T("Your bank may charge a fee when", 26, INK), T("a payment is returned. A debit card", 26, INK), T("payment can also carry a fee ...", 26, INK)).arrange(DOWN, aligned_edge=LEFT, buff=0.1)
        pb = VGroup(SurroundingRectangle(par, color=GOLD, buff=0.25, corner_radius=0.1), par).move_to([LX, -0.4, 0])
        fit(pb, 6.8)
        lab = T("made up by the model, in help-doc words", 22, GOLD).next_to(pb, DOWN, buff=0.2)
        cues = [(0, .1, [Write(q)]), (0, .45, [FadeIn(pb), FadeIn(lab)]), (0, .75, [Indicate(par[1], color=GREEN)]), (0, .9, [Indicate(par[0], color=GREEN)])]
        self.run(s, cues, col=[
            (0, "one word: “fees”", "plain", 0, .15),
            (1, "a paragraph in doc words", "violet", 0, .5),
            (2, "“debit card”", "mint", 0, .75),
            (3, "“returned payment fee”", "mint", 0, .9),
        ])
        self.close(s)

        # 3 · Why it works
        s = "why"; self.title(3, "Why it works")
        pl = NumberPlane(x_range=[-4, 4, 1], y_range=[-2.5, 2.5, 1], x_length=6.2, y_length=4.2, background_line_style={"stroke_color": DIM, "stroke_opacity": 0.3},
                         axis_config={"stroke_opacity": 0}).move_to([LX, -0.2, 0])
        ch = VGroup(*[Dot(pl.c2p(x, y), color=BLUE) for x, y in [(1.8, 0.8), (2.4, 0.2), (2.0, -0.4), (2.8, 0.9)]])
        cl = T("help-doc chunks", 22, BLUE).next_to(ch, UP, buff=0.2)
        qd = VGroup(Dot(pl.c2p(-2.8, -1.5), color=RED, radius=0.1), T("“fees”", 22, RED).next_to(pl.c2p(-2.8, -1.5), UP, buff=0.15))
        fd = VGroup(Dot(pl.c2p(1.6, 0.1), color=GOLD, radius=0.1), T("fake answer", 22, GOLD).next_to(pl.c2p(1.6, 0.1), DOWN, buff=0.15))
        d1 = DashedLine(qd[0].get_center(), ch[2].get_center(), color=RED)
        cues = [(0, .1, [Create(pl), FadeIn(ch), FadeIn(cl)]), (0, .5, [FadeIn(qd)]), (0, .8, [Create(d1)]), (1, .3, [FadeIn(fd)])]
        self.run(s, cues, col=[
            (0, "a question: short, bare", "plain", 0, .25),
            (1, "a help doc: long, formal", "plain", 0, .5),
            (2, "its vector lands far away", "danger", 0, .85),
            (4, "fake answer: like a paragraph", "violet", 1, .3),
            (5, "its vector lands near", "mint", 1, .75),
        ])
        self.close(s)

        # 4 · A police sketch
        s = "sketch"; self.title(4, "A police sketch")
        w = person(INK, label="witness")
        ar = person(VIOLET, label="artist")
        sk = VGroup(Circle(0.45, color=GOLD), T("sketch", 22, GOLD)).arrange(DOWN, buff=0.15)
        ph = VGroup(*[Square(0.6, color=BLUE) for _ in range(3)]).arrange(DOWN, buff=0.12)
        ph.add(T("photos on file", 22, BLUE).next_to(ph, DOWN, buff=0.15))
        VGroup(w, ar, sk, ph).arrange(RIGHT, buff=0.7).move_to([LX, 1.0, 0])
        aa = VGroup(arr(w[:2], ar[:2]), arr(ar[:2], sk[0]), arr(sk[0], ph[1]))
        scar = Line(sk[0].get_center() + LEFT * 0.2 + UP * 0.1, sk[0].get_center() + RIGHT * 0.15 + DOWN * 0.15, color=RED, stroke_width=4)
        sl = T("a scar the real person does not have", 24, RED).move_to([LX, -2.4, 0])
        mp = T("words → question, sketch → fake answer, photos → chunks", 22, VIOLET).move_to([LX, -1.4, 0])
        fit(mp, 6.8)
        cues = [(0, .1, [FadeIn(w)]), (0, .4, [GrowArrow(aa[0]), FadeIn(ar), GrowArrow(aa[1]), FadeIn(sk)]), (0, .8, [GrowArrow(aa[2]), FadeIn(ph)]),
                (1, .3, [FadeIn(mp)]), (1, .85, [Create(scar), FadeIn(sl)])]
        self.run(s, cues, col=[
            (0, "no photo to point to", "plain", 0, .2),
            (1, "the artist draws a face", "violet", 0, .5),
            (2, "compare with photos on file", "violet", 0, .85),
            (4, "the words: the question", "violet", 1, .25),
            (5, "the sketch: the fake answer", "violet", 1, .45),
            (6, "photos on file: your chunks", "violet", 1, .65),
            (7, "a scar that is not real", "danger", 1, .88),
        ])
        self.close(s)

        # 5 · What the paper found
        s = "paper"; self.title(5, "What the paper found")
        b = bars([1, 1.35, 1.45], ["no-label model", "+ HyDE", "label-trained"], [DIM, GREEN, BLUE], h=2.6, w=1.1, gap=0.9, size=24, vals_txt=["", "", ""]).move_to([LX, 0.8, 0])
        nt = T("HyDE paper, not to scale", 22, DIM).next_to(b, DOWN, buff=0.15)
        fd = T("fake text: false details", 26, RED).move_to([LX, -1.6, 0])
        kp = T("the vector keeps the meaning, loses most of them", 24, GREEN).move_to([LX, -2.4, 0])
        fit(kp, 6.8)
        cues = [(0, .2, [Create(b[3]), GrowFromEdge(b[0][0], DOWN), FadeIn(b[1][0]), FadeIn(nt)]), (0, .55, [GrowFromEdge(b[0][1], DOWN), FadeIn(b[1][1])]),
                (0, .85, [GrowFromEdge(b[0][2], DOWN), FadeIn(b[1][2])]), (1, .3, [FadeIn(fd)]), (1, .7, [FadeIn(kp)])]
        self.run(s, cues, col=[
            (0, "HyDE paper: no-label model", "plain", 0, .25),
            (1, "HyDE beat it alone", "mint", 0, .6),
            (2, "near models with labels", "mint", 0, .88),
            (4, "“may contain false details”", "danger", 1, .3),
            (5, "the vector keeps the meaning", "mint", 1, .6),
            (6, "and loses most false bits", "violet", 1, .88),
        ])
        self.close(s)

        # 6 · Three rules
        s = "rules"; self.title(6, "Three rules")
        fa = page("fake answer", GOLD, w=1.0, h=1.2, lines=3).move_to([LX - 2.4, 1.6, 0])
        rq = node("real question", INK, w=2.4, size=24).move_to([LX - 2.4, -0.4, 0])
        vs = node("vector search", GREEN, w=2.6, size=24).move_to([LX + 1.6, 1.6, 0])
        kw = node("BM25", GREEN, w=2.6, size=24).move_to([LX + 1.6, -0.4, 0])
        aa = VGroup(arr(fa[0], vs), arr(rq, kw))
        no = VGroup(T("not to the user", 24, RED), T("not a source in the prompt", 24, RED)).arrange(DOWN, buff=0.15).move_to([LX, -1.8, 0])
        best = T("best: short questions, long formal docs", 24, GREEN).move_to([LX, -2.9, 0])
        cues = [(0, .2, [FadeIn(fa), GrowArrow(aa[0]), FadeIn(vs)]), (0, .55, [FadeIn(rq), GrowArrow(aa[1]), FadeIn(kw)]), (0, .9, [FadeIn(no[0])]),
                (1, .25, [FadeIn(no[1])]), (2, .4, [FadeIn(best)])]
        self.run(s, cues, col=[
            (0, "fake answer: vectors only", "violet", 0, .3),
            (1, "BM25: the real question", "mint", 0, .6),
            (2, "never show it to the user", "danger", 0, .9),
            (4, "never a source in the prompt", "danger", 1, .25),
            (6, "best: short questions", "mint", 2, .3),
            (7, "and long, formal docs", "mint", 2, .7),
        ])
        self.close(s)

        # 7 · The evidence disagrees
        s = "evidence"; self.title(7, "The evidence disagrees")
        ax = Axes(x_range=[0, 10, 1], y_range=[-1, 1, 1], x_length=5.6, y_length=3.0, tips=False, axis_config={"color": DIM, "include_ticks": False}).move_to([LX, 0.4, 0])
        cv = ax.plot(lambda x: 0.8 - 0.17 * x, x_range=[0.3, 9.7], color=GOLD)
        xl = T("weak retriever → strong retriever", 22, DIM).next_to(ax, DOWN, buff=0.15)
        yl = T("gain from expansion", 22, DIM).rotate(PI / 2).next_to(ax, LEFT, buff=0.1)
        zl = T("0", 22, DIM).next_to(ax.c2p(0, 0), LEFT, buff=0.1)
        wl = T("Weller et al.: 11 methods, 24 retrievers", 22, INK).next_to(ax, UP, buff=0.15)
        ab = T("Abe et al.: unknown topic, ambiguous question", 22, RED).move_to([LX, -2.4, 0])
        nt = T("no test on the strongest models of today", 22, GOLD).move_to([LX, -3.0, 0])
        cues = [(0, .4, [Create(ax), FadeIn(xl), FadeIn(yl)]), (1, .3, [FadeIn(wl)]), (1, .6, [Create(cv)], 1.2), (2, .3, [FadeIn(ab)]), (2, .8, [FadeIn(nt)])]
        self.run(s, cues, col=[
            (0, "large gains, weak model", "sand", 0, .6),
            (2, "11 methods, 24 retrievers", "plain", 1, .35),
            (3, "weak retrievers: it helps", "mint", 1, .65),
            (4, "strong retrievers: it hurts", "danger", 1, .85),
            (6, "unknown topic: much worse", "danger", 2, .25),
            (7, "ambiguous question: worse", "danger", 2, .45),
            (8, "no test on the strongest", "sand", 2, .8),
        ])
        self.close(s)

        # 8 · Treat it as an experiment
        s = "yours"; self.title(8, "Treat it as an experiment")
        b = bars([1, 1], ["before", "after"], [DIM, VIOLET], h=2.0, w=1.2, gap=1.6, size=26, vals_txt=["?", "?"]).move_to([LX, 1.0, 0])
        sq = T("same questions, both runs", 24, DIM).next_to(b, DOWN, buff=0.2)
        sm = T("small local model: maybe a weak retriever", 24, INK).move_to([LX, -1.2, 0])
        nf = T("no facts about your product: guesses can be wrong", 24, RED).move_to([LX, -2.2, 0])
        fit(nf, 6.8)
        cues = [(0, .2, [Create(b[3]), GrowFromEdge(b[0][0], DOWN), GrowFromEdge(b[0][1], DOWN), FadeIn(b[1]), FadeIn(b[2]), FadeIn(sq)]), (0, .75, [FadeIn(sm)]), (1, .5, [FadeIn(nf)])]
        self.run(s, cues, col=[
            (0, "treat it as an experiment", "violet", 0, .2),
            (1, "measure before and after", "mint", 0, .45),
            (2, "small model: a weak retriever?", "plain", 0, .75),
            (3, "then expansion can help", "mint", 0, .95),
            (5, "the model: no product facts", "danger", 1, .4),
            (6, "its guesses can be wrong", "danger", 1, .8),
        ])
        self.close(s)

        # 9 · The default rewrite
        s = "standalone"; self.title(9, "The default rewrite")
        f = T("“And the fee?”", 30, RED).move_to([LX - 2.0, 2.0, 0])
        sq = T("“What is the late fee?”", 30, GREEN).move_to([LX + 1.6, 2.0, 0])
        fit(VGroup(f, sq), 6.6)
        a = arr(f, sq)
        df = T("the default for any chat bot", 26, GREEN).move_to([LX, 0.9, 0])
        t0 = node("rewrites: temperature 0", VIOLET, w=4.2, size=26).move_to([LX, -0.6, 0])
        ak = node("ambiguous? ask the user", VIOLET, w=4.2, size=26).move_to([LX, -2.0, 0])
        cues = [(0, .1, [FadeIn(f)]), (0, .3, [GrowArrow(a), FadeIn(sq)]), (0, .8, [FadeIn(df)]), (1, .2, [FadeIn(t0)]), (1, .8, [FadeIn(ak)])]
        self.run(s, cues, col=[
            (0, "standalone: a real gap", "mint", 0, .3),
            (1, "the default for any chat bot", "mint", 0, .8),
            (3, "rewrites: temperature 0", "violet", 1, .2),
            (4, "Spring AI: defaults too high", "plain", 1, .45),
            (5, "ambiguous? ask the user", "violet", 1, .8),
        ])
        self.close(s)

        # 10 · The moral
        s = "moral"; self.title(10, "The moral")
        fa = page("fake answer", GOLD, w=1.0, h=1.2, lines=3).move_to([LX - 2.0, 1.4, 0])
        vs = node("vector search", GREEN, w=2.6).move_to([LX + 1.4, 1.4, 0])
        a = arr(fa[0], vs)
        hid = T("never shown", 24, RED).next_to(fa, DOWN, buff=0.15)
        ms = T("measure on your own questions", 28, GREEN).move_to([LX, -1.0, 0])
        nx = T("next: hidden filters", 26, INK).move_to([LX, -2.4, 0])
        cues = [(0, .1, [FadeIn(fa), GrowArrow(a), FadeIn(vs)]), (0, .4, [FadeIn(hid)]), (0, .85, [FadeIn(ms)]), (1, .4, [FadeIn(nx)])]
        self.run(s, cues, col=[
            (0, "search with a fake answer", "violet", 0, .2),
            (1, "never show it", "danger", 0, .4),
            (2, "helps some, hurts others", "sand", 0, .65),
            (3, "measure on your questions", "mint", 0, .9),
            (5, "next: hidden filters", "plain", 1, .4),
        ])
        self.close(s)
