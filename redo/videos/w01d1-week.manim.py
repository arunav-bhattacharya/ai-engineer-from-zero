"""3Blue1Brown-style twin of "A typical week on an AI team" (w01d1-week), Manim CE with LaTeX.
Each scene waits for its narration lines by their start times in the timeline, and is padded to its exact length.
render: TIMELINE=.../w01d1-week.timeline.json manim -r 2560,1440 --fps 30 w01d1-week.manim.py Week"""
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


def hbar(label, p, color, unit=9.0, size=28, val=None):
    """One labelled horizontal bar: label | bar of length p * unit | value."""
    lab = T(label, size, INK)
    bar = Rectangle(width=max(0.04, p * unit), height=0.34, stroke_width=0, fill_color=color, fill_opacity=0.85)
    v = T(val if val is not None else f"{round(p * 100, 1)}%", size - 2, color)
    return lab, bar, v


class Week(Scene):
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

    def rows(self, items, size=32, buff=0.28):
        return VGroup(*[T(t, size, c) for t, c in items]).arrange(DOWN, aligned_edge=LEFT, buff=buff)

    def chart(self, data, unit, x0=-2.2, top=1.6, step=0.62, size=28):
        """Bars that start at x0, one row per item: (label, p, color, shown value)."""
        labs, bars, vals = VGroup(), VGroup(), VGroup()
        for i, (label, p, col, val) in enumerate(data):
            lab, bar, v = hbar(label, p, col, unit, size, val)
            y = top - i * step
            lab.move_to([x0 - 0.3, y, 0], aligned_edge=RIGHT)
            bar.move_to([x0, y, 0], aligned_edge=LEFT)
            v.next_to(bar, RIGHT, buff=0.2)
            labs.add(lab); bars.add(bar); vals.add(v)
        return labs, bars, vals

    def construct(self):
        # 1 · The question
        s = "ask"; self.title(1, "The question")
        q = T("What does the work look like, day by day?", 38, INK).to_edge(UP, buff=1.3)
        self.go(s, 0, Write(q))
        p = T("Prompts, all day long?", 40, GOLD).next_to(q, DOWN, buff=0.6)
        self.go(s, 1, FadeIn(p, shift=UP * 0.2))
        sk = self.rows([("No study measures how AI engineers spend their hours.", RED),
                        ("So this picture is a sketch: job ads, and practitioners who write about their work.", DIM)], 30, 0.3).next_to(p, DOWN, buff=0.8)
        self.go(s, 2, FadeIn(sk[0]))
        self.play(FadeIn(sk[1]), run_time=0.6)
        self.close(s)

        # 2 · A team and a mechanic
        s = "team"; self.title(2, "A team and a mechanic")
        cu, bot, llm = node("Customers", GOLD, w=2.6), node("PayRiver assistant", BLUE, w=3.4), node("A model", VIOLET, w=2.2)
        row = VGroup(cu, bot, llm).arrange(RIGHT, buff=1.0).to_edge(UP, buff=1.5)
        a1, a2 = arrow(cu, bot), arrow(bot, llm)
        self.go(s, 0, FadeIn(row), GrowArrow(a1), GrowArrow(a2))
        q = T("“When is my bill due?”", 30, GOLD).next_to(cu, DOWN, buff=0.4)
        wr = T("not always right", 30, RED).next_to(bot, DOWN, buff=0.4)
        self.go(s, 1, FadeIn(q))
        self.play(FadeIn(wr), run_time=0.6)
        mech = VGroup(*[node(t, DIM, w=2.6, h=0.8, size=26) for t in ["listen", "find the fault", "fix, test drive", "hand back keys"]]).arrange(RIGHT, buff=0.5)
        mech.next_to(VGroup(q, wr), DOWN, buff=0.9).set_x(0)
        ml = T("A car mechanic's week", 30, INK).next_to(mech, UP, buff=0.3)
        self.go(s, 2, FadeIn(ml), LaggedStart(*[FadeIn(m, shift=RIGHT * 0.2) for m in mech], lag_ratio=0.5), rt=2.2)
        same = T("The AI team works the same way.", 32, GREEN).to_edge(DOWN, buff=0.6)
        self.go(s, 3, Write(same))
        self.close(s)

        # 3 · Days 1 and 2
        s = "read"; self.title(3, "Days 1 and 2")
        d1 = T("<b>Monday</b>    Read 40 real conversations. Note each place where the assistant went wrong.", 30, INK).to_edge(UP, buff=1.3)
        self.go(s, 0, FadeIn(d1))
        m1 = T("conversations = the complaints", 28, VIOLET).next_to(d1, DOWN, buff=0.3)
        self.go(s, 1, FadeIn(m1))
        d2 = T("<b>Tuesday</b>    Group the notes: the most common fault.", 30, INK).next_to(m1, DOWN, buff=0.6)
        data = [("found the wrong document", .62, RED), ("group 2", .3, DIM), ("group 3", .16, DIM), ("group 4", .16, DIM)]
        bars = VGroup()
        for i, (lab, p, col) in enumerate(data):
            b = Rectangle(width=p * 8, height=0.34, stroke_width=0, fill_color=col, fill_opacity=0.85)
            t = T(lab, 26, INK)
            bars.add(VGroup(t, b))
        for i, g in enumerate(bars):
            g[0].move_to([-1.6, -0.35 - i * 0.55, 0], aligned_edge=RIGHT)
            g[1].move_to([-1.3, -0.35 - i * 0.55, 0], aligned_edge=LEFT)
        self.go(s, 2, FadeIn(d2), LaggedStart(*[AnimationGroup(FadeIn(g[0]), GrowFromEdge(g[1], LEFT)) for g in bars], lag_ratio=0.4), rt=2.0)
        foc = T("Focus of the week: retrieval. It finds the right document to hand the model.", 28, GREEN).to_edge(DOWN, buff=0.5)
        self.go(s, 3, Write(foc))
        self.close(s)

        # 4 · Days 3 and 4
        s = "fix"; self.title(4, "Days 3 and 4")
        d3 = T("<b>Wednesday</b>    Change how the documents split into small pieces.", 30, INK).to_edge(UP, buff=1.3)
        doc = Rectangle(width=1.4, height=1.8, color=BLUE, fill_opacity=0.15).shift(LEFT * 4 + UP * 0.3)
        pieces = VGroup(*[Rectangle(width=1.4, height=0.5, color=c, fill_opacity=0.25) for c in (BLUE, GREEN, GOLD)]).arrange(DOWN, buff=0.15).shift(LEFT * 1.6 + UP * 0.3)
        ar = Arrow(doc.get_right(), pieces.get_left(), buff=0.15, stroke_width=4, color=INK, max_tip_length_to_length_ratio=0.2)
        self.go(s, 0, FadeIn(d3), FadeIn(doc))
        self.play(GrowArrow(ar), FadeIn(pieces), run_time=0.8)
        suite = node("eval suite: 10 new test cases", GREEN, w=5.0, size=26).shift(RIGHT * 2.9 + UP * 0.3)
        ar2 = Arrow(pieces.get_right(), suite.get_left(), buff=0.15, stroke_width=4, color=INK, max_tip_length_to_length_ratio=0.2)
        chk = T("saved questions, a check on each answer", 26, DIM).next_to(suite, DOWN, buff=0.25)
        self.go(s, 1, GrowArrow(ar2), FadeIn(suite), FadeIn(chk))
        td = T("the test drive: it runs again after every change", 28, VIOLET).next_to(chk, DOWN, buff=0.3)
        self.go(s, 2, FadeIn(td))
        d4 = T("<b>Thursday</b>    A cheaper model, the same evals: compare quality and cost.", 30, INK).to_edge(DOWN, buff=0.6)
        self.go(s, 3, Write(d4))
        self.close(s)

        # 5 · Friday, and all week
        s = "ship"; self.title(5, "Friday, and all week")
        d5 = T("<b>Friday</b>    Ship the change behind a feature flag.", 30, INK).to_edge(UP, buff=1.3)
        self.go(s, 0, FadeIn(d5))
        w = self.rows([("watch the traces: step-by-step logs of each request", BLUE), ("watch the cost dashboard", BLUE)], 30, 0.3).next_to(d5, DOWN, buff=0.6)
        self.go(s, 1, LaggedStart(*[FadeIn(x, shift=RIGHT * 0.2) for x in w], lag_ratio=0.6), rt=1.6)
        k = T("hand back the keys, and keep listening to the car", 28, VIOLET).next_to(w, DOWN, buff=0.5)
        self.go(s, 2, FadeIn(k))
        aw = T("<b>All week</b>    Agree with product and legal: what the assistant can say, and what it must never say.", 28, GOLD).to_edge(DOWN, buff=0.6)
        self.go(s, 3, Write(aw), rt=1.2)
        self.close(s)

        # 6 · Make a guess
        s = "guess"; self.title(6, "Make a guess")
        q = T("How much of that week was prompt writing? Pause, and make a guess.", 32, VIOLET).to_edge(UP, buff=1.3)
        self.go(s, 0, Write(q))
        a = T("Very little. Most of the week: read, measure and fix.", 32, INK).next_to(q, DOWN, buff=0.5)
        self.go(s, 1, FadeIn(a))
        ring = Circle(radius=1.1, color=DIM, stroke_width=6).shift(LEFT * 3.2 + DOWN * 0.9)
        arc = Arc(radius=1.1, start_angle=PI / 2, angle=-TAU * 0.7, color=GREEN, stroke_width=12).move_arc_center_to(ring.get_center())
        pct = T("60 to 80%", 34, GREEN).move_to(ring)
        who = self.rows([("Hamel Husain and Shreya Shankar:", INK), ("of their development time goes to", DIM), ("error analysis and evaluation", GREEN)], 30, 0.2).next_to(ring, RIGHT, buff=0.8)
        self.go(s, 2, Create(ring), FadeIn(who[0]))
        self.play(Create(arc), FadeIn(pct), FadeIn(who[1:]), run_time=1.4)
        ea = T("error analysis: read real outputs, and sort the failures into types", 28, VIOLET).to_edge(DOWN, buff=0.5)
        self.go(s, 3, Write(ea))
        self.close(s)

        # 7 · Ads lag the work
        s = "gap"; self.title(7, "Ads lag the work")
        q = T("So the ads ask for evals, right? Well, barely.", 34, INK).to_edge(UP, buff=1.3)
        self.go(s, 0, Write(q))
        labs, bars, vals = VGroup(), VGroup(), VGroup()
        for i, (lab, p, col, val) in enumerate([("time on evals, in practice", .7, GREEN, "60 to 80%"), ("January 2026 ads that mention evaluation", .045, RED, "4.5%")]):
            l = T(lab, 28, INK).move_to([-0.6, 0.6 - i * 0.9, 0], aligned_edge=RIGHT)
            b = Rectangle(width=max(0.06, p * 7), height=0.4, stroke_width=0, fill_color=col, fill_opacity=0.85).move_to([-0.3, 0.6 - i * 0.9, 0], aligned_edge=LEFT)
            v = T(val, 28, col).next_to(b, RIGHT, buff=0.2)
            labs.add(l); bars.add(b); vals.add(v)
        self.play(FadeIn(labs[0]), GrowFromEdge(bars[0], LEFT), FadeIn(vals[0]), run_time=0.8)
        self.go(s, 1, FadeIn(labs[1]), GrowFromEdge(bars[1], LEFT), FadeIn(vals[1]))
        g = self.rows([("Job ads seem to lag behind the real work.", GOLD), ("Good news: few candidates prepare for it.", GREEN)], 30, 0.25).next_to(VGroup(labs, bars), DOWN, buff=0.7)
        self.go(s, 2, FadeIn(g[0]))
        self.play(FadeIn(g[1]), run_time=0.6)
        gr = T("Guardrail: the week is a sketch. No study measures it.", 30, RED).to_edge(DOWN, buff=0.5)
        self.go(s, 3, Write(gr))
        self.close(s)

        # 8 · The moral
        s = "moral"; self.title(8, "The moral")
        q = T("Prompts all day? No.", 38, INK).to_edge(UP, buff=1.3)
        self.go(s, 0, Write(q))
        m = T("Read the outputs, measure, and fix.", 40, GREEN).next_to(q, DOWN, buff=0.7)
        self.go(s, 1, Write(m))
        days = VGroup(*[node(t, c, w=2.55, h=0.8, size=22) for t, c in [("Monday: read", GOLD), ("Tuesday: group", GOLD), ("Wednesday: fix", BLUE), ("Thursday: compare", BLUE), ("Friday: ship", GREEN)]]).arrange(RIGHT, buff=0.12)
        days.next_to(m, DOWN, buff=0.8)
        mech = T("like the mechanic: listen, find the fault, fix, test, watch", 28, VIOLET).next_to(days, DOWN, buff=0.4)
        self.go(s, 2, LaggedStart(*[FadeIn(d, shift=RIGHT * 0.2) for d in days], lag_ratio=0.35), FadeIn(mech), rt=2.0)
        nx = T("Next: why your backend skills carry over.", 30, DIM).to_edge(DOWN, buff=0.6)
        self.go(s, 3, FadeIn(nx))
        self.close(s)
