"""3Blue1Brown-style twin of "Find the failing stage first" (w06d5-stage), Manim CE with LaTeX.
Each scene waits for its narration lines by their start times in the timeline, and is padded to its exact length.
render: TIMELINE=.../w06d5-stage.timeline.json manim -r 2560,1440 --fps 30 w06d5-stage.manim.py FailingStage"""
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
           ("“", "``"), ("”", "''"), ("’", "'"), ("→", r"$\rightarrow$"), ("←", r"$\leftarrow$"), ("⇒", r"$\Rightarrow$"), ("    ", r"\quad "), (" > ", r" \textgreater{} ")]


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


class FailingStage(Scene):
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
        q = bubble("What is the cutoff for same-day posting?", GOLD).shift(LEFT * 1.2 + UP * 1.6)
        a = bubble("Pay by 8 pm.", RED).next_to(q, DOWN, buff=0.35).align_to(q, RIGHT).shift(RIGHT * 1.6)
        self.go(s, 0, FadeIn(q, shift=UP * 0.2))
        self.play(FadeIn(a, shift=UP * 0.2), run_time=0.6)
        urge = T("first urge: open the system prompt, add a stricter rule", 32, RED).shift(DOWN * 0.6)
        self.go(s, 1, FadeIn(urge, shift=UP * 0.15))
        qq = T("When the bot is wrong, which part do you fix first?", 38).to_edge(DOWN, buff=0.8)
        self.go(s, 2, Write(qq))
        self.close(s)

        # 2 · Edit the prompt?
        s = "urge"; self.title(2, "Edit the prompt?")
        pr = VGroup(T("<b>System prompt</b>", 30), T("rule 1", 26, DIM), T("rule 2", 26, DIM)).arrange(DOWN, aligned_edge=LEFT, buff=0.15)
        pb = SurroundingRectangle(pr, color=VIOLET, buff=0.3, corner_radius=0.12)
        box = VGroup(pb, pr).shift(LEFT * 3.2 + UP * 0.6)
        self.go(s, 0, Create(pb), FadeIn(pr))
        r3 = T("+ a stricter rule", 26, VIOLET).next_to(pr, DOWN, aligned_edge=LEFT, buff=0.15)
        self.go(s, 1, FadeIn(r3, shift=UP * 0.1), pb.animate.stretch_to_fit_height(pb.height + 0.45).shift(DOWN * 0.22))
        nb = bubble("A similar question, a new wrong answer", RED, size=28).shift(RIGHT * 2.6 + UP * 0.6)
        self.go(s, 2, FadeIn(nb, shift=UP * 0.2))
        mv = T("If the right chunk never arrived, a prompt change only moves the error around.", 30, RED).to_edge(DOWN, buff=0.9)
        self.go(s, 3, FadeIn(mv, shift=UP * 0.15))
        self.close(s)

        # 3 · A bad dish
        s = "chef"; self.title(3, "A bad dish")
        steps = VGroup(node("shopping", BLUE, w=2.3), node("prep", GREEN, w=1.8), node("cooking", GOLD, w=2.2), node("taste", VIOLET, w=1.8)).arrange(RIGHT, buff=0.8).shift(UP * 0.6)
        ars = VGroup(*[arrow(steps[i], steps[i + 1]) for i in range(3)])
        self.go(s, 0, FadeIn(steps[3]))
        self.go(s, 1, FadeIn(steps[:3]), *[GrowArrow(x) for x in ars], rt=1.0)
        wr = T("something is wrong... which step failed?", 32, RED).next_to(steps, DOWN, buff=0.7)
        self.go(s, 2, Indicate(steps[3], color=RED), FadeIn(wr, shift=UP * 0.15))
        ticks = VGroup(*[T("check", 26, GREEN).next_to(steps[i], UP, buff=0.25) for i in range(3)])
        self.go(s, 3, LaggedStart(*[FadeIn(t_) for t_ in ticks], lag_ratio=0.5), rt=1.8)
        self.close(s)

        # 4 · Three stages
        s = "stages"; self.title(4, "Three stages")
        st = VGroup(node("1 · ingest", BLUE, w=2.8), node("2 · retrieval", GOLD, w=2.8), node("3 · generation", VIOLET, w=3.0)).arrange(RIGHT, buff=0.7).shift(UP * 1.3)
        sa = VGroup(arrow(st[0], st[1]), arrow(st[1], st[2]))
        self.go(s, 0, FadeIn(st), *[GrowArrow(x) for x in sa], rt=1.0)
        d1 = T("never indexed, or cut badly", 28, BLUE).next_to(st[0], DOWN, buff=0.4)
        self.go(s, 1, Indicate(st[0], color=BLUE), FadeIn(d1))
        d2 = T("in the index, missed the top K", 28, GOLD).next_to(st[1], DOWN, buff=1.05)
        self.go(s, 2, Indicate(st[1], color=GOLD), FadeIn(d2))
        d3 = T("in the prompt, used badly", 28, VIOLET).next_to(st[2], DOWN, buff=0.4)
        self.go(s, 3, Indicate(st[2], color=VIOLET), FadeIn(d3))
        fx = T("Each stage needs a different fix. Find the stage first.", 34, GREEN).to_edge(DOWN, buff=0.9)
        self.go(s, 4, Write(fx), rt=1.0)
        self.close(s)

        # 5 · Find the rank
        s = "diagnose"; self.title(5, "Find the rank")
        hd = T("<tt>diagnose.py</tt>: where does the expected doc rank?", 34).to_edge(UP, buff=1.1)
        self.go(s, 0, Write(hd))
        lists = VGroup(T("keyword", 30, BLUE), T("vector", 30, BLUE), T("hybrid", 30, BLUE)).arrange(RIGHT, buff=1.2).shift(UP * 0.9)
        self.go(s, 1, LaggedStart(*[FadeIn(x, shift=UP * 0.15) for x in lists], lag_ratio=0.3), rt=1.0)
        rk = VGroup(T("expected doc: rank 15", 32, RED), T("the model sees: the top 4", 32, DIM)).arrange(DOWN, buff=0.25).shift(DOWN * 0.3)
        g = T("Which stage failed?", 34, GOLD).next_to(rk, DOWN, buff=0.5)
        self.go(s, 2, FadeIn(rk), Write(g), rt=1.0)
        ans = T("Retrieval. A stricter prompt cannot fix a chunk that never arrived.", 32, GREEN).move_to(g)
        self.go(s, 3, ReplacementTransform(g, ans))
        pr2 = T("in the top 4, and still wrong? then look at the prompt", 30, VIOLET).to_edge(DOWN, buff=0.7)
        self.go(s, 4, FadeIn(pr2, shift=UP * 0.15))
        self.close(s)

        # 6 · Find the failing stage
        s = "name"; self.title(6, "Find the failing stage")
        nm = T("<b>Find the failing stage</b>", 52, GOLD).shift(UP * 1.8)
        self.go(s, 0, Write(nm), rt=1.0)
        log = VGroup(T("answer 1: retrieval", 30), T("answer 2: ingest", 30), T("answer 3: retrieval", 30), T("(example log)", 24, DIM)).arrange(DOWN, aligned_edge=LEFT, buff=0.18)
        lb = SurroundingRectangle(log, color=VIOLET, buff=0.25, corner_radius=0.12)
        VGroup(lb, log).next_to(nm, DOWN, buff=0.6)
        self.go(s, 1, Create(lb), LaggedStart(*[FadeIn(x) for x in log], lag_ratio=0.3), rt=1.2)
        ten = T("after ten answers: the weak stage shows", 32, GREEN).next_to(lb, DOWN, buff=0.4)
        self.go(s, 2, FadeIn(ten, shift=UP * 0.15))
        self.close(s)

        # 7 · Read the logs
        s = "guard"; self.title(7, "Read the logs")
        hd = T("You cannot plan your way to every failure.", 38).to_edge(UP, buff=1.1)
        self.go(s, 0, Write(hd))
        st2 = T("a study of RAG projects: you check a RAG system in real use", 30, DIM).shift(UP * 0.6)
        self.go(s, 1, FadeIn(st2, shift=UP * 0.15))
        rq = T("most failures come from the real questions in your logs", 32, VIOLET).next_to(st2, DOWN, buff=0.5)
        self.go(s, 2, FadeIn(rq, shift=UP * 0.15))
        kp = T("Keep the logs, and read them.", 38, GREEN).to_edge(DOWN, buff=1.0)
        self.go(s, 3, Write(kp), rt=1.0)
        self.close(s)

        # 8 · The moral
        s = "moral"; self.title(8, "The moral")
        q = T("When the bot is wrong, which part do you fix first?", 38).to_edge(UP, buff=1.2)
        self.go(s, 0, Write(q))
        m1 = T("The stage that failed: ingest, retrieval, or generation.", 34, BLUE).shift(UP * 0.4)
        self.go(s, 1, FadeIn(m1, shift=UP * 0.2))
        m2 = T("Check retrieval before the prompt.", 38, GOLD).next_to(m1, DOWN, buff=0.6)
        self.go(s, 2, Write(m2), rt=1.0)
        m3 = T("Like a good chef: each step, in order.", 36, GREEN).next_to(m2, DOWN, buff=0.45)
        self.go(s, 3, FadeIn(m3, shift=UP * 0.2))
        nx = T("Next: ingest, and how it breaks", 30, DIM).to_edge(DOWN, buff=0.5)
        self.go(s, 4, FadeIn(nx))
        self.close(s)
        self.until(TL["duration"])
