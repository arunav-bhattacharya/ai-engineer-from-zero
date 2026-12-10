"""3Blue1Brown-style twin of "Fixing follow-ups with standalone questions" (w06d3-standalone), Manim CE with LaTeX.
Each scene waits for its narration lines by their start times in the timeline, and is padded to its exact length.
render: TIMELINE=.../w06d3-standalone.timeline.json manim -r 2560,1440 --fps 30 w06d3-standalone.manim.py StandaloneQuestion"""
import json, os
from manim import *

TL = json.load(open(os.environ["TIMELINE"]))
SC = {s["id"]: s for s in TL["scenes"]}
BG, INK, DIM = "#0f1013", "#ece6da", "#6b6f7a"
BLUE, GREEN, RED, GOLD, VIOLET = "#58c4dd", "#83c167", "#fc6255", "#f0c674", "#b294f0"
config.background_color = BG

# Scripts write plain text with a little markup; tex() turns it into LaTeX, so "$25" stays a price, not math.
TEX_ESC = {"\\": r"\textbackslash{}", "&": r"\&", "%": r"\%", "$": r"\$", "#": r"\#", "_": r"\_",
           "{": r"\{", "}": r"\}", "~": r"\textasciitilde{}", "^": r"\textasciicircum{}"}
TEX_SUB = [("<b>", r"\textbf{"), ("</b>", "}"), ("<i>", r"\emph{"), ("</i>", "}"), ("<tt>", r"\texttt{"), ("</tt>", "}"),
           ("“", "``"), ("”", "''"), ("’", "'"), ("→", r"$\rightarrow$"), ("←", r"$\leftarrow$"), ("⇒", r"$\Rightarrow$"), ("    ", r"\quad ")]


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


def arrow(a, b, color=INK, buff=0.12):
    return Arrow(a.get_right() if a.get_x() < b.get_x() else a.get_left(), b.get_left() if a.get_x() < b.get_x() else b.get_right(),
                 buff=buff, stroke_width=4, color=color, max_tip_length_to_length_ratio=0.12)


def person(color, r=0.3):
    return VGroup(Circle(r, color=color, fill_opacity=0.3), RoundedRectangle(corner_radius=0.2, width=r * 2.8, height=r * 2.6, color=color, fill_opacity=0.15)).arrange(DOWN, buff=0.08)


def bubble(text, color, size=30, w=None):
    t = T(text, size)
    box = RoundedRectangle(corner_radius=0.2, width=(w or t.width + 0.6), height=t.height + 0.4, stroke_color=color, stroke_width=3, fill_color=color, fill_opacity=0.15)
    return VGroup(box, t).arrange(ORIGIN)


