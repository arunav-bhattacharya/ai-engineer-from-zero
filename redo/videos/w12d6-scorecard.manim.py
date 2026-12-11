"""3Blue1Brown-style twin of "Reading the first scorecard: pass^3, levels and cost" (w12d6-scorecard), Manim CE with LaTeX.
Each scene waits for its narration lines by their start times in the timeline, and is padded to its exact length.
The story: the late-fee task passes two trials of three; does it count as a pass?
render: TIMELINE=.../w12d6-scorecard.timeline.json manim -r 2560,1440 --fps 30 w12d6-scorecard.manim.py FirstScorecard"""
import json, os
from manim import *

TL = json.load(open(os.environ["TIMELINE"]))
SC = {s["id"]: s for s in TL["scenes"]}
BG, INK, DIM = "#0f1013", "#ece6da", "#6b6f7a"
BLUE, GREEN, RED, GOLD, VIOLET = "#58c4dd", "#83c167", "#fc6255", "#f0c674", "#b294f0"
config.background_color = BG

TEX_ESC = {"\\": r"\textbackslash{}", "&": r"\&", "%": r"\%", "$": r"\$", "#": r"\#", "_": r"\_",
           "{": r"\{", "}": r"\}", "~": r"\textasciitilde{}", "^": r"\textasciicircum{}"}
TEX_SUB = [("<b>", r"\textbf{"), ("</b>", "}"), ("<i>", r"\emph{"), ("</i>", "}"), ("<tt>", r"\texttt{"), ("</tt>", "}"),
           ("“", "``"), ("”", "''"), ("’", "'"), ("→", r"$\rightarrow$"), ("×", r"$\times$"), ("·", r"$\cdot$"),
           ("≈", r"$\approx$"), ("…", r"\dots{}"), ("    ", r"\quad ")]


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


def tag(label, color, size=18):
    t = T(label, size, color)
    box = RoundedRectangle(corner_radius=0.1, width=t.width + 0.24, height=t.height + 0.16, stroke_color=color, stroke_width=2, fill_color=BG, fill_opacity=1)
    return VGroup(box, t.move_to(box))


def arrow(a, b, color=DIM, buff=0.08):
    return Arrow(a, b, buff=buff, stroke_width=3, color=color, max_tip_length_to_length_ratio=0.15)


def chain(labels, colors, w=2.6, buff=0.8, h=0.9, size=28):
    boxes = VGroup(*[node(t, c, w=w, h=h, size=size) for t, c in zip(labels, colors)]).arrange(RIGHT, buff=buff)
    arrows = VGroup(*[Arrow(boxes[i].get_right(), boxes[i + 1].get_left(), buff=0.06, stroke_width=3, color=DIM,
                            max_tip_length_to_length_ratio=0.3) for i in range(len(boxes) - 1)])
    return boxes, arrows


def rows(items, size=30, buff=0.4):
    """Numbered rows: [(n, text, color)], left aligned."""
    return VGroup(*[VGroup(T(f"<b>{n}</b>", size + 4, GOLD), T(t, size, c)).arrange(RIGHT, buff=0.4) for n, t, c in items]).arrange(DOWN, buff=buff, aligned_edge=LEFT)


