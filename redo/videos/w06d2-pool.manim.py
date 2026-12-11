"""3Blue1Brown-style twin of "Pool size, price, and when reranking helps" (w06d2-pool), Manim CE with LaTeX.
Each scene waits for its narration lines by their start times in the timeline, and is padded to its exact length.
The left half draws the idea; the right column shows the same short notes as the House 3D video, each on its line.
render: TIMELINE=.../w06d2-pool.timeline.json manim -r 2560,1440 --fps 30 w06d2-pool.manim.py PoolPrice"""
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


class PoolPrice(Scene):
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

        # 1 · Two numbers
        s = "pickup"; self.title(1, "Two numbers")
        fun = Polygon([-1.6, 1.0, 0], [1.6, 1.0, 0], [0.45, -0.9, 0], [-0.45, -0.9, 0], color=VIOLET, fill_opacity=0.12).move_to([LX, 0.3, 0])
        fl = T("reranker", 26, VIOLET).move_to(fun).shift(UP * 0.3)
        inn = T("pool: 20 in", 30, BLUE).next_to(fun, UP, buff=0.35)
        out = T("top k: 4 out", 30, GREEN).next_to(fun, DOWN, buff=0.35)
        ms = T("then measure", 26, GOLD).next_to(out, DOWN, buff=0.35)
        cues = [(0, .1, [Create(fun), FadeIn(fl)]), (0, .3, [FadeIn(inn)]), (0, .55, [FadeIn(out)]), (0, .9, [FadeIn(ms)])]
        self.run(s, cues, col=[
            (0, "pool: how many go in", "violet", 0, .3),
            (1, "top k: how many come out", "violet", 0, .55),
            (2, "start: 20 in, 4 out", "mint", 0, .8),
            (3, "then measure", "sand", 0, .95),
        ])
        self.close(s)

        # 2 · Too small, too big
        s = "edges"; self.title(2, "Too small, too big")
        sh = VGroup(*[Square(0.5, color=BLUE, fill_opacity=0.3) for _ in range(4)]).arrange(RIGHT, buff=0.15)
        sh2 = sh.copy()
        row = VGroup(sh, eq(r"\rightarrow", 40, DIM), sh2).arrange(RIGHT, buff=0.4).move_to([LX, 2.0, 0])
        shl = T("4 in, 4 out: a shuffle", 26, RED).next_to(row, DOWN, buff=0.2)
        ax = Axes(x_range=[0, 50, 10], y_range=[0, 1, 0.5], x_length=5.2, y_length=2.2, tips=False, axis_config={"color": DIM, "include_ticks": False}).move_to([LX, -1.3, 0])
        rc = ax.plot(lambda x: 1 - 0.85 ** (x / 2), x_range=[1, 50], color=GREEN)
        tm = ax.plot(lambda x: x / 52, x_range=[1, 50], color=GOLD)
        xl = T("pool size", 22, DIM).next_to(ax, DOWN, buff=0.15)
        rl, tl = T("recall", 22, GREEN).next_to(rc.get_end(), UP, buff=0.1), T("time", 22, GOLD).next_to(tm.get_end(), DOWN, buff=0.1)
        cues = [(0, .1, [FadeIn(row)]), (0, .5, [FadeIn(shl)]), (1, .1, [Create(ax), FadeIn(xl)]), (1, .2, [Create(rc), FadeIn(rl)]), (1, .45, [Create(tm), FadeIn(tl)])]
        self.run(s, cues, col=[
            (0, "4 in, 4 out: a shuffle", "danger", 0, .4),
            (1, "you pay, you gain little", "sand", 0, .85),
            (3, "bigger pool: more recall", "mint", 1, .2),
            (4, "each extra pair: more time", "sand", 1, .45),
            (5, "top k too small", "danger", 1, .7),
            (6, "drops a needed chunk", "danger", 1, .9),
        ])
        self.close(s)

        # 3 · The shortlist
        s = "shortlist"; self.title(3, "The shortlist")
        pile = VGroup(*[page(None, BLUE, w=0.9, h=1.1, lines=3).shift(RIGHT * 0.07 * k + UP * 0.07 * k) for k in range(4)])
        sl, itv = node("the shortlist", GOLD, w=2.4, size=26), person(GREEN, label="interviews")
        VGroup(pile, sl, itv).arrange(RIGHT, buff=0.8).move_to([LX, 1.6, 0])
        aa = VGroup(arr(pile, sl), arr(sl, itv[:2]))
        rr = node("reranker", VIOLET, w=2.2).move_to([LX - 1.8, -1.2, 0])
        x = Cross(rr, stroke_color=RED, stroke_width=4)
        fb = node("hybrid order", GREEN, w=2.4).move_to([LX + 1.8, -1.2, 0])
        a2 = arr(rr, fb)
        cues = [(0, .1, [FadeIn(pile), FadeIn(sl), FadeIn(itv), Create(aa)]), (1, .05, [FadeIn(rr)]), (1, .2, [Create(x)]), (1, .5, [GrowArrow(a2), FadeIn(fb)])]
        self.run(s, cues, col=[
            (0, "reranker fails or times out", "danger", 1, .15),
            (1, "fall back: hybrid order", "mint", 1, .55),
            (2, "never fail the whole answer", "violet", 1, .85),
            (0, "the pool: the shortlist", "violet", 0, .2),
            (1, "too short: no call", "danger", 0, .55),
            (2, "too long: no time left", "sand", 0, .85),
        ])
        self.close(s)

        # 4 · Does it help?
        s = "helps"; self.title(4, "Does it help?")
        fq = node("FinRAG-QA: rerank hurt", RED, w=4.6, size=26).move_to([LX, 2.2, 0])
        rd = node("Redis: some queries, no gain", GOLD, w=4.6, size=26).move_to([LX, 1.2, 0])
        b = bars([2.9, 1.9], ["no rerank", "rerank"], [GOLD, GREEN], h=1.8, w=1.0, gap=1.4, size=24, fmt="{}%").move_to([LX, -1.2, 0])
        bl = T("Anthropic: top-20 failures", 22, DIM).next_to(b, UP, buff=0.15)
        own = T("run both on your own questions", 26, GREEN).move_to([LX, -3.2, 0])
        cues = [(0, .3, [FadeIn(fq)]), (0, .8, [FadeIn(rd)]), (1, .2, [FadeIn(bl), Create(b[3]), GrowFromEdge(b[0][0], DOWN), FadeIn(b[1][0]), FadeIn(b[2][0])]),
                (1, .55, [GrowFromEdge(b[0][1], DOWN), FadeIn(b[1][1]), FadeIn(b[2][1])]), (2, .5, [FadeIn(own)])]
        self.run(s, cues, col=[
            (0, "FinRAG-QA: bank reports", "plain", 0, .2),
            (1, "strong first stage: it hurt", "danger", 0, .5),
            (2, "Redis: some queries, no gain", "sand", 0, .85),
            (4, "Anthropic: 2.9% to 1.9%", "mint", 1, .5),
            (6, "it depends on the data", "violet", 2, .2),
            (7, "run both on your questions", "mint", 2, .5),
            (8, "the build lesson: compare.py", "plain", 2, .85),
        ])
        self.close(s)

        # 5 · The price, by hand
        s = "price"; self.title(5, "The price, by hand")
        e1 = eq(r"30 \times 40 + 40 \times 400", 44, INK).move_to([LX, 1.6, 0])
        e2 = eq(r"= 17{,}200 \text{ tokens a question}", 40, VIOLET).next_to(e1, DOWN, buff=0.35)
        p1 = T("rerank-3: $0.86 per 1,000 questions", 26, GREEN).move_to([LX, -1.2, 0])
        p2 = T("lite: $0.34 per 1,000 questions", 26, GREEN).next_to(p1, DOWN, buff=0.3)
        ex = T("example prices only", 22, GOLD).move_to([LX, 2.6, 0])
        cues = [(0, .1, [FadeIn(ex)]), (1, .2, [Write(e1)]), (1, .4, [Write(e2)]), (1, .65, [FadeIn(p1)]), (1, .9, [FadeIn(p2)])]
        self.run(s, cues, col=[
            (0, "example prices only", "sand", 0, .15),
            (1, "40 chunks x 400 tokens", "plain", 0, .5),
            (2, "question: about 30 tokens", "plain", 0, .85),
            (4, "30 x 40 + 40 x 400", "violet", 1, .2),
            (5, "= 17,200 tokens a question", "violet", 1, .4),
            (6, "rerank-3: $0.86 per 1,000", "mint", 1, .65),
            (7, "lite: $0.34 per 1,000", "mint", 1, .9),
        ])
        self.close(s)

        # 6 · Two more options
        s = "others"; self.title(6, "Two more options")
        c = node("Cohere Rerank 4 Pro", VIOLET, w=3.6, size=26).move_to([LX, 2.0, 0])
        c1 = T("1 search = 1 question, up to 100 docs", 24, INK).next_to(c, DOWN, buff=0.25)
        c2 = T("$2.50 per 1,000 searches", 28, GOLD).next_to(c1, DOWN, buff=0.2)
        h = node("Claude Haiku 5.5", VIOLET, w=3.6, size=26).move_to([LX, -1.0, 0])
        h1 = T("Intercom: about 8,000 tokens in", 24, INK).next_to(h, DOWN, buff=0.25)
        h2 = T("about $0.90 per 1,000 questions", 28, GOLD).next_to(h1, DOWN, buff=0.2)
        cues = [(0, .15, [FadeIn(c)]), (0, .45, [FadeIn(c1)]), (0, .8, [FadeIn(c2)]), (1, .2, [FadeIn(h)]), (1, .35, [FadeIn(h1)]), (1, .8, [FadeIn(h2)])]
        self.run(s, cues, col=[
            (0, "Rerank 4 Pro: per search", "violet", 0, .2),
            (1, "1 search: up to 100 docs", "plain", 0, .45),
            (2, "$2.50 per 1,000 searches", "sand", 0, .8),
            (4, "Intercom: ~8,000 tokens in", "violet", 1, .3),
            (5, "Haiku 5.5: ~$0.90 per 1,000", "sand", 1, .8),
        ])
        self.close(s)

        # 7 · The real budget
        s = "budget"; self.title(7, "The real budget")
        b = bars([0.86, 0.34, 2.5, 0.9], ["rerank-3", "lite", "Rerank 4 Pro", "Haiku"], [GREEN, GREEN, GOLD, GOLD], h=1.6, w=0.8, gap=0.55, size=20, vals_txt=["$0.86", "$0.34", "$2.50", "about $0.90"]).move_to([LX, 1.4, 0])
        pl = T("per 1,000 questions", 22, DIM).next_to(b, DOWN, buff=0.15)
        lt = T("the real budget: latency", 30, VIOLET).move_to([LX, -0.6, 0])
        nl = NumberLine(x_range=[0, 1.5, 0.5], length=5.0, color=DIM).move_to([LX, -2.0, 0])
        nlab = VGroup(T("0 s", 22).next_to(nl.n2p(0), DOWN), T("1 s", 22).next_to(nl.n2p(1), DOWN))
        d1 = VGroup(Dot(nl.n2p(0.2), color=GREEN), T("cross-encoder", 22, GREEN).next_to(nl.n2p(0.2), UP, buff=0.2))
        d2 = VGroup(Dot(nl.n2p(1.0), color=GOLD), T("chat model", 22, GOLD).next_to(nl.n2p(1.0), UP, buff=0.2))
        cues = [(0, .2, [Create(b[3]), LaggedStart(*[GrowFromEdge(x, DOWN) for x in b[0]], lag_ratio=0.2), FadeIn(b[1]), FadeIn(b[2]), FadeIn(pl)], 1.0),
                (0, .85, [Write(lt)]), (1, .1, [Create(nl), FadeIn(nlab)]), (1, .25, [FadeIn(d1)]), (1, .7, [FadeIn(d2)])]
        self.run(s, cues, col=[
            (0, "each option: a few $ or less", "mint", 0, .3),
            (1, "small next to the answers", "plain", 0, .6),
            (2, "the real budget: latency", "violet", 0, .9),
            (4, "cross-encoder: 20 in < 1 s", "mint", 1, .25),
            (5, "chat model: about +1 s", "sand", 1, .7),
        ])
        self.close(s)

        # 8 · The moral
        s = "moral"; self.title(8, "The moral")
        fun = Polygon([-1.4, 0.9, 0], [1.4, 0.9, 0], [0.4, -0.8, 0], [-0.4, -0.8, 0], color=VIOLET, fill_opacity=0.12).move_to([LX, 1.2, 0])
        inn = T("20 in", 28, BLUE).next_to(fun, UP, buff=0.2)
        out = T("4 out", 28, GREEN).next_to(fun, DOWN, buff=0.2)
        w = T("measure it, watch the latency", 28, GOLD).move_to([LX, -1.2, 0])
        nx = T("next: Query rewriting", 26, INK).move_to([LX, -2.5, 0])
        cues = [(0, .1, [Create(fun), FadeIn(inn), FadeIn(out)]), (0, .55, [FadeIn(w)]), (1, .4, [FadeIn(nx)])]
        self.run(s, cues, col=[
            (0, "start: 20 in, 4 out", "mint", 0, .2),
            (1, "not always a help: measure", "sand", 0, .55),
            (2, "watch the latency", "violet", 0, .85),
            (4, "next: Query rewriting", "plain", 1, .4),
        ])
        self.close(s)
