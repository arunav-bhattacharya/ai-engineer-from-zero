"""3Blue1Brown-style twin of "The parts of an eval" (w01d6-parts), Manim CE with LaTeX.
Each scene waits for its narration lines by their start times in the timeline, and is padded to its exact length.
render: TIMELINE=.../w01d6-parts.timeline.json manim -r 2560,1440 --fps 30 w01d6-parts.manim.py Parts"""
import json, os
from manim import *

TL = json.load(open(os.environ["TIMELINE"]))
SC = {s["id"]: s for s in TL["scenes"]}
BG, INK, DIM = "#0f1013", "#ece6da", "#6b6f7a"
BLUE, GREEN, RED, GOLD, VIOLET = "#58c4dd", "#83c167", "#fc6255", "#f0c674", "#b294f0"
config.background_color = BG

# Scripts write plain text with a little markup; tex() turns it into LaTeX, so "$5,000" stays a price, not math.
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


def varrow(a, b, color=INK, buff=0.12):  # top to bottom, or bottom to top
    down = a.get_y() > b.get_y()
    return Arrow(a.get_bottom() if down else a.get_top(), b.get_top() if down else b.get_bottom(), buff=buff, stroke_width=4, color=color,
                 max_tip_length_to_length_ratio=0.15)


def person(color, r=0.3):
    return VGroup(Circle(r, color=color, fill_opacity=0.3), RoundedRectangle(corner_radius=0.2, width=r * 2.8, height=r * 2.6, color=color, fill_opacity=0.15)).arrange(DOWN, buff=0.08)


