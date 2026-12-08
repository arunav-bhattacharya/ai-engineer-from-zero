"""3Blue1Brown-style twin of "What a test case holds" (w07d3-case), Manim CE with LaTeX.
Each scene waits for its narration lines by their start times in the timeline, and is padded to its exact length.
render: TIMELINE=.../w07d3-case.timeline.json manim -r 2560,1440 --fps 30 w07d3-case.manim.py CaseFacts"""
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
           ("≠", r"$\neq$"), ("|", r"$|$"), ("    ", r"\quad ")]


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


class CaseFacts(Scene):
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
        bot = person(BLUE).shift(LEFT * 3.2 + DOWN * 0.4)
        doc = VGroup(RoundedRectangle(corner_radius=0.1, width=2.6, height=1.5, stroke_color=VIOLET, stroke_width=3, fill_color=VIOLET, fill_opacity=0.1),
                     T("late-fees.md", 26, VIOLET)).shift(RIGHT * 3.4 + DOWN * 0.4)
        doc[1].move_to(doc[0]).shift(UP * 0.35)
        fee = T("late fee: $30", 30, INK).move_to(doc[0]).shift(DOWN * 0.25)
        a25 = says("The late fee is $25.").next_to(bot, UP, buff=0.4).shift(RIGHT * 1.2)
        m25 = mark(False).next_to(a25, RIGHT, buff=0.2)
        self.go(s, 0, FadeIn(bot), FadeIn(doc), FadeIn(fee), FadeIn(a25, shift=UP * 0.2), rt=1.0)
        self.play(FadeIn(m25), run_time=0.4)
        a30 = says("The late fee is $30.").move_to(a25)
        m30 = mark(True).next_to(a30, RIGHT, buff=0.2)
        self.go(s, 1, ReplacementTransform(a25, a30), ReplacementTransform(m25, m30))
        q = T("How do you make sure it never says $25 again?", 40).to_edge(DOWN, buff=1.3)
        self.go(s, 2, Write(q), rt=1.2)
        self.go(s, 3, FadeIn(T("the answer: in about two minutes", 28, DIM).to_edge(DOWN, buff=0.5)))
        self.close(s)

        # 2 · The obvious test
        s = "pain"; self.title(2, "The obvious test")
        hd = T("unit tests: a bug becomes a test, and the test runs on every change", 32, DIM).to_edge(UP, buff=1.2)
        self.go(s, 0, FadeIn(hd))
        code = T('<tt>assertEquals("A $30 late fee applies.", answer)</tt>', 30, GOLD).next_to(hd, DOWN, buff=0.7)
        self.go(s, 1, Write(code), rt=1.2)
        ans = says("The late fee is $30.").next_to(code, DOWN, buff=0.8)
        ok = mark(True).next_to(ans, RIGHT, buff=0.2)
        self.go(s, 2, FadeIn(ans, shift=UP * 0.2), FadeIn(ok))
        red = T("FAIL: a right answer, a different wording", 36, RED).next_to(ans, DOWN, buff=0.6)
        self.go(s, 3, Write(red), Indicate(code, color=RED))
        wish = T("Wish: every right wording passes, and nothing else.", 34, GREEN).to_edge(DOWN, buff=0.5)
        self.go(s, 4, Write(wish), rt=1.2)
        self.close(s)

        # 3 · Loosen it
        s = "break"; self.title(3, "Loosen it")
        code = T('<tt>assert "fee" in answer</tt>', 34, GOLD).to_edge(UP, buff=1.4)
        self.go(s, 0, Write(code))
        ans = says("The fee is $25.").next_to(code, DOWN, buff=0.8)
        wrong = mark(False).next_to(ans, RIGHT, buff=0.2)
        green = T("PASS", 36, GREEN).next_to(ans, LEFT, buff=0.5)
        self.go(s, 1, FadeIn(ans, shift=UP * 0.2), FadeIn(wrong))
        self.play(FadeIn(green), run_time=0.5)
        self.go(s, 2, Indicate(green, color=RED), FadeIn(T("a wrong answer passes", 32, RED).next_to(ans, DOWN, buff=0.4)))
        axis = Line(LEFT * 5, RIGHT * 5, color=DIM, stroke_width=3).shift(DOWN * 2.2)
        lo = T("too strict: right answers fail", 28, GOLD).next_to(axis.get_start(), UP, buff=0.25).align_to(axis, LEFT)
        hi = T("too loose: wrong answers pass", 28, RED).next_to(axis.get_end(), UP, buff=0.25).align_to(axis, RIGHT)
        mid = T("?", 40, GREEN).next_to(axis, UP, buff=0.2)
        self.go(s, 3, Create(axis), FadeIn(lo), FadeIn(hi), rt=1.0)
        self.play(FadeIn(mid), run_time=0.5)
        self.close(s)

        # 4 · Test accounts
        s = "analogy"; self.title(4, "Test accounts")
        hd = T("Test accounts for a payments system", 38).to_edge(UP, buff=1.2)
        self.go(s, 0, Write(hd))
        cards = VGroup(card("AutoPay"), card("past due"), card("returned payment")).arrange(RIGHT, buff=0.6).shift(LEFT * 2.2 + UP * 0.4)
        self.go(s, 1, LaggedStart(*[FadeIn(c, shift=UP * 0.2) for c in cards], lag_ratio=0.5), rt=1.6)
        new = card("a new bug", GOLD).next_to(cards, RIGHT, buff=0.6)
        rel = T("every release runs against all of them", 28, DIM).next_to(VGroup(cards, new), DOWN, buff=0.4)
        self.go(s, 2, FadeIn(new, shift=LEFT * 0.3))
        self.play(FadeIn(rel), run_time=0.5)
        maps = VGroup(T("account → test case", 30, VIOLET), T("its details → the facts that must hold", 30, VIOLET), T("all accounts → the test set", 30, VIOLET)).arrange(DOWN, aligned_edge=LEFT, buff=0.22).next_to(rel, DOWN, buff=0.45)
        self.go(s, 3, FadeOut(rel), LaggedStart(*[FadeIn(m, shift=RIGHT * 0.2) for m in maps], lag_ratio=0.6), rt=2.2)
        brk = T("Breaks: the bot varies. Run each case more than once.", 32, RED).to_edge(DOWN, buff=0.4)
        self.go(s, 4, Write(brk), rt=1.2)
        self.close(s)

        # 5 · Make a guess
        s = "predict"; self.title(5, "Make a guess")
        case = VGroup(T('<tt>"question": "When does AutoPay run?"</tt>', 28, INK),
                      T('<tt>"must_include": ["2 days|two days"]</tt>', 28, GOLD)).arrange(DOWN, aligned_edge=LEFT, buff=0.2).to_edge(UP, buff=1.3)
        self.go(s, 0, FadeIn(case[0]), rt=0.8)
        bar = T("the bar: either one passes", 26, VIOLET).next_to(case, DOWN, buff=0.3)
        self.go(s, 1, Write(case[1]), rt=1.0)
        self.play(FadeIn(bar), run_time=0.5)
        a1 = says("AutoPay runs two days before your due date.").shift(DOWN * 0.6)
        q = T("Pass or fail?", 34, DIM).next_to(a1, RIGHT, buff=0.3)
        self.go(s, 2, FadeIn(a1, shift=UP * 0.2))
        self.play(FadeIn(q), run_time=0.4)
        a2 = says("AutoPay runs on your due date.").next_to(a1, DOWN, buff=0.45)
        self.go(s, 3, FadeOut(q), FadeIn(mark(True).next_to(a1, RIGHT, buff=0.2)), rt=0.5)
        self.until(self.line(s, 3) + 1.2)
        self.play(FadeIn(a2, shift=UP * 0.2), run_time=0.6)
        self.until(self.line(s, 3) + 2.6)
        self.play(FadeIn(mark(False).next_to(a2, RIGHT, buff=0.2)), run_time=0.4)
        self.go(s, 4, FadeIn(T("One fact list. Many right wordings pass.", 36, GREEN).to_edge(DOWN, buff=0.5)))
        self.close(s)

        # 6 · Name it
        s = "name"; self.title(6, "Name it")
        terms = [("Test case", "one input + what a good output must contain or avoid"),
                 ("Golden question", "common and must-work: if it fails, the release waits"),
                 ("JSON Lines", "one record per line, so every change shows in git")]
        rows = VGroup(*[VGroup(T(f"<b>{a}</b>", 36, GOLD), T(b, 28, INK)).arrange(DOWN, aligned_edge=LEFT, buff=0.12) for a, b in terms]).arrange(DOWN, aligned_edge=LEFT, buff=0.45).shift(UP * 0.6 + LEFT * 0.6)
        for i in range(3):
            self.go(s, i, FadeIn(rows[i], shift=RIGHT * 0.2))
        fn = T("<tt>testset.jsonl</tt>", 40, GREEN).to_edge(DOWN, buff=0.7)
        self.go(s, 3, Write(fn), Indicate(rows[2][0]))
        self.close(s)

        # 7 · One rule
        s = "guard"; self.title(7, "One rule")
        self.go(s, 0, FadeIn(T("One rule before you write a hundred", 36, DIM).to_edge(UP, buff=1.2)))
        rule = T("Copy each fact from the docs yourself.", 40, GREEN).shift(UP * 1.4)
        mdl = T("a model writes the answers → it agrees with itself, mistakes included", 28, RED).next_to(rule, DOWN, buff=0.4)
        self.go(s, 1, Write(rule), rt=1.0)
        self.play(FadeIn(mdl), run_time=0.6)
        d = T("doc: $5,000", 40, VIOLET).shift(LEFT * 2.4 + DOWN * 0.6)
        c = T("case: $5000", 40, GOLD).shift(RIGHT * 2.4 + DOWN * 0.6)
        ne = T("≠", 44, RED).move_to((d.get_center() + c.get_center()) / 2)
        self.go(s, 2, FadeIn(d), FadeIn(c), rt=0.6)
        self.play(FadeIn(ne), run_time=0.4)
        self.play(FadeIn(T("a right answer fails", 30, RED).next_to(VGroup(d, c), DOWN, buff=0.35)), run_time=0.5)
        self.go(s, 3, FadeIn(T("Fails on every run? Suspect the case first.", 36, GOLD).to_edge(DOWN, buff=0.5)))
        self.close(s)

        # 8 · The moral
        s = "moral"; self.title(8, "The moral")
        q = T("How do you make sure the $25 bug never returns?", 38).to_edge(UP, buff=1.2)
        self.go(s, 0, Write(q))
        eq = T("a case = the question + facts from the docs", 34, VIOLET).next_to(q, DOWN, buff=0.5)
        self.go(s, 1, FadeIn(eq))
        ans = VGroup(says("The late fee is $30.", size=28), says("You pay a $30 fee if you are late.", size=28), says("The late fee is $25.", size=28)).arrange(DOWN, buff=0.25).next_to(eq, DOWN, buff=0.45)
        mk = VGroup(mark(True).next_to(ans[0], RIGHT, buff=0.2), mark(True).next_to(ans[1], RIGHT, buff=0.2), mark(False).next_to(ans[2], RIGHT, buff=0.2))
        self.go(s, 2, LaggedStart(*[AnimationGroup(FadeIn(a), FadeIn(m)) for a, m in zip(ans, mk)], lag_ratio=0.5), rt=1.8)
        self.go(s, 3, FadeIn(T("Test the facts. Let the words vary.", 40, GREEN).to_edge(DOWN, buff=1.1)))
        self.go(s, 4, FadeIn(T("Next: code checks score every answer.", 28, DIM).to_edge(DOWN, buff=0.45)))
        self.close(s)
