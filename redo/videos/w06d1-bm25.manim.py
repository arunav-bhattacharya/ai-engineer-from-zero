"""3Blue1Brown-style twin of "BM25: exact words, rare words weigh more" (w06d1-bm25), Manim CE with LaTeX.
Each scene waits for its narration lines by their start times in the timeline, and is padded to its exact length.
The left half draws the idea; the right column shows the same short notes as the House 3D video, each on its line.
render: TIMELINE=.../w06d1-bm25.timeline.json manim -r 2560,1440 --fps 30 w06d1-bm25.manim.py BM25Rare"""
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


class BM25Rare(Scene):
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

        # 1 · The first clerk
        s = "pickup"; self.title(1, "The first clerk")
        clerk = person(GOLD, label="clerk 1")
        kw = node("keyword search", VIOLET, w=2.7)
        ch = page("the chunks", BLUE, w=1.3, h=1.6)
        row = VGroup(clerk, kw, ch).arrange(RIGHT, buff=0.7).move_to([LX, 1.0, 0])
        a1, a2 = arr(clerk, kw), arr(kw, ch[0])
        f = fit(eq(r"\mathrm{BM25}(q,d)=\sum_{t\in q}\mathrm{IDF}(t)\cdot\frac{f_{t,d}\,(k_1+1)}{f_{t,d}+k_1\left(1-b+b\,\frac{|d|}{\overline{|d|}}\right)}", 34), 6.8).move_to([LX, -1.7, 0])
        cues = [(0, .05, [FadeIn(clerk, shift=UP * 0.2)]), (0, .4, [GrowArrow(a1), FadeIn(kw)]), (0, .75, [GrowArrow(a2), FadeIn(ch)]),
                (1, .55, [Write(f)], 1.4)]
        self.run(s, cues, col=[
            (0, "before we merge the lists", "plain", 0, .15),
            (1, "clerk 1: letter by letter", "violet", 0, .5),
            (2, "clerk 1: keyword search", "violet", 0, .85),
            (4, "question words, chunk words", "sand", 1, .3),
            (5, "the classic formula: BM25", "mint", 1, .75),
        ])
        self.close(s)

        # 2 · Split, then match
        s = "tokens"; self.title(2, "Split, then match")
        words = VGroup(*[node(w, c, w=1.25, h=0.7, size=26) for w, c in [("what", DIM), ("does", DIM), ("r03", VIOLET), ("mean", VIOLET)]]).arrange(RIGHT, buff=0.25).move_to([LX, 2.0, 0])
        x1, x2 = Cross(words[0], stroke_color=RED, stroke_width=4), Cross(words[1], stroke_color=RED, stroke_width=4)
        tb = table([["chunk", "has r03?"], ["R01 Insufficient funds", "no"], ["R02 Account closed", "no"], ["R03 No account found", "yes"], ["late fee rules", "no"]], size=26).move_to([LX, -0.9, 0])
        hl = SurroundingRectangle(tb[0][3], color=GREEN, buff=0.08)
        cues = [(0, .15, [LaggedStart(*[FadeIn(w) for w in words], lag_ratio=0.2)], 1.0), (0, .45, [Create(x1), Create(x2)], 0.6),
                (1, .05, [FadeIn(tb)]), (1, .4, [Create(hl), tb[0][3].animate.set_color(GREEN)]), (1, .8, [tb[0][1].animate.set_opacity(0.4), tb[0][2].animate.set_opacity(0.4), tb[0][4].animate.set_opacity(0.4)])]
        self.run(s, cues, col=[
            (0, "split into words", "plain", 0, .2),
            (1, "drop the common ones", "sand", 0, .45),
            (2, "left: r03, mean", "violet", 0, .8),
            (4, "check each chunk", "plain", 1, .1),
            (5, "one chunk has r03", "mint", 1, .4),
            (6, "the rest: nothing for it", "sand", 1, .8),
        ])
        self.close(s)

        # 3 · A phone book
        s = "phone"; self.title(3, "A phone book")
        b = bars([312, 1], ["Smith", "a rare surname"], [GOLD, GREEN], h=3.2, w=1.3, gap=1.6, size=28, vals_txt=["hundreds", "one"]).move_to([LX, 0.2, 0])
        book = T("matches in the phone book", 28, DIM).next_to(b, DOWN, buff=0.35)
        m = VGroup(T("phone book → chunks", 30, VIOLET), T("a name → a question word", 30, VIOLET)).arrange(DOWN, buff=0.2).move_to([LX, -2.7, 0])
        cues = [(0, .1, [FadeIn(book), GrowFromEdge(b[0][0], DOWN), FadeIn(b[1][0]), FadeIn(b[2][0]), Create(b[3])], 1.0),
                (0, .45, [GrowFromEdge(b[0][1], DOWN), FadeIn(b[1][1]), FadeIn(b[2][1])]), (0, .8, [Indicate(b[0][1], color=GREEN)]),
                (1, .2, [FadeOut(book), FadeIn(m)])]
        self.run(s, cues, col=[
            (0, "Smith: hundreds match", "sand", 0, .2),
            (1, "a rare name: one match", "mint", 0, .5),
            (2, "one match says a lot", "mint", 0, .85),
            (4, "phone book: your chunks", "violet", 1, .3),
            (5, "a name: a question word", "violet", 1, .55),
            (6, "rare name: high weight", "violet", 1, .8),
        ])
        self.close(s)

        # 4 · Rare words weigh more
        s = "idf"; self.title(4, "Rare words weigh more")
        d = eq(r"\mathrm{IDF}:\ \text{inverse document frequency}", 36, VIOLET).move_to([LX, 2.2, 0])
        b = bars([0.69, 2.30, 3.15], ["payment", "returned", "r03"], [GOLD, INK, GREEN], h=3.0, w=1.1, gap=0.9, size=28, fmt="{:.2f}").move_to([LX, -0.6, 0])
        lo = T("in almost every chunk", 24, GOLD).next_to(b[1][0], DOWN, buff=0.15)
        cues = [(0, .1, [Write(d)], 1.0), (1, .05, [Create(b[3])], 0.4),
                (1, .15, [GrowFromEdge(b[0][0], DOWN), FadeIn(b[1][0]), FadeIn(b[2][0])]), (1, .3, [FadeIn(lo)], 0.4),
                (1, .45, [GrowFromEdge(b[0][1], DOWN), FadeIn(b[1][1]), FadeIn(b[2][1])]), (1, .75, [GrowFromEdge(b[0][2], DOWN), FadeIn(b[1][2]), FadeIn(b[2][2])])]
        self.run(s, cues, col=[
            (0, "IDF: inverse document freq.", "violet", 0, .2),
            (1, "few chunks: high weight", "mint", 0, .7),
            (3, "payment: 0.69", "sand", 1, .15),
            (4, "returned: 2.30", "plain", 1, .45),
            (5, "r03: 3.15", "mint", 1, .75),
        ])
        self.close(s)

        # 5 · Repeats help less
        s = "repeats"; self.title(5, "Repeats help less")
        ax = Axes(x_range=[0, 10.5, 1], y_range=[0, 2.4, 1], x_length=6.0, y_length=3.6, tips=False,
                  axis_config={"color": DIM, "stroke_width": 2, "include_ticks": False}).move_to([LX, 0.1, 0])
        cv = ax.plot(lambda x: x * 2.2 / (x + 1.2), x_range=[0, 10.4], color=GOLD, stroke_width=4)
        xl = T("mentions in a chunk", 26, DIM).next_to(ax, DOWN, buff=0.2)
        yl = T("score", 26, DIM).rotate(PI / 2).next_to(ax, LEFT, buff=0.2)
        d3, d10 = Dot(ax.c2p(3, 3 * 2.2 / 4.2), color=GREEN, radius=0.1), Dot(ax.c2p(10, 22 / 11.2), color=VIOLET, radius=0.1)
        l3, l10 = T("3", 26, GREEN).next_to(d3, DOWN + RIGHT, buff=0.1), T("10", 26, VIOLET).next_to(d10, DOWN, buff=0.15)
        k1 = T("knob k1: how fast it flattens", 28, GOLD).move_to([LX, -2.9, 0])
        cues = [(0, .1, [Create(ax), FadeIn(xl), FadeIn(yl)]), (0, .4, [Create(cv)], 2.0),
                (1, .5, [FadeIn(d3), FadeIn(l3), FadeIn(d10), FadeIn(l10)]), (1, .8, [FadeIn(k1)])]
        self.run(s, cues, col=[
            (0, "each mention adds less", "sand", 0, .4),
            (2, "the first few: a lot", "mint", 1, .1),
            (3, "later ones: a little", "plain", 1, .3),
            (4, "10 mentions: just above 3", "violet", 1, .5),
            (6, "k1: how fast it flattens", "violet", 1, .8),
        ])
        self.close(s)

        # 6 · A postcard and a manual
        s = "length"; self.title(6, "A postcard and a manual")
        pc = page("postcard", GREEN, w=1.6, h=1.0, lines=2)
        mn = VGroup(*[page(None, BLUE, w=1.6, h=2.2, lines=6).shift(UP * 0.08 * k + RIGHT * 0.08 * k) for k in range(5)])
        mn.add(T("thick manual", 22, BLUE).next_to(mn, DOWN, buff=0.15))
        VGroup(pc, mn).arrange(RIGHT, buff=1.6, aligned_edge=DOWN).move_to([LX, 1.2, 0])
        ap = VGroup(T("AutoPay", 22, GOLD).move_to(pc[0]), T("AutoPay", 18, GOLD).move_to(mn[4][0]).shift(DOWN * 0.5))
        for m in ap:
            m.add_background_rectangle(color=BG, opacity=1)
        sc = bars([1.0, 0.35], ["postcard", "manual"], [GREEN, BLUE], h=1.6, w=0.9, gap=1.0, size=24, vals_txt=["high", "low"]).move_to([LX - 1.7, -1.5, 0])
        kb = eq(r"k_1 = 1.2 \qquad b = 0.75", 40, INK).move_to([LX + 1.6, -1.5, 0])
        cues = [(0, .1, [FadeIn(pc), FadeIn(mn)], 0.8), (0, .3, [FadeIn(ap)]), (0, .6, [Indicate(pc, color=GREEN)]),
                (1, .25, [Create(sc[3]), GrowFromEdge(sc[0][0], DOWN), GrowFromEdge(sc[0][1], DOWN), FadeIn(sc[1]), FadeIn(sc[2])]),
                (2, .2, [Write(kb)])]
        self.run(s, cues, col=[
            (0, "one mention each", "plain", 0, .3),
            (1, "the postcard: about it", "mint", 0, .6),
            (2, "the manual: passes by", "sand", 0, .85),
            (4, "long chunk: scaled down", "violet", 1, .3),
            (5, "b: how much length counts", "violet", 1, .75),
            (7, "k1 = 1.2, b = 0.75", "plain", 2, .3),
            (8, "leave them alone at first", "mint", 2, .75),
        ])
        self.close(s)

        # 7 · Cheap, if you tokenize
        s = "cheap"; self.title(7, "Cheap, if you tokenize")
        raw, low = T("“AutoPay,”", 32, GOLD), T("autopay", 32, GREEN)
        fn = node("lowercase, strip", VIOLET, w=3.0, size=26)
        VGroup(raw, fn, low).arrange(RIGHT, buff=0.6).move_to([LX, 2.0, 0])
        a1, a2 = arr(raw, fn), arr(fn, low)
        same = T("one function for chunks and questions", 26, GOLD).next_to(fn, DOWN, buff=0.35)
        no = VGroup(*[node(t, RED, w=1.9, h=0.7, size=26) for t in ["model", "GPU", "training"]]).arrange(RIGHT, buff=0.3).move_to([LX, -0.1, 0])
        xs = VGroup(*[Line(n.get_corner(DL), n.get_corner(UR), color=RED, stroke_width=4) for n in no])
        cnt = T("it only counts and adds: about 20 lines", 26, INK).next_to(no, DOWN, buff=0.3)
        libs = VGroup(node("bm25s: fast, numpy", GREEN, w=3.3, size=24), node("rank_bm25: far slower", GOLD, w=3.3, size=24)).arrange(RIGHT, buff=0.3).move_to([LX, -2.5, 0])
        cues = [(0, .1, [FadeIn(raw), GrowArrow(a1), FadeIn(fn)]), (0, .5, [GrowArrow(a2), FadeIn(low)]), (0, .8, [FadeIn(same)]),
                (1, .1, [FadeIn(no)]), (1, .3, [Create(xs)]), (1, .7, [FadeIn(cnt)]), (2, .25, [FadeIn(libs[0])]), (2, .75, [FadeIn(libs[1])])]
        self.run(s, cues, col=[
            (0, "lowercase, strip punctuation", "violet", 0, .3),
            (1, "“AutoPay,” = “autopay”", "mint", 0, .6),
            (2, "same for chunks, questions", "sand", 0, .85),
            (4, "no model, no GPU, no training", "mint", 1, .3),
            (5, "about 20 lines of Python", "plain", 1, .75),
            (7, "real corpus: bm25s", "violet", 2, .3),
            (8, "rank-bm25: far slower", "sand", 2, .8),
        ])
        self.close(s)

        # 8 · Opposite mistakes
        s = "blind"; self.title(8, "Opposite mistakes")
        tb = table([["question", "BM25", "vectors"], ["What does R03 mean?", "rank 1", "rank 3"], ["My payment bounced", "no shared word", "the meaning"],
                    ["a typo", "breaks", "often survives"]], size=26).move_to([LX, 0.6, 0])
        tb[0][1][1].set_color(GREEN); tb[0][1][2].set_color(GOLD); tb[0][2][1].set_color(RED); tb[0][2][2].set_color(GREEN); tb[0][3][1].set_color(RED); tb[0][3][2].set_color(GREEN)
        both = T("run both: each covers the blind spot of the other", 28, VIOLET)
        fit(both, 6.8).move_to([LX, -2.4, 0])
        cues = [(0, .1, [FadeIn(tb[0][0]), Create(tb[1])]), (0, .4, [FadeIn(tb[0][1])]), (1, .2, [FadeIn(tb[0][2])]), (1, .75, [FadeIn(tb[0][3])]), (2, .5, [Write(both)])]
        self.run(s, cues, col=[
            (0, "R03: keyword finds it", "mint", 0, .45),
            (1, "vectors: rank 3", "sand", 0, .8),
            (3, "“bounced”: no shared word", "danger", 1, .25),
            (4, "vectors: the meaning", "mint", 1, .45),
            (5, "a typo breaks BM25 too", "danger", 1, .8),
            (7, "both: cheap next to the LLM", "plain", 2, .3),
            (8, "run both: each covers one", "violet", 2, .75),
        ])
        self.close(s)

        # 9 · The moral
        s = "moral"; self.title(9, "The moral")
        q = node("a question", INK, w=2.2)
        kw, vs = node("keyword search", VIOLET, w=2.8), node("vector search", GREEN, w=2.8)
        out = node("two lists to merge", GOLD, w=2.9)
        q.move_to([LX - 2.3, 0.4, 0]); kw.move_to([LX + 1.2, 1.5, 0]); vs.move_to([LX + 1.2, -0.7, 0]); out.move_to([LX + 1.2, -2.6, 0])
        ar = VGroup(arr(q, kw), arr(q, vs))
        a3 = Arrow(vs.get_bottom(), out.get_top(), buff=0.1, color=DIM, stroke_width=3)
        a4 = CurvedArrow(kw.get_right() + RIGHT * 0.05, out.get_right() + RIGHT * 0.05, angle=-PI / 2.2, color=DIM, stroke_width=3)
        cues = [(0, .05, [FadeIn(q), FadeIn(kw), FadeIn(vs), Create(ar)]), (1, .1, [FadeIn(out), Create(a3), Create(a4)])]
        self.run(s, cues, col=[
            (0, "BM25: exact words", "mint", 0, .2),
            (1, "rare words weigh more", "violet", 0, .45),
            (2, "repeats: less and less", "plain", 0, .7),
            (3, "long chunks count less", "plain", 0, .9),
            (5, "next: merge two lists", "violet", 1, .3),
        ])
        self.close(s)
