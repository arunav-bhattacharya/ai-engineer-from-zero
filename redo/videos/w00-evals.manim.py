"""3Blue1Brown-style twin of "Evals: how you know it works" (w00-evals), Manim CE with LaTeX.
Each scene waits for its narration lines by their start times in the timeline, and is padded to its exact length.
render: TIMELINE=.../w00-evals.timeline.json manim -r 2560,1440 --fps 30 w00-evals.manim.py HowYouKnow"""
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
           ("“", "``"), ("”", "''"), ("’", "'"), ("→", r"$\rightarrow$"), ("·", r"$\cdot$"), ("≈", r"$\approx$"),
           ("✓", r"$\checkmark$"), ("✗", r"$\times$"), ("    ", r"\quad ")]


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


def mark(ok, size=34):
    return T("✓" if ok else "✗", size, GREEN if ok else RED)


class HowYouKnow(Scene):
    def until(self, t):
        dt = t - self.renderer.time
        if dt > 1e-3:
            self.wait(dt)

    def line(self, sid, k):
        return SC[sid]["lines"][k]["start"]

    def at(self, sid, k, f):  # a moment inside line k: f of the way to the next line (or the scene end)
        L = SC[sid]["lines"]; a = L[k]["start"]; b = L[k + 1]["start"] if k + 1 < len(L) else SC[sid]["end"]
        return a + (b - a) * f

    def go(self, sid, k, *anims, rt=0.8, t=None):
        self.until(self.line(sid, k) if t is None else t)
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
        v1 = node("prompt v1", DIM, w=2.4).shift(LEFT * 3.4 + UP * 1.2)
        v2 = node("prompt v2", GOLD, w=2.4).shift(RIGHT * 0.2 + UP * 1.2)
        fx = T("fixes one bad answer", 26, GOLD).next_to(v2, DOWN, buff=0.2)
        self.go(s, 0, FadeIn(v1), rt=0.4)
        self.play(GrowArrow(arrow(v1, v2, GOLD)), FadeIn(v2), FadeIn(fx), run_time=0.8)
        tries = VGroup(*[VGroup(T(f"question {i}", 30), mark(True)).arrange(RIGHT, buff=0.3) for i in (1, 2)]).arrange(DOWN, buff=0.25).shift(RIGHT * 4.6 + UP * 1.0)
        self.go(s, 1, LaggedStart(*[FadeIn(t, shift=LEFT * 0.1) for t in tries], lag_ratio=0.5), rt=1.0)
        q = T("Do you ship?", 44).to_edge(DOWN, buff=0.9)
        self.go(s, 2, Write(q), rt=0.8)
        self.close(s)

        # 2 · Ship by gut feel
        s = "gut"; self.title(2, "Ship by gut feel")
        loop = VGroup(node("change a prompt", GOLD, w=3.0, size=26), node("try two questions", GOLD, w=3.2, size=26), node("ship", GREEN, w=1.6, size=26)).arrange(RIGHT, buff=0.7).shift(UP * 1.7)
        la = VGroup(arrow(loop[0], loop[1]), arrow(loop[1], loop[2]))
        self.go(s, 0, LaggedStart(FadeIn(loop[0]), GrowArrow(la[0]), FadeIn(loop[1]), GrowArrow(la[1]), FadeIn(loop[2]), lag_ratio=0.3), rt=1.6)
        cases = VGroup(*[VGroup(T(f"case {i}", 28, DIM), mark(True, 28)).arrange(RIGHT, buff=0.25) for i in range(1, 6)]).arrange(RIGHT, buff=0.55).shift(DOWN * 0.1)
        self.until(self.line(s, 1) - 0.6)
        self.play(FadeIn(cases), run_time=0.5)
        bad = mark(False, 28).move_to(cases[3][1])
        wk = T("weeks go by; nobody notices", 26, RED).next_to(cases, DOWN, buff=0.35)
        self.go(s, 1, Transform(cases[3][1], bad), cases[3][0].animate.set_color(RED), rt=0.6)
        self.play(FadeIn(wk), run_time=0.5)
        nm = T("A regression: a change fixes one thing, and quietly breaks another.", 30, VIOLET).next_to(wk, DOWN, buff=0.5)
        self.go(s, 2, Write(nm), rt=1.2)
        wish = T("The wish: catch it before your users do.", 34, GREEN).to_edge(DOWN, buff=0.5)
        self.go(s, 3, FadeIn(wish, shift=UP * 0.1))
        self.close(s)

        # 3 · A test for answers that vary
        s = "unit"; self.title(3, "A test for answers that vary")
        ut = T("unit test:    one input    →    one exact string", 34, BLUE).shift(UP * 1.9)
        self.go(s, 0, Write(ut), rt=1.0)
        outs = VGroup(T("“The fee is $5.”", 28, GOLD), T("“You pay a $5 fee.”", 28, GOLD), T("“A fee of five dollars applies.”", 28, GOLD)).arrange(DOWN, buff=0.2).shift(UP * 0.4)
        ex = T("exact match?    ✗", 30, RED).next_to(outs, RIGHT, buff=0.6)
        self.go(s, 1, LaggedStart(*[FadeIn(o) for o in outs], lag_ratio=0.3), rt=1.0)
        self.play(FadeIn(ex), run_time=0.4)
        grp = VGroup(outs, ex)
        ins = node("a set of realistic inputs", GOLD, w=3.8, size=26).shift(LEFT * 4.4 + DOWN * 1.6)
        app = node("your AI feature", BLUE, w=3.0, size=26).shift(DOWN * 1.6)
        grd = node("grading logic: a score each", GREEN, w=4.0, size=26).shift(RIGHT * 4.4 + DOWN * 1.6)
        self.go(s, 2, grp.animate.set_opacity(0.35), FadeIn(ins), GrowArrow(arrow(ins, app)), FadeIn(app), rt=0.9)
        self.play(GrowArrow(arrow(app, grd)), FadeIn(grd), run_time=0.7)
        nm = T("An eval: a test for answers that vary.", 36, GREEN).to_edge(DOWN, buff=0.4)
        self.go(s, 3, Write(nm), rt=1.0)
        self.close(s)

        # 4 · Tasks and trials
        s = "trials"; self.title(4, "Tasks and trials")
        dfs = VGroup(T("task: one input + what success means", 30, GOLD), T("trial: one attempt at a task", 30, VIOLET)).arrange(DOWN, aligned_edge=LEFT, buff=0.25).to_edge(UP, buff=1.2)
        self.go(s, 0, FadeIn(dfs[0]), rt=0.5)
        self.until(self.at(s, 0, 0.5))
        self.play(FadeIn(dfs[1]), run_time=0.5)
        p = MathTex(r"P(\text{pass}) = 0.75", font_size=40, color=INK).shift(LEFT * 3.4 + UP * 0.4)
        trs = VGroup(*[node(f"trial {i}", VIOLET, w=1.8, size=26) for i in (1, 2, 3)]).arrange(RIGHT, buff=0.35).shift(RIGHT * 2.6 + UP * 0.4)
        self.go(s, 1, Write(p), LaggedStart(*[FadeIn(t) for t in trs], lag_ratio=0.3), rt=1.1)
        q = T("Passes all three?    Pause, and guess.", 32, GOLD).shift(DOWN * 0.9)
        self.go(s, 2, FadeIn(q))
        once = MathTex(r"\text{at least once: } 1 - 0.25^3 \approx 98\%", font_size=38, color=GREEN).shift(DOWN * 0.9 + LEFT * 0.2)
        all3 = MathTex(r"\text{all three: } 0.75^3 \approx 42\%", font_size=38, color=RED).next_to(once, DOWN, buff=0.35)
        all3.align_to(once, LEFT)
        self.go(s, 3, FadeOut(q), Write(once), rt=1.0)
        self.until(self.at(s, 3, 0.5))
        self.play(Write(all3), run_time=1.0)
        box = SurroundingRectangle(all3, color=RED, buff=0.15)
        ev = T("Users need it every time? The second number counts.", 30, INK).to_edge(DOWN, buff=0.45)
        self.go(s, 4, Create(box), FadeIn(ev), rt=0.8)
        self.close(s)

        # 5 · Read first
        s = "read"; self.title(5, "Read first")
        hd = T("Before any scoring code: read outputs.", 36).to_edge(UP, buff=1.2)
        nm = T("this step: error analysis", 28, VIOLET).next_to(hd, DOWN, buff=0.2)
        self.go(s, 0, Write(hd), rt=0.9)
        self.play(FadeIn(nm), run_time=0.5)
        notes = VGroup(*[T(x, 24, DIM) for x in ["``cites the old fee''", "``wrong doc found''", "``ignored the rule''", "``wrong doc found''", "``too long''",
                                                     "``wrong doc found''", "``ignored the rule''", "``wrong doc found''"]])
        notes.arrange_in_grid(rows=4, cols=2, buff=(0.6, 0.2)).shift(LEFT * 3.2 + DOWN * 0.6)
        cnt = T("30+ real traces: note each failure", 26, GOLD).next_to(notes, UP, buff=0.3)
        self.go(s, 1, FadeIn(cnt), LaggedStart(*[FadeIn(n) for n in notes], lag_ratio=0.2), rt=1.6)
        groups = VGroup(VGroup(T("wrong doc found", 28, RED), T("4", 28, RED)).arrange(RIGHT, buff=0.4),
                        VGroup(T("ignored the rule", 28, GOLD), T("2", 28, GOLD)).arrange(RIGHT, buff=0.4),
                        VGroup(T("other", 28, DIM), T("2", 28, DIM)).arrange(RIGHT, buff=0.4)).arrange(DOWN, aligned_edge=LEFT, buff=0.3).shift(RIGHT * 3.4 + DOWN * 0.4)
        gl = T("failure types", 26, DIM).next_to(groups, UP, buff=0.3)
        self.go(s, 2, FadeIn(gl), LaggedStart(*[FadeIn(g, shift=LEFT * 0.1) for g in groups], lag_ratio=0.3), rt=1.0)
        ring = SurroundingRectangle(groups[0], color=RED, buff=0.12)
        ft = T("Fix the biggest group first. Then make it a check.", 32, GREEN).to_edge(DOWN, buff=0.45)
        self.go(s, 3, Create(ring), FadeIn(ft), rt=0.8)
        self.close(s)

        # 6 · Pick a grader
        s = "grade"; self.title(6, "Pick a grader")
        hd = T("Each check needs a grader.", 36).to_edge(UP, buff=1.2)
        self.go(s, 0, Write(hd))
        cols = VGroup(VGroup(node("code check", BLUE, w=3.2), T("is it valid JSON?", 24, DIM), T("a simple rule works", 24, DIM)),
                      VGroup(node("LLM judge", VIOLET, w=3.2), T("grades against your criteria", 24, DIM), T("check it against human labels", 24, DIM)),
                      VGroup(node("human review", GOLD, w=3.2), T("slow", 24, DIM), T("you learn the most", 24, DIM)))
        for c in cols:
            c.arrange(DOWN, buff=0.22)
        cols.arrange(RIGHT, buff=0.6, aligned_edge=UP).shift(DOWN * 0.1)
        self.go(s, 1, FadeIn(cols[0], shift=UP * 0.1))
        self.go(s, 2, FadeIn(cols[1], shift=UP * 0.1))
        self.go(s, 3, FadeIn(cols[2], shift=UP * 0.1))
        pf = T("Grade pass or fail.    Not 1 to 5.", 36, GREEN).to_edge(DOWN, buff=0.6)
        self.go(s, 4, Write(pf))
        self.close(s)

        # 7 · Swiss cheese
        s = "layers"; self.title(7, "Swiss cheese")
        hd = T("No single check catches everything.", 34).to_edge(UP, buff=1.2)
        self.go(s, 0, Write(hd))
        names = ["code checks", "LLM judges", "human review", "production monitoring"]
        holes = [[0.4, -0.7], [-0.5, 0.6], [0.0], [0.7, -0.2]]  # hole heights on each slice
        slices = VGroup()
        for i, ys in enumerate(holes):
            sl = RoundedRectangle(corner_radius=0.12, width=0.55, height=3.0, stroke_color=GOLD, stroke_width=2, fill_color=GOLD, fill_opacity=0.55)
            sl.move_to([-3.6 + i * 2.4, -0.4, 0])
            hs = VGroup(*[Circle(0.17, stroke_width=0, fill_color=BG, fill_opacity=1).move_to(sl.get_center() + UP * y) for y in ys])
            slices.add(VGroup(sl, hs))
        self.go(s, 1, LaggedStart(*[FadeIn(x, shift=RIGHT * 0.1) for x in slices], lag_ratio=0.3), rt=1.4)
        bug = Dot(color=RED, radius=0.13).move_to([-5.6, 0.0, 0])  # through the holes at y 0.0 and 0.2, stopped by slice 3
        self.play(FadeIn(bug), run_time=0.3)
        self.play(bug.animate.move_to([-3.6, 0.0, 0]), run_time=0.5)
        self.play(bug.animate.move_to([-1.2, 0.2, 0]), run_time=0.5)
        self.play(bug.animate.move_to([1.2 - 0.42, 0.2, 0]), run_time=0.5)
        caught = T("caught", 26, RED).move_to([0.0, 0.8, 0])
        self.play(FadeIn(caught), run_time=0.3)
        labs = VGroup(*[T(n, 22, VIOLET).next_to(slices[i], DOWN, buff=0.25) for i, n in enumerate(names)])
        self.go(s, 2, LaggedStart(*[FadeIn(l) for l in labs], lag_ratio=0.3), rt=1.2)
        g = T("Do not chase a 100% pass rate.", 34, GREEN).to_edge(DOWN, buff=0.35)
        self.go(s, 3, Write(g))
        self.close(s)

        # 8 · The moral
        s = "moral"; self.title(8, "The moral")
        hd = T("Before you ship: run the eval set.", 36, GOLD).to_edge(UP, buff=1.2)
        sub = T("check that nothing else broke", 28, DIM).next_to(hd, DOWN, buff=0.25)
        self.go(s, 0, Write(hd), rt=0.9)
        self.play(FadeIn(sub), run_time=0.5)
        chg = VGroup(*[node(x, BLUE, w=2.4, size=26) for x in ("a prompt", "a model", "retrieval")]).arrange(RIGHT, buff=0.4).shift(LEFT * 1.6 + DOWN * 0.3)
        ev = node("evals", GREEN, w=1.8).next_to(chg, RIGHT, buff=0.8)
        ci = T("on every change, the way CI runs unit tests on every commit", 26, DIM).next_to(VGroup(chg, ev), DOWN, buff=0.6)
        ar = arrow(chg, ev, GREEN)
        self.go(s, 1, LaggedStart(*[FadeIn(c) for c in chg], lag_ratio=0.25), GrowArrow(ar), FadeIn(ev), rt=1.0)
        self.play(FadeIn(ci), run_time=0.5)
        m = T("Read first. Then measure every change.", 40, GREEN).to_edge(DOWN, buff=0.55)
        self.go(s, 2, Write(m), rt=1.1)
        nx = T("Next: agents. The model asks, your code acts.", 32, DIM).move_to(DOWN * 0.8)
        self.go(s, 3, FadeOut(VGroup(hd, sub, chg, ev, ci, ar)), m.animate.move_to(UP * 0.4), FadeIn(nx, shift=UP * 0.1), rt=1.0)
        self.close(s)
        self.until(TL["duration"])
