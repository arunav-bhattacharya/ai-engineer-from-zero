"""3Blue1Brown-style twin of "Finding the agent that failed, and the MAST list" (w09d10-blame), Manim CE with LaTeX.
Each scene waits for its narration lines by their start times in the timeline, and is padded to its exact length.
Trace as a timeline; fix the first bad event; blame walks the checks in pipeline order; Who and When study (53.5% agent, 14.2% step); MAST: 1,600+ traces, 7 frameworks, 14 modes in 3 groups; prompts + verification gave at most +15.6%.
render: TIMELINE=.../w09d10-blame.timeline.json manim -r 2560,1440 --fps 30 w09d10-blame.manim.py BlameMast"""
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
           ("“", "``"), ("”", "''"), ("’", "'"), ("→", r"$\rightarrow$"), ("×", r"$\times$"), ("·", r"$\cdot$"),
           ("≈", r"$\approx$"), ("…", r"\dots{}"), ("    ", r"\quad ")]


def tex(s):
    s = "".join(TEX_ESC.get(c, c) for c in s)
    for a, b in TEX_SUB:
        s = s.replace(a, b)
    return s


def T(s, size=36, color=INK):
    return Tex(tex(s), font_size=size, color=color)


def node(label, color, w=2.3, h=0.9, size=28):
    box = RoundedRectangle(corner_radius=0.18, width=w, height=h, stroke_color=color, stroke_width=3, fill_color=color, fill_opacity=0.12)
    return VGroup(box, T(label, size)).arrange(ORIGIN)


def arr(a, b, color=DIM, buff=0.1):  # left to right, a box edge to a box edge
    return Arrow(a.get_right(), b.get_left(), buff=buff, stroke_width=3, color=color, max_tip_length_to_length_ratio=0.25)


def chain(labels, colors, w=2.6, buff=0.8, h=0.9, size=28):
    boxes = VGroup(*[node(t, c, w=w, h=h, size=size) for t, c in zip(labels, colors)]).arrange(RIGHT, buff=buff)
    arrows = VGroup(*[arr(boxes[i], boxes[i + 1]) for i in range(len(boxes) - 1)])
    return boxes, arrows


def code(lines, size=24, color=INK, w=None):  # a code card: <tt> lines in a dark box, leading spaces kept as indents
    cw = T("<tt>mmmmmmmmmm</tt>", size).width / 10
    body = VGroup(*[T(f"<tt>{l.strip()}</tt>" if l.strip() else "<tt>.</tt>", size, color) for l in lines]).arrange(DOWN, buff=0.14, aligned_edge=LEFT)
    for m, l in zip(body, lines):
        if not l.strip():
            m.set_opacity(0)
        m.shift(RIGHT * cw * (len(l) - len(l.lstrip())))
    box = RoundedRectangle(corner_radius=0.15, width=(w or body.width + 0.6), height=body.height + 0.5, stroke_color=DIM, stroke_width=2, fill_color="#1a1c22", fill_opacity=1)
    return VGroup(box, body.move_to(box))


def rows(items, size=30, buff=0.35):  # [(text, color)] as a left aligned list
    return VGroup(*[T(t, size, c) for t, c in items]).arrange(DOWN, buff=buff, aligned_edge=LEFT)


def bar_chart(vals, labels, colors, unit=0.22, w=1.1, buff=0.9, size=26):  # bars grow from one base line
    bars = VGroup(*[Rectangle(width=w, height=max(0.02, unit * v), stroke_width=0, fill_color=c, fill_opacity=0.85) for v, c in zip(vals, colors)])
    bars.arrange(RIGHT, buff=buff, aligned_edge=DOWN)
    labs = VGroup(*[T(l, size, c).next_to(b, DOWN, buff=0.2) for l, b, c in zip(labels, bars, colors)])
    return bars, labs


def strike(m, color=RED):  # a line through a word: it stays readable
    return Line(m.get_left() + LEFT * 0.1, m.get_right() + RIGHT * 0.1, color=color, stroke_width=2.5)


