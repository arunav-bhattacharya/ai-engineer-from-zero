"""3Blue1Brown-style twin of "The vibe check, and what it hides" (w07d1-vibe), Manim CE with LaTeX.
Each scene waits for its narration lines by their start times in the timeline, and is padded to its exact length.
render: TIMELINE=.../w07d1-vibe.timeline.json manim -r 2560,1440 --fps 30 w07d1-vibe.manim.py VibeCheck"""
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


def mark(ok, size=36):
    return Tex(r"$\checkmark$", font_size=size, color=GREEN) if ok else Tex(r"$\times$", font_size=size + 6, color=RED)


class VibeCheck(Scene):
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

    def travel(self, a, color=GOLD, rt=0.9):  # a dot along an arrow
        d = Dot(color=color, radius=0.1).move_to(a.get_start())
        self.add(d)
        self.play(MoveAlongPath(d, Line(a.get_start(), a.get_end())), run_time=rt)
        self.remove(d)

    def construct(self):
        # 1 · The question
        s = "ask"; self.title(1, "The question")
        you, bot, ship = node("You", BLUE), node("Bill-pay bot", GOLD, w=2.8), node("Shipped", GREEN)
        VGroup(you, bot, ship).arrange(RIGHT, buff=1.4).shift(DOWN * 0.6)
        a1, a2 = arrow(you, bot), arrow(bot, ship)
        pr = T("prompt: changed", 28, GOLD).next_to(bot, DOWN, buff=0.4)
        self.go(s, 0, FadeIn(you), FadeIn(bot), Write(pr))
        qs = VGroup(*[T(q, 30) for q in ["“When does AutoPay run?”", "“How much is the late fee?”", "“Can I pay with my other credit card?”"]]).arrange(DOWN, aligned_edge=LEFT, buff=0.22).to_edge(UP, buff=1.2)
        self.go(s, 1, GrowArrow(a1), *[FadeIn(q, shift=RIGHT * 0.2) for q in qs], rt=1.2)
        ok = VGroup(*[mark(True, 34).next_to(q, RIGHT, buff=0.3) for q in qs])
        self.play(FadeIn(ok), run_time=0.5)
        self.go(s, 2, GrowArrow(a2), FadeIn(ship))
        self.travel(a2, GREEN, 0.7)
        qm = T("Three good answers. What did you really test?", 40).to_edge(DOWN, buff=0.6)
        self.go(s, 3, Write(qm), Indicate(ok, color=GOLD))
        self.close(s)

        # 2 · What it hides
        s = "hides"; self.title(2, "What it hides")
        hd = T("The answers read well.", 40, GREEN).to_edge(UP, buff=1.2)
        self.go(s, 0, Write(hd))
        items = [(1, "You tried only your own questions: your assumptions.", GOLD), (2, "You remember two good answers, and forget the odd third.", GOLD),
                 (3, "Your earlier questions never ran again: nobody saw what broke.", RED), (4, "Next month: better or worse? No data.", RED)]
        lst = VGroup(*[T(t, 32, c) for _, t, c in items]).arrange(DOWN, aligned_edge=LEFT, buff=0.5).shift(DOWN * 0.4)
        for k, (ln, _, _) in enumerate(items):
            self.go(s, ln, FadeIn(lst[k], shift=UP * 0.15), rt=0.6)
        self.close(s)

        # 3 · The obvious fix
        s = "teammate"; self.title(3, "The obvious fix")
        p1, p2 = person(BLUE), person(VIOLET)
        VGroup(p1, p2).arrange(RIGHT, buff=6.0).shift(UP * 0.6)
        n1, n2 = T("you", 28).next_to(p1, DOWN), T("teammate", 28).next_to(p2, DOWN)
        self.go(s, 0, FadeIn(p1), FadeIn(n1), FadeIn(p2), FadeIn(n2))
        o2 = T("“It got worse.”", 36, RED).next_to(p2, UP, buff=0.4)
        q2 = T("3 other questions", 28, DIM).next_to(n2, DOWN, buff=0.25)
        self.go(s, 1, Write(o2), FadeIn(q2))
        o1 = T("“It got better.”", 36, GREEN).next_to(p1, UP, buff=0.4)
        q1 = T("3 questions", 28, DIM).next_to(n1, DOWN, buff=0.25)
        tally = T("2 people · 6 questions · 2 opinions · no data", 34, GOLD).move_to(DOWN * 1.9)
        self.go(s, 2, Write(o1), FadeIn(q1), Write(tally))
        deb = T("That is not a test. That is a debate.", 40).to_edge(DOWN, buff=0.55)
        self.go(s, 3, FadeIn(deb, shift=UP * 0.2))
        self.close(s)

        # 4 · A test payment
        s = "route"; self.title(4, "A test payment")
        acct, payee = node("Your account", VIOLET, w=2.8), node("Payee", GREEN)
        VGroup(acct, payee).arrange(RIGHT, buff=3.0).shift(UP * 1.6)
        r = arrow(acct, payee)
        self.go(s, 0, FadeIn(acct), FadeIn(payee), GrowArrow(r))
        one = T("one $10 payment: it works", 30, GOLD).next_to(r, DOWN, buff=0.3)
        self.go(s, 1, FadeIn(one))
        self.travel(r, GOLD, 0.9)
        rows = VGroup(*[VGroup(T(f"payment {i + 1}", 26, DIM), mark(i not in (2, 5), 28)).arrange(RIGHT, buff=0.4) for i in range(6)]).arrange(DOWN, buff=0.12)
        recon = VGroup(T("End-of-day reconciliation", 30, GREEN), rows).arrange(DOWN, buff=0.25).to_edge(RIGHT, buff=1.0).shift(DOWN * 1.2)
        self.go(s, 2, FadeIn(recon[0]), LaggedStart(*[FadeIn(x) for x in rows], lag_ratio=0.15), rt=1.4)
        m1 = T("one test payment → your 3 questions", 32, VIOLET).to_edge(LEFT, buff=0.8).shift(DOWN * 0.8)
        self.go(s, 3, FadeIn(m1, shift=RIGHT * 0.2))
        m2 = T("the day of payments → the test set", 32, VIOLET).next_to(m1, DOWN, buff=0.35).align_to(m1, LEFT)
        m3 = T("the exceptions → failures to read", 32, VIOLET).next_to(m2, DOWN, buff=0.35).align_to(m1, LEFT)
        self.go(s, 4, FadeIn(m2, shift=RIGHT * 0.2), FadeIn(m3, shift=RIGHT * 0.2), Indicate(VGroup(rows[2], rows[5]), color=RED))
        br = T("A row has one right value. A bot has many right answers.", 32, RED).to_edge(DOWN, buff=0.45)
        self.go(s, 5, Write(br))
        self.close(s)

        # 5 · Make a guess
        s = "trials"; self.title(5, "Make a guess")
        hd = T("One more thing a vibe check hides", 38, GOLD).to_edge(UP, buff=1.2)
        self.go(s, 0, Write(hd))
        q = T("“Can I cancel a payment that says Processing?”", 34).next_to(hd, DOWN, buff=0.6)
        ans = [("No. It cannot be changed.", True), ("No, Processing cannot change.", True), ("Yes. Cancel it in Activity.", False), ("No. It cannot be changed.", True)]
        rows = VGroup(*[VGroup(T(f"trial {i + 1}", 28, DIM), T(a, 30, INK if ok else RED), mark(ok, 30)).arrange(RIGHT, buff=0.4) for i, (a, ok) in enumerate(ans)]).arrange(DOWN, aligned_edge=LEFT, buff=0.25).next_to(q, DOWN, buff=0.5)
        self.go(s, 1, FadeIn(q), FadeIn(rows[0], shift=UP * 0.15))
        guess = T("?", 96, GOLD).next_to(rows[0], DOWN, buff=0.3)
        self.go(s, 2, Write(guess))
        self.go(s, 3, FadeOut(guess), LaggedStart(*[FadeIn(r, shift=UP * 0.15) for r in rows[1:]], lag_ratio=0.5), rt=1.8)
        self.play(Indicate(rows[2], color=RED), run_time=0.6)
        mor = T("One good answer proved very little.", 36).to_edge(DOWN, buff=0.55)
        self.go(s, 4, Write(mor))
        self.close(s)

        # 6 · Name it
        s = "name"; self.title(6, "Name it")
        vc = T("Vibe check", 64, GOLD).shift(UP * 1.6 + LEFT * 3)
        vd = T("a check by feel", 30, DIM).next_to(vc, DOWN, buff=0.25)
        self.go(s, 0, Write(vc), FadeIn(vd))
        anti = T("OpenAI: vibe-based evals are an anti-pattern", 30, RED).move_to(DOWN * 2.4)
        self.go(s, 1, FadeIn(anti), vc.animate.set_color(RED))
        ev = T("Eval", 64, GREEN).shift(UP * 1.6 + RIGHT * 3.5)
        self.go(s, 2, Write(ev))
        parts = VGroup(T("fixed questions", 32), T("a score for each answer", 32), T("a pass rate you can track", 32)).arrange(DOWN, aligned_edge=LEFT, buff=0.3).next_to(ev, DOWN, buff=0.5)
        self.go(s, 3, LaggedStart(*[FadeIn(p, shift=UP * 0.15) for p in parts], lag_ratio=0.4), rt=1.4)
        self.close(s)

        # 7 · Where an eval fools you
        s = "guard"; self.title(7, "Where an eval fools you")
        hd = T("An eval can fool you too: four ways", 42).to_edge(UP, buff=1.2)
        self.go(s, 0, Write(hd))
        items = ["Impressions, or evals only after launch", "Generic scores that say nothing about your task", "Test data that does not look like real traffic", "Automated scores never checked against a person"]
        lst = VGroup(*[T(f"{i + 1}.    {t}", 34, RED if i % 2 else GOLD) for i, t in enumerate(items)]).arrange(DOWN, aligned_edge=LEFT, buff=0.5).shift(DOWN * 0.4)
        for k in range(4):
            self.go(s, 1 + k, FadeIn(lst[k], shift=UP * 0.15), rt=0.6)
        self.close(s)

        # 8 · The moral
        s = "moral"; self.title(8, "The moral")
        q = T("Three good answers. What did you really test?", 42).to_edge(UP, buff=1.2)
        self.go(s, 0, Write(q))
        m1 = T("Only those three answers, once.", 38, RED).shift(UP * 0.8)
        self.go(s, 1, FadeIn(m1, shift=UP * 0.2))
        m2 = T("Customers ask other questions, more than once.", 36, GOLD).next_to(m1, DOWN, buff=0.45)
        self.go(s, 2, FadeIn(m2, shift=UP * 0.2))
        m3 = T("Fixed questions · every change · read the failures", 38, GREEN).next_to(m2, DOWN, buff=0.7)
        self.go(s, 3, Write(m3), rt=1.2)
        nx = T("Next: several trials", 30, DIM).to_edge(DOWN, buff=0.5)
        self.go(s, 4, FadeIn(nx))
        self.close(s)
        self.until(TL["duration"])
