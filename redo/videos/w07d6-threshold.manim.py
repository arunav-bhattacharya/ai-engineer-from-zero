"""3Blue1Brown-style twin of "A bigger retrieval set from your own chunks" (w07d6-threshold), Manim CE with LaTeX.
Each scene waits for its narration lines by their start times in the timeline, and is padded to its exact length.
The left half draws the idea; the right column shows the same short notes as the House 3D video, each on its line.
render: TIMELINE=.../w07d6-threshold.timeline.json manim -r 2560,1440 --fps 30 w07d6-threshold.manim.py BiggerSet"""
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


class BiggerSet(Scene):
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

        # 1 · Grow the retrieval set
        s = "pickup"; self.title(1, "Grow the retrieval set")
        nl = NumberLine(x_range=[50, 100, 10], length=5.0, color=DIM, include_numbers=False).move_to([LX, 2.0, 0])
        iv = Line(nl.n2p(62), nl.n2p(98), color=GOLD, stroke_width=10, stroke_opacity=0.5)
        il = T("20 hand-written: a wide margin", 20, GOLD).next_to(nl, DOWN, buff=0.25)
        cs = VGroup(node("a question", BLUE, w=2.0, size=20), node("the right chunk", GREEN, w=2.4, size=20)).arrange(RIGHT, buff=0.6).move_to([LX, -0.2, 0])
        ca = arr(cs[0], cs[1])
        na = T("no expected answer", 20, VIOLET).next_to(cs, DOWN, buff=0.25)
        gr = T("grow it from your chunks", 24, GREEN).move_to([LX, -2.0, 0])
        cues = [(0, .3, [Create(nl), GrowFromCenter(iv), FadeIn(il)]), (1, .3, [FadeIn(cs), GrowArrow(ca)]), (1, .5, [FadeIn(na)]), (1, .85, [FadeIn(gr)])]
        self.run(s, cues, col=[
            (0, "20 hand-written: a start", "plain", 0, .3),
            (1, "a wide margin of error", "sand", 0, .8),
            (3, "a case: the right chunk only", "violet", 1, .3),
            (4, "no expected answer", "violet", 1, .5),
            (5, "grow it from your chunks", "mint", 1, .85),
        ])
        self.close(s)

        # 2 · synth_retrieval.py
        s = "steps"; self.title(2, "synth_retrieval.py")
        st = VGroup(node("1. a chunk: questions only it answers", VIOLET, w=5.6, size=20), node("2. save each with its chunk ID", VIOLET, w=5.6, size=20), node("3. drop broken, dupes, copies", VIOLET, w=5.6, size=20), node("4. read a sample and every miss", VIOLET, w=5.6, size=20)).arrange(DOWN, buff=0.2).move_to([LX, 0.3, 0])
        sf = T("synth_retrieval.py", 20, DIM).next_to(st, UP, buff=0.15)
        sc = T("score recall@k and MRR", 22, GREEN).next_to(st, DOWN, buff=0.3)
        cues = [(0, .2, [FadeIn(sf)]), (0, .5, [FadeIn(st[0])]), (1, .5, [FadeIn(st[1])]), (2, .3, [FadeIn(st[2])]), (2, .6, [FadeIn(st[3])]), (2, .9, [FadeIn(sc)])]
        self.run(s, cues, col=[
            (0, "1. questions only it answers", "violet", 0, .5),
            (1, "2. save with its chunk ID", "violet", 1, .5),
            (2, "3. drop broken, dupes, copies", "violet", 2, .3),
            (3, "4. read a sample, every miss", "violet", 2, .6),
            (4, "score recall@k and MRR", "mint", 2, .9),
        ])
        self.close(s)

        # 3 · Code knows the label
        s = "label"; self.title(3, "Code knows the label")
        tb = table([["part", "written by"], ["the question", "the model"], ["the label: chunk ID", "your code"]], size=26).move_to([LX, 0.8, 0])
        rl = T("the test set rule holds", 22, DIM).move_to([LX, 2.6, 0])
        cues = [(0, .35, [FadeIn(rl)]), (0, .6, [FadeIn(tb[0][0]), Create(tb[1])]), (0, .8, [FadeIn(tb[0][1])]), (1, .5, [FadeIn(tb[0][2]), tb[0][2][1].animate.set_color(GREEN)])]
        self.run(s, cues, col=[
            (0, "the test set rule holds", "plain", 0, .35),
            (1, "the model: input only", "violet", 0, .8),
            (3, "the code picked the chunk", "mint", 1, .5),
        ])
        self.close(s)

        # 4 · A thousand questions
        s = "scale"; self.title(4, "A thousand questions")
        dr = VGroup(*[RoundedRectangle(corner_radius=0.03, width=0.22, height=0.16, stroke_color=VIOLET, stroke_width=1) for _ in range(120)]).arrange_in_grid(6, 20, buff=0.04).move_to([LX - 0.8, 1.8, 0])
        dl = T("1,000 drafts", 20, DIM).next_to(dr, UP, buff=0.12)
        fl = node("filters", GOLD, w=1.4, size=20).next_to(dr, RIGHT, buff=0.3)
        sm = VGroup(*[RoundedRectangle(corner_radius=0.03, width=0.22, height=0.16, stroke_color=GREEN, stroke_width=1.5) for _ in range(10)]).arrange(RIGHT, buff=0.05).move_to([LX, 0.0, 0])
        sl = T("you read a sample", 20, GREEN).next_to(sm, DOWN, buff=0.15)
        mg = T("recall margin: 2 or 3 points", 24, GREEN).move_to([LX, -1.6, 0])
        cues = [(0, .3, [FadeIn(dr), FadeIn(dl)]), (0, .6, [FadeIn(fl)]), (0, .85, [FadeIn(sm), FadeIn(sl)]), (1, .55, [FadeIn(mg)])]
        self.run(s, cues, col=[
            (0, "too many drafts to read", "sand", 0, .3),
            (1, "filters: the first pass", "plain", 0, .6),
            (2, "you: a sample", "plain", 0, .85),
            (4, "recall margin: 2 or 3 points", "mint", 1, .55),
        ])
        self.close(s)

        # 5 · Compare, do not replace
        s = "use"; self.title(5, "Compare, do not replace")
        u1 = node("synthetic: compare settings", VIOLET, w=4.4, size=22).move_to([LX, 1.4, 0])
        u2 = node("hand-written: the main score", GREEN, w=4.4, size=22).move_to([LX, 0.0, 0])
        cues = [(0, .35, [FadeIn(u1)]), (0, .8, [FadeIn(u2)])]
        self.run(s, cues, col=[
            (0, "synthetic: compare settings", "violet", 0, .35),
            (1, "hand-written: the main score", "mint", 0, .8),
        ])
        self.close(s)

        # 6 · Trap one: copied words
        s = "copied"; self.title(6, "Trap one: copied words")
        ck = node("chunk: “a payment after 8 pm posts the next day”", GOLD, w=6.0, size=18).move_to([LX, 2.2, 0])
        cq = node("“does a payment after 8 pm post the next day?”", RED, w=6.0, size=18).move_to([LX, 1.0, 0])
        ez = T("copied words: too easy", 20, RED).next_to(cq, DOWN, buff=0.15)
        bs = bars([80, 60], ["synthetic", "real"], [GOLD, BLUE], h=1.4, w=1.0, gap=1.4, vmax=100, vals_txt=["", ""]).move_to([LX - 1.4, -1.3, 0])
        cr = T("Chroma: synthetic scores higher", 18, DIM).next_to(bs, RIGHT, buff=0.4).shift(UP * 0.3)
        dp = T("drop: 4 copied words in a row", 18, GREEN).next_to(cr, DOWN, buff=0.2)
        cues = [(0, .2, [FadeIn(ck)]), (0, .3, [FadeIn(cq)]), (0, .8, [FadeIn(ez)]), (1, .4, [FadeIn(bs), FadeIn(cr)]), (1, .85, [FadeIn(dp)])]
        self.run(s, cues, col=[
            (0, "trap 1: copied wording", "danger", 0, .3),
            (1, "copied words: too easy", "sand", 0, .8),
            (3, "Chroma: synthetic is easier", "plain", 1, .4),
            (4, "drop: 4 copied words in a row", "mint", 1, .85),
        ])
        self.close(s)

        # 7 · An open-book exam
        s = "exam"; self.title(7, "An open-book exam")
        bk = page("textbook", BLUE, w=1.5, h=1.8, lines=4).move_to([LX - 2.0, 1.4, 0])
        eq1 = page("exam question", GOLD, w=1.5, h=1.8, lines=4).move_to([LX + 2.0, 1.4, 0])
        cp = DashedLine(bk[0].get_right(), eq1[0].get_left(), color=GOLD)
        cpl = T("the same sentence", 18, GOLD).next_to(cp, UP, buff=0.1)
        mp = VGroup(T("textbook = your docs", 22, VIOLET), T("copied question = the easy synthetic one", 22, VIOLET), T("users ask in their own words", 22, GREEN)).arrange(DOWN, buff=0.15).move_to([LX, -1.3, 0])
        fit(mp, 6.6)
        cues = [(0, .3, [FadeIn(bk), FadeIn(eq1)]), (0, .6, [Create(cp), FadeIn(cpl)]), (1, .25, [FadeIn(mp[0])]), (1, .5, [FadeIn(mp[1])]), (1, .85, [FadeIn(mp[2])])]
        self.run(s, cues, col=[
            (0, "find the page by its words", "sand", 0, .6),
            (1, "no need to understand it", "sand", 0, .9),
            (3, "textbook: your docs", "violet", 1, .25),
            (4, "copied: the easy question", "violet", 1, .5),
            (5, "users: their own words", "mint", 1, .85),
        ])
        self.close(s)

        # 8 · Trap two: leakage
        s = "leak"; self.title(8, "Trap two: leakage")
        ss = node("one set: tune and report", RED, w=4.0, size=22).move_to([LX, 2.2, 0])
        ft = T("you fit them", 22, RED).next_to(ss, DOWN, buff=0.15)
        ca = VGroup(*[Square(0.4, stroke_color=BLUE, stroke_width=2, fill_color=BLUE, fill_opacity=0.25) for _ in range(4)]).arrange(RIGHT, buff=0.12).move_to([LX - 1.6, -0.4, 0])
        cb = VGroup(*[Square(0.4, stroke_color=GOLD, stroke_width=2, fill_color=GOLD, fill_opacity=0.25) for _ in range(4)]).arrange(RIGHT, buff=0.12).move_to([LX + 1.6, -0.4, 0])
        la = T("chunks A, B: half 1", 18, BLUE).next_to(ca, DOWN, buff=0.15)
        lb = T("chunks C, D: half 2", 18, GOLD).next_to(cb, DOWN, buff=0.15)
        sp = T("split by chunk: no chunk in both", 22, GREEN).move_to([LX, -1.9, 0])
        cues = [(0, .2, [FadeIn(ss)]), (0, .9, [FadeIn(ft)]), (1, .3, [FadeIn(ca), FadeIn(cb), FadeIn(la), FadeIn(lb)]), (1, .75, [FadeIn(sp)])]
        self.run(s, cues, col=[
            (0, "trap 2: leakage", "danger", 0, .2),
            (1, "tune and report: same set", "sand", 0, .55),
            (2, "you fit them", "danger", 0, .9),
            (4, "split by chunk", "mint", 1, .3),
            (5, "no chunk in both halves", "mint", 1, .75),
        ])
        self.close(s)

        # 9 · Two halves
        s = "split"; self.title(9, "Two halves")
        w = 6.0
        bx = VGroup(Rectangle(width=2.4, height=0.9, stroke_color=BLUE, fill_color=BLUE, fill_opacity=0.2), Rectangle(width=2.4, height=0.9, stroke_color=GOLD, fill_color=GOLD, fill_opacity=0.2), Rectangle(width=1.2, height=0.9, stroke_color=GREEN, fill_color=GREEN, fill_opacity=0.2)).arrange(RIGHT, buff=0).move_to([LX, 1.0, 0])
        lb = VGroup(T("tune", 22, BLUE).move_to(bx[0]), T("report", 22, GOLD).move_to(bx[1]), T("holdout", 18, GREEN).move_to(bx[2]))
        hl = T("the holdout: last", 22, GREEN).move_to([LX, -0.6, 0])
        cues = [(0, .2, [FadeIn(bx[0]), FadeIn(lb[0])]), (0, .5, [FadeIn(bx[1]), FadeIn(lb[1])]), (0, .85, [FadeIn(bx[2]), FadeIn(lb[2]), FadeIn(hl)])]
        self.run(s, cues, col=[
            (0, "tune on one half", "violet", 0, .2),
            (1, "report on the other", "violet", 0, .5),
            (2, "the holdout: last", "mint", 0, .85),
        ])
        self.close(s)

        # 10 · The moral
        s = "moral"; self.title(10, "The moral")
        rs = VGroup(T("grow it from your chunks", 24, GREEN), T("drop the copies", 24, GREEN), T("split by chunk", 24, GREEN), T("hand-written: the main score", 24, GREEN)).arrange(DOWN, buff=0.2).move_to([LX, 0.8, 0])
        nx = T("next: the eval suite build", 26).move_to([LX, -1.8, 0])
        cues = [(0, .2, [FadeIn(rs[0])]), (0, .4, [FadeIn(rs[1])]), (0, .6, [FadeIn(rs[2])]), (0, .85, [FadeIn(rs[3])]), (1, .4, [FadeIn(nx)])]
        self.run(s, cues, col=[
            (0, "grow it from your chunks", "mint", 0, .2),
            (1, "drop the copies", "mint", 0, .4),
            (2, "split by chunk", "mint", 0, .6),
            (3, "hand-written: the main score", "mint", 0, .85),
            (5, "next: the eval suite build", "plain", 1, .4),
        ])
        self.close(s)
