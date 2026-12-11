"""3Blue1Brown-style twin of "The parts of an eval" (w01d6-parts), Manim CE with LaTeX.
Each scene waits for its narration lines by their start times in the timeline, and is padded to its exact length.
The story: one prompt change; is the assistant better, or only different?
render: TIMELINE=.../w01d6-parts.timeline.json manim -r 2560,1440 --fps 30 w01d6-parts.manim.py EvalParts"""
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


class EvalParts(Scene):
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
        # 1 · The question
        s = "ask"; self.title(1, "The question")
        a = node("PayRiver support assistant", GREEN, w=5.0).shift(UP * 2.2)
        self.go(s, 0, FadeIn(a), rt=0.5)
        pr = node("prompt: one line changed", GOLD, w=4.4, h=0.7, size=26).shift(LEFT * 3.2 + UP * 0.7)
        ok = VGroup(*[node(f"question {k + 1}: looks fine", GREEN, w=4.0, h=0.6, size=24) for k in range(2)]).arrange(DOWN, buff=0.2).shift(RIGHT * 3.2 + UP * 0.6)
        self.go(s, 1, FadeIn(pr), rt=0.5)
        self.mid(s, 1, 0.5, LaggedStart(*[FadeIn(o) for o in ok], lag_ratio=0.4), rt=0.8)
        q = T("Better, or only different?", 38, VIOLET).shift(DOWN * 1.2)
        self.go(s, 2, Write(q), rt=0.7)
        hk = T("How do you know?", 32, GOLD).to_edge(DOWN, buff=0.7)
        self.go(s, 3, FadeIn(hk), rt=0.4)
        self.close(s)

        # 2 · A test you know
        s = "why"; self.title(2, "A test you know")
        h = T("Start with what you already know", 28, DIM).shift(UP * 2.6)
        code = T("<tt>assert reply == \"The late fee is $25.\"</tt>", 28, BLUE).shift(UP * 1.7)
        self.go(s, 0, FadeIn(h), FadeIn(code), rt=0.5)
        ask = T("late fee? · twice", 26, DIM).shift(UP * 0.8)
        self.go(s, 1, FadeIn(ask), rt=0.4)
        r1 = node("“The late fee is $25.”", GREEN, w=5.6, h=0.7, size=26).shift(LEFT * 3.2 + DOWN * 0.3)
        r2 = node("“You will pay $25 if you are late.”", GREEN, w=5.6, h=0.7, size=26).shift(RIGHT * 3.2 + DOWN * 0.3)
        self.go(s, 2, FadeIn(r1), rt=0.5)
        self.mid(s, 2, 0.55, FadeIn(r2), rt=0.5)
        p1 = T("pass", 26, GREEN).next_to(r1, DOWN, buff=0.2)
        f2 = T("FAIL", 26, RED).next_to(r2, DOWN, buff=0.2)
        br = T("both are right", 24, DIM).shift(DOWN * 1.6)
        self.go(s, 3, FadeIn(p1), FadeIn(f2), FadeIn(br), rt=0.5)
        wi = T("the wish: accept every right answer, catch the wrong ones", 30, GREEN).to_edge(DOWN, buff=0.4)
        self.go(s, 4, Write(wi), rt=0.8)
        self.close(s)

        # 3 · Run it again?
        s = "again"; self.title(3, "Run it again?")
        h = T("Run the question once more?", 32, GOLD).shift(UP * 2.5)
        self.go(s, 0, Write(h), rt=0.7)
        tz = T("temperature = 0 · hosted model", 26, DIM).shift(UP * 1.5)
        self.go(s, 1, FadeIn(tz), rt=0.4)
        runs = VGroup(*[node(t, c, w=3.4, h=0.7, size=24) for t, c in [("run 1: $25", GREEN), ("run 2: $25", GREEN), ("run 3: other words", GOLD)]]).arrange(RIGHT, buff=0.4).shift(UP * 0.3)
        self.go(s, 2, LaggedStart(*[FadeIn(r) for r in runs], lag_ratio=0.3), rt=1.0)
        a = T("one pass proves little · one failure can be bad luck", 28, RED).shift(DOWN * 1.0)
        self.go(s, 3, FadeIn(a), rt=0.5)
        wl = T("Well. One question, one run: not a test.", 30, VIOLET).to_edge(DOWN, buff=0.4)
        self.go(s, 4, FadeIn(wl), rt=0.5)
        self.close(s)

        # 4 · A stack of essays
        s = "essay"; self.title(4, "A stack of essays")
        tc = node("Teacher", VIOLET, w=2.4).shift(LEFT * 4.4 + UP * 1.6)
        es = VGroup(*[Rectangle(width=1.2, height=1.5, stroke_color=INK, stroke_width=2, fill_color=BG, fill_opacity=1) for _ in range(4)])
        for k, e in enumerate(es):
            e.move_to([-1.2 + 0.18 * k, 1.5 - 0.12 * k, 0])
        self.go(s, 0, FadeIn(tc), LaggedStart(*[FadeIn(e) for e in es], lag_ratio=0.2), rt=0.8)
        rb = VGroup(T("<b>Rubric</b>", 26, GOLD), *[T(f"key point {k}", 22, INK) for k in (1, 2, 3)]).arrange(DOWN, buff=0.12, aligned_edge=LEFT)
        rb.add_to_back(SurroundingRectangle(rb, color=GOLD, buff=0.2, corner_radius=0.1))
        rb.shift(RIGHT * 3.4 + UP * 1.4 - rb.get_center())
        self.go(s, 1, FadeIn(rb), rt=0.6)
        mh = T("map it, part by part", 24, DIM).shift(DOWN * 0.6)
        self.go(s, 2, FadeIn(mh), rt=0.4)
        mp = [("essay question = the task", 3, VIOLET), ("one essay = one trial", 4, VIOLET), ("rubric = the grader", 5, VIOLET)]
        mv = VGroup(*[T(t, 26, c) for t, _, c in mp]).arrange(RIGHT, buff=0.7).shift(DOWN * 1.4)
        for k, (_, li, _) in enumerate(mp):
            self.go(s, li, FadeIn(mv[k]), rt=0.4)
        br = T("the break: a new essay every time, so grade several attempts", 26, RED).to_edge(DOWN, buff=0.5)
        self.go(s, 6, FadeIn(br), rt=0.5)
        self.close(s)

        # 5 · Make a guess
        s = "predict"; self.title(5, "Make a guess")
        h = T("One small eval", 32, INK).shift(UP * 2.6)
        self.go(s, 0, FadeIn(h), rt=0.4)
        g = T("late fee? · 3 runs · check each reply for 25", 28, BLUE).shift(UP * 1.7)
        self.go(s, 1, FadeIn(g), rt=0.5)
        q = T("Do all three runs pass?", 32, VIOLET).shift(UP * 0.8)
        self.go(s, 2, FadeIn(q), rt=0.5)
        rs = VGroup(*[node(t, c, w=3.2, h=0.7, size=24) for t, c in [("run 1: $25 · pass", GREEN), ("run 2: $25 · pass", GREEN), ("run 3: $35 · fail", RED)]]).arrange(RIGHT, buff=0.4).shift(DOWN * 0.2)
        self.go(s, 3, LaggedStart(*[FadeIn(r) for r in rs], lag_ratio=0.3), rt=1.0)
        y0 = -1.6
        bars = VGroup()
        for k, (lab, n, c) in enumerate([("before", 15, DIM), ("after", 18, GREEN)]):
            b = Rectangle(width=n * 0.3, height=0.36, stroke_width=0, fill_color=c, fill_opacity=0.85).move_to([-3.0, y0 - 0.5 * k, 0], aligned_edge=LEFT)
            bars.add(VGroup(T(lab, 24, c).next_to(b, LEFT, buff=0.2), b, T(f"{n} of 20", 24, c).next_to(b, RIGHT, buff=0.2)))
        self.go(s, 4, LaggedStart(*[FadeIn(b) for b in bars], lag_ratio=0.4), rt=1.0)
        fn = T("a feeling became a number", 28, GOLD).move_to([0, y0 - 1.25, 0])
        self.mid(s, 4, 0.75, FadeIn(fn), rt=0.4)
        self.close(s)

        # 6 · Name it
        s = "name"; self.title(6, "Name it")
        nm = T("The parts of an eval", 44, VIOLET).shift(UP * 2.5)
        self.go(s, 0, Write(nm), rt=0.7)
        items = [("task", "one input, a clear idea of success", INK), ("trial", "one run", INK), ("grader", "the check for 25", GOLD),
                 ("transcript", "the full record of a trial, every tool call", BLUE), ("outcome", "the real end state", GREEN)]
        r = VGroup()
        for k, (a_, b_, c_) in enumerate(items):
            y = 1.3 - 0.7 * k
            r.add(VGroup(T(f"<b>{a_}</b>", 30, c_).move_to([-2.4, y, 0], aligned_edge=RIGHT), T(b_, 28, INK).move_to([-2.0, y, 0], aligned_edge=LEFT)))
        for k in range(5):
            self.go(s, k + 1, FadeIn(r[k], shift=RIGHT * 0.2), rt=0.5)
        self.close(s)

        # 7 · Where it goes wrong
        s = "limits"; self.title(7, "Where it goes wrong")
        h = T("Where does an eval go wrong?", 32, INK).shift(UP * 2.5)
        self.go(s, 0, FadeIn(h), rt=0.5)
        r = rows([("1", "“your payment is scheduled”: only a claim", RED), ("2", "grade the outcome: check the database for the payment", GREEN),
                  ("3", "RAG: grade retrieval and answer apart", BLUE), ("4", "20 to 50 tasks from real failures, plus a few odd ones", GOLD),
                  ("5", "in git · the same set on every run", INK)], size=25, buff=0.38).shift(DOWN * 0.3)
        for k in range(5):
            self.go(s, k + 1, FadeIn(r[k], shift=RIGHT * 0.2), rt=0.5)
        self.close(s)

        # 8 · The moral
        s = "moral"; self.title(8, "The moral")
        h = T("Is the assistant better?", 36, INK).shift(UP * 2.4)
        self.go(s, 0, Write(h), rt=0.6)
        a = T("same tasks, before and after · several trials · read the score", 28, GREEN).shift(UP * 1.2)
        self.go(s, 1, FadeIn(a), rt=0.5)
        b, ar = chain(["task", "trial", "grader", "transcript", "outcome"], [VIOLET, BLUE, GOLD, BLUE, GREEN], w=2.1, buff=0.4, h=0.7, size=24)
        VGroup(b, ar).shift(DOWN * 0.1)
        self.go(s, 2, LaggedStart(*[FadeIn(x) for x in b], lag_ratio=0.15), FadeIn(ar), rt=1.0)
        c = T("Learn five words once: every eval tool makes sense.", 30, VIOLET).shift(DOWN * 1.4)
        self.go(s, 3, Write(c), rt=0.8)
        nx = T("Next: the cheapest grader that works", 28, DIM).to_edge(DOWN, buff=0.5)
        self.go(s, 4, FadeIn(nx), rt=0.5)
        self.close(s)
