"""3Blue1Brown-style twin of "A one-minute answer, with current facts" (w14d4-answer), Manim CE with LaTeX.
Each scene waits for its narration lines by their start times in the timeline, and is padded to its exact length.
Facts: API version 2026-10-21 of Claude returns a 400 error for temperature, top_p and top_k; temperature 0 was never
fully repeatable on hosted models (Thinking Machines). The four-move answer on semantic caching has 66 words.
render: TIMELINE=.../w14d4-answer.timeline.json manim -r 2560,1440 --fps 30 w14d4-answer.manim.py OneMinuteAnswer"""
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


def chain(labels, colors, w=2.6, buff=0.8):
    boxes = VGroup(*[node(t, c, w=w) for t, c in zip(labels, colors)]).arrange(RIGHT, buff=buff)
    arrows = VGroup(*[Arrow(boxes[i].get_right(), boxes[i + 1].get_left(), buff=0.06, stroke_width=3, color=DIM,
                            max_tip_length_to_length_ratio=0.3) for i in range(len(boxes) - 1)])
    return boxes, arrows


class OneMinuteAnswer(Scene):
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

    def construct(self):
        # 1 · The question
        s = "ask"; self.title(1, "The question")
        q = T("“What is semantic caching?”", 40, INK).shift(UP * 2.0)
        self.go(s, 0, Write(q), rt=0.9)
        bar_bg = Rectangle(width=9.0, height=0.35, stroke_color=DIM, stroke_width=2).shift(DOWN * 0.2)
        mark = Line(bar_bg.get_left() + RIGHT * 3.0 + UP * 0.35, bar_bg.get_left() + RIGHT * 3.0 + DOWN * 0.35, color=GREEN, stroke_width=4)
        ml = T("1 min", 24, GREEN).next_to(mark, UP, buff=0.15)
        fill = Rectangle(width=9.0, height=0.35, stroke_width=0, fill_color=RED, fill_opacity=0.8).move_to(bar_bg)
        lab = T("you talk for 3 minutes", 30, RED).next_to(bar_bg, DOWN, buff=0.35)
        self.go(s, 1, FadeIn(bar_bg), Create(mark), FadeIn(ml), rt=0.6)
        self.play(GrowFromEdge(fill, LEFT), FadeIn(lab), run_time=2.0)
        w = T("What went wrong?", 40, VIOLET).to_edge(DOWN, buff=0.8)
        self.go(s, 2, Write(w), rt=0.8)
        self.close(s)

        # 2 · What you know
        s = "familiar"; self.title(2, "What you know")
        h = T("an incident update", 36, DIM).shift(UP * 2.4)
        self.go(s, 0, FadeIn(h), rt=0.5)
        rows = VGroup(*[node(x, c, w=3.0, h=0.7, size=26) for x, c in [("what broke", BLUE), ("who it hits", BLUE), ("one number", GOLD), ("the next step", GREEN)]])
        rows.arrange(DOWN, buff=0.22).shift(UP * 0.1)
        self.go(s, 1, FadeIn(rows[0]), rt=0.4)
        self.go(s, 2, LaggedStart(*[FadeIn(r) for r in rows[1:]], lag_ratio=0.5), rt=1.4)
        no = T("the full history of the service: nobody reads it", 30, RED).to_edge(DOWN, buff=0.7)
        self.go(s, 3, FadeIn(no), rt=0.5)
        self.close(s)

        # 3 · The glossary answer
        s = "break"; self.title(3, "The glossary answer")
        g = T("“Semantic caching is a technique that stores…”", 34, GOLD).shift(UP * 1.8)
        self.go(s, 0, Write(g), rt=1.2)
        l1 = T("The interviewer learns: you can read.", 34, RED).shift(UP * 0.3)
        self.go(s, 1, FadeIn(l1), rt=0.5)
        qs = VGroup(*[T(x, 32, DIM) for x in ["How do you build it?", "What does it cost?", "When does it fail?"]]).arrange(RIGHT, buff=0.8).shift(DOWN * 1.2)
        self.go(s, 2, LaggedStart(*[FadeIn(x) for x in qs], lag_ratio=0.4), rt=1.2)
        self.close(s)

        # 4 · A voicemail
        s = "analogy"; self.title(4, "A voicemail")
        h = T("A voicemail to a busy friend", 38, INK).shift(UP * 2.5)
        self.go(s, 0, Write(h), rt=0.7)
        tl = NumberLine(x_range=[0, 60, 15], length=8, color=DIM, include_numbers=False).shift(UP * 1.2)
        beep = T("beep", 28, RED).next_to(tl.n2p(60), UP, buff=0.2)
        z = T("0 s", 24, DIM).next_to(tl.n2p(0), DOWN, buff=0.2); e = T("60 s", 24, DIM).next_to(tl.n2p(60), DOWN, buff=0.2)
        self.go(s, 1, Create(tl), FadeIn(z), FadeIn(e), FadeIn(beep), rt=0.8)
        parts = VGroup(*[node(x, GREEN, w=2.6, h=0.6, size=22) for x in ["what happened", "why it matters", "one detail", "what to do"]]).arrange(RIGHT, buff=0.15).shift(UP * 0.1)
        self.go(s, 2, LaggedStart(*[FadeIn(p) for p in parts], lag_ratio=0.4), rt=1.6)
        mp = VGroup(T("the friend = the interviewer", 28, VIOLET), T("the beep = the minute", 28, VIOLET), T("the detail = your one number", 28, VIOLET)).arrange(DOWN, buff=0.15).shift(DOWN * 1.4)
        self.go(s, 3, LaggedStart(*[FadeIn(m) for m in mp], lag_ratio=0.6), rt=2.2)
        br = T("Where it breaks: they ask follow-up questions. Stop early.", 28, RED).to_edge(DOWN, buff=0.35)
        self.go(s, 4, FadeIn(br), rt=0.6)
        self.close(s)

        # 5 · Make a guess
        s = "predict"; self.title(5, "Make a guess")
        g = T("Pause and guess", 36, GOLD).shift(UP * 2.5)
        self.go(s, 0, Write(g), rt=0.6)
        q = T("How do you make the output of Claude repeatable?", 34, INK).shift(UP * 1.6)
        self.until(self.line(s, 0) + 3.1); self.play(FadeIn(q), run_time=0.6)
        t0 = T("“Set temperature to 0.”", 34, DIM).shift(UP * 0.5)
        self.go(s, 1, FadeIn(t0), rt=0.5)
        err = T("400 error, at any value", 34, RED).shift(DOWN * 0.4)
        never = T("and 0 was never fully repeatable", 30, RED).next_to(err, DOWN, buff=0.25)
        cross = Line(t0.get_left(), t0.get_right(), color=RED, stroke_width=4)
        self.go(s, 2, Create(cross), FadeIn(err), rt=0.7)
        self.play(FadeIn(never), run_time=0.5)
        ok = T("structured outputs · validation · evals", 36, GREEN).to_edge(DOWN, buff=0.7)
        self.go(s, 3, Write(ok), rt=0.9)
        self.close(s)

        # 6 · Name it
        s = "name"; self.title(6, "Name it")
        nm = T("the four moves", 46, VIOLET).shift(UP * 2.3)
        self.go(s, 0, Write(nm), rt=0.8)
        mv = VGroup(*[node(x, c, w=2.9, h=0.8, size=26) for x, c in [("1. define it", BLUE), ("2. why it matters", BLUE), ("3. one number", GOLD), ("4. the trade-off", GREEN)]]).arrange(RIGHT, buff=0.2).shift(UP * 0.4)
        self.go(s, 1, LaggedStart(*[FadeIn(m, shift=UP * 0.2) for m in mv], lag_ratio=0.5), rt=2.0)
        w = T("semantic caching: 66 words, under a minute", 32, GREEN).shift(DOWN * 1.3)
        self.go(s, 2, FadeIn(w), rt=0.6)
        self.close(s)

        # 7 · Three limits
        s = "guard"; self.title(7, "Three limits")
        q = T("Three limits come with it", 38, GOLD).shift(UP * 2.3)
        self.go(s, 0, Write(q), rt=0.8)
        items = [("1", "One number, never five.", INK), ("2", "Check the date of each fact.", INK), ("3", "Unsure of the depth? Give the effect in production.", INK)]
        rows = VGroup(*[VGroup(T(f"<b>{n}</b>", 34, GOLD), T(t, 30, c)).arrange(RIGHT, buff=0.4) for n, t, c in items]).arrange(DOWN, buff=0.55, aligned_edge=LEFT).shift(DOWN * 0.3)
        for k in range(3):
            self.go(s, k + 1, FadeIn(rows[k], shift=RIGHT * 0.2), rt=0.6)
        self.close(s)

        # 8 · The moral
        s = "moral"; self.title(8, "The moral")
        q = T("Why did the long answer fail?", 38, INK).shift(UP * 2.3)
        self.go(s, 0, Write(q), rt=0.8)
        a = T("It had no shape.", 40, RED).shift(UP * 1.1)
        self.go(s, 1, FadeIn(a), rt=0.5)
        m = T("define · why it matters · one number · trade-off · stop", 34, GREEN).shift(DOWN * 0.3)
        self.go(s, 2, Write(m), rt=1.0)
        n = T("Next: two internals answers, one minute each", 28, GOLD).to_edge(DOWN, buff=0.5)
        self.go(s, 3, FadeIn(n), rt=0.5)
        self.close(s)