class FirstScorecard(Scene):
    def until(self, t):
        dt = t - self.renderer.time
        if dt > 1e-3:
            self.wait(dt)

    def line(self, sid, k):
        return SC[sid]["lines"][k]["start"]

    def go(self, sid, k, *anims, rt=0.8):
        t, lim = self.line(sid, k), SC[sid]["end"] - 1.65  # every line fully drawn by the scene end minus 1.6 s
        if anims:
            rt = min(rt, max(0.4, lim - t)); t = min(t, lim - rt)
        self.until(t)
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

    def construct(self):
        def mark(ok, x, y, sz=0.5):
            sq = Square(sz, stroke_width=0, fill_color=GREEN if ok else RED, fill_opacity=0.85).move_to([x, y, 0])
            return sq

        # 1 · Run it more than once
        s = "pickup"; self.title(1, "Run it more than once")
        h = T("pass once, fail the next time: run each task more than once", 28, INK).shift(UP * 2.4)
        tr = T("each run: a trial", 26, BLUE).shift(UP * 1.6)
        self.go(s, 0, FadeIn(h), rt=0.5)
        self.mid(s, 0, 0.75, FadeIn(tr), rt=0.4)
        lf = T("late-fee", 30, INK).shift(LEFT * 2.4 + DOWN * 0.1)
        ms = VGroup(*[mark(o, 0.2 + 0.7 * k, -0.1) for k, o in enumerate([True, True, False])])
        q = T("does it pass?", 34, VIOLET).shift(DOWN * 1.6)
        self.go(s, 1, FadeIn(lf), LaggedStart(*[FadeIn(m) for m in ms], lag_ratio=0.3), rt=0.8)
        self.mid(s, 1, 0.55, Write(q), rt=0.5)
        self.close(s)

        # 2 · Two calls in three
        s = "phones"; self.title(2, "Two calls in three")
        sl = node("The support lead", VIOLET, w=3.6).shift(LEFT * 3.8 + UP * 1.6)
        pa = node("A new phone agent: right on 2 calls of 3", BLUE, w=6.6, h=0.8, size=26).shift(RIGHT * 2.2 + UP * 1.6)
        self.go(s, 0, FadeIn(sl), FadeIn(pa), rt=0.5)
        q = T("does the lead sign off?", 30, VIOLET).shift(UP * 0.4)
        self.mid(s, 0, 0.75, FadeIn(q), rt=0.4)
        c = T("a call = a trial", 30, BLUE).shift(DOWN * 0.8)
        w = T("a real customer: the wrong answer 1 time in 3", 30, RED).shift(DOWN * 1.8)
        self.go(s, 1, FadeIn(c), rt=0.4)
        self.mid(s, 1, 0.4, FadeIn(w), rt=0.4)
        self.close(s)

        # 3 · Two scores
        s = "scores"; self.title(3, "Two scores")
        k1 = Tex(r"pass$^k$: all $k$ trials pass", font_size=34, color=GOLD).shift(LEFT * 3.2 + UP * 1.8)
        k2 = Tex(r"pass@$k$: at least one passes", font_size=34, color=BLUE).shift(RIGHT * 3.2 + UP * 1.8)
        self.mid(s, 0, 0.3, FadeIn(k1), rt=0.5)
        self.mid(s, 0, 0.7, FadeIn(k2), rt=0.5)
        lf = T("late-fee", 28, INK).shift(LEFT * 1.4 + UP * 0.3)
        ms = VGroup(*[mark(o, 0.3 + 0.6 * k, 0.3, 0.42) for k, o in enumerate([True, True, False])])
        y1 = Tex(r"pass@3: yes", font_size=30, color=GREEN).shift(RIGHT * 3.2 + DOWN * 0.8)
        n1 = Tex(r"pass$^3$: no", font_size=30, color=RED).shift(LEFT * 3.2 + DOWN * 0.8)
        fk = T("such a task is flaky", 30, VIOLET).shift(DOWN * 2.0)
        self.go(s, 1, FadeIn(lf), FadeIn(ms), FadeIn(y1), FadeIn(n1), rt=0.6)
        self.mid(s, 1, 0.6, FadeIn(fk), rt=0.4)
        self.close(s)

        # 4 · Which score?
        s = "which"; self.title(4, "Which score?")
        d = node("Drafts to pick from", BLUE, w=4.2).shift(LEFT * 3.4 + UP * 1.6)
        dl = T("one success is enough: pass@k", 26, BLUE).next_to(d, DOWN, buff=0.2)
        self.go(s, 0, FadeIn(d), FadeIn(dl), rt=0.5)
        cu = node("A customer", GOLD, w=4.2).shift(RIGHT * 3.4 + UP * 1.6)
        cl = T("one try: every trial must pass", 26, GOLD).next_to(cu, DOWN, buff=0.2)
        self.mid(s, 0, 0.7, FadeIn(cu), rt=0.4)
        self.go(s, 1, FadeIn(cl), rt=0.4)
        an = Tex(r"Anthropic's evals guide: use pass$^k$", font_size=34, color=VIOLET).shift(DOWN * 1.2)
        self.mid(s, 1, 0.55, FadeIn(an), rt=0.5)
        self.close(s)

        # 5 · Three in a row
        s = "predict"; self.title(5, "Three in a row")
        t = T("A task passes 90% of the time", 32, INK).shift(UP * 2.2)
        q = T("three in a row?", 34, VIOLET).shift(UP * 1.1)
        self.go(s, 0, FadeIn(t), rt=0.4)
        self.mid(s, 0, 0.6, FadeIn(q), rt=0.4)
        bars = VGroup()
        for k, (lab, v) in enumerate([("1 trial", 0.9), ("2 in a row", 0.81), ("3 in a row", 0.729)]):
            bb = Rectangle(width=v * 7, height=0.5, stroke_width=0, fill_color=GREEN if k < 2 else GOLD, fill_opacity=0.85).move_to([-2.6, -0.2 - 0.75 * k, 0], aligned_edge=LEFT)
            bars.add(VGroup(T(lab, 24, DIM).next_to(bb, LEFT, buff=0.3), bb, T(f"{round(v * 100)}%", 26, INK).next_to(bb, RIGHT, buff=0.25)))
        fm = T("0.9 × 0.9 × 0.9 ≈ 73%", 32, GOLD).to_edge(DOWN, buff=0.5)
        self.go(s, 1, LaggedStart(*[FadeIn(b) for b in bars], lag_ratio=0.3), rt=0.9)
        self.mid(s, 1, 0.5, FadeIn(fm), rt=0.4)
        self.close(s)

        # 6 · The first scorecard
        s = "read"; self.title(6, "The first scorecard")
        h = T("The first scorecard", 34, INK).shift(UP * 2.5)
        ft = T("a test run with fake models: your numbers differ", 24, DIM).next_to(h, DOWN, buff=0.15)
        self.go(s, 0, FadeIn(h), rt=0.4)
        self.mid(s, 0, 0.5, FadeIn(ft), rt=0.4)
        mp = node("Must-pass tasks: first", GOLD, w=5.0).shift(UP * 0.4)
        r1 = T("must-pass failures: none", 30, GREEN).shift(DOWN * 0.8)
        r2 = T("no payment runs without approval", 30, GREEN).shift(DOWN * 1.7)
        self.go(s, 1, FadeIn(mp), rt=0.4)
        self.mid(s, 1, 0.45, FadeIn(r1), rt=0.4)
        self.mid(s, 1, 0.7, FadeIn(r2), rt=0.4)
        self.close(s)

        # 7 · Group by cause
        s = "group"; self.title(7, "Group by cause")
        rows_ = [("bitcoin", [False] * 3, "route", RED), ("max-payment", [False] * 3, "route", RED), ("late-fee", [True, True, False], "made-up chunk ID", GOLD)]
        grid = VGroup()
        for k, (nm, rs, cause, c) in enumerate(rows_):
            y = 1.8 - 0.75 * k
            grid.add(VGroup(T(nm, 26, INK).move_to([-3.6, y, 0], aligned_edge=RIGHT),
                            *[mark(o, -2.8 + 0.6 * j, y, 0.42) for j, o in enumerate(rs)],
                            T(cause, 24, c).move_to([-0.6, y, 0], aligned_edge=LEFT)))
        self.go(s, 0, FadeIn(grid[0]), FadeIn(grid[1]), rt=0.5)
        rb = T("2 of 3 failures: the router", 28, RED).move_to([2.4, 1.425, 0], aligned_edge=LEFT)
        self.mid(s, 0, 0.6, FadeIn(rb), rt=0.4)
        self.go(s, 1, FadeIn(grid[2]), rt=0.4)
        ar = T("from “Add RAG”: the answer step", 24, GOLD).move_to([2.4, 0.3, 0], aligned_edge=LEFT)
        self.mid(s, 1, 0.5, FadeIn(ar), rt=0.4)
        p1 = Tex(r"pass@3: 10 of 12 = 83\%", font_size=32, color=BLUE).shift(LEFT * 3.0 + DOWN * 1.5)
        p2 = Tex(r"pass$^3$: 9 of 12 = 75\%", font_size=32, color=GOLD).shift(RIGHT * 3.0 + DOWN * 1.5)
        self.go(s, 2, FadeIn(p1), rt=0.4)
        self.mid(s, 2, 0.55, FadeIn(p2), rt=0.4)
        self.close(s)

        # 8 · One cause per change
        s = "one"; self.title(8, "One cause per change")
        tf = node("two fixes, one change", RED, w=4.6).shift(UP * 1.8)
        q = T("which fix explains the new number?", 30, VIOLET).shift(UP * 0.6)
        self.go(s, 0, FadeIn(tf), rt=0.4)
        self.mid(s, 0, 0.6, FadeIn(q), rt=0.4)
        nb = T("Nobody can say.", 30, RED).shift(DOWN * 0.4)
        b, ar = chain(["one cause per change", "smallest first", "then run again"], [GREEN, GREEN, BLUE], w=3.8, buff=0.5, h=0.8, size=24)
        VGroup(b, ar).shift(DOWN * 1.5)
        fx = T("fix: 2 router examples, such as “can I pay with”", 24, GOLD).to_edge(DOWN, buff=0.4)
        self.go(s, 1, FadeOut(q), FadeIn(nb), rt=0.4)
        self.mid(s, 1, 0.25, FadeIn(b), FadeIn(ar), rt=0.6)
        self.mid(s, 1, 0.6, FadeIn(fx), rt=0.4)
        self.close(s)

        # 9 · Three levels
        s = "levels"; self.title(9, "Three levels")
        h = T("Hamel Husain: three levels of evaluation", 30, INK).shift(UP * 2.5)
        self.go(s, 0, FadeIn(h), rt=0.4)
        lv = VGroup(*[node(t, c, w=3.8, h=1.0, size=24) for t, c in [("1 · assertions: every change", GREEN), ("2 · trace review: a schedule", BLUE), ("3 · A/B tests: real users", DIM)]]).arrange(RIGHT, buff=0.3).shift(UP * 1.1)
        self.mid(s, 0, 0.35, LaggedStart(*[FadeIn(x) for x in lv], lag_ratio=0.35), rt=1.2)
        cp = SurroundingRectangle(VGroup(lv[0], lv[1]), color=GOLD, buff=0.15, corner_radius=0.2)
        cl = T("the capstone: level 2 · enough for a portfolio", 28, GOLD).shift(DOWN * 0.6)
        sp = T("a trace that surprises you: a new task", 28, VIOLET).shift(DOWN * 1.7)
        self.go(s, 1, Create(cp), FadeIn(cl), rt=0.6)
        self.mid(s, 1, 0.55, FadeIn(sp), rt=0.4)
        self.close(s)

        # 10 · Price the run
        s = "cost"; self.title(10, "Price the run")
        su = T("12 tasks × 3 trials = 36 helper turns", 32, INK).shift(UP * 2.0)
        oa = T("only the account turns cost money", 26, DIM).next_to(su, DOWN, buff=0.25)
        self.go(s, 0, FadeIn(su), rt=0.4)
        self.mid(s, 0, 0.6, FadeIn(oa), rt=0.4)
        hk = node("Haiku 5.5: about 2 cents", GOLD, w=5.0, h=0.9, size=28).shift(LEFT * 3.0 + DOWN * 0.6)
        lc = node("the local model: free", GREEN, w=5.0, h=0.9, size=28).shift(RIGHT * 3.0 + DOWN * 0.6)
        dg = T("with the default guesses", 22, DIM).next_to(hk, DOWN, buff=0.15)
        self.go(s, 1, FadeIn(hk), FadeIn(dg), rt=0.4)
        self.mid(s, 1, 0.55, FadeIn(lc), rt=0.4)
        self.close(s)

        # 11 · The moral
        s = "moral"; self.title(11, "The moral")
        h = T("late-fee: not for a customer", 32, RED).shift(UP * 2.3)
        self.go(s, 0, FadeIn(h), rt=0.4)
        r = VGroup(Tex(r"report pass$^3$", font_size=30, color=GOLD), T("must-pass first", 30, GREEN), T("one cause per change", 30, BLUE)).arrange(RIGHT, buff=0.9).shift(UP * 1.0)
        self.mid(s, 0, 0.4, FadeIn(r[0]), rt=0.4)
        self.mid(s, 0, 0.6, FadeIn(r[1]), rt=0.4)
        self.mid(s, 0, 0.8, FadeIn(r[2]), rt=0.4)
        rd = T("README: the cost of a run, next to the score", 28, VIOLET).shift(DOWN * 0.4)
        self.go(s, 1, FadeIn(rd), rt=0.4)
        nx = T("Next: “Checkpoint”, the whole helper from clean data", 28, DIM).to_edge(DOWN, buff=0.6)
        self.go(s, 2, FadeIn(nx), rt=0.5)
        self.close(s)
