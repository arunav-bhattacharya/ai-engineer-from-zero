"""3Blue1Brown-style twin of "One good note per trace" (w07d2-coding), Manim CE with LaTeX.
Each scene waits for its narration lines by their start times in the timeline, and is padded to its exact length.
The left half draws the idea; the right column shows the same short notes as the House 3D video, each on its line.
render: TIMELINE=.../w07d2-coding.timeline.json manim -r 2560,1440 --fps 30 w07d2-coding.manim.py OneNote"""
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


class OneNote(Scene):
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

        # 1 · One note per trace
        s = "pickup"; self.title(1, "One note per trace")
        tr = VGroup(node("question", BLUE, w=1.8, size=22), node("chunks found", GOLD, w=2.2, size=22), node("final answer", GREEN, w=2.2, size=22)).arrange(RIGHT, buff=0.2).move_to([LX, 1.8, 0])
        fit(tr, 6.6)
        br = Brace(tr, DOWN, color=VIOLET)
        bl = T("a trace: one full request", 22, VIOLET).next_to(br, DOWN, buff=0.1)
        nt = node("note: what went wrong, in your words", INK, w=5.4, size=22).move_to([LX, -1.3, 0])
        cues = [(0, .35, [FadeIn(tr)]), (0, .75, [GrowFromCenter(br), FadeIn(bl)]), (1, .4, [FadeIn(nt)])]
        self.run(s, cues, col=[
            (0, "a trace: one full request", "violet", 0, .35),
            (1, "question, chunks, answer", "plain", 0, .75),
            (3, "a short note: what went wrong", "plain", 1, .3),
            (4, "no list yet: your own words", "sand", 1, .75),
        ])
        self.close(s)

        # 2 · Write what happened
        s = "happened"; self.title(2, "Write what happened")
        h1 = T("1. write what happened", 26, VIOLET).move_to([LX, 2.5, 0])
        tb = table([["", "AutoPay runs"], ["the bot said", "on the due date"], ["the doc says", "2 days before"]], size=24).move_to([LX, 1.1, 0])
        h2 = T("2. only the first failure", 26, VIOLET).move_to([LX, -0.6, 0])
        bx, ar = chain(["wrong chunk", "wrong answer"], [RED, DIM], w=2.4, buff=0.6)
        g = VGroup(bx, ar).move_to([LX, -1.9, 0])
        fn = T("note this one", 20, RED).next_to(bx[0], DOWN, buff=0.1)
        cues = [(0, .3, [FadeIn(h1)]), (0, .6, [FadeIn(tb[0][0]), Create(tb[1]), FadeIn(tb[0][1]), tb[0][1][1].animate.set_color(RED)]), (0, .85, [FadeIn(tb[0][2]), tb[0][2][1].animate.set_color(GREEN)]), (1, .25, [FadeIn(h2)]), (1, .6, [FadeIn(g)]), (1, .8, [FadeIn(fn)])]
        self.run(s, cues, col=[
            (0, "1. write what happened", "violet", 0, .3),
            (1, "said: on the due date", "danger", 0, .6),
            (2, "the doc: 2 days before", "mint", 0, .85),
            (4, "2. only the first failure", "violet", 1, .25),
            (5, "it starts at the chunk", "plain", 1, .75),
        ])
        self.close(s)

        # 3 · The first failure
        s = "tickets"; self.title(3, "The first failure")
        bx, ar = chain(["issuer timeout", "retry failed", "customer error"], [RED, GOLD, GOLD], w=2.6, buff=0.4)
        g = fit(VGroup(bx, ar), 6.6).move_to([LX, 1.8, 0])
        nt = node("one note: timeout at the issuer", GREEN, w=4.6, size=22).move_to([LX, 0.2, 0])
        mp = T("a trace: the chunk often fails first", 22, VIOLET).move_to([LX, -1.6, 0])
        cues = [(0, .2, [FadeIn(bx[0])]), (0, .35, [Create(ar[0]), FadeIn(bx[1])]), (0, .5, [Create(ar[1]), FadeIn(bx[2])]), (0, .85, [FadeIn(nt)]), (1, .4, [FadeIn(mp)])]
        self.run(s, cues, col=[
            (0, "the issuer timed out", "danger", 0, .2),
            (1, "the retry failed", "sand", 0, .35),
            (2, "the customer saw an error", "sand", 0, .5),
            (3, "one note: timeout at issuer", "mint", 0, .85),
            (5, "a trace: often the chunk first", "violet", 1, .3),
            (6, "the answer follows from it", "violet", 1, .75),
        ])
        self.close(s)

        # 4 · Pass or fail
        s = "binary"; self.title(4, "Pass or fail")
        sc = VGroup(*[node(str(i), DIM, w=0.8, h=0.7, size=26) for i in range(1, 6)]).arrange(RIGHT, buff=0.2).move_to([LX, 2.0, 0])
        qq = T("a 3 or a 4? ten minutes of argument", 22, GOLD).next_to(sc, DOWN, buff=0.25)
        pf = VGroup(node("pass", GREEN, w=2.0, size=26), node("fail", RED, w=2.0, size=26)).arrange(RIGHT, buff=0.6).move_to([LX, -0.6, 0])
        nd = T("the note carries the detail", 22, GREEN).next_to(pf, DOWN, buff=0.25)
        cues = [(0, .2, [FadeIn(sc)]), (0, .7, [sc[2].animate.set_color(GOLD), sc[3].animate.set_color(GOLD), FadeIn(qq)]), (1, .3, [FadeIn(pf)]), (1, .75, [FadeIn(nd)])]
        self.run(s, cues, col=[
            (0, "3. mark pass or fail", "violet", 0, .2),
            (1, "3 or 4? a 10-minute argument", "sand", 0, .7),
            (3, "binary: two choices only", "mint", 1, .3),
            (4, "the note carries the detail", "mint", 1, .75),
        ])
        self.close(s)

        # 5 · Look at the chunks
        s = "chunks"; self.title(5, "Look at the chunks")
        h4 = VGroup(T("4. problems outside the model", 24, VIOLET), T("a doc that lacks a fact", 22, DIM)).arrange(DOWN, buff=0.1).move_to([LX, 2.3, 0])
        h5 = T("5. look at the chunks", 24, VIOLET).move_to([LX, 1.0, 0])
        bx, ar = chain(["search", "chunks", "answer"], [BLUE, RED, DIM], w=1.8, buff=0.5)
        g = VGroup(bx, ar).move_to([LX, -0.5, 0])
        fx = T("the fix lives in search", 22, GREEN).next_to(bx[0], DOWN, buff=0.2)
        cues = [(0, .25, [FadeIn(h4)]), (0, .85, [FadeIn(h5)]), (1, .3, [FadeIn(g)]), (1, .7, [FadeIn(fx), bx[0].animate.set_color(GREEN)])]
        self.run(s, cues, col=[
            (0, "4. problems outside the model", "violet", 0, .25),
            (1, "a doc that lacks a fact", "plain", 0, .5),
            (2, "5. look at the chunks", "violet", 0, .85),
            (4, "bad answer, bad retrieval", "sand", 1, .3),
            (5, "the fix lives in search", "mint", 1, .7),
        ])
        self.close(s)

        # 6 · A rubric first?
        s = "rubric"; self.title(6, "A rubric first?")
        rb = VGroup(T("rubric", 24, DIM), T("must cite a doc", 20), T("must be short", 20), T("must be polite", 20)).arrange(DOWN, buff=0.12, aligned_edge=LEFT)
        rbb = SurroundingRectangle(rb, color=INK, buff=0.2, corner_radius=0.1)
        rg = VGroup(rbb, rb).move_to([LX - 1.6, 0.8, 0])
        cn = Polygon([LX - 0.7, 0.8, 0], [LX + 3.0, 1.5, 0], [LX + 3.0, 0.1, 0], stroke_color=RED, stroke_width=2, fill_color=RED, fill_opacity=0.1)
        cl = T("a narrow view", 20, RED).next_to(cn, DOWN, buff=0.15)
        ch = T("your idea of good changes as you read", 22, RED).move_to([LX, -1.9, 0])
        cues = [(0, .5, [FadeIn(rg)]), (1, .3, [FadeIn(cn), FadeIn(cl)]), (1, .75, [FadeIn(ch)])]
        self.run(s, cues, col=[
            (0, "rubric: what good must have", "plain", 0, .5),
            (1, "it feels organized", "sand", 0, .85),
            (3, "it narrows what you notice", "danger", 1, .3),
            (4, "your idea of good changes", "danger", 1, .75),
        ])
        self.close(s)

        # 7 · Criteria drift
        s = "drift"; self.title(7, "Criteria drift")
        c1 = CurvedArrow([LX - 1.6, 0.4, 0], [LX + 1.6, 0.4, 0], angle=-PI / 2, color=VIOLET)
        c2 = CurvedArrow([LX + 1.6, 0.0, 0], [LX - 1.6, 0.0, 0], angle=-PI / 2, color=GREEN)
        gr = T("grading needs criteria", 22, VIOLET).move_to([LX, 2.2, 0])
        cr = T("criteria come from grading", 22, GREEN).move_to([LX, -1.8, 0])
        nm = T("criteria drift", 30, VIOLET).move_to([LX, 0.2, 0])
        sh = T("Shankar and colleagues", 20, DIM).next_to(nm, DOWN, buff=0.1)
        cues = [(0, .25, [FadeIn(nm), FadeIn(sh)]), (0, .6, [Create(c1), FadeIn(gr)]), (0, .85, [Create(c2), FadeIn(cr)])]
        self.run(s, cues, col=[
            (0, "criteria drift", "violet", 0, .25),
            (1, "Shankar and colleagues", "plain", 0, .35),
            (3, "grading needs criteria", "plain", 0, .6),
            (4, "criteria come from grading", "mint", 0, .85),
        ])
        self.close(s)

        # 8 · After ten notes
        s = "repeat"; self.title(8, "After ten notes")
        nts = VGroup(*[node(t, c, w=2.6, h=0.5, size=18) for t, c in [("wrong chunk", GOLD), ("no citation", VIOLET), ("wrong chunk", GOLD), ("out of scope", BLUE), ("no citation", VIOLET), ("wrong chunk", GOLD), ("out of scope", BLUE), ("wrong chunk", GOLD), ("no citation", VIOLET), ("wrong chunk", GOLD)]]).arrange_in_grid(5, 2, buff=(0.3, 0.15)).move_to([LX, 0.6, 0])
        lb = T("after about 10 notes: the same kinds again", 22, VIOLET).move_to([LX, -1.8, 0])
        fit(lb, 6.6)
        cues = [(0, .3, [FadeIn(nts[:5])]), (0, .7, [FadeIn(nts[5:])]), (1, .3, [FadeIn(lb)])]
        self.run(s, cues, col=[
            (0, "keep reading, keep noting", "plain", 0, .3),
            (2, "after about 10 notes", "plain", 0, .7),
            (3, "the same failures return", "violet", 1, .3),
        ])
        self.close(s)

        # 9 · The moral
        s = "moral"; self.title(9, "The moral")
        rs = VGroup(T("one plain note per trace", 24, GREEN), T("the first failure only", 24, GREEN), T("pass or fail, plus the note", 24, GREEN), T("look at the chunks", 24, GREEN)).arrange(DOWN, buff=0.2).move_to([LX, 0.8, 0])
        nx = T("next: group and count", 26).move_to([LX, -1.8, 0])
        cues = [(0, .2, [FadeIn(rs[0])]), (0, .4, [FadeIn(rs[1])]), (0, .6, [FadeIn(rs[2])]), (0, .85, [FadeIn(rs[3])]), (1, .4, [FadeIn(nx)])]
        self.run(s, cues, col=[
            (0, "one note per trace", "mint", 0, .2),
            (1, "the first failure only", "mint", 0, .4),
            (2, "pass or fail, plus the note", "mint", 0, .6),
            (3, "look at the chunks", "mint", 0, .85),
            (5, "next: group and count", "plain", 1, .4),
        ])
        self.close(s)
