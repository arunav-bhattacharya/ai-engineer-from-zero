"""3Blue1Brown-style twin of "A 50-minute plan, and the math out loud" (w14d2-math), Manim CE with LaTeX.
Each scene waits for its narration lines by their start times in the timeline, and is padded to its exact length.
Numbers (example prices: Sonnet 5.5 $2 / $10 per million tokens, cache reads $0.10; Haiku 5.5 $0.10 / $0.50):
4M calls a day, 46 a second; $0.015 a call; $60,000 a day; $15,540 with the prefix cached and 70% of turns on Haiku.
render: TIMELINE=.../w14d2-math.timeline.json manim -r 2560,1440 --fps 30 w14d2-math.manim.py MathOutLoud"""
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


class MathOutLoud(Scene):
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
        card = VGroup(T("Design a support chatbot", 44, INK), T("card bill pay · 1M conversations a day", 30, GOLD)).arrange(DOWN, buff=0.3).shift(UP * 1.5)
        self.go(s, 0, Write(card[0]), rt=0.9)
        self.play(FadeIn(card[1]), run_time=0.5)
        clock = VGroup(Circle(radius=0.55, color=GOLD, stroke_width=4), Line(ORIGIN, UP * 0.4, color=GOLD, stroke_width=5), Dot(radius=0.06, color=GOLD)).shift(LEFT * 2.2 + DOWN * 0.6)
        mins = T("50 minutes", 32, GOLD).next_to(clock, DOWN, buff=0.25)
        rush = T("most people: boxes at once", 32, RED).move_to(RIGHT * 2.2 + DOWN * 0.6)
        self.go(s, 1, FadeIn(clock), FadeIn(mins), rt=0.5)
        self.play(Rotate(clock[1], angle=-PI / 2, about_point=clock[0].get_center()), run_time=0.8)
        self.mid(s, 1, 0.55, FadeIn(rush, shift=LEFT * 0.2))
        q = T("Where do you really start?", 40, VIOLET).to_edge(DOWN, buff=0.9)
        self.go(s, 2, Write(q), rt=0.8)
        self.close(s)

        # 2 · What you know
        s = "familiar"; self.title(2, "What you know")
        proc = node("new card processor", BLUE, w=4.2).shift(UP * 1.8)
        self.go(s, 0, FadeIn(proc), rt=0.6)
        qs = VGroup(T("authorizations a second: average and peak?", 32, GOLD), T("cost per transaction?", 32, GOLD),
                    T("limits of the partner?", 32, GOLD)).arrange(DOWN, buff=0.35, aligned_edge=LEFT).next_to(proc, DOWN, buff=0.6)
        self.go(s, 1, FadeIn(qs[0], shift=RIGHT * 0.2), rt=0.6)
        self.go(s, 2, FadeIn(qs[1], shift=RIGHT * 0.2), rt=0.5)
        self.mid(s, 2, 0.5, FadeIn(qs[2], shift=RIGHT * 0.2))
        unit = VGroup(T("transactions", 36, BLUE), T("→", 36, DIM), T("tokens", 36, GREEN)).arrange(RIGHT, buff=0.35).to_edge(DOWN, buff=0.8)
        self.go(s, 3, FadeIn(unit[0]), rt=0.4)
        self.play(GrowFromEdge(unit[1], LEFT), FadeIn(unit[2]), run_time=0.6)
        self.close(s)

        # 3 · Boxes first?
        s = "break"; self.title(3, "Boxes first?")
        plan = T("The obvious plan: boxes first, price later", 34, GOLD).to_edge(UP, buff=1.2)
        boxes, arrows = chain(["customer", "vector database", "model"], [BLUE, VIOLET, BLUE], w=3.0)
        VGroup(boxes, arrows).shift(UP * 0.2)
        self.go(s, 0, Write(plan), LaggedStart(*[FadeIn(b) for b in boxes], lag_ratio=0.4), Create(arrows), rt=1.4)
        cost = T("a day: $ ?", 34, RED).next_to(boxes[2], DOWN, buff=0.4)
        q1 = T("“What does one day cost?”", 32, INK).to_edge(DOWN, buff=1.6)
        self.go(s, 1, FadeIn(q1), rt=0.5)
        self.mid(s, 1, 0.5, FadeIn(cost))
        rate = T("? calls a second", 34, RED).next_to(boxes[0], DOWN, buff=0.4)
        q2 = T("“How many calls a second?”", 32, INK).move_to(q1)
        self.go(s, 2, ReplacementTransform(q1, q2), FadeIn(rate), rt=0.6)
        bad = T("No size, so nobody can judge it.", 36, RED).to_edge(DOWN, buff=0.7)
        self.go(s, 3, Write(bad), rt=0.8)
        self.close(s)

        # 4 · The caterer
        s = "analogy"; self.title(4, "The caterer")
        w = T("A wedding for 300 guests", 40, INK).shift(UP * 2.4)
        self.go(s, 0, Write(w), rt=0.8)
        eq = T("300 guests × courses × $ a plate", 36, GOLD).next_to(w, DOWN, buff=0.5)
        self.go(s, 1, FadeIn(eq), rt=0.6)
        bread = T("the bread: baked once, in bulk", 32, GREEN).next_to(eq, DOWN, buff=0.4)
        self.go(s, 2, FadeIn(bread), rt=0.5)
        mp = VGroup(T("guests = conversations", 30, VIOLET), T("courses = turns", 30, VIOLET),
                    T("a plate = one model call", 30, VIOLET), T("the bread = the cached prefix", 30, GREEN)).arrange(DOWN, buff=0.18).next_to(bread, DOWN, buff=0.45)
        self.go(s, 3, LaggedStart(*[FadeIn(m) for m in mp], lag_ratio=0.6), rt=2.6)
        brk = T("Where it breaks: no guest list. Every number is an assumption.", 30, RED).to_edge(DOWN, buff=0.4)
        self.go(s, 4, FadeIn(brk), rt=0.6)
        self.close(s)

        # 5 · Make a guess
        s = "predict"; self.title(5, "Make a guess")
        rows = [T("1,000,000 conversations × 4 turns = 4,000,000 calls a day", 30, INK),
                T("4,000,000 / 86,400 seconds ≈ 46 calls a second", 30, INK),
                T("6,000 tokens in × $2 a million + 300 out × $10 a million = $0.015 a call", 28, INK),
                T("4,000,000 × $0.015 = $60,000 a day, with no cache", 32, RED),
                T("cache the prefix · send 70% of turns to Haiku", 30, GOLD),
                T("$15,540 a day: about 4 times cheaper", 38, GREEN)]
        col = VGroup(*rows).arrange(DOWN, buff=0.34).shift(DOWN * 0.1)
        self.go(s, 0, FadeIn(rows[0]), rt=0.5)
        self.mid(s, 0, 0.55, FadeIn(rows[1]))
        self.go(s, 1, FadeIn(rows[2]), rt=0.6)
        self.go(s, 2, FadeIn(rows[3]), rt=0.6)
        self.go(s, 3, FadeIn(rows[4]), rt=0.5)
        guess = T("Pause and guess: how much cheaper?", 34, VIOLET).move_to(rows[5])
        self.mid(s, 3, 0.6, Write(guess), rt=0.7)
        self.go(s, 4, ReplacementTransform(guess, rows[5]), rt=0.7)
        self.close(s)

        # 6 · Name it
        s = "name"; self.title(6, "Name it")
        nm = T("back-of-envelope math", 54, VIOLET).shift(UP * 2.2)
        self.go(s, 0, Write(nm), rt=1.0)
        conv = VGroup(*[VGroup(T(a, 32, BLUE), T("→", 32, DIM), T(b, 32, INK)).arrange(RIGHT, buff=0.3) for a, b in
                        [("traffic", "calls a second"), ("tokens", "dollars and rate limits"), ("chunks", "storage")]]).arrange(DOWN, buff=0.45, aligned_edge=LEFT)
        self.go(s, 1, LaggedStart(*[FadeIn(c, shift=RIGHT * 0.2) for c in conv], lag_ratio=0.5), rt=1.8)
        rule = T("Out loud, in the first 12 minutes, before the boxes.", 34, GREEN).to_edge(DOWN, buff=0.8)
        self.go(s, 2, Write(rule), rt=0.9)
        self.close(s)

        # 7 · Three limits
        s = "guard"; self.title(7, "Three limits")
        q = T("Three limits keep the math honest", 38, GOLD).shift(UP * 2.3)
        self.go(s, 0, Write(q), rt=0.8)
        items = [("1", "Say each number as an assumption. Ask for corrections.", INK),
                 ("2", "Check the rate limit: each model is still over its limit.", RED),
                 ("3", "Under about 200K tokens, a cached prompt can replace retrieval.", INK)]
        rows = VGroup(*[VGroup(T(f"<b>{n}</b>", 34, GOLD), T(t, 30, c)).arrange(RIGHT, buff=0.4) for n, t, c in items]).arrange(DOWN, buff=0.55, aligned_edge=LEFT).shift(DOWN * 0.3)
        for k in range(3):
            self.go(s, k + 1, FadeIn(rows[k], shift=RIGHT * 0.2), rt=0.6)
        self.close(s)

        # 8 · The moral
        s = "moral"; self.title(8, "The moral")
        q = T("Where do you start?", 40, INK).shift(UP * 2.4)
        self.go(s, 0, Write(q), rt=0.8)
        a1 = T("With questions and numbers, out loud, as assumptions.", 32, GOLD).next_to(q, DOWN, buff=0.5)
        self.go(s, 1, FadeIn(a1), rt=0.6)
        boxes, arrows = chain(["customer", "retrieval", "model"], [BLUE, VIOLET, BLUE], w=2.6)
        tags = VGroup(T("46 a second", 28, GREEN).next_to(boxes[0], DOWN, buff=0.25), T("10M chunks · 41 GB", 28, GREEN).next_to(boxes[1], DOWN, buff=0.25),
                      T("$15,540 a day", 28, GREEN).next_to(boxes[2], DOWN, buff=0.25))
        pic = VGroup(boxes, arrows, tags).next_to(a1, DOWN, buff=0.6)
        m = T("Size it before you draw it.", 40, GREEN).next_to(pic, DOWN, buff=0.5)
        self.go(s, 2, FadeIn(boxes), Create(arrows), LaggedStart(*[FadeIn(t) for t in tags], lag_ratio=0.4), Write(m), rt=1.4)
        n = T("Next: the request path, and the offline paths", 28, GOLD).to_edge(DOWN, buff=0.5)
        self.go(s, 3, FadeIn(n), rt=0.5)
        self.close(s)
