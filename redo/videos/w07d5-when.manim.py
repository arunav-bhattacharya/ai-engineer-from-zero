"""3Blue1Brown-style twin of "When code is not enough: the LLM judge" (w07d5-when), Manim CE with LaTeX.
Each scene waits for its narration lines by their start times in the timeline, and is padded to its exact length.
render: TIMELINE=.../w07d5-when.timeline.json manim -r 2560,1440 --fps 30 w07d5-when.manim.py WhenJudge"""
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


class WhenJudge(Scene):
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

    def arrow(self, a, b, color=DIM):
        return Arrow(a.get_right(), b.get_left(), buff=0.2, stroke_width=3, color=color, max_tip_length_to_length_ratio=0.12)

    def chunks(self, n, color=GOLD):
        g = VGroup(*[VGroup(RoundedRectangle(corner_radius=0.08, width=0.9, height=0.6, stroke_color=color, stroke_width=2.5, fill_color=color, fill_opacity=0.12),
                            T(str(i + 1), 26, color)) for i in range(n)]).arrange(RIGHT, buff=0.18)
        for c in g:
            c[1].move_to(c[0])
        return g

    def construct(self):
        # 1 · The question
        s = "ask"; self.title(1, "The question")
        ans = says("AutoPay runs the business day before.").shift(UP * 1.7)
        self.go(s, 0, FadeIn(ans, shift=UP * 0.2))
        doc = T("the doc says: “Friday”", 32, GOLD).next_to(ans, DOWN, buff=0.55)
        self.play(FadeIn(doc), run_time=0.6)
        rx = T("<tt>re.search('Friday', answer)</tt>    → no match → FAIL", 30, RED).next_to(doc, DOWN, buff=0.5)
        self.go(s, 1, FadeIn(rx, shift=UP * 0.15))
        right = VGroup(mark(True), T("but the answer is right", 32, GREEN)).arrange(RIGHT, buff=0.2).next_to(rx, DOWN, buff=0.45)
        self.go(s, 2, FadeIn(right))
        self.play(FadeIn(T("When is a rule too hard for code?", 38).to_edge(DOWN, buff=1.1)), run_time=0.6)
        self.go(s, 3, FadeIn(T("the answer: in about two minutes", 28, DIM).to_edge(DOWN, buff=0.45)))
        self.close(s)

        # 2 · More code
        s = "pain"; self.title(2, "More code")
        self.go(s, 0, FadeIn(T("Code checks: free, fast, the same every time", 34, GREEN).to_edge(UP, buff=1.2)))
        pats = VGroup(*[T(f"<tt>{p}</tt>", 28, GOLD) for p in ["'Friday'", "'the day before'", "'one business day before'", "'Thursday, in a holiday week'", "'the last business day before'"]]
                      ).arrange(DOWN, aligned_edge=LEFT, buff=0.18).shift(LEFT * 2.2 + DOWN * 0.2)
        self.go(s, 1, LaggedStart(*[FadeIn(p, shift=RIGHT * 0.2) for p in pats[:3]], lag_ratio=0.5), rt=1.6)
        self.go(s, 2, LaggedStart(*[FadeIn(p, shift=RIGHT * 0.2) for p in pats[3:]], lag_ratio=0.5), rt=1.2)
        miss = T("the next new phrase slips through", 32, RED).next_to(pats, RIGHT, buff=0.8)
        self.go(s, 3, FadeIn(miss), Indicate(pats, color=RED, scale_factor=1.02))
        self.go(s, 4, FadeIn(T("Wish: a reader that checks meaning.", 36, GREEN).to_edge(DOWN, buff=0.5)))
        self.close(s)

        # 3 · One judge for everything
        s = "break"; self.title(3, "One judge for everything")
        q = T("“Is this answer good?”", 38, VIOLET).to_edge(UP, buff=1.2)
        self.go(s, 0, Write(q))
        ans = says("The late fee is $30. It doubles after 60 days.").next_to(q, DOWN, buff=0.5)
        ok = T("PASS, with a nice paragraph", 32, RED).next_to(ans, DOWN, buff=0.35)
        self.go(s, 1, FadeIn(ans, shift=UP * 0.2))
        self.play(FadeIn(ok), FadeIn(mark(False).next_to(ans, RIGHT, buff=0.2)), run_time=0.6)
        rules = VGroup(*[T(r, 30, GOLD) for r in ["facts", "grounding", "the question", "the conditions", "the tone"]]).arrange(RIGHT, buff=0.55).next_to(ok, DOWN, buff=1.0)
        self.go(s, 2, FadeIn(T("“good” = five rules at once", 30, DIM).next_to(rules, UP, buff=0.2)), LaggedStart(*[FadeIn(r) for r in rules], lag_ratio=0.3), rt=1.6)
        self.go(s, 3, FadeIn(T("Fail: which rule broke?    Pass: which rules did it check?", 32, RED).to_edge(DOWN, buff=0.5)))
        self.close(s)

        # 4 · Maker and checker
        s = "analogy"; self.title(4, "Maker and checker")
        mk = VGroup(person(BLUE), T("maker", 28, BLUE)).arrange(DOWN, buff=0.15)
        pay = VGroup(RoundedRectangle(corner_radius=0.12, width=1.6, height=1.0, stroke_color=GOLD, stroke_width=3, fill_color=GOLD, fill_opacity=0.12), T("payment", 26, GOLD))
        pay[1].next_to(pay[0], DOWN, buff=0.15)
        ck = VGroup(person(GREEN), T("checker", 28, GREEN)).arrange(DOWN, buff=0.15)
        row = VGroup(mk, pay, ck).arrange(RIGHT, buff=1.6).shift(UP * 1.1)
        a1, a2 = self.arrow(mk, pay), self.arrow(pay, ck)
        self.go(s, 0, FadeIn(mk), FadeIn(pay), GrowArrow(a1), rt=1.0)
        self.play(FadeIn(ck), GrowArrow(a2), run_time=0.7)
        self.go(s, 1, FadeIn(T("one payment, against its rules", 30, DIM).next_to(row, DOWN, buff=0.4)))
        maps = VGroup(T("maker → the bot", 30, VIOLET), T("checker → the judge", 30, VIOLET), T("payment rules → the one rule", 30, VIOLET)).arrange(DOWN, aligned_edge=LEFT, buff=0.2).shift(DOWN * 1.7 + LEFT * 2.6)
        self.go(s, 2, LaggedStart(*[FadeIn(m, shift=RIGHT * 0.2) for m in maps], lag_ratio=0.6), rt=2.0)
        self.go(s, 3, FadeIn(T("audit: known cases, count the right calls", 30, GREEN).shift(DOWN * 1.7 + RIGHT * 3.0)))
        self.go(s, 4, FadeIn(T("Breaks on learning: a judge repeats its blind spot.", 32, RED).to_edge(DOWN, buff=0.45)))
        self.close(s)

        # 5 · Make a guess
        s = "predict"; self.title(5, "Make a guess")
        self.go(s, 0, FadeIn(T("One rule: every fact must be in the chunks", 34, GOLD).to_edge(UP, buff=1.2)))
        a1 = says("1: The late fee is $30 [1].").shift(UP * 0.7 + LEFT * 0.4)
        a2 = says("2: The late fee is $30 [1]. It doubles after 60 days.").next_to(a1, DOWN, buff=0.35).align_to(a1, LEFT)
        self.go(s, 1, FadeIn(a1), rt=0.6)
        self.play(FadeIn(a2), run_time=0.6)
        pg = T("Pause and guess: which one passes?", 32, DIM).next_to(a2, DOWN, buff=0.5)
        self.go(s, 2, FadeIn(pg))
        crit = T("critique: no chunk says that the fee doubles", 30, RED).move_to(pg)
        self.go(s, 3, FadeIn(mark(True).next_to(a1, RIGHT, buff=0.25)), FadeIn(mark(False).next_to(a2, RIGHT, buff=0.25)), ReplacementTransform(pg, crit))
        self.go(s, 4, FadeIn(T("one rule · one critique · one verdict", 34, GREEN).to_edge(DOWN, buff=0.5)))
        self.close(s)

        # 6 · Name it
        s = "name"; self.title(6, "Name it")
        hd = T("<b>LLM judge</b>: a second model call that grades one output against one rule", 32, GOLD).to_edge(UP, buff=1.2)
        self.go(s, 0, Write(hd))
        c1 = T("<b>Critique</b>: a short written reason, before the verdict", 30, VIOLET).next_to(hd, DOWN, buff=0.5)
        self.go(s, 1, FadeIn(c1))
        c2 = T("<b>Verdict</b>: pass or fail · never a scale from 1 to 5", 30, GREEN).next_to(c1, DOWN, buff=0.35)
        self.go(s, 2, FadeIn(c2))
        js = VGroup(T("judge 1 · grounding", 28, VIOLET), T("judge 2 · answered the question", 28, VIOLET), T("judge 3 · kept every condition", 28, VIOLET)).arrange(RIGHT, buff=0.6).to_edge(DOWN, buff=0.8)
        self.go(s, 3, LaggedStart(*[FadeIn(j, shift=UP * 0.1) for j in js], lag_ratio=0.4), rt=1.4)
        self.close(s)

        # 7 · Its limits
        s = "guard"; self.title(7, "Its limits")
        lim = VGroup(T("slower than code · costs money per run", 32, GOLD), T("code first · a judge for meaning only", 32, GREEN),
                     T("only what it needs: extra context hurts", 32, GOLD), T("a different, stronger model than the bot", 32, VIOLET)).arrange(DOWN, aligned_edge=LEFT, buff=0.3).shift(UP * 0.5)
        for k in range(4):
            self.go(s, k, FadeIn(lim[k], shift=RIGHT * 0.2))
        self.go(s, 4, FadeIn(T("Trust it only after you measure it against your labels.", 34, GREEN).to_edge(DOWN, buff=0.6)))
        self.close(s)

        # 8 · The moral
        s = "moral"; self.title(8, "The moral")
        self.go(s, 0, Write(T("When is a rule too hard for code?", 40).to_edge(UP, buff=1.2)))
        self.go(s, 1, FadeIn(T("When it needs a reader: “the business day before” can be Friday.", 32, VIOLET).shift(UP * 1.0)))
        steps = VGroup(T("1 · code checks", 32, GREEN), T("2 · LLM judge", 32, VIOLET), T("you check the judge", 32, GOLD)).arrange(RIGHT, buff=1.2).shift(DOWN * 0.3)
        ar = VGroup(self.arrow(steps[0], steps[1]), self.arrow(steps[1], steps[2]))
        self.go(s, 2, LaggedStart(FadeIn(steps[0]), GrowArrow(ar[0]), FadeIn(steps[1]), lag_ratio=0.5), rt=1.4)
        self.go(s, 3, GrowArrow(ar[1]), FadeIn(steps[2]), FadeIn(T("Code takes the rules. A judge takes the meaning.", 36, GOLD).to_edge(DOWN, buff=1.1)))
        self.go(s, 4, FadeIn(T("Next: measure the judge against your labels.", 28, DIM).to_edge(DOWN, buff=0.45)))
        self.close(s)
