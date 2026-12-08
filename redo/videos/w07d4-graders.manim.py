"""3Blue1Brown-style twin of "Start with code: graders and what code can check" (w07d4-graders), Manim CE with LaTeX.
Each scene waits for its narration lines by their start times in the timeline, and is padded to its exact length.
render: TIMELINE=.../w07d4-graders.timeline.json manim -r 2560,1440 --fps 30 w07d4-graders.manim.py StartWithCode"""
import json, os
from manim import *

TL = json.load(open(os.environ["TIMELINE"]))
SC = {s["id"]: s for s in TL["scenes"]}
BG, INK, DIM = "#0f1013", "#ece6da", "#6b6f7a"
BLUE, GREEN, RED, GOLD, VIOLET = "#58c4dd", "#83c167", "#fc6255", "#f0c674", "#b294f0"
config.background_color = BG

# Scripts write plain text with a little markup; tex() turns it into LaTeX, so "$10" stays a price, not math.
TEX_ESC = {"\\": r"\textbackslash{}", "&": r"\&", "%": r"\%", "$": r"\$", "#": r"\#", "_": r"\_",
           "{": r"\{", "}": r"\}", "~": r"\textasciitilde{}", "^": r"\textasciicircum{}"}
TEX_SUB = [("<b>", r"\textbf{"), ("</b>", "}"), ("<i>", r"\emph{"), ("</i>", "}"), ("<tt>", r"\texttt{"), ("</tt>", "}"),
           ("“", "``"), ("”", "''"), ("’", "'"), ("→", r"$\rightarrow$"), ("←", r"$\leftarrow$"), ("⇒", r"$\Rightarrow$"),
           ("≠", r"$\neq$"), ("≤", r"$\leq$"), ("|", r"$|$"), ("    ", r"\quad "), (">", r"$>$")]


def tex(s):
    s = "".join(TEX_ESC.get(c, c) for c in s)
    for a, b in TEX_SUB:
        s = s.replace(a, b)
    return s


def T(s, size=36, color=INK):
    return Tex(tex(s), font_size=size, color=color)


def person(color, r=0.3):
    return VGroup(Circle(r, color=color, fill_opacity=0.3), RoundedRectangle(corner_radius=0.2, width=r * 2.8, height=r * 2.6, color=color, fill_opacity=0.15)).arrange(DOWN, buff=0.08)


def mark(ok, size=36):
    return Tex(r"$\checkmark$", font_size=size, color=GREEN) if ok else Tex(r"$\times$", font_size=size + 6, color=RED)


def says(text, color=BLUE, size=30, w=None):
    """A bot answer: the text in a rounded box with the bot's colour."""
    t = T(text, size, color)
    box = RoundedRectangle(corner_radius=0.16, width=(w or t.width + 0.6), height=t.height + 0.45, stroke_color=color, stroke_width=2.5, fill_color=color, fill_opacity=0.08)
    return VGroup(box, t.move_to(box))


def card(label, color=BLUE):
    """A test account: a small payment card with its name under it."""
    c = RoundedRectangle(corner_radius=0.14, width=1.7, height=1.05, stroke_color=color, stroke_width=3, fill_color=color, fill_opacity=0.12)
    chip = RoundedRectangle(corner_radius=0.04, width=0.32, height=0.24, stroke_color=GOLD, stroke_width=2, fill_color=GOLD, fill_opacity=0.4).move_to(c.get_corner(UL) + RIGHT * 0.35 + DOWN * 0.32)
    return VGroup(c, chip, T(label, 26, color).next_to(c, DOWN, buff=0.2))


