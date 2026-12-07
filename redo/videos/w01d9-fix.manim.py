"""3Blue1Brown-style twin of "The cheapest fix first" (w01d9-fix), Manim CE with LaTeX.
Each scene waits for its narration lines by their start times in the timeline, and is padded to its exact length.
render: TIMELINE=.../w01d9-fix.timeline.json manim -r 2560,1440 --fps 30 w01d9-fix.manim.py Fix"""
import json, os
from manim import *

TL = json.load(open(os.environ["TIMELINE"]))
SC = {s["id"]: s for s in TL["scenes"]}
BG, INK, DIM = "#0f1013", "#ece6da", "#6b6f7a"
BLUE, GREEN, RED, GOLD, VIOLET, ORANGE = "#58c4dd", "#83c167", "#fc6255", "#f0c674", "#b294f0", "#f3a35c"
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


def node(label, color, w=2.6, h=0.9, size=30):
    box = RoundedRectangle(corner_radius=0.18, width=w, height=h, stroke_color=color, stroke_width=3, fill_color=color, fill_opacity=0.12)
    return VGroup(box, T(label, size)).arrange(ORIGIN)


def harrow(a, b, color=INK):
    return Arrow(a.get_right(), b.get_left(), buff=0.12, stroke_width=4, color=color, max_tip_length_to_length_ratio=0.12)


# Wrong labels out of 100, as a bar on one axis: 1 unit of the axis = 1 ticket.
AX_W = 8.0


def axis():
    ln = Line(LEFT * AX_W / 2, RIGHT * AX_W / 2, stroke_width=3, color=DIM)
    ticks = VGroup(*[VGroup(Line(UP * 0.08, DOWN * 0.08, stroke_width=2, color=DIM).move_to(ln.point_from_proportion(k / 25)),
                            T(str(k), 22, DIM).next_to(ln.point_from_proportion(k / 25), DOWN, buff=0.15)) for k in (0, 5, 10, 15, 20, 25)])
    return VGroup(ln, ticks)


def bar(ax, n, color, y=0.5, h=0.5):
    w = AX_W * n / 25
    r = Rectangle(width=max(w, 0.04), height=h, stroke_width=0, fill_color=color, fill_opacity=0.6)
    r.move_to(ax[0].get_left() + RIGHT * w / 2 + UP * y)
    return r