class BlameMast(Scene):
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

    def mid(self, sid, k, frac, *anims, rt=0.5):  # an animation part way through line k
        ln = SC[sid]["lines"][k]
        self.until(ln["start"] + frac * (ln["end"] - ln["start"]))
        self.play(*anims, run_time=rt)

    def close(self, sid):
        # x264 puts a keyframe every 8.33 s inside one long wait, and latelines sees it as a change.
        # A wait that ends 4.3 s before the fade starts a new segment before the 4 s check window.
        if SC[sid]["end"] - 0.55 - self.renderer.time > 4.5:
            self.until(SC[sid]["end"] - 4.85)
        self.until(SC[sid]["end"] - 0.55)
        if self.mobjects:
            self.play(*[FadeOut(m) for m in self.mobjects], run_time=0.45)
        self.until(SC[sid]["end"])

    def title(self, n, text):
        self.add(T(f"<b>{n}</b>    {text}", 28, DIM).to_corner(UL, buff=0.45))

    def travel(self, a, color=GOLD, rt=0.9):  # a dot along an arrow
        d = Dot(a.get_start(), radius=0.09, color=color)
        self.add(d)
        self.play(MoveAlongPath(d, Line(a.get_start(), a.get_end())), run_time=rt)
        self.remove(d)

    def construct(self):
        # 1 · Look closer
        s = "pickup"; self.title(1, "Look closer")
        r = T("the owner of the first check that fails = the agent to fix", 28, DIM).shift(UP * 1.4)
        self.go(s, 0, FadeIn(r), rt=0.5)
        q = rows([("How does a trace show the first bad event?", VIOLET), ("Which failures do agent teams meet most?", VIOLET)], 30, 0.3).shift(DOWN * 0.4)
        self.go(s, 1, FadeIn(q), rt=0.6)
        self.close(s)

        # 2 · A run reads like a timeline
        s = "timeline"; self.title(2, "A run reads like a timeline")
        h = T("each event: its agent and its kind (route, tool call)", 28, DIM).shift(UP * 2.2)
        self.go(s, 0, FadeIn(h), rt=0.5)
        ax = Line(LEFT * 5.6, RIGHT * 5.6, color=DIM, stroke_width=2).shift(UP * 0.9)
        ev = VGroup(*[Dot(radius=0.12, color=c).move_to(ax.point_from_proportion(p_)) for p_, c in [(0.12, RED), (0.5, GOLD), (0.88, GOLD)]])
        self.mid(s, 0, 0.6, Create(ax), rt=0.6)
        e1 = VGroup(T("1  coordinator routes to billing", 26, RED), T("“check the last payment, pay again”", 24, INK), T("the payment ID is gone", 24, RED)).arrange(DOWN, buff=0.15, aligned_edge=LEFT).next_to(ev[0], DOWN, buff=0.4).shift(RIGHT * 1.6)
        self.go(s, 1, FadeIn(ev[0]), FadeIn(e1[:2]), rt=0.5)
        self.mid(s, 1, 0.8, FadeIn(e1[2]), rt=0.4)
        e2 = T("2  billing finds every bill", 26, GOLD).next_to(ev[1], UP, buff=0.3)
        e3 = VGroup(T("3  after a yes,", 26, GOLD), T("pays the next bill due", 26, GOLD)).arrange(DOWN, buff=0.1).next_to(ev[2], DOWN, buff=0.4)
        self.go(s, 2, FadeIn(ev[1]), FadeIn(e2), rt=0.5)
        self.mid(s, 2, 0.5, FadeIn(ev[2]), FadeIn(e3), rt=0.5)
        self.close(s)

        # 3 · Fix the first bad event
        s = "first"; self.title(3, "Fix the first bad event")
        bx, ar = chain(["event 1", "event 2", "event 3"], [RED, GOLD, GOLD], w=2.4, buff=1.0)
        VGroup(bx, ar).shift(UP * 0.8)
        self.go(s, 0, FadeIn(bx), Create(ar), rt=0.7)
        ac = T("2 and 3 only acted on the event before them", 26, GOLD).next_to(bx, DOWN, buff=0.4)
        self.mid(s, 0, 0.35, FadeIn(ac), rt=0.5)
        fx = T("Fix the first bad event, and the rest follow.", 32, GREEN).shift(DOWN * 1.5)
        self.mid(s, 0, 0.65, FadeIn(fx), bx[0][0].animate.set_fill(RED, 0.4), rt=0.5)
        self.close(s)

        # 4 · Blame the first call
        s = "domino"; self.title(4, "Blame the first call")
        bx, ar = chain(["late warning", "wrong turn", "hard landing"], [RED, GOLD, GOLD], w=3.0, buff=0.8)
        VGroup(bx, ar).shift(UP * 1.2)
        self.go(s, 0, FadeIn(bx), Create(ar), rt=0.9)
        nb = T("not the landing", 26, DIM).next_to(bx[2], DOWN, buff=0.25)
        fw = T("the first wrong call", 26, RED).next_to(bx[0], DOWN, buff=0.25)
        self.mid(s, 0, 0.5, FadeIn(nb), rt=0.4)
        self.mid(s, 0, 0.75, FadeIn(fw), rt=0.4)
        mp = T("calls = trace events     the first wrong call names the agent", 28, VIOLET).to_edge(DOWN, buff=0.9)
        self.go(s, 1, FadeIn(mp), rt=0.6)
        self.close(s)

        # 5 · The blame walk
        s = "walk"; self.title(5, "The blame walk")
        h = T("blame walks the checks in pipeline order", 28, DIM).shift(UP * 2.2)
        r = VGroup(*[VGroup(T(a, 26, INK), T("look at", 24, DIM), T(b, 28, c)).arrange(RIGHT, buff=0.35) for a, b, c in [
            ("routing or handoff failed:", "coordinator", BLUE), ("tool path or end state failed:", "billing", GOLD),
            ("fact in no note:", "the workers", GREEN), ("fact in a note, not in the answer:", "coordinator", BLUE)]]).arrange(DOWN, buff=0.35, aligned_edge=LEFT).shift(DOWN * 0.1)
        self.go(s, 0, FadeIn(h), FadeIn(r[0]), rt=0.5)
        self.mid(s, 0, 0.55, FadeIn(r[1]), rt=0.5)
        self.go(s, 1, FadeIn(r[2]), rt=0.5)
        self.mid(s, 1, 0.5, FadeIn(r[3]), rt=0.5)
        self.close(s)

        # 6 · Can a model find the owner?
        s = "llm"; self.title(6, "Can a model find the owner?")
        h = T("Who and When study: failure logs from 127 agent teams", 28, DIM).shift(UP * 2.2)
        self.go(s, 0, FadeIn(h), rt=0.5)
        g = T("How often did the best method name the right agent?", 30, VIOLET).shift(UP * 1.2)
        self.go(s, 1, FadeIn(g), rt=0.5)
        bars, labs = bar_chart([53.5, 14.2], ["right agent: 53.5%", "exact step: 14.2%"], [GOLD, RED], unit=0.045, w=1.4, buff=2.4)
        ch = VGroup(bars, labs).shift(DOWN * 1.3)
        self.go(s, 2, FadeOut(g), GrowFromEdge(bars[0], DOWN), FadeIn(labs[0]), rt=0.6)
        self.mid(s, 2, 0.3, GrowFromEdge(bars[1], DOWN), FadeIn(labs[1]), rt=0.5)
        st = T("a trace with structure makes blame cheap", 28, GREEN).shift(UP * 1.2)
        self.mid(s, 2, 0.6, FadeIn(st), rt=0.5)
        self.close(s)

        # 7 · The MAST list
        s = "mast"; self.title(7, "The MAST list")
        h = T("1,600+ traces, 7 frameworks: 14 failure modes in 3 groups", 28, DIM).shift(UP * 2.2)
        self.go(s, 0, FadeIn(h), rt=0.6)
        g3 = VGroup(*[VGroup(node(a, c, w=3.6, h=0.8, size=26), T(b, 24, INK)).arrange(DOWN, buff=0.3) for a, b, c in [
            ("system design", "step repetition: the most common", BLUE), ("misalignment", "says one thing, does another", GOLD), ("task verification", "no checks, or weak checks", RED)]]).arrange(RIGHT, buff=0.5).shift(UP * 0.0)
        self.go(s, 1, FadeIn(g3[0]), rt=0.5)
        self.mid(s, 1, 0.4, FadeIn(g3[1]), rt=0.5)
        self.mid(s, 1, 0.75, FadeIn(g3[2]), rt=0.5)
        self.close(s)

        # 8 · The failures you meet
        s = "map"; self.title(8, "The failures you meet")
        r = VGroup(*[VGroup(T(a, 26, INK), T(b, 26, c)).arrange(RIGHT, buff=0.4) for a, b, c in [
            ("ticket drops the payment ID:", "information withholding", GOLD), ("the same ticket twice:", "step repetition", BLUE),
            ("back and forth, no end:", "ignores the stop conditions", BLUE), ("fee question to billing:", "disobeys the task", RED)]]).arrange(DOWN, buff=0.35, aligned_edge=LEFT).shift(UP * 0.5)
        self.go(s, 0, FadeIn(r[0]), rt=0.5)
        self.mid(s, 0, 0.6, FadeIn(r[1]), rt=0.5)
        self.go(s, 1, FadeIn(r[2]), rt=0.5)
        self.mid(s, 1, 0.55, FadeIn(r[3]), rt=0.5)
        nm = T("no MAST mode: two writes to the state conflict; LangGraph raises an error", 26, VIOLET).shift(DOWN * 1.9)
        self.go(s, 2, FadeIn(nm), rt=0.6)
        self.close(s)

        # 9 · Prompts are not enough
        s = "fixes"; self.title(9, "Prompts are not enough")
        p = VGroup(T("better prompts + a verification step", 30, INK), T("at most +15.6% success", 40, GOLD)).arrange(DOWN, buff=0.3).shift(UP * 1.0)
        self.go(s, 0, FadeIn(p[0]), rt=0.5)
        self.mid(s, 0, 0.5, FadeIn(p[1]), rt=0.5)
        fx = T("pair each prompt fix with a check in code; keep the case in your test set", 26, GREEN).shift(DOWN * 1.0)
        self.go(s, 1, FadeIn(fx), rt=0.6)
        self.close(s)

        # 10 · The moral
        s = "moral"; self.title(10, "The moral")
        it = rows([("read the trace from the start", GREEN), ("fix the first bad event", GREEN), ("code walks the checks to name the owner", GOLD), ("know the common failures by name; guard each in code", BLUE)], 30, 0.3).shift(UP * 0.6)
        self.go(s, 0, LaggedStart(*[FadeIn(x_, shift=RIGHT * 0.2) for x_ in it], lag_ratio=0.6), rt=2.8)
        n = T("Next: the fix loop, and the gate that keeps it fixed", 28, GOLD).to_edge(DOWN, buff=0.6)
        self.go(s, 1, FadeIn(n), rt=0.5)
        self.close(s)