class StartWithCode(Scene):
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

    def chunks(self, n, color=GOLD):
        g = VGroup(*[VGroup(RoundedRectangle(corner_radius=0.08, width=0.9, height=0.6, stroke_color=color, stroke_width=2.5, fill_color=color, fill_opacity=0.12),
                            T(str(i + 1), 26, color)) for i in range(n)]).arrange(RIGHT, buff=0.18)
        for c in g:
            c[1].move_to(c[0])
        return g

    def construct(self):
        # 1 · The question
        s = "ask"; self.title(1, "The question")
        ans = says("The late fee is $30 [5].").shift(UP * 1.6)
        self.go(s, 0, FadeIn(ans, shift=UP * 0.2))
        ch = self.chunks(4).next_to(ans, DOWN, buff=0.7)
        lab = T("chunks sent by search", 26, DIM).next_to(ch, DOWN, buff=0.2)
        ghost = DashedVMobject(RoundedRectangle(corner_radius=0.08, width=0.9, height=0.6, stroke_color=RED, stroke_width=2.5)).next_to(ch, RIGHT, buff=0.18)
        q5 = T("5?", 26, RED).move_to(ghost)
        self.play(LaggedStart(*[FadeIn(c) for c in ch], lag_ratio=0.2), FadeIn(lab), run_time=1.0)
        self.play(Create(ghost), FadeIn(q5), run_time=0.6)
        opts = VGroup(T("a person?", 32, GOLD), T("another model?", 32, VIOLET), T("something cheaper?", 32, GREEN)).arrange(RIGHT, buff=1.0).shift(DOWN * 1.2)
        self.go(s, 1, LaggedStart(*[FadeIn(o, shift=UP * 0.15) for o in opts], lag_ratio=0.5), rt=1.4)
        self.go(s, 2, FadeIn(T("Which failures need judgment, and which need only a rule?", 36).to_edge(DOWN, buff=1.1)))
        self.go(s, 3, FadeIn(T("the answer: in about two minutes", 28, DIM).to_edge(DOWN, buff=0.45)))
        self.close(s)

        # 2 · The obvious grader
        s = "pain"; self.title(2, "The obvious grader")
        hd = T("Ask a second model to grade every answer", 38).to_edge(UP, buff=1.2)
        self.go(s, 0, Write(hd))
        self.go(s, 1, FadeIn(T("it reads like a person", 30, VIOLET).next_to(hd, DOWN, buff=0.6)))
        costs = VGroup(T("every grade: one model call", 32, GOLD), T("the same answer: 4, then 3, then 4", 32, RED)).arrange(DOWN, buff=0.35).shift(DOWN * 0.2)
        self.go(s, 2, FadeIn(costs[0]))
        self.play(FadeIn(costs[1]), run_time=0.6)
        self.go(s, 3, FadeIn(T("+ check the grader against humans", 32, GOLD).next_to(costs, DOWN, buff=0.4)))
        self.go(s, 4, FadeIn(T("Wish: free, fast, and the same every time.", 36, GREEN).to_edge(DOWN, buff=0.5)))
        self.close(s)

        # 3 · Ask the model
        s = "break"; self.title(3, "Ask the model")
        q = T("“Is this answer well cited?”", 36, INK).to_edge(UP, buff=1.3)
        ans = says("The late fee is $30 [5].").next_to(q, DOWN, buff=0.5)
        self.go(s, 0, FadeIn(q), FadeIn(ans))
        rep = says("Yes, the answer cites its source. Looks good.", VIOLET).next_to(ans, DOWN, buff=0.5)
        self.go(s, 1, FadeIn(rep, shift=UP * 0.2))
        ch = self.chunks(4).next_to(rep, DOWN, buff=0.6)
        self.go(s, 2, LaggedStart(*[FadeIn(c) for c in ch], lag_ratio=0.2), FadeIn(mark(False).next_to(rep, RIGHT, buff=0.2)), rt=1.0)
        self.play(FadeIn(T("block 5 does not exist", 30, RED).next_to(ch, RIGHT, buff=0.4)), run_time=0.5)
        self.go(s, 3, FadeIn(T("A model reads the words. It never counted the chunks.", 34, RED).to_edge(DOWN, buff=0.45)))
        self.close(s)

        # 4 · Constraints
        s = "analogy"; self.title(4, "Constraints")
        c = VGroup(T("<tt>amount NOT NULL</tt>", 34, GOLD), T("<tt>CHECK (amount > 0)</tt>", 34, GOLD)).arrange(DOWN, buff=0.25).to_edge(UP, buff=1.3)
        self.go(s, 0, FadeIn(c))
        self.go(s, 1, FadeIn(T("Does the payment make business sense? It cannot tell.", 30, DIM).next_to(c, DOWN, buff=0.5)))
        rows = VGroup(*[T(t, 28, col) for t, col in [("amount: 120    ok", GREEN), ("amount: NULL    blocked", RED), ("amount: -5    blocked", RED)]]).arrange(DOWN, aligned_edge=LEFT, buff=0.18).shift(DOWN * 0.4 + LEFT * 3.2)
        self.go(s, 2, LaggedStart(*[FadeIn(r) for r in rows], lag_ratio=0.4), rt=1.2)
        maps = VGroup(T("constraint → code check", 30, VIOLET), T("row → answer", 30, VIOLET), T("business review → judge or person", 30, VIOLET)).arrange(DOWN, aligned_edge=LEFT, buff=0.22).shift(DOWN * 0.4 + RIGHT * 2.6)
        self.go(s, 3, LaggedStart(*[FadeIn(m, shift=RIGHT * 0.2) for m in maps], lag_ratio=0.6), rt=2.0)
        self.go(s, 4, FadeIn(T("Breaks on timing: a constraint stops the write; a check scores afterwards.", 30, RED).to_edge(DOWN, buff=0.45)))
        self.close(s)

        # 5 · Make a guess
        s = "predict"; self.title(5, "Make a guess")
        code = VGroup(T(r"<tt>nums = re.findall(r'\[(\d+)\]', answer)</tt>", 28, GOLD),
                      T("<tt>ok = nums and all(1 ≤ n ≤ len(chunks))</tt>", 28, GOLD)).arrange(DOWN, aligned_edge=LEFT, buff=0.2).to_edge(UP, buff=1.3)
        self.go(s, 0, FadeIn(code), rt=1.0)
        self.go(s, 1, FadeIn(T("no model · no prompt", 30, GREEN).next_to(code, DOWN, buff=0.4)))
        ch = self.chunks(2).shift(LEFT * 3 + DOWN * 0.8)
        ans = says("The late fee is $30 [3].").shift(RIGHT * 2 + DOWN * 0.8)
        pf = T("Pass or fail?", 32, DIM).next_to(ans, DOWN, buff=0.35)
        self.go(s, 2, FadeIn(ch), FadeIn(ans), rt=0.8)
        self.play(FadeIn(pf), run_time=0.4)
        verdict = T("FAIL: cites block(s) [3] that do not exist", 32, RED).move_to(pf)
        self.go(s, 3, ReplacementTransform(pf, verdict), FadeIn(mark(False).next_to(ans, RIGHT, buff=0.2)))
        self.go(s, 4, FadeIn(T("100 runs → the same verdict 100 times", 34, GREEN).to_edge(DOWN, buff=0.5)))
        self.close(s)

        # 6 · Name it
        s = "name"; self.title(6, "Name it")
        hd = T("<b>Grader</b>: anything that scores an output", 36, GOLD).to_edge(UP, buff=1.2)
        self.go(s, 0, Write(hd))
        kinds = VGroup(T("code: fast and objective", 30, GREEN), T("model: nuance, but it varies", 30, VIOLET), T("human: the gold standard, and slow", 30, GOLD)).arrange(DOWN, aligned_edge=LEFT, buff=0.2).next_to(hd, DOWN, buff=0.45)
        self.go(s, 1, LaggedStart(*[FadeIn(k) for k in kinds], lag_ratio=0.5), rt=1.4)
        self.go(s, 2, FadeIn(T("<b>Code check</b>: one small function, one rule", 34, GREEN).next_to(kinds, DOWN, buff=0.45)))
        rules = VGroup(*[T(t, 26, RED if "not" in t else INK) for t in ["format", "citations", "right source", "must include", "must not include", "refusals"]]).arrange(RIGHT, buff=0.4).to_edge(DOWN, buff=0.6)
        self.go(s, 3, LaggedStart(*[FadeIn(r, shift=UP * 0.1) for r in rules], lag_ratio=0.25), rt=1.6)
        self.close(s)

        # 7 · Its limits
        s = "guard"; self.title(7, "Its limits")
        self.go(s, 0, FadeIn(T("Code breaks on words that you did not expect", 34).to_edge(UP, buff=1.2)))
        a = VGroup(T("check wants: “2 days”", 30, GOLD), T("bot says: “two days”", 30, BLUE)).arrange(RIGHT, buff=0.8).shift(UP * 1.0)
        self.go(s, 1, FadeIn(a))
        self.play(FadeIn(T("a right answer fails", 30, RED).next_to(a, DOWN, buff=0.25)), run_time=0.5)
        self.go(s, 2, FadeIn(T("“the business day before” = “Friday”?  No regex knows the calendar.", 30, DIM).shift(DOWN * 0.4)))
        self.go(s, 3, FadeIn(T("<tt>test_checks.py</tt>: good · bad · tricky", 30, GREEN).shift(DOWN * 1.3)))
        self.go(s, 4, FadeIn(T("Code first, judge second, a human at the root of both.", 34, GREEN).to_edge(DOWN, buff=0.45)))
        self.close(s)

        # 8 · The moral
        s = "moral"; self.title(8, "The moral")
        self.go(s, 0, Write(T("Which failures need only a rule?", 40).to_edge(UP, buff=1.2)))
        f = VGroup(T("a citation past the last chunk", 32, RED), T("a missing fact", 32, RED), T("a card number in the reply", 32, RED)).arrange(DOWN, buff=0.25).shift(UP * 0.4)
        self.go(s, 1, LaggedStart(*[FadeIn(x, shift=RIGHT * 0.2) for x in f], lag_ratio=0.5), rt=1.4)
        self.go(s, 2, FadeIn(T("a few lines of code: free · fast · the same every time", 30, GREEN).next_to(f, DOWN, buff=0.45)))
        self.go(s, 3, FadeIn(T("Let code take the rules. Save judges for judgment.", 38, GOLD).to_edge(DOWN, buff=1.1)))
        self.go(s, 4, FadeIn(T("Next: one check becomes one tested function.", 28, DIM).to_edge(DOWN, buff=0.45)))
        self.close(s)
