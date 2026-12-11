"""3Blue1Brown-style twin of "What good training data looks like" (w11d9-good), Manim CE with LaTeX.
Each scene waits for its narration lines by their start times in the timeline, and is padded to its exact length.
From the lesson: 192 rows (6 labels x 32), about 24 wordings; ten runs: almost 2,000 rows, 80 copies instead of 8;
a made-up learning curve: 48 rows 71%, 96 rows 80%, 192 rows 86%; LIMA used 1,000 chosen examples.
render: TIMELINE=.../w11d9-good.timeline.json manim -r 2560,1440 --fps 30 w11d9-good.manim.py GoodData"""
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
           ("≈", r"$\approx$"), ("…", r"\dots{}"), ("    ", r"\quad "), ("≤", r"$\leq$"), ("≥", r"$\geq$")]


def tex(s):
    s = "".join(TEX_ESC.get(c, c) for c in s)
    for a, b in TEX_SUB:
        s = s.replace(a, b)
    return s


def T(s, size=36, color=INK):
    m = Tex(tex(s), font_size=size, color=color)
    if m.width > 13.0:  # never wider than the frame
        m.scale_to_fit_width(13.0)
    return m


def node(label, color, w=2.3, h=0.9, size=28):
    box = RoundedRectangle(corner_radius=0.18, width=w, height=h, stroke_color=color, stroke_width=3, fill_color=color, fill_opacity=0.12)
    t = T(label, size)
    if t.width > w - 0.25:
        t.scale_to_fit_width(w - 0.25)
    return VGroup(box, t).arrange(ORIGIN)


def arrow(a, b, color=DIM, buff=0.1):
    return Arrow(a, b, buff=buff, stroke_width=3, color=color, max_tip_length_to_length_ratio=0.15)


def chain(labels, colors, w=2.6, buff=0.8, h=0.9, size=28):
    boxes = VGroup(*[node(t, c, w=w, h=h, size=size) for t, c in zip(labels, colors)]).arrange(RIGHT, buff=buff)
    arrows = VGroup(*[Arrow(boxes[i].get_right(), boxes[i + 1].get_left(), buff=0.06, stroke_width=3, color=DIM,
                            max_tip_length_to_length_ratio=0.3) for i in range(len(boxes) - 1)])
    return boxes, arrows


def rows(items, size=30, buff=0.3):  # items: (text, color)
    return VGroup(*[T(t, size, c) for t, c in items]).arrange(DOWN, buff=buff, aligned_edge=LEFT)


def code(lines, size=24, color=INK):
    return VGroup(*[T("<tt>" + l + "</tt>", size, color) for l in lines]).arrange(DOWN, buff=0.14, aligned_edge=LEFT)


def bars(vals, colors, labels, unit=1.0, w=1.1, buff=0.9, size=26):  # bars standing on one base line
    bs = VGroup(*[Rectangle(width=w, height=max(0.02, v * unit), stroke_width=0, fill_color=c, fill_opacity=0.85) for v, c in zip(vals, colors)])
    bs.arrange(RIGHT, buff=buff, aligned_edge=DOWN)
    ls = VGroup(*[T(l, size, c).next_to(b, DOWN, buff=0.2) for l, c, b in zip(labels, colors, bs)])
    return bs, ls


def person(color, r=0.28):
    h = Circle(radius=r, color=color, fill_opacity=0.3, stroke_width=3)
    b = Arc(radius=r * 1.6, start_angle=PI * 0.1, angle=PI * 0.8, color=color, stroke_width=3).next_to(h, DOWN, buff=0.08)
    return VGroup(h, b)