class Fix(Scene):
    def until(self, t):
        dt = t - self.renderer.time
        if dt > 1e-3:
            self.wait(dt)

    def line(self, sid, k):
        return SC[sid]["lines"][k]["start"]

    def go(self, sid, k, *anims, rt=0.8, at=0.0):
        self.until(self.line(sid, k) + at)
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

    def construct(self):
        # 1 · The question
        s = "ask"; self.title(1, "The question")
        q = T("Which fix do you try first?", 42, INK).to_edge(UP, buff=1.3)
        self.go(s, 0, Write(q))
        bad = T("refund ticket → label: <tt>late_fee</tt>    (1 ticket in 5)", 32, RED).next_to(q, DOWN, buff=0.6)
        self.go(s, 1, FadeIn(bad, shift=UP * 0.2))
        fixes = VGroup(node("the prompt", BLUE), node("RAG", VIOLET), node("fine-tuning", ORANGE)).arrange(RIGHT, buff=0.8).shift(DOWN * 0.4)
        self.go(s, 2, LaggedStart(*[FadeIn(f, shift=UP * 0.2) for f in fixes], lag_ratio=0.4), rt=1.4)
        g = T("Make a guess: the biggest? the cheapest?", 36, GOLD).to_edge(DOWN, buff=0.8)
        self.go(s, 3, Write(g))
        self.close(s)

        # 2 · A bug you know
        s = "why"; self.title(2, "A bug you know")
        code = VGroup(T("<tt>if kind == \"refund\":</tt>", 34), T("<tt>    label = \"late_fee\"</tt>", 34, RED)).arrange(DOWN, aligned_edge=LEFT, buff=0.2).to_edge(UP, buff=1.4)
        self.go(s, 0, FadeIn(code[0]), FadeIn(code[1]))
        small = T("one wrong branch: fix the smallest thing that can work", 30, GREEN).next_to(code, DOWN, buff=0.5)
        fixed = T("<tt>    label = \"refund\"</tt>", 34, GREEN).move_to(code[1], aligned_edge=LEFT)
        self.go(s, 1, FadeIn(small))
        self.play(Transform(code[1], fixed), run_time=0.7)
        test = T("test: pass", 34, GREEN).next_to(small, DOWN, buff=0.4)
        self.go(s, 2, FadeIn(test, scale=1.1))
        urge = self.rows([("fine-tuning: sounds like real machine learning", GOLD), ("a prompt edit: sounds too simple", DIM)], 32).to_edge(DOWN, buff=0.8)
        self.go(s, 3, FadeIn(urge[0]))
        self.play(FadeIn(urge[1]), run_time=0.6)
        self.close(s)

        # 3 · Fine-tune it?
        s = "again"; self.title(3, "Fine-tune it?")
        idea = T("The obvious fix: fine-tune a model on our tickets.", 36, INK).to_edge(UP, buff=1.3)
        self.go(s, 0, Write(idea))
        data, run, tuned = node("1,000 tickets", VIOLET), node("training run", GOLD), node("tuned model", ORANGE)
        chain = VGroup(data, run, tuned).arrange(RIGHT, buff=1.0).shift(UP * 0.5)
        a1, a2 = harrow(data, run), harrow(run, tuned)
        week = T("a week later", 28, DIM).next_to(a2, UP, buff=0.5)
        self.go(s, 1, FadeIn(data), GrowArrow(a1), FadeIn(run))
        self.play(GrowArrow(a2), FadeIn(tuned), FadeIn(week), run_time=0.8)
        score = T("score: ?    no eval", 34, RED).next_to(chain, DOWN, buff=0.6)
        self.go(s, 2, FadeIn(score))
        fee = VGroup(T("next month: the fee is $25", 30, GREEN), T("the tuned model: “$35”", 30, RED)).arrange(RIGHT, buff=1.0).next_to(score, DOWN, buff=0.5)
        self.go(s, 3, FadeIn(fee[0]))
        self.play(FadeIn(fee[1]), tuned[0].animate.set_stroke(RED), run_time=0.7)
        well = T("Well. A lot of work for a guess.", 34, INK).to_edge(DOWN, buff=0.5)
        self.go(s, 4, Write(well))
        self.close(s)

        # 4 · A new colleague
        s = "analogy"; self.title(4, "A new colleague")
        t = T("A new colleague does a job the wrong way.", 36, INK).to_edge(UP, buff=1.2)
        self.go(s, 0, Write(t))
        steps = VGroup(T("1 · a clearer briefing", 32, BLUE), T("2 · the current handbook", 32, VIOLET)).arrange(RIGHT, buff=1.0).next_to(t, DOWN, buff=0.5)
        self.go(s, 1, FadeIn(steps[0]))
        self.until(self.line(s, 1) + 2.4)
        self.play(FadeIn(steps[1]), run_time=0.6)
        course = T("3 · a training course", 32, ORANGE).next_to(steps, DOWN, buff=0.3)
        self.go(s, 2, FadeIn(course))
        pairs = [("the briefing", "the prompt"), ("the handbook", "the context that RAG fills"), ("the course", "fine-tuning: it changes the colleague")]
        L = VGroup(*[T(a, 30) for a, _ in pairs]).arrange(DOWN, aligned_edge=LEFT, buff=0.32).shift(LEFT * 4.0 + DOWN * 1.0)
        R = VGroup(*[T(c, 30, GOLD) for _, c in pairs]).arrange(DOWN, aligned_edge=LEFT, buff=0.32).shift(RIGHT * 1.2 + DOWN * 1.0)
        x0, x1 = L.get_right()[0] + 0.3, R.get_left()[0] - 0.3
        arrows = []
        for i in range(3):
            R[i].set_y(L[i].get_y()).align_to(R[0], LEFT)
            arrows.append(Arrow([x0, L[i].get_y(), 0], [x1, L[i].get_y(), 0], buff=0, stroke_width=4, color=VIOLET, max_tip_length_to_length_ratio=0.15))
        self.go(s, 3, FadeIn(L[0]), GrowArrow(arrows[0]), FadeIn(R[0], shift=RIGHT * 0.2))
        self.until(self.line(s, 3) + 2.6)
        self.play(FadeIn(L[1]), GrowArrow(arrows[1]), FadeIn(R[1], shift=RIGHT * 0.2), run_time=0.7)
        self.go(s, 4, FadeIn(L[2]), GrowArrow(arrows[2]), FadeIn(R[2], shift=RIGHT * 0.2))
        brk = T("It breaks here: a course does not teach next month's fee. Facts stay in the handbook.", 28, RED).to_edge(DOWN, buff=0.5)
        self.go(s, 5, Write(brk), rt=1.2)
        self.close(s)

        # 5 · Make a guess
        s = "predict"; self.title(5, "Make a guess")
        hd = T("Wrong labels in 100 refund tickets (example numbers)", 34, INK).to_edge(UP, buff=1.3)
        self.go(s, 0, Write(hd))
        ax = axis().shift(DOWN * 0.6)
        before = bar(ax, 20, RED, y=0.95)
        bl = T("before: 20", 30, RED).next_to(before, RIGHT, buff=0.25)
        self.go(s, 1, Create(ax), GrowFromEdge(before, LEFT), FadeIn(bl))
        fix = T("the prompt: one rule per label, with its reason, and 2 solved examples", 28, BLUE).next_to(hd, DOWN, buff=0.45)
        self.go(s, 2, FadeIn(fix))
        pause = T("Pause, and guess the new score.", 34, GOLD).to_edge(DOWN, buff=0.6)
        self.go(s, 3, FadeIn(pause))
        after = bar(ax, 5, GREEN, y=0.3)
        al = T("after: 5", 30, GREEN).next_to(after, RIGHT, buff=0.25)
        done = T("Minutes of work, and the eval proved it.", 34, GREEN).to_edge(DOWN, buff=0.6)
        self.go(s, 4, FadeOut(pause), GrowFromEdge(after, LEFT), FadeIn(al))
        self.play(FadeIn(done), run_time=0.6)
        self.close(s)

        # 6 · Name it
        s = "name"; self.title(6, "Name it")
        hd = T("<b>Fix it in the cheapest place first</b>", 42, BLUE).to_edge(UP, buff=1.2)
        self.go(s, 0, Write(hd))
        ladder = self.rows([("1 · the prompt: what you send", BLUE), ("2 · RAG: what the model can read", VIOLET),
                            ("3 · fine-tuning: the weights of the model itself", ORANGE)], 34, 0.4).next_to(hd, DOWN, buff=0.7)
        cost = Arrow(ladder.get_corner(UL) + LEFT * 0.6, ladder.get_corner(DL) + LEFT * 0.6, buff=0, stroke_width=4, color=DIM, max_tip_length_to_length_ratio=0.1)
        cl = T("cost", 26, DIM).next_to(cost, LEFT, buff=0.15)
        self.go(s, 1, FadeIn(ladder[0]), GrowArrow(cost), FadeIn(cl))
        self.until(self.line(s, 1) + 2.2)
        self.play(FadeIn(ladder[1]), run_time=0.6)
        self.go(s, 2, FadeIn(ladder[2]))
        rule = VGroup(T("RAG changes what the model <b>knows</b>.", 34, GREEN), T("Fine-tuning changes how it <b>behaves</b>.", 34, GOLD)).arrange(DOWN, buff=0.25).to_edge(DOWN, buff=0.6)
        self.go(s, 3, Write(rule[0]), rt=0.9)
        self.play(Write(rule[1]), run_time=0.9)
        self.close(s)

        # 7 · The limits
        s = "limits"; self.title(7, "The limits")
        hd = T("Fine-tuning still has a place.", 38, GOLD).to_edge(UP, buff=1.2)
        self.go(s, 0, Write(hd))
        ax = axis().shift(UP * 0.1)
        goal = DashedLine(ax[0].point_from_proportion(1 / 25) + UP * 1.2, ax[0].point_from_proportion(1 / 25) + DOWN * 0.05, color=GREEN, stroke_width=3)
        gl = T("goal: 1", 28, GREEN).next_to(goal, UP, buff=0.1)
        pb = bar(ax, 5, BLUE, y=0.45)
        pl = T("the prompt: 5", 28, BLUE).next_to(pb, RIGHT, buff=0.25)
        gap = T("a measured gap", 30, RED).next_to(pl, RIGHT, buff=0.6)
        self.go(s, 1, Create(ax), Create(goal), FadeIn(gl), GrowFromEdge(pb, LEFT), FadeIn(pl))
        self.play(FadeIn(gap), run_time=0.6)
        notes = self.rows([("a habit in every call: a small tuned model, cheaper calls", VIOLET), ("a new base model: train again", GOLD)], 30, 0.3).next_to(ax, DOWN, buff=0.7)
        self.go(s, 2, FadeIn(notes[0]))
        self.go(s, 3, FadeIn(notes[1]))
        ship = T("Same eval on both. Ship the tuned one only if it wins. Keep the prompted one as the fallback.", 28, GREEN).to_edge(DOWN, buff=0.5)
        self.go(s, 4, Write(ship), rt=1.2)
        self.close(s)

        # 8 · The moral
        s = "moral"; self.title(8, "The moral")
        q = T("The cheapest fix first.", 40, INK).to_edge(UP, buff=1.3)
        self.go(s, 0, Write(q))
        steps = self.rows([("every fix gets a score from the same eval", GREEN), ("the prompt, then RAG, then fine-tuning", BLUE),
                           ("RAG for facts · fine-tuning for habits", VIOLET)], 32, 0.35).next_to(q, DOWN, buff=0.7)
        self.go(s, 1, FadeIn(steps[0]))
        self.go(s, 2, FadeIn(steps[1]))
        self.go(s, 3, FadeIn(steps[2]))
        last = T("The most powerful fix is rarely the first one to try.", 36, GOLD).to_edge(DOWN, buff=0.7)
        self.go(s, 4, Write(last))
        self.close(s)
