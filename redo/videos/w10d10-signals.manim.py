"""3Blue1Brown-style twin of "What users tell you, and what they do" (w10d10-signals), Manim CE with LaTeX.
Each scene waits for its narration lines by their start times in the timeline, and is padded to its exact length.
render: TIMELINE=.../w10d10-signals.timeline.json manim -r 2560,1440 --fps 30 w10d10-signals.manim.py WhatUsersDo"""
import json, os
from manim import *

TL = json.load(open(os.environ["TIMELINE"]))
SC = {s["id"]: s for s in TL["scenes"]}
BG, INK, DIM = "#0f1013", "#ece6da", "#6b6f7a"
BLUE, GREEN, RED, GOLD, VIOLET = "#58c4dd", "#83c167", "#fc6255", "#f0c674", "#b294f0"
config.background_color = BG

# Scripts write plain text with a little markup; tex() turns it into LaTeX, so "trace_id" keeps its underscore.
# code() marks straight quotes, so a listing shows 'llm.py' with typewriter quotes, never curly ones.
TEX_ESC = {"\\": r"\textbackslash{}", "&": r"\&", "%": r"\%", "$": r"\$", "#": r"\#", "_": r"\_",
           "{": r"\{", "}": r"\}", "~": r"\textasciitilde{}", "^": r"\textasciicircum{}"}
TEX_SUB = [("<b>", r"\textbf{"), ("</b>", "}"), ("<i>", r"\emph{"), ("</i>", "}"), ("<tt>", r"\texttt{"), ("</tt>", "}"),
           ("“", "``"), ("”", "''"), ("’", "'"), ("→", r"$\rightarrow$"), ("←", r"$\leftarrow$"), ("×", r"$\times$"),
           ("…", r"\dots{}"), ("    ", r"\quad "), ("\x01", r"\textquotesingle{}")]


def tex(s):
    s = "".join(TEX_ESC.get(c, c) for c in s)
    for a, b in TEX_SUB:
        s = s.replace(a, b)
    return s


def T(s, size=36, color=INK):
    return Tex(tex(s), font_size=size, color=color)


def node(label, color, w=2.3, h=0.9, size=30):
    box = RoundedRectangle(corner_radius=0.18, width=w, height=h, stroke_color=color, stroke_width=3, fill_color=color, fill_opacity=0.12)
    return VGroup(box, T(label, size)).arrange(ORIGIN)


def code(lines, size=26):
    """A short listing: numbered lines in typewriter text, left-aligned."""
    rows = VGroup(*[VGroup(T(f"{i + 1}", size, DIM), T("<tt>" + ln.replace("'", "\x01") + "</tt>", size, INK)).arrange(RIGHT, buff=0.35)
                    for i, ln in enumerate(lines)]).arrange(DOWN, buff=0.28, aligned_edge=LEFT)
    box = RoundedRectangle(corner_radius=0.15, width=rows.width + 0.8, height=rows.height + 0.6, stroke_color=DIM,
                           stroke_width=2, fill_color="#16181d", fill_opacity=1)
    return VGroup(box, rows).arrange(ORIGIN)