class StandaloneQuestion(Scene):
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
        q1 = bubble("What time do I pay by for same-day posting?", GOLD).shift(LEFT * 1.6 + UP * 1.8)
        self.go(s, 0, FadeIn(q1, shift=UP * 0.2))
        a1 = bubble("Pay before the cutoff time.", GREEN).next_to(q1, DOWN, buff=0.3).align_to(q1, RIGHT).shift(RIGHT * 2.2)
        self.go(s, 1, FadeIn(a1, shift=UP * 0.2))
        q2 = bubble("And on weekends?", GOLD).next_to(a1, DOWN, buff=0.3).align_to(q1, LEFT)
        self.go(s, 2, FadeIn(q2, shift=UP * 0.2))
        a2 = bubble("A confident answer, from random weekend text.", RED).next_to(q2, DOWN, buff=0.3).align_to(a1, RIGHT)
        self.go(s, 3, FadeIn(a2, shift=UP * 0.2))
        qq = T(r"Why does a three-word follow-up break a good bot?", 38).to_edge(DOWN, buff=0.6)
        self.go(s, 4, Write(qq), Indicate(q2, color=GOLD))
        self.close(s)

        # 2 · The weak link
        s = "weak"; self.title(2, "The weak link")
        srch, docs = node("search", VIOLET, w=2.2), node("your chunks", BLUE, w=2.6)
        VGroup(srch, docs).arrange(RIGHT, buff=2.4).shift(DOWN * 0.4 + LEFT * 1.6)
        ar = arrow(srch, docs)
        only = T("search matches only the text that it gets", 34).to_edge(UP, buff=1.1)
        self.go(s, 0, FadeIn(srch), FadeIn(docs), GrowArrow(ar), Write(only))
        qs = VGroup(T("how much is it?", 30, GOLD), T("fees?", 30, GOLD), T("autopy", 30, GOLD)).arrange(DOWN, buff=0.3).to_edge(RIGHT, buff=0.9).shift(UP * 0.6)
        self.go(s, 1, LaggedStart(*[FadeIn(x, shift=LEFT * 0.2) for x in qs], lag_ratio=0.3), rt=1.2)
        fu = T("and on weekends?", 32, VIOLET).next_to(qs, DOWN, buff=0.6)
        self.go(s, 2, FadeIn(fu, shift=LEFT * 0.2))
        no = T("no subject: nothing to match", 30, RED).next_to(srch, DOWN, buff=0.4)
        self.go(s, 3, TransformFromCopy(fu, no), Indicate(srch, color=RED))
        rnd = T("random weekend text", 30, RED).next_to(docs, DOWN, buff=0.4)
        self.go(s, 4, FadeIn(rnd))
        self.close(s)

        # 3 · Train the users?
        s = "train"; self.title(3, "Train the users?")
        q = T(r"Ask customers to type full questions?", 40).to_edge(UP, buff=1.1)
        self.go(s, 0, Write(q))
        no = T("You cannot train users to write better questions.", 34, RED).shift(UP * 0.8)
        self.go(s, 1, FadeIn(no, shift=UP * 0.2))
        bnc = VGroup(T("“It bounced.”", 34, GOLD), MathTex(r"\neq", font_size=44, color=INK), T("the docs say: “returned”", 34, DIM)).arrange(RIGHT, buff=0.5).shift(DOWN * 0.4)
        self.go(s, 2, FadeIn(bnc, shift=UP * 0.2))
        fix = T(r"Fix the question in code, before you search.", 38, GREEN).to_edge(DOWN, buff=0.9)
        self.go(s, 3, Write(fix), rt=1.0)
        self.close(s)

        # 4 · A reference librarian
        s = "librarian"; self.title(4, "A reference librarian")
        you, lib = person(GOLD), person(GREEN)
        cat = VGroup(*[Rectangle(width=0.22, height=0.9, stroke_color=INK, stroke_width=1.5, fill_color=c, fill_opacity=0.5) for c in [BLUE, VIOLET, GOLD, GREEN, BLUE, RED]]).arrange(RIGHT, buff=0.04)
        row = VGroup(you, lib, cat).arrange(RIGHT, buff=2.6).shift(DOWN * 0.6)
        ny, nl, nc = T("you", 28, GOLD).next_to(you, DOWN, buff=0.2), T("librarian", 28, GREEN).next_to(lib, DOWN, buff=0.2), T("catalog", 28, BLUE).next_to(cat, DOWN, buff=0.2)
        self.go(s, 0, FadeIn(lib), FadeIn(nl), FadeIn(cat), FadeIn(nc))
        mum = T("“that thing about weekends you mentioned”", 30, GOLD).next_to(you, UP, buff=0.5).shift(RIGHT * 1.2)
        self.go(s, 1, FadeIn(you), FadeIn(ny), Write(mum))
        cw = T("payment posting, weekends and holidays", 30, GREEN).next_to(VGroup(lib, cat), UP, buff=1.4)
        a2 = Arrow(lib.get_right(), cat.get_left(), buff=0.2, color=INK, stroke_width=4)
        self.go(s, 2, Write(cw), GrowArrow(a2), rt=1.0)
        m1 = T("= the follow-up", 28, VIOLET).next_to(ny, DOWN, buff=0.25)
        m2 = T("= the rewrite step", 28, VIOLET).next_to(nl, DOWN, buff=0.25)
        m3 = T("= search", 28, VIOLET).next_to(nc, DOWN, buff=0.25)
        self.go(s, 3, LaggedStart(FadeIn(m1), FadeIn(m2), FadeIn(m3), lag_ratio=0.5), rt=1.6)
        brk = T("A librarian knows the subject. The model can guess wrong.", 32, RED).to_edge(DOWN, buff=0.45)
        self.go(s, 4, FadeIn(brk, shift=UP * 0.15))
        self.close(s)

        # 5 · Rewrite, then search
        s = "rewrite"; self.title(5, "Rewrite, then search")
        hist = VGroup(T("history: the last 6 messages", 28, DIM), T("new: “and on weekends?”", 28, VIOLET)).arrange(DOWN, aligned_edge=LEFT, buff=0.2)
        rw, srch = node("rewriter (LLM)", VIOLET, w=3.0), node("search", BLUE, w=2.0)
        VGroup(hist, rw, srch).arrange(RIGHT, buff=0.9).shift(UP * 0.3)
        b1, b2 = arrow(hist, rw), arrow(rw, srch)
        self.go(s, 0, FadeIn(rw, shift=UP * 0.2), FadeIn(srch))
        self.go(s, 1, FadeIn(hist), GrowArrow(b1))
        guess = T(r"What does “and on weekends?” become?", 38).to_edge(UP, buff=1.1)
        self.go(s, 2, Write(guess))
        sq = T("“Do payments made on weekends post the same day?”", 34, GREEN).move_to(guess)
        self.go(s, 3, ReplacementTransform(guess, sq), GrowArrow(b2), rt=1.0)
        hit = T("the chunks about cutoff times come back", 30, GREEN).next_to(srch, DOWN, buff=0.5).shift(LEFT * 1.4)
        self.go(s, 4, FadeIn(hit, shift=UP * 0.15), Indicate(srch, color=GREEN))
        self.close(s)

        # 6 · A standalone question
        s = "name"; self.title(6, "A standalone question")
        nm = T(r"<b>Standalone question</b>", 52, GOLD).shift(UP * 1.6)
        self.go(s, 0, Write(nm), rt=1.0)
        d1 = T("carries the missing context, so it makes sense with no history", 32).next_to(nm, DOWN, buff=0.6)
        self.go(s, 1, FadeIn(d1, shift=UP * 0.15))
        d2 = T("the cheapest rewrite, and the one chat bots need most", 32, VIOLET).next_to(d1, DOWN, buff=0.4)
        self.go(s, 2, FadeIn(d2, shift=UP * 0.15))
        d3 = T("no history: the code skips the model call", 32, GREEN).next_to(d2, DOWN, buff=0.4)
        self.go(s, 3, FadeIn(d3, shift=UP * 0.15))
        self.close(s)

        # 7 · When rewrites go wrong
        s = "guard"; self.title(7, "When rewrites go wrong")
        hd = T(r"Rewrites can go wrong too.", 40).to_edge(UP, buff=1.1)
        self.go(s, 0, Write(hd))
        two = VGroup(T("history: AutoPay  +  cutoff times", 30, DIM), T("⇒  a rewrite about the wrong topic", 30, RED)).arrange(DOWN, buff=0.25).shift(UP * 0.9)
        self.go(s, 1, FadeIn(two, shift=UP * 0.15))
        short = T("keep the history short", 32, GREEN).next_to(two, DOWN, buff=0.5)
        self.go(s, 2, FadeIn(short))
        log = VGroup(T("<b>raw</b>", 28, DIM), T("<b>rewrite</b>", 28, DIM), T("and on weekends?", 26), T("Do payments made on weekends post the same day?", 26)).arrange_in_grid(rows=2, cols=2, buff=(0.6, 0.2), col_alignments="ll")
        lbox = SurroundingRectangle(log, color=VIOLET, buff=0.25, corner_radius=0.12)
        VGroup(lbox, log).next_to(short, DOWN, buff=0.5)
        self.go(s, 3, Create(lbox), FadeIn(log))
        only = T("rewrite: search only · chat history: the words of the user", 28, VIOLET).to_edge(DOWN, buff=0.4)
        self.go(s, 4, FadeIn(only, shift=UP * 0.15))
        self.close(s)

        # 8 · The moral
        s = "moral"; self.title(8, "The moral")
        q = T(r"Why does a three-word follow-up break a good bot?", 38).to_edge(UP, buff=1.2)
        self.go(s, 0, Write(q))
        m1 = T(r"Search can only match the text that it receives.", 36, BLUE).shift(UP * 0.5)
        self.go(s, 1, FadeIn(m1, shift=UP * 0.2))
        m2 = T(r"So rewrite every follow-up into a standalone question.", 36, GOLD).next_to(m1, DOWN, buff=0.5)
        self.go(s, 2, Write(m2), rt=1.0)
        m3 = T(r"And log both versions.", 36, GREEN).next_to(m2, DOWN, buff=0.5)
        self.go(s, 3, FadeIn(m3, shift=UP * 0.2))
        nx = T(r"Next: several rewrites of one question", 30, DIM).to_edge(DOWN, buff=0.5)
        self.go(s, 4, FadeIn(nx))
        self.close(s)
        self.until(TL["duration"])
