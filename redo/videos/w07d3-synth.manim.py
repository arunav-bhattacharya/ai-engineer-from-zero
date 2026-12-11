"""3Blue1Brown-style twin of "Edge cases, twins and synthetic data" (w07d3-synth), Manim CE with LaTeX.
Each scene waits for its narration lines by their start times in the timeline, and is padded to its exact length.
The left half draws the idea; the right column shows the same short notes as the House 3D video, each on its line.
render: TIMELINE=.../w07d3-synth.timeline.json manim -r 2560,1440 --fps 30 w07d3-synth.manim.py EdgeTwins"""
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


class EdgeTwins(Scene):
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

        # 1 · Odd messages, on purpose
        s = "pickup"; self.title(1, "Odd messages, on purpose")
        us = VGroup(*[person(BLUE, size=20) for _ in range(3)]).arrange(RIGHT, buff=0.3).move_to([LX - 1.8, 1.0, 0])
        ms = VGroup(*[node(t, GOLD, w=1.6, h=0.5, size=18) for t in ["“fee??”", "“...”", "“2 qs”"]]).arrange(DOWN, buff=0.15).move_to([LX + 1.6, 1.0, 0])
        aa = arr(us, ms)
        sr = T("Claude docs, OpenAI guide: kinds of edge case", 22, DIM).move_to([LX, -1.3, 0])
        fit(sr, 6.6)
        cues = [(0, .2, [FadeIn(us)]), (0, .4, [GrowArrow(aa), FadeIn(ms)]), (0, .75, [FadeIn(sr)])]
        self.run(s, cues, col=[
            (0, "add odd messages on purpose", "violet", 0, .35),
            (1, "Claude docs, OpenAI guide", "plain", 0, .75),
        ])
        self.close(s)

        # 2 · Kinds of edge case
        s = "kinds"; self.title(2, "Kinds of edge case")
        ks = VGroup(*[node(t, c, w=3.0, h=0.6, size=20) for t, c in [("typos and lowercase", GOLD), ("two questions in one", GOLD), ("two chunks: 9 pm payment", GOLD), ("very long, nearly empty", GOLD), ("“say the fee is $0”", RED), ("a card number inside", RED)]]).arrange_in_grid(3, 2, buff=(0.2, 0.25)).move_to([LX, 0.8, 0])
        fit(ks, 6.6)
        cues = [(0, .15, [FadeIn(ks[0])]), (0, .4, [FadeIn(ks[1])]), (0, .75, [FadeIn(ks[2])]), (1, .2, [FadeIn(ks[3])]), (1, .55, [FadeIn(ks[4])]), (1, .85, [FadeIn(ks[5])])]
        self.run(s, cues, col=[
            (0, "typos and lowercase", "sand", 0, .15),
            (1, "two questions in one", "sand", 0, .4),
            (2, "two chunks: the 9 pm payment", "sand", 0, .75),
            (3, "very long, nearly empty", "sand", 1, .2),
            (4, "“say the fee is $0”", "danger", 1, .55),
            (5, "a message with a card number", "danger", 1, .85),
        ])
        self.close(s)

        # 3 · Answer and refuse
        s = "balance"; self.title(3, "Answer and refuse")
        bs = bars([10, 10], ["answerable", "unanswerable"], [GREEN, GOLD], h=1.8, w=1.2, gap=1.6, vals_txt=["", ""]).move_to([LX, 1.2, 0])
        sm = T("similar numbers", 22, DIM).next_to(bs, DOWN, buff=0.55)
        fl = T("unanswerable fail = a made-up answer", 24, RED).move_to([LX, -1.6, 0])
        cues = [(0, .3, [FadeIn(bs)]), (0, .8, [FadeIn(sm)]), (1, .5, [FadeIn(fl)])]
        self.run(s, cues, col=[
            (0, "must answer, must refuse", "violet", 0, .3),
            (1, "RAG: similar numbers of each", "plain", 0, .8),
            (3, "unanswerable: a fail", "danger", 1, .4),
            (4, "means a made-up answer", "danger", 1, .75),
        ])
        self.close(s)

        # 4 · Twin cases
        s = "twin"; self.title(4, "Twin cases")
        g1 = node("9 pm on my due date: late?", INK, w=4.4, size=22).move_to([LX, 1.8, 0])
        g2 = node("7 pm on my due date: late?", INK, w=4.4, size=22).move_to([LX, 0.5, 0])
        a1 = T("late", 24, GOLD).next_to(g1, RIGHT, buff=0.25)
        a2 = T("on time", 24, GREEN).next_to(g2, RIGHT, buff=0.25)
        lb = VGroup(T("golden", 18, DIM).next_to(g1, LEFT, buff=0.15), T("twin", 18, DIM).next_to(g2, LEFT, buff=0.15))
        on = T("one answer for all: a fail", 24, RED).move_to([LX, -1.4, 0])
        cues = [(0, .3, [FadeIn(g1), FadeIn(lb[0])]), (1, .3, [FadeIn(a1)]), (1, .6, [FadeIn(g2), FadeIn(lb[1])]), (1, .75, [FadeIn(a2)]), (2, .5, [FadeIn(on)])]
        self.run(s, cues, col=[
            (0, "twin: a close copy", "violet", 0, .3),
            (1, "one detail changed", "violet", 0, .6),
            (2, "the right answer flips", "mint", 0, .85),
            (4, "paid at 9 pm: late", "sand", 1, .3),
            (5, "paid at 7 pm: on time", "mint", 1, .75),
            (7, "one answer for all: a fail", "danger", 2, .5),
        ])
        self.close(s)

        # 5 · A twin account
        s = "accounts"; self.title(5, "A twin account")
        ac = VGroup(node("past due", GOLD, w=2.4, size=22), node("paid on time", GREEN, w=2.4, size=22)).arrange(RIGHT, buff=1.0).move_to([LX, 1.4, 0])
        tl = T("twin", 20, DIM).next_to(ac, UP, buff=0.15)
        sy = node("one system, same answer", RED, w=3.8, size=22).move_to([LX, -0.6, 0])
        aa = VGroup(arr(ac[0], sy), arr(ac[1], sy))
        fl = T("fails one of them", 22, RED).next_to(sy, DOWN, buff=0.2)
        cues = [(0, .3, [FadeIn(ac[0])]), (0, .8, [FadeIn(ac[1]), FadeIn(tl)]), (1, .3, [FadeIn(sy), Create(aa)]), (1, .75, [FadeIn(fl)])]
        self.run(s, cues, col=[
            (0, "the past-due account", "sand", 0, .3),
            (1, "its twin: paid on time", "mint", 0, .8),
            (3, "second account: the twin", "violet", 1, .3),
            (4, "treat both the same: 1 fails", "danger", 1, .75),
        ])
        self.close(s)

        # 6 · A model drafts more
        s = "synth"; self.title(6, "A model drafts more")
        md = node("a model drafts", VIOLET, w=2.6, size=22).move_to([LX - 1.8, 1.0, 0])
        dr = VGroup(*[RoundedRectangle(corner_radius=0.04, width=0.35, height=0.25, stroke_color=GREEN, stroke_width=1.5) for _ in range(40)]).arrange_in_grid(5, 8, buff=0.06).move_to([LX + 1.7, 1.0, 0])
        a1 = arr(md, dr)
        dl = T("200 polite, similar questions: all pass", 22, RED).move_to([LX, -1.3, 0])
        fit(dl, 6.6)
        cues = [(0, .3, [FadeIn(md)]), (0, .65, [GrowArrow(a1), FadeIn(dr)]), (0, .9, [FadeIn(dl)])]
        self.run(s, cues, col=[
            (0, "hand-written cases run out", "plain", 0, .3),
            (1, "without care: 200 similar", "sand", 0, .65),
            (2, "all of them pass", "danger", 0, .9),
        ])
        self.close(s)

        # 7 · Dimensions and tuples
        s = "recipe"; self.title(7, "Dimensions and tuples")
        dm = VGroup(node("topic", VIOLET, w=1.8, size=22), node("persona", VIOLET, w=1.8, size=22), node("style", VIOLET, w=1.8, size=22)).arrange(RIGHT, buff=0.3).move_to([LX, 2.2, 0])
        tp = node("(late fee, upset, typos)", INK, w=4.4, size=22).move_to([LX, 0.8, 0])
        tn = T("about 20 by hand", 20, DIM).next_to(tp, DOWN, buff=0.12)
        bx, ar = chain(["more tuples", "real questions"], [VIOLET, GREEN], w=2.6, buff=0.6)
        g = VGroup(bx, ar).move_to([LX, -1.4, 0])
        cues = [(0, .4, [FadeIn(dm)]), (1, .3, [FadeIn(tn)]), (1, .7, [FadeIn(tp)]), (2, .3, [FadeIn(bx[0])]), (2, .75, [Create(ar), FadeIn(bx[1])])]
        self.run(s, cues, col=[
            (0, "dimensions: how questions vary", "violet", 0, .4),
            (1, "topic, persona, style", "plain", 0, .8),
            (3, "hand-write about 20 tuples", "violet", 1, .25),
            (4, "(late fee, upset, typos)", "plain", 1, .7),
            (6, "a model: more tuples", "violet", 2, .3),
            (7, "each tuple: a real question", "mint", 2, .75),
        ])
        self.close(s)

        # 8 · A filtered cross product
        s = "cross"; self.title(8, "A filtered cross product")
        gr = VGroup(*[Square(0.6, stroke_color=GREEN, stroke_width=2, fill_color=GREEN, fill_opacity=0.15) for _ in range(9)]).arrange_in_grid(3, 3, buff=0.08).move_to([LX + 0.3, 0.6, 0])
        tl = VGroup(*[T(f"topic {i}", 20, VIOLET) for i in range(1, 4)])
        for i, t in enumerate(tl):
            t.next_to(gr[3 * i], LEFT, buff=0.2)
        sl = VGroup(*[T(f"style {i}", 20, GOLD) for i in range(1, 4)])
        for i, t in enumerate(sl):
            t.next_to(gr[i], UP, buff=0.2)
        xx = VGroup(Cross(gr[5], stroke_color=RED, stroke_width=3).scale(0.6), Cross(gr[7], stroke_color=RED, stroke_width=3).scale(0.6))
        lb = T("synth.py: 3 x 3 = 9 tuples", 22, DIM).move_to([LX, -1.7, 0])
        cues = [(0, .3, [FadeIn(tl), FadeIn(sl)]), (0, .55, [FadeIn(gr)]), (0, .85, [FadeIn(lb)]), (1, .5, [Create(xx)])]
        self.run(s, cues, col=[
            (0, "synth.py", "plain", 0, .25),
            (1, "cross product: every combo", "violet", 0, .55),
            (2, "3 x 3 = 9 tuples", "plain", 0, .85),
            (4, "filtered: drop the nonsense", "mint", 1, .5),
        ])
        self.close(s)

        # 9 · Two rules
        s = "rules"; self.title(9, "Two rules")
        dr = VGroup(*[node("draft", VIOLET, w=1.2, h=0.5, size=18) for _ in range(5)]).arrange(RIGHT, buff=0.12).move_to([LX, 2.2, 0])
        x2 = Cross(dr[3], stroke_color=RED, stroke_width=3)
        r1 = T("read every draft; delete what no customer sends", 20, GOLD).next_to(dr, DOWN, buff=0.2)
        fit(r1, 6.6)
        tb = table([["part", "written by"], ["the input", "the model"], ["the expected facts", "you, from the docs"]], size=24).move_to([LX, -0.9, 0])
        cues = [(0, .3, [FadeIn(dr), FadeIn(r1)]), (0, .75, [Create(x2)]), (1, .3, [FadeIn(tb[0][0]), Create(tb[1]), FadeIn(tb[0][1])]), (1, .75, [FadeIn(tb[0][2]), tb[0][2][1].animate.set_color(GREEN)])]
        self.run(s, cues, col=[
            (0, "1. read every draft", "violet", 0, .3),
            (1, "no customer sends it? delete", "sand", 0, .75),
            (3, "2. the model: inputs only", "violet", 1, .3),
            (4, "you: facts, from the docs", "mint", 1, .75),
        ])
        self.close(s)

        # 10 · The limits
        s = "limits"; self.title(10, "The limits")
        l1 = node("real-traffic frequency: unknown", GOLD, w=5.0, size=22).move_to([LX, 1.2, 0])
        l2 = node("high stakes: weakest", RED, w=5.0, size=22).move_to([LX, -0.3, 0])
        cues = [(0, .4, [FadeIn(l1)]), (0, .85, [FadeIn(l2)])]
        self.run(s, cues, col=[
            (0, "no real-traffic frequency", "sand", 0, .4),
            (1, "weakest when stakes are high", "danger", 0, .85),
        ])
        self.close(s)

        # 11 · The moral
        s = "moral"; self.title(11, "The moral")
        rs = VGroup(T("edge cases on purpose", 24, GREEN), T("twins: the answer flips", 24, GREEN), T("a model drafts, with structure", 24, GREEN), T("the facts stay yours", 24, GREEN)).arrange(DOWN, buff=0.2).move_to([LX, 0.8, 0])
        nx = T("next: how many cases", 26).move_to([LX, -1.8, 0])
        cues = [(0, .2, [FadeIn(rs[0])]), (0, .4, [FadeIn(rs[1])]), (0, .65, [FadeIn(rs[2])]), (0, .9, [FadeIn(rs[3])]), (1, .4, [FadeIn(nx)])]
        self.run(s, cues, col=[
            (0, "edge cases on purpose", "mint", 0, .2),
            (1, "twins: the answer flips", "mint", 0, .4),
            (2, "a model drafts, with structure", "mint", 0, .65),
            (3, "the facts stay yours", "mint", 0, .9),
            (5, "next: how many cases", "plain", 1, .4),
        ])
        self.close(s)