class WhatUsersDo(Scene):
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
        big = T("70%", 120, GREEN)
        sub = T("of the ratings are thumbs up", 32, INK).next_to(big, DOWN, buff=0.3)
        top = VGroup(big, sub).shift(UP * 1.3)
        q = T("So, is the bot good?", 36, GOLD).next_to(top, DOWN, buff=0.6)
        self.go(s, 0, FadeIn(big, scale=0.9), rt=0.8)
        self.play(FadeIn(sub), run_time=0.5)
        self.wait(2.6); self.play(Write(q), run_time=0.9)
        pay = VGroup(VGroup(T("a payment that went well", 28, INK), T("→", 28, DIM), T("silence", 28, DIM)).arrange(RIGHT, buff=0.3),
                     VGroup(T("a dispute", 28, INK), T("→", 28, DIM), T("a strong signal", 28, VIOLET)).arrange(RIGHT, buff=0.3)
                     ).arrange(DOWN, buff=0.3, aligned_edge=LEFT).to_edge(DOWN, buff=0.7)
        self.go(s, 1, FadeIn(pay[0]), rt=0.5)
        self.wait(2.4); self.play(FadeIn(pay[1]), run_time=0.5)
        self.close(s)

        # 2 · Few people rate
        s = "pain"; self.title(2, "Few people rate")
        rated = {7, 19, 33, 46, 52, 68, 81, 95}
        dots = VGroup(*[Dot(radius=0.09, color=GOLD if i in rated else DIM) for i in range(100)])
        dots.arrange_in_grid(rows=10, cols=10, buff=0.22).shift(LEFT * 3.2 + UP * 0.3)
        lab = T("about 8 answers in 100 get a rating", 30, GOLD).next_to(dots, RIGHT, buff=0.8).shift(UP * 0.6)
        who = T("and the raters are often upset, or delighted", 28, RED).next_to(lab, DOWN, buff=0.35, aligned_edge=LEFT)
        self.go(s, 0, LaggedStart(*[FadeIn(d) for d in dots], lag_ratio=0.01), rt=1.4)
        self.play(*[dots[i].animate.scale(1.6) for i in rated], FadeIn(lab), run_time=0.7)
        self.wait(2.2); self.play(FadeIn(who), run_time=0.5)
        wish = T("The wish: a signal from every user, with no question to answer.", 30, GREEN).to_edge(DOWN, buff=0.6)
        self.go(s, 1, Write(wish), rt=1.0)
        self.close(s)

        # 3 · What users do
        s = "acts"; self.title(3, "What users do")
        rows = [("copy", "the answer was worth keeping", GREEN), ("regenerate", "the first answer missed", GOLD), ("stop", "the answer went the wrong way", RED)]
        A = VGroup(*[VGroup(node(a, c, w=2.6, h=0.75, size=28), T("→", 30, DIM), T(b, 28, INK)).arrange(RIGHT, buff=0.35) for a, b, c in rows])
        A.arrange(DOWN, buff=0.4, aligned_edge=LEFT).shift(UP * 0.9)
        self.go(s, 0, FadeIn(A[0]), rt=0.5)
        self.wait(2.4); self.play(FadeIn(A[1]), run_time=0.5)
        self.wait(2.6); self.play(FadeIn(A[2]), run_time=0.5)
        nm = T("implicit feedback: what users do", 32, VIOLET).next_to(A, DOWN, buff=0.6)
        kv = T("each click → the log, with the <tt>trace_id</tt> of its answer", 28, INK).next_to(nm, DOWN, buff=0.3)
        self.go(s, 1, FadeIn(nm), rt=0.6)
        self.wait(2.2); self.play(FadeIn(kv), run_time=0.5)
        self.close(s)

        # 4 · Plates come back
        s = "plates"; self.title(4, "Plates come back")
        card = VGroup(node("comment card", GOLD, w=3.0), T("=", 32, DIM), T("the thumbs button", 30, GOLD)).arrange(RIGHT, buff=0.35).shift(UP * 2.0)
        few = T("few diners fill it in: the furious, or the delighted", 26, DIM).next_to(card, DOWN, buff=0.25)
        self.go(s, 0, FadeIn(card), rt=0.6)
        self.wait(2.8); self.play(FadeIn(few), run_time=0.5)
        pl = [("licked clean", "a good sign", GREEN), ("half eaten", "a warning", GOLD), ("sent back", "a clear failure", RED)]
        P3 = VGroup(*[VGroup(Circle(radius=0.42, color=c, stroke_width=4).set_fill(c, opacity=0.15), T(a, 26, c), T(b, 24, INK)).arrange(DOWN, buff=0.18)
                      for a, b, c in pl]).arrange(RIGHT, buff=1.2).next_to(few, DOWN, buff=0.5)
        self.go(s, 1, FadeIn(P3[0]), rt=0.5)
        self.wait(1.2); self.play(FadeIn(P3[1]), run_time=0.5)
        self.wait(1.2); self.play(FadeIn(P3[2]), run_time=0.5)
        brk = VGroup(T("a plate: no record of the steps that cooked it", 28, RED), T("a signal: a link to its trace", 28, VIOLET)).arrange(DOWN, buff=0.2).to_edge(DOWN, buff=0.45)
        self.go(s, 2, FadeIn(brk[0]), rt=0.5)
        self.wait(2.8); self.play(FadeIn(brk[1]), run_time=0.5)
        self.close(s)

        # 5 · Make a guess
        s = "predict"; self.title(5, "Make a guess")
        def turn(n, who, text, color):
            return VGroup(T(f"turn {n}", 26, DIM), T(who, 26, color), T(text, 26, INK)).arrange(RIGHT, buff=0.35)
        t1 = turn(1, "customer", "when does autopay take the money", BLUE)
        t2 = turn(2, "bot", "AutoPay runs on the due date. [1]", RED)
        t3 = turn(3, "customer", "when exactly does autopay take money from my account", BLUE)
        TT = VGroup(t1, t2, t3).arrange(DOWN, buff=0.7, aligned_edge=LEFT).shift(UP * 0.9)
        wrong = T("wrong: AutoPay runs 2 days before the due date", 24, RED).next_to(t2, DOWN, buff=0.12, aligned_edge=LEFT).shift(RIGHT * 1.0)
        self.go(s, 0, FadeIn(t1), rt=0.5)
        self.wait(1.6); self.play(FadeIn(t2), FadeIn(wrong), run_time=0.6)
        self.go(s, 1, FadeIn(t3), rt=0.6)
        g = T("Pause and guess: which trace gets the bad mark?", 32, GOLD).to_edge(DOWN, buff=0.6)
        self.wait(2.2); self.play(Write(g), run_time=0.9)
        self.close(s)

        # 6 · The wrong trace
        s = "break"; self.title(6, "The wrong trace")
        TT2 = VGroup(turn(2, "bot", "AutoPay runs on the due date. [1]", RED), turn(3, "customer", "when exactly does autopay take money from my account", BLUE))
        TT2.arrange(DOWN, buff=0.6, aligned_edge=LEFT).shift(UP * 0.8)
        mark3 = T("bad mark", 28, RED).next_to(TT2[1], DOWN, buff=0.25).align_to(TT2[1], LEFT)
        self.go(s, 0, FadeIn(TT2), rt=0.5)
        self.wait(0.6); self.play(FadeIn(mark3, shift=DOWN * 0.2), run_time=0.5)
        nj = T("turn 3: no judgment yet", 30, GOLD)
        cl = T("turn 2: the wrong answer looks clean", 30, RED)
        VGroup(nj, cl).arrange(DOWN, buff=0.3).to_edge(DOWN, buff=0.7)
        self.go(s, 1, FadeIn(nj), rt=0.5)
        self.wait(2.0); self.play(FadeIn(cl), run_time=0.5)
        self.close(s)

        # 7 · The next message judges
        s = "fix"; self.title(7, "The next message judges")
        TT3 = VGroup(turn(2, "bot", "AutoPay runs on the due date. [1]", RED), turn(3, "customer", "when exactly does autopay take money from my account", BLUE))
        TT3.arrange(DOWN, buff=0.7, aligned_edge=LEFT).shift(UP * 1.6)
        arc = CurvedArrow(TT3[1].get_left() + LEFT * 0.15, TT3[0].get_left() + LEFT * 0.15, angle=-TAU / 4, color=GREEN, stroke_width=5)
        mk = T("bad mark: the trace of turn 2", 28, GREEN).next_to(TT3[0], UP, buff=0.25).align_to(TT3[0], LEFT)
        self.go(s, 0, FadeIn(TT3), rt=0.5)
        self.wait(0.6); self.play(Create(arc), FadeIn(mk), run_time=0.9)
        kinds = T("a rephrase, a complaint, a request for a person: the earlier turn", 28, INK).next_to(TT3, DOWN, buff=0.55)
        self.wait(2.0); self.play(FadeIn(kinds), run_time=0.5)
        jac = VGroup(T("5 shared words", 30, GOLD), T("/", 30, DIM), T("9 distinct words", 30, INK), T("=", 30, DIM), T("0.56", 34, GREEN),
                     T("over the 0.4 line: a rephrase", 30, GREEN)).arrange(RIGHT, buff=0.25).to_edge(DOWN, buff=0.8)
        self.go(s, 1, LaggedStart(*[FadeIn(j) for j in jac], lag_ratio=0.3), rt=2.0)
        self.close(s)

        # 8 · Two rules
        s = "guard"; self.title(8, "Two rules")
        a1 = T("Never trust one signal alone.", 32, GREEN)
        a2 = T("A user can copy a wrong answer, to paste it into a complaint.", 28, RED)
        b1 = T("Word overlap is crude.", 32, GREEN)
        b2 = T("At scale, a small model labels each message.", 28, GOLD)
        g = VGroup(VGroup(a1, a2).arrange(DOWN, buff=0.25), VGroup(b1, b2).arrange(DOWN, buff=0.25)).arrange(DOWN, buff=0.9)
        self.go(s, 0, FadeIn(a1), rt=0.6)
        self.wait(2.2); self.play(FadeIn(a2), run_time=0.5)
        self.go(s, 1, FadeIn(b1), rt=0.6)
        self.wait(2.6); self.play(FadeIn(b2), run_time=0.5)
        self.close(s)

        # 9 · The moral
        s = "moral"; self.title(9, "The moral")
        q = T("Is the bot good?", 36, INK).shift(UP * 2.2)
        a = T("The thumbs alone cannot tell you.", 32, GOLD).next_to(q, DOWN, buff=0.6)
        b = T("Quiet signals, charged to the right trace, show which answers to read.", 30, GREEN).next_to(a, DOWN, buff=0.45)
        n = T("Next: why feedback misleads", 28, GOLD).to_edge(DOWN, buff=0.8)
        self.go(s, 0, Write(q), rt=0.8)
        self.wait(1.6); self.play(FadeIn(a), run_time=0.5)
        self.go(s, 1, FadeIn(b), rt=0.6)
        self.go(s, 2, FadeIn(n), rt=0.5)
        self.close(s)
