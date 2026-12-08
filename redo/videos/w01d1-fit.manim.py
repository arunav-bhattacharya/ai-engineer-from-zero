"""3Blue1Brown-style twin of "Why your backend skills carry over" (w01d1-fit), Manim CE with LaTeX.
Each scene waits for its narration lines by their start times in the timeline, and is padded to its exact length.
render: TIMELINE=.../w01d1-fit.timeline.json manim -r 2560,1440 --fps 30 w01d1-fit.manim.py Fit"""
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


class Fit(Scene):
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
        you = T("You, a backend developer at PayRiver:", 32, DIM).to_edge(UP, buff=1.3)
        know = VGroup(*[node(t, BLUE, w=2.3, h=0.8, size=26) for t in ["APIs", "retries", "Postgres", "logs"]]).arrange(RIGHT, buff=0.4).next_to(you, DOWN, buff=0.5)
        self.go(s, 0, FadeIn(you), LaggedStart(*[FadeIn(k, shift=UP * 0.15) for k in know], lag_ratio=0.3), rt=1.6)
        m = node("+ a model", VIOLET, w=2.6, h=0.8, size=28).next_to(know, DOWN, buff=0.7)
        q = T("Do you start from zero?", 40, GOLD).next_to(m, DOWN, buff=0.7)
        self.go(s, 1, FadeIn(m, shift=UP * 0.2))
        self.play(Write(q), run_time=0.8)
        h = T("Hold that question.", 30, GREEN).to_edge(DOWN, buff=0.6)
        self.go(s, 2, FadeIn(h))
        self.close(s)

        # 2 · One unusual dependency
        s = "dep"; self.title(2, "One unusual dependency")
        be, api = node("your backend", BLUE, w=3.0), node("the model API", VIOLET, w=3.2)
        row = VGroup(be, api).arrange(RIGHT, buff=1.6).to_edge(UP, buff=1.6)
        ar = arrow(be, api)
        self.go(s, 0, FadeIn(be), GrowArrow(ar), FadeIn(api))
        props = self.rows([("It is slow.", GOLD), ("It costs money on every call.", GOLD), ("And worse, it is sometimes wrong.", RED)], 32, 0.3).next_to(row, DOWN, buff=0.7)
        self.go(s, 1, LaggedStart(*[FadeIn(p, shift=RIGHT * 0.2) for p in props], lag_ratio=0.7), rt=2.6)
        ads = T("The ads ask for the skills that handle this: retries, cost control.", 30, GREEN).to_edge(DOWN, buff=0.6)
        self.go(s, 2, Write(ads))
        self.close(s)

        # 3 · A brilliant contractor
        s = "contractor"; self.title(3, "A brilliant contractor")
        c = T("A brilliant contractor: slow, charges for every job, now and then wrong.", 32, INK).to_edge(UP, buff=1.3)
        self.go(s, 0, Write(c), rt=1.2)
        hab = self.rows([("give clear instructions", GREEN), ("ask again when no reply comes", GREEN), ("never pay for one job twice", GREEN), ("keep a written record", GREEN)], 32, 0.3)
        hab.next_to(c, DOWN, buff=0.7)
        self.go(s, 1, LaggedStart(*[FadeIn(h, shift=RIGHT * 0.2) for h in hab], lag_ratio=0.8), rt=4.0)
        mp = T("contractor = the model API    ·    your habits = your backend skills", 30, VIOLET).to_edge(DOWN, buff=0.6)
        self.go(s, 2, Write(mp))
        self.close(s)

        # 4 · Map the skills
        s = "map"; self.title(4, "Map the skills")
        h = T("The course reads the ads. It is not a survey result.", 30, DIM).to_edge(UP, buff=1.3)
        self.go(s, 0, FadeIn(h))
        pairs = [("API design", "tool design: clear names and inputs"), ("retries, rate limits", "the same, for any unreliable dependency"),
                 ("idempotency", "matters more: an agent can call a tool twice")]
        Lc = VGroup(*[T(a, 32, BLUE) for a, b in pairs]).arrange(DOWN, aligned_edge=RIGHT, buff=0.55).next_to(h, DOWN, buff=0.8).shift(LEFT * 3.2)
        Rc = VGroup()
        for l, (a, b) in zip(Lc, pairs):
            Rc.add(T(b, 30, GREEN).next_to(l, RIGHT, buff=1.3))
        arr = VGroup(*[Arrow(l.get_right(), r.get_left(), buff=0.15, stroke_width=3, color=DIM, max_tip_length_to_length_ratio=0.2) for l, r in zip(Lc, Rc)])
        for i in range(3):
            self.go(s, i + 1, FadeIn(Lc[i]), GrowArrow(arr[i]), FadeIn(Rc[i]), rt=0.8)
        self.close(s)

        # 5 · Three more
        s = "more"; self.title(5, "Three more")
        pairs = [("durable workflows (Temporal)", "long agent runs, human approval steps"), ("SQL and Postgres", "vector search, and test sets"), ("tracing", "the raw material for evals")]
        Lc = VGroup(*[T(a, 32, BLUE) for a, b in pairs]).arrange(DOWN, aligned_edge=RIGHT, buff=0.6).to_edge(UP, buff=1.8).shift(LEFT * 2.6)
        Rc = VGroup()
        for l, (a, b) in zip(Lc, pairs):
            Rc.add(T(b, 30, GREEN).next_to(l, RIGHT, buff=1.3))
        arr = VGroup(*[Arrow(l.get_right(), r.get_left(), buff=0.15, stroke_width=3, color=DIM, max_tip_length_to_length_ratio=0.2) for l, r in zip(Lc, Rc)])
        for i in range(3):
            self.go(s, i, FadeIn(Lc[i]), GrowArrow(arr[i]), FadeIn(Rc[i]), rt=0.8)
        self.close(s)

        # 6 · What is new
        s = "new"; self.title(6, "What is new")
        h = T("Same input, different output.", 38, INK).to_edge(UP, buff=1.3)
        self.go(s, 0, Write(h))
        q = T("“When is my bill due?”  (asked twice)", 32, GOLD).next_to(h, DOWN, buff=0.6)
        self.go(s, 1, FadeIn(q))
        r = self.rows([("run 1:  “It is due on the 5th.”", BLUE), ("run 2:  “Your payment is due March 5.”", BLUE)], 32, 0.3).next_to(q, DOWN, buff=0.5)
        self.go(s, 2, LaggedStart(*[FadeIn(x, shift=RIGHT * 0.2) for x in r], lag_ratio=0.8), rt=2.4)
        ae = T("<tt>assertEquals</tt>: fails on one right answer", 30, RED).next_to(r, DOWN, buff=0.6)
        self.go(s, 3, FadeIn(ae))
        ev = T("an eval: gives the 5th as the due date  →  pass", 30, GREEN).next_to(ae, DOWN, buff=0.3)
        self.go(s, 4, FadeIn(ev))
        self.close(s)

        # 7 · The moral
        s = "moral"; self.title(7, "The moral")
        q = T("Do you start from zero? No.", 38, INK).to_edge(UP, buff=1.3)
        self.go(s, 0, Write(q))
        k = T("Much of an AI system is backend work that you already know.", 32, GREEN).next_to(q, DOWN, buff=0.7)
        self.go(s, 1, FadeIn(k))
        n = self.rows([("New: a dependency that can answer in a different way each time.", VIOLET), ("“How an LLM writes text” shows where that variation comes from.", DIM)], 30, 0.3).next_to(k, DOWN, buff=0.6)
        self.go(s, 2, FadeIn(n[0]))
        self.play(FadeIn(n[1]), run_time=0.6)
        st = T("You start from a strong place.", 34, GOLD).to_edge(DOWN, buff=0.7)
        self.go(s, 3, Write(st))
        self.close(s)