class GoodData(Scene):
    def until(self, t):
        dt = t - self.renderer.time
        if dt > 1e-3:
            self.wait(dt)

    def line(self, sid, k):
        return SC[sid]["lines"][k]["start"]

    def go(self, sid, k, *anims, rt=0.8):
        t = min(self.line(sid, k), SC[sid]["end"] - 1.75 - rt)  # every line fully drawn by the scene end minus 1.6 s
        self.until(t)
        if anims:
            self.play(*anims, run_time=rt)

    def mid(self, sid, k, frac, *anims, rt=0.5):  # an animation part way through line k
        ln = SC[sid]["lines"][k]
        self.until(min(ln["start"] + frac * (ln["end"] - ln["start"]), SC[sid]["end"] - 1.75 - rt))
        self.play(*anims, run_time=rt)

    def close(self, sid):
        self.until(SC[sid]["end"] - 1.9)  # a new movie part here: no forced keyframe in the last still seconds
        self.until(SC[sid]["end"] - 0.55)
        if self.mobjects:
            self.play(*[FadeOut(m) for m in self.mobjects], run_time=0.45)
        self.until(SC[sid]["end"])

    def title(self, n, text):
        self.add(T(f"<b>{n}</b>    {text}", 28, DIM).to_corner(UL, buff=0.45))

    def construct(self):
        # 1 · The question
        s = "ask"; self.title(1, "The question")
        q = T("How many rows do we need?", 40, INK).shift(UP * 1.8)
        self.go(s, 0, Write(q), rt=0.8)
        a = VGroup(T("10,000 rows?", 32, GOLD), T("1,000,000 rows?", 32, RED)).arrange(RIGHT, buff=1.4).shift(UP * 0.4)
        self.go(s, 1, LaggedStart(*[FadeIn(x, scale=1.2) for x in a], lag_ratio=0.5), rt=0.9)
        b = T("What makes training data good, and when is it enough?", 32, VIOLET).shift(DOWN * 1.0)
        self.go(s, 2, Write(b), rt=0.9)
        c = T("One test answers both", 30, GREEN).to_edge(DOWN, buff=0.6)
        self.go(s, 3, FadeIn(c), rt=0.5)
        self.close(s)

        # 2 · What you know
        s = "familiar"; self.title(2, "What you know")
        h = T("What you know: a clean set of 192 rows", 32, INK).shift(UP * 2.4)
        self.go(s, 0, FadeIn(h), rt=0.6)
        cols = [GREEN, GOLD, BLUE, VIOLET, RED, INK]
        grid = VGroup(*[VGroup(*[Square(0.16, stroke_width=0, fill_color=c, fill_opacity=0.8) for _ in range(32)]).arrange_in_grid(8, 4, buff=0.05) for c in cols]).arrange(RIGHT, buff=0.35).shift(LEFT * 2.6 + DOWN * 0.3)
        self.go(s, 1, LaggedStart(*[FadeIn(g) for g in grid], lag_ratio=0.2), rt=1.4)
        r = rows([("6 labels × 32 rows", INK), ("every label right", GREEN), ("balanced classes", GREEN)], 28, 0.3).shift(RIGHT * 3.6 + DOWN * 0.3)
        self.go(s, 2, LaggedStart(*[FadeIn(x) for x in r], lag_ratio=0.5), rt=1.2)
        g = T("So far so good", 30, GREEN).to_edge(DOWN, buff=0.5)
        self.go(s, 3, FadeIn(g), rt=0.5)
        self.close(s)

        # 3 · More rows?
        s = "break"; self.title(3, "More rows?")
        h = T("The obvious fix: more rows", 32, GOLD).shift(UP * 2.4)
        scr = node("the same script, ten runs", GOLD, w=4.2).shift(LEFT * 3.6 + UP * 1.2)
        big = node("almost 2,000 rows", GOLD, w=3.4).shift(RIGHT * 3.2 + UP * 1.2)
        self.go(s, 0, Write(h), FadeIn(scr), rt=0.8)
        self.mid(s, 0, 0.55, Create(arrow(scr.get_right(), big.get_left())), FadeIn(big), rt=0.6)
        w = T("only about 24 wordings", 30, RED).shift(UP * 0.1)
        self.go(s, 1, FadeIn(w), rt=0.5)
        bs, ls = bars([8, 80], [DIM, RED], ["before: 8 copies", "each wording: 80 copies"], unit=0.022, w=1.0, buff=2.2, size=24)
        VGroup(bs, ls).shift(LEFT * 3.4 + DOWN * 1.6)
        self.go(s, 2, GrowFromEdge(bs[0], DOWN), GrowFromEdge(bs[1], DOWN), FadeIn(ls), rt=0.8)
        msg = VGroup(T("``the app ate my payment again''", 28, INK), T("label: card update", 26, RED)).arrange(DOWN, buff=0.2).shift(RIGHT * 3.2 + DOWN * 1.2)
        x = MathTex(r"\times", color=RED, font_size=44).next_to(msg[1], RIGHT, buff=0.2)
        self.go(s, 3, FadeIn(msg[0]), rt=0.5)
        self.mid(s, 3, 0.6, FadeIn(msg[1]), FadeIn(x), rt=0.5)
        c = T("Copies teach nothing new", 30, VIOLET).to_edge(DOWN, buff=0.35).shift(RIGHT * 3.2)
        self.go(s, 4, FadeIn(c), rt=0.5)
        self.close(s)

        # 4 · A stack of practice sheets
        s = "analogy"; self.title(4, "A stack of practice sheets")
        stack = VGroup(*[Rectangle(width=2.2, height=0.12, color=BLUE, fill_opacity=0.25, stroke_width=1.5) for _ in range(14)]).arrange(UP, buff=0.03).shift(LEFT * 4.6 + UP * 0.6)
        sl = T("about 1,000 questions", 24, BLUE).next_to(stack, DOWN, buff=0.2)
        stu = VGroup(person(VIOLET, 0.3), T("the student", 22, VIOLET)).arrange(DOWN, buff=0.1).next_to(stack, RIGHT, buff=0.6)
        self.go(s, 0, LaggedStart(*[FadeIn(x) for x in stack], lag_ratio=0.05), FadeIn(sl), FadeIn(stu), rt=1.0)
        r = rows([("only 24 questions, 40 copies each", RED), ("new words: the student freezes", RED), ("the answer key: 3 wrong", RED)], 26, 0.3).shift(RIGHT * 2.6 + UP * 1.2)
        self.go(s, 1, FadeIn(r[0]), rt=0.5)
        self.go(s, 2, FadeIn(r[1]), rt=0.5)
        self.go(s, 3, FadeIn(r[2]), rt=0.5)
        mp = rows([("sheet = a training row", INK), ("answer key = the labels", INK)], 26, 0.15).shift(LEFT * 3.4 + DOWN * 1.9)
        mp2 = rows([("24 questions = coverage", INK), ("stack height = quantity", INK), ("exam = real traffic", INK)], 26, 0.15).shift(RIGHT * 0.6 + DOWN * 1.9)
        self.go(s, 4, FadeIn(mp), rt=0.6)
        self.go(s, 5, FadeIn(mp2), rt=0.6)
        b = T("Where it breaks: a model cannot ask why", 28, RED).shift(RIGHT * 2.6 + DOWN * 0.3)
        self.go(s, 6, FadeIn(b), rt=0.5)
        self.close(s)

        # 5 · Make a guess
        s = "predict"; self.title(5, "Make a guess")
        h = T("When do more rows help?", 32, INK).shift(UP * 2.4)
        self.go(s, 0, FadeIn(h), rt=0.5)
        ax = Axes(x_range=[0, 200, 50], y_range=[60, 90, 10], x_length=6.4, y_length=3.6, tips=False,
                  axis_config={"color": DIM, "include_ticks": True, "include_numbers": True, "font_size": 22}).shift(LEFT * 3.0 + DOWN * 0.5)
        xl = T("training rows", 22, DIM).next_to(ax.x_axis, DOWN, buff=0.45); yl = T("score (%)", 22, DIM).next_to(ax.y_axis, UP, buff=0.15)
        r1 = T("three runs: 25%, 50%, 100% of the set", 26, INK).shift(UP * 1.2).to_edge(RIGHT, buff=0.4)
        r2 = T("the same test set", 26, INK).next_to(r1, DOWN, buff=0.2)
        self.go(s, 1, Create(ax), FadeIn(xl), FadeIn(yl), FadeIn(r1), rt=0.9)
        self.mid(s, 1, 0.6, FadeIn(r2), rt=0.4)
        g = T("Pause and guess: does it climb, or go flat?", 28, VIOLET).shift(RIGHT * 3.4 + DOWN * 0.2)
        self.go(s, 2, Write(g), rt=0.7)
        pts = [(48, 71), (96, 80), (192, 86)]
        dots = VGroup(*[Dot(ax.c2p(x, y), color=GOLD, radius=0.09) for x, y in pts])
        labs = VGroup(*[T(f"{x} rows: {y}%", 22, GOLD).next_to(d, dr, buff=0.15) for (x, y), d, dr in zip(pts, dots, [RIGHT, LEFT, DOWN])])
        ln = VMobject(color=GOLD, stroke_width=4).set_points_as_corners([ax.c2p(x, y) for x, y in pts])
        mu = T("made-up numbers", 22, DIM).next_to(ax, RIGHT, buff=0.2).shift(DOWN * 1.4)
        self.go(s, 3, FadeOut(g), LaggedStart(*[AnimationGroup(FadeIn(d), FadeIn(l)) for d, l in zip(dots, labs)], lag_ratio=0.5), FadeIn(mu), rt=1.6)
        self.play(Create(ln), run_time=0.6)
        c = rows([("climbs: more rows can help", GREEN), ("flat: more of the same is waste", RED)], 26, 0.2).shift(RIGHT * 3.6 + DOWN * 0.4)
        self.go(s, 4, FadeIn(c), rt=0.6)
        self.close(s)

        # 6 · Name it
        s = "name"; self.title(6, "Name it")
        h = T("The name: a learning curve", 34, GOLD).shift(UP * 2.4)
        self.go(s, 0, Write(h), rt=0.7)
        items = [("1. quality", "correct, consistent, real format", GREEN), ("2. coverage", "what real users send, rare ones too", BLUE), ("3. quantity", "enough for the goal, kept clean", VIOLET)]
        rs = VGroup(*[VGroup(T(a, 30, c), T(b, 28, INK)).arrange(RIGHT, buff=0.5) for a, b, c in items]).arrange(DOWN, buff=0.4, aligned_edge=LEFT).shift(UP * 0.4)
        for k in range(3):
            self.go(s, k + 1, FadeIn(rs[k], shift=RIGHT * 0.2), rt=0.5)
        l = T("Quality first: LIMA used 1,000 chosen examples", 30, GOLD).to_edge(DOWN, buff=0.6)
        self.go(s, 4, FadeIn(l), rt=0.5)
        self.close(s)

        # 7 · Three points
        s = "guard"; self.title(7, "Three points")
        h = T("More data: always the answer?", 34, INK).shift(UP * 2.4)
        self.go(s, 0, Write(h), rt=0.7)
        r = rows([("1. fix the labels first: do the labelers agree?", INK), ("2. flat curve: new kinds of messages", INK), ("3. 50 good rows, no change: fix the task or the prompt", INK)], 30, 0.45).shift(UP * 0.1)
        for k in range(3):
            self.go(s, k + 1, FadeIn(r[k], shift=RIGHT * 0.2), rt=0.5)
        self.close(s)

        # 8 · The moral
        s = "moral"; self.title(8, "The moral")
        a = T("a year of chat logs", 28, DIM).shift(UP * 2.4)
        self.go(s, 0, FadeIn(a), rt=0.5)
        b = T("draw the curve, let it decide", 32, GOLD).shift(UP * 1.4)
        self.go(s, 1, FadeIn(b), rt=0.5)
        c = T("Quality first, then coverage, then quantity", 36, GREEN).shift(UP * 0.2)
        self.go(s, 2, Write(c), rt=0.8)
        d = T("Count the wordings before the rows", 30, INK).shift(DOWN * 0.9)
        self.go(s, 3, FadeIn(d), rt=0.5)
        n = T("Next: rows from your logs, and labels you can trust", 28, VIOLET).to_edge(DOWN, buff=0.5)
        self.go(s, 4, FadeIn(n), rt=0.5)
        self.close(s)
