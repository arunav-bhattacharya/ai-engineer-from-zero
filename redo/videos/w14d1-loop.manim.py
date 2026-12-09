"""3Blue1Brown-style twin of "How an AI interview loop runs" (w14d1-loop), Manim CE with LaTeX.
Each scene waits for its narration lines by their start times in the timeline, and is padded to its exact length.
render: TIMELINE=.../w14d1-loop.timeline.json manim -r 2560,1440 --fps 30 w14d1-loop.manim.py InterviewLoop"""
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
           ("…", r"\dots{}"), ("    ", r"\quad ")]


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


ROUNDS = ["screen", "take-home", "live coding", "system design", "deep dive", "values"]


def loop_row(colors=None, w=1.72):
    colors = colors or [BLUE] * 6
    boxes = VGroup(*[node(r, c, w=w, h=0.75, size=22) for r, c in zip(ROUNDS, colors)]).arrange(RIGHT, buff=0.26)
    arrows = VGroup(*[Arrow(boxes[i].get_right(), boxes[i + 1].get_left(), buff=0.05, stroke_width=3, color=DIM,
                            max_tip_length_to_length_ratio=0.4) for i in range(5)])
    return boxes, arrows


class InterviewLoop(Scene):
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
        a = VGroup(node("Company A", BLUE, w=3.0), T("coding round: AI allowed", 30, GREEN)).arrange(DOWN, buff=0.3)
        b = VGroup(node("Company B", BLUE, w=3.0), T("coding round: ?", 30, GOLD)).arrange(DOWN, buff=0.3)
        VGroup(a, b).arrange(RIGHT, buff=2.4).shift(UP * 0.6)
        self.go(s, 0, FadeIn(a[0]), FadeIn(b[0]), rt=0.7)
        self.go(s, 1, FadeIn(a[1]), rt=0.5)
        arr = Arrow(a.get_right(), b.get_left(), buff=0.2, color=GOLD, stroke_width=4)
        self.mid(s, 1, 0.55, GrowArrow(arr), FadeIn(b[1]))
        q = T("Is that a safe plan?", 40, GOLD).to_edge(DOWN, buff=1.0)
        self.go(s, 2, Write(q), rt=0.8)
        self.close(s)

        # 2 · What you know
        s = "familiar"; self.title(2, "What you know")
        stages = VGroup(*[node(x, GREEN, w=2.2, h=0.8, size=26) for x in ["build", "tests", "review", "deploy"]]).arrange(RIGHT, buff=0.5).shift(UP * 1.6)
        sa = VGroup(*[Arrow(stages[i].get_right(), stages[i + 1].get_left(), buff=0.05, color=DIM, stroke_width=3) for i in range(3)])
        self.go(s, 0, FadeIn(T("a release pipeline", 30, DIM).next_to(stages, UP, buff=0.35)), rt=0.5)
        self.go(s, 1, LaggedStart(*[FadeIn(x) for x in stages], lag_ratio=0.35), Create(sa), rt=1.6)
        boxes, arrows = loop_row()
        lp = VGroup(boxes, arrows).shift(DOWN * 0.6)
        self.go(s, 2, LaggedStart(*[FadeIn(x) for x in boxes], lag_ratio=0.25), Create(arrows), rt=2.2)
        deb = node("debrief", VIOLET, w=2.4).next_to(lp, DOWN, buff=0.8)
        da = Arrow(boxes[-1].get_bottom(), deb.get_right(), buff=0.1, color=VIOLET, stroke_width=3)
        self.go(s, 3, FadeIn(deb), Create(da), rt=0.7)
        self.close(s)

        # 3 · One rule for all?
        s = "break"; self.title(3, "One rule for all?")
        boxes, arrows = loop_row()
        VGroup(boxes, arrows).shift(UP * 0.4)
        plan = T("The obvious plan: one rule for the whole loop", 32, GOLD).to_edge(UP, buff=1.2)
        self.go(s, 0, FadeIn(boxes), FadeIn(arrows), Write(plan), rt=0.9)
        ok = T("AI tools welcome", 26, GREEN).next_to(boxes[1], DOWN, buff=0.3)
        use = T("open the assistant", 26, GOLD).next_to(boxes[2], UP, buff=0.3)
        self.go(s, 1, FadeIn(ok), rt=0.5)
        self.mid(s, 1, 0.5, FadeIn(use))
        no = T("this round bans AI", 30, RED).next_to(boxes[2], UP, buff=0.3)
        self.go(s, 2, ReplacementTransform(use, no), boxes[2][0].animate.set_stroke(RED), rt=0.6)
        bad = T("The round now tests a broken rule.", 34, RED).to_edge(DOWN, buff=0.9)
        self.go(s, 3, Write(bad), rt=0.8)
        self.close(s)

        # 4 · Settings per merchant
        s = "analogy"; self.title(4, "Settings per merchant")
        ms = VGroup(*[VGroup(node(f"merchant {i + 1}", BLUE, w=2.4), T(t, 26, INK)).arrange(DOWN, buff=0.25)
                      for i, t in enumerate(["limit 500", "limit 50", "3-D Secure on"])]).arrange(RIGHT, buff=0.55)
        pay = node("a payment", GOLD, w=2.2)
        row = VGroup(pay, ms).arrange(RIGHT, buff=0.6).shift(UP * 1.2)
        pay.align_to(ms[0][0], UP)
        self.go(s, 0, FadeIn(pay), LaggedStart(*[FadeIn(m[0]) for m in ms], lag_ratio=0.3), rt=1.2)
        self.go(s, 1, LaggedStart(*[FadeIn(m[1]) for m in ms], lag_ratio=0.4), rt=1.2)
        cp = T("copy the limit of merchant 1 → declined", 30, RED).next_to(ms, DOWN, buff=0.5)
        self.go(s, 2, FadeIn(cp), ms[1][0][0].animate.set_stroke(RED), rt=0.6)
        mp = VGroup(T("the loop = the pipeline", 30, VIOLET), T("a round = a merchant", 30, VIOLET),
                    T("the AI rule = a setting per merchant", 30, GREEN)).arrange(DOWN, buff=0.22).next_to(cp, DOWN, buff=0.45)
        self.go(s, 3, LaggedStart(*[FadeIn(m) for m in mp], lag_ratio=0.6), rt=2.4)
        brk = T("Where it breaks: an AI rule is not always written down.", 30, RED).to_edge(DOWN, buff=0.4)
        self.go(s, 4, FadeOut(cp), FadeIn(brk), rt=0.6)
        self.close(s)

        # 5 · Make a guess
        s = "predict"; self.title(5, "Make a guess")
        dots = VGroup(*[Dot(radius=0.075, color=DIM) for _ in range(100)]).arrange_in_grid(rows=10, cols=10, buff=0.2).shift(LEFT * 3.3 + UP * 0.4)
        lab = T("400 engineering leaders (Karat survey)", 28, INK).next_to(dots, RIGHT, buff=0.7).shift(UP * 1.2)
        self.go(s, 0, LaggedStart(*[FadeIn(d) for d in dots], lag_ratio=0.008), FadeIn(lab), rt=1.4)
        q = T("Pause and guess: what share ban AI?", 34, GOLD).next_to(lab, DOWN, buff=0.5, aligned_edge=LEFT)
        self.go(s, 1, Write(q), rt=0.8)
        big = T("62%", 96, RED).next_to(q, DOWN, buff=0.4, aligned_edge=LEFT)
        vend = T("vendor data: Karat sells interviews", 26, DIM).next_to(big, DOWN, buff=0.2, aligned_edge=LEFT)
        self.go(s, 2, *[dots[i].animate.set_color(RED) for i in range(62)], FadeIn(big), rt=1.0)
        self.play(FadeIn(vend), run_time=0.4)
        meta = VGroup(node("Meta: coding 1", BLUE, w=3.0, size=24), T("→", 32, DIM), node("Meta: coding 2", BLUE, w=3.0, size=24)).arrange(RIGHT, buff=0.3)
        tags = VGroup(T("AI assistant", 26, GREEN).next_to(meta[0], DOWN, buff=0.2), T("no AI", 26, RED).next_to(meta[2], DOWN, buff=0.2))
        mg = VGroup(meta, tags).to_edge(DOWN, buff=0.5)
        self.go(s, 3, FadeOut(q), FadeIn(mg), rt=0.8)
        self.close(s)

        # 6 · Name it
        s = "name"; self.title(6, "Name it")
        nm = T("the interview loop", 52, VIOLET).shift(UP * 2.3)
        gl = T("all the rounds for one job, from the first call to the decision", 28, INK).next_to(nm, DOWN, buff=0.3)
        self.go(s, 0, Write(nm), FadeIn(gl), rt=1.0)
        boxes, arrows = loop_row()
        VGroup(boxes, arrows).shift(DOWN * 0.1)
        rules = ["?", "welcome", "?", "?", "?", "?"]
        rt_ = VGroup(*[T("AI: " + r, 24, GREEN if r == "welcome" else GOLD).next_to(boxes[i], DOWN, buff=0.25) for i, r in enumerate(rules)])
        self.go(s, 1, FadeIn(boxes), FadeIn(arrows), LaggedStart(*[FadeIn(r) for r in rt_], lag_ratio=0.2), rt=1.6)
        rule = T("One round, one rule, in writing.", 40, GREEN).to_edge(DOWN, buff=0.8)
        self.go(s, 2, Write(rule), rt=0.9)
        self.close(s)

        # 7 · Three limits
        s = "guard"; self.title(7, "Three limits")
        q = T("Do you ask the recruiter about everything?", 36, GOLD).shift(UP * 2.2)
        self.go(s, 0, Write(q), rt=0.8)
        items = [("1", "Cut what the pages of the company already answer.", INK), ("2", "Ask who knows. Follow the newest rule in writing.", INK),
                 ("3", "Never use AI to invent experience.", RED)]
        rows = VGroup(*[VGroup(T(f"<b>{n}</b>", 34, GOLD), T(t, 32, c)).arrange(RIGHT, buff=0.4) for n, t, c in items]).arrange(DOWN, buff=0.55, aligned_edge=LEFT).shift(DOWN * 0.3)
        for k in range(3):
            self.go(s, k + 1, FadeIn(rows[k], shift=RIGHT * 0.2), rt=0.6)
        self.close(s)

        # 8 · The moral
        s = "moral"; self.title(8, "The moral")
        q = T("Company B, coding round: use the assistant?", 36, INK).shift(UP * 2.3)
        self.go(s, 0, Write(q), rt=0.9)
        a1 = T("Not yet: ask in writing, then confirm when the round starts.", 32, GOLD).next_to(q, DOWN, buff=0.6)
        self.go(s, 1, FadeIn(a1), rt=0.6)
        m = T("Map the loop. Carry no rule from one round to the next.", 34, GREEN).next_to(a1, DOWN, buff=0.6)
        self.go(s, 2, Write(m), rt=1.0)
        n = T("Next: System design: RAG chatbot at scale", 28, GOLD).to_edge(DOWN, buff=0.8)
        self.go(s, 3, FadeIn(n), rt=0.5)
        self.close(s)