class Parts(Scene):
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


    def rows(self, items, size=32, buff=0.28):
        return VGroup(*[T(t, size, c) for t, c in items]).arrange(DOWN, aligned_edge=LEFT, buff=buff)

    def verdict(self, ok, size=30):
        return T("pass" if ok else "fail", size, GREEN if ok else RED)

    def construct(self):
        # 1 · The question
        s = "ask"; self.title(1, "The question")
        you, bot = node("You", BLUE), node("A support bot", GOLD, w=3.0)
        VGroup(you, bot).arrange(RIGHT, buff=4.2).shift(DOWN * 0.4)
        a = arrow(you, bot)
        self.go(s, 0, FadeIn(you), FadeIn(bot), GrowArrow(a))
        ch = T("one line changed in the prompt · two questions · both look fine", 30, DIM).next_to(VGroup(you, bot), DOWN, buff=0.8)
        self.go(s, 1, Write(ch))
        self.travel(a, rt=0.6); self.travel(a, rt=0.6)
        q = T("Better now, or only different?", 42, GOLD).to_edge(UP, buff=1.3)
        self.go(s, 2, Write(q))
        k = T("How do you know?", 36, VIOLET).next_to(q, DOWN, buff=0.4)
        self.go(s, 3, FadeIn(k, shift=UP * 0.2))
        self.close(s)

        # 2 · A test you know
        s = "why"; self.title(2, "A test you know")
        code = T("<tt>assertEquals(expected, reply)</tt>", 36, INK).to_edge(UP, buff=1.3)
        self.go(s, 0, Write(code))
        q = T("“What is the late fee?”  ×2", 34, BLUE).next_to(code, DOWN, buff=0.6)
        self.go(s, 1, FadeIn(q))
        r1 = T("run 1: “The late fee is $25.”", 32, INK)
        r2 = T("run 2: “You will pay $25 if you are late.”", 32, INK)
        rr = VGroup(r1, r2).arrange(DOWN, aligned_edge=LEFT, buff=0.4).shift(LEFT * 0.8 + DOWN * 0.4)
        self.go(s, 2, FadeIn(r1, shift=RIGHT * 0.2))
        self.play(FadeIn(r2, shift=RIGHT * 0.2), run_time=0.6)
        v1, v2 = self.verdict(True).next_to(r1, RIGHT, buff=0.6), self.verdict(False).next_to(r2, RIGHT, buff=0.6)
        both = T("both are right", 30, GREEN).next_to(rr, DOWN, buff=0.45)
        self.go(s, 3, FadeIn(both), FadeIn(v1), FadeIn(v2), r2.animate.set_color(RED))
        wish = T("The wish: accept every right answer, and catch the wrong ones.", 32, GOLD).to_edge(DOWN, buff=0.6)
        self.go(s, 4, Write(wish))
        self.close(s)

        # 3 · Run it again?
        s = "again"; self.title(3, "Run it again?")
        idea = T("Run the question once more, and check that it passes?", 34, INK).to_edge(UP, buff=1.3)
        self.go(s, 0, Write(idea))
        runs = VGroup(*[T(f"run {i}", 30, DIM) for i in range(1, 6)]).arrange(RIGHT, buff=0.9).shift(UP * 0.4)
        self.go(s, 1, FadeIn(runs))
        temp = T("temperature 0, on a hosted model (example runs)", 30, VIOLET).next_to(runs, UP, buff=0.4)
        marks = VGroup(*[self.verdict(ok, 28).next_to(r, DOWN, buff=0.3) for r, ok in zip(runs, [True, True, False, True, True])])
        self.go(s, 2, FadeIn(temp), LaggedStart(*[FadeIn(m) for m in marks], lag_ratio=0.3), rt=1.6)
        little = self.rows([("one pass proves little", GOLD), ("one failure can be bad luck", GOLD)], 32).next_to(marks, DOWN, buff=0.6)
        self.go(s, 3, FadeIn(little[0]))
        self.play(FadeIn(little[1]), run_time=0.6)
        well = T("Well. One question and one run do not make a test.", 34, RED).to_edge(DOWN, buff=0.5)
        self.go(s, 4, Write(well))
        self.close(s)

        # 4 · A stack of essays
        s = "essay"; self.title(4, "A stack of essays")
        t = T("A teacher grades essays.", 36, INK).to_edge(UP, buff=1.2)
        self.go(s, 0, Write(t))
        no = T("one exact essay?", 32, RED).shift(LEFT * 3 + UP * 0.8)
        rub = T("a rubric: the key points", 32, GREEN).shift(RIGHT * 3 + UP * 0.8)
        self.go(s, 1, FadeIn(no))
        self.play(FadeIn(rub), no.animate.set_opacity(0.4), run_time=0.7)
        hd = T("Map it, part by part", 32, DIM).shift(DOWN * 0.2)
        self.go(s, 2, FadeIn(hd))
        pairs = [("the essay question", "the task"), ("one essay", "one trial"), ("the rubric", "the grader")]
        L = VGroup(*[T(a, 32) for a, _ in pairs]).arrange(DOWN, aligned_edge=LEFT, buff=0.35).shift(LEFT * 3 + DOWN * 1.4)
        R = VGroup(*[T(b, 32, GOLD) for _, b in pairs]).arrange(DOWN, aligned_edge=LEFT, buff=0.35).shift(RIGHT * 2.2 + DOWN * 1.4)
        x0, x1 = L.get_right()[0] + 0.3, R.get_left()[0] - 0.3
        for k, i in [(3, 0), (4, 1), (5, 2)]:
            R[i].set_y(L[i].get_y())
            ar = Arrow([x0, L[i].get_y(), 0], [x1, L[i].get_y(), 0], buff=0, stroke_width=4, color=VIOLET, max_tip_length_to_length_ratio=0.15)
            self.go(s, k, FadeIn(L[i]), GrowArrow(ar), FadeIn(R[i], shift=RIGHT * 0.2))
        brk = T("It breaks here: a model writes a new essay every time. Grade several.", 30, RED).to_edge(DOWN, buff=0.4)
        self.go(s, 6, FadeOut(no), FadeOut(rub), Write(brk))
        self.close(s)

        # 5 · Make a guess
        s = "predict"; self.title(5, "Make a guess")
        task, bot, grader = node("task", GOLD, w=2.0), node("your bot", BLUE, w=2.3), node("grader", GREEN, w=2.1)
        VGroup(task, bot, grader).arrange(RIGHT, buff=1.4).shift(UP * 1.4)
        a1, a2 = arrow(task, bot), arrow(bot, grader)
        self.go(s, 0, FadeIn(task), FadeIn(bot), FadeIn(grader), GrowArrow(a1), GrowArrow(a2))
        chk = T("three runs · check each reply for “25”", 30, DIM).next_to(VGroup(task, grader), DOWN, buff=0.5)
        self.go(s, 1, FadeIn(chk))
        g = T("Pause, and make a guess. Do all three pass?", 36, GOLD).shift(DOWN * 0.6)
        self.go(s, 2, Write(g))
        res = VGroup(T("trial 1: pass", 32, GREEN), T("trial 2: pass", 32, GREEN), T("trial 3: “35 dollars” → fail", 32, RED)).arrange(RIGHT, buff=0.7).shift(DOWN * 0.6)
        self.go(s, 3, FadeOut(g), LaggedStart(*[FadeIn(r, shift=UP * 0.2) for r in res], lag_ratio=0.5), rt=1.6)
        score = T("20 cases: 18 pass, up from 15", 40, GOLD).to_edge(DOWN, buff=0.7)
        self.go(s, 4, Write(score))
        self.close(s)

        # 6 · Name it
        s = "name"; self.title(6, "Name it")
        hd = T("Five words", 44, GOLD).to_edge(UP, buff=1.1)
        self.go(s, 0, Write(hd))
        words = [("task", "one input, with a clear idea of success"), ("trial", "one attempt at a task"), ("grader", "the logic that scores an output"),
                 ("transcript", "the full record of one trial"), ("outcome", "the real end state")]
        rows = VGroup(*[VGroup(T(f"<b>{w}</b>", 34, BLUE), T(d, 32)).arrange(RIGHT, buff=0.5) for w, d in words]).arrange(DOWN, aligned_edge=LEFT, buff=0.38).shift(DOWN * 0.4)
        for r in rows:
            r[1].align_to(rows[0][0].get_left() + RIGHT * 2.9, LEFT)
        for k in range(5):
            self.go(s, k + 1, FadeIn(rows[k], shift=RIGHT * 0.2))
        self.close(s)

        # 7 · Where it goes wrong
        s = "limits"; self.title(7, "Where it goes wrong")
        q = T("Where does an eval go wrong?", 38, GOLD).to_edge(UP, buff=1.2)
        self.go(s, 0, Write(q))
        claim = T("“Your payment is scheduled.”  a claim", 32, INK).shift(UP * 1.0)
        self.go(s, 1, FadeIn(claim))
        db = T("grade the outcome: check the database", 32, GREEN).next_to(claim, DOWN, buff=0.4)
        self.go(s, 2, Write(db))
        rag = T("a RAG bot: grade the retrieval and the answer separately", 32, VIOLET).next_to(db, DOWN, buff=0.4)
        self.go(s, 3, Write(rag))
        tips = self.rows([("20 to 50 tasks from real failures, plus a few odd ones", INK), ("in git, the same set on every run", INK)], 30).next_to(rag, DOWN, buff=0.6)
        self.go(s, 4, FadeIn(tips[0]))
        self.go(s, 5, FadeIn(tips[1]))
        self.close(s)

        # 8 · The moral
        s = "moral"; self.title(8, "The moral")
        q = T("Is the bot better?", 38, DIM).to_edge(UP, buff=1.2)
        self.go(s, 0, Write(q))
        ba = VGroup(T("before: 15 of 20", 36, GOLD), T("after: 18 of 20", 36, GREEN)).arrange(RIGHT, buff=1.4).next_to(q, DOWN, buff=0.6)
        self.go(s, 1, FadeIn(ba[0]))
        self.play(FadeIn(ba[1]), run_time=0.6)
        five = T("task · trial · grader · transcript · outcome", 40, BLUE).shift(DOWN * 0.4)
        self.go(s, 2, Write(five))
        once = T("Learn the five words once.", 34, GOLD).next_to(five, DOWN, buff=0.5)
        self.go(s, 3, FadeIn(once))
        nxt = T("Next: the cheapest grader, and how to count the trials", 30, DIM).to_edge(DOWN, buff=0.5)
        self.go(s, 4, FadeIn(nxt))
        self.close(s)
