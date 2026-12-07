"""3Blue1Brown-style twin of "Sort errors by who has to act" (w03d5-sort), Manim CE with LaTeX.
Each scene waits for its narration lines by their start times in the timeline, and is padded to its exact length.
render: TIMELINE=.../w03d5-sort.timeline.json manim -r 2560,1440 --fps 30 w03d5-sort.manim.py SortErrors"""
import json, os
from manim import *

TL = json.load(open(os.environ["TIMELINE"]))
SC = {s["id"]: s for s in TL["scenes"]}
BG, INK, DIM = "#0f1013", "#ece6da", "#6b6f7a"
BLUE, GREEN, RED, GOLD, VIOLET = "#58c4dd", "#83c167", "#fc6255", "#f0c674", "#b294f0"
config.background_color = BG

# Scripts write plain text with a little markup; tex() turns it into LaTeX, so "$5" stays a price, not math.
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


class SortErrors(Scene):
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

    def bubble(self, text, color, size=30):
        t = T(text, size, color)
        box = RoundedRectangle(corner_radius=0.2, width=t.width + 0.5, height=t.height + 0.4, stroke_color=color, stroke_width=2.5, fill_color=color, fill_opacity=0.1)
        return VGroup(box, t)


    def marks(self, outcomes, anchor):  # a row of small dots: False = a failed try, True = a success
        dots = VGroup(*[Dot(radius=0.11, color=GREEN if ok else RED) for ok in outcomes]).arrange(RIGHT, buff=0.22)
        return dots.next_to(anchor, RIGHT, buff=0.5)

    def construct(self):
        # 1 · The question
        s = "ask"; self.title(1, "The question")
        notes, code, model = node("Dispute notes", GOLD, w=2.8), node("Your code", GREEN, w=2.6), node("Claude", BLUE, w=2.2)
        VGroup(notes, code, model).arrange(RIGHT, buff=1.6).shift(UP * 0.4)
        a1, a2 = arrow(notes, code, GOLD), arrow(code, model)
        errs = VGroup(T("<tt>400</tt>", 34, RED), T("<tt>529</tt>", 34, RED), T("<tt>429</tt>", 34, RED)).arrange(RIGHT, buff=1.0).next_to(VGroup(code, model), DOWN, buff=0.9)
        self.go(s, 0, FadeIn(notes), FadeIn(code), FadeIn(model), GrowArrow(a1), GrowArrow(a2))
        self.play(LaggedStart(*[FadeIn(e, shift=DOWN * 0.2) for e in errs], lag_ratio=0.5), run_time=1.6)
        hd = T("How many retries can ever work?", 40).to_edge(UP, buff=1.2)
        self.go(s, 1, Write(hd))
        self.close(s)

        # 2 · The loop we all wrote
        s = "loop"; self.title(2, "The loop we all wrote")
        code = T("<tt>except Exception: sleep(2); try again</tt>", 32, INK).to_edge(UP, buff=1.2)
        self.go(s, 0, FadeIn(code, shift=DOWN * 0.2))
        rows = VGroup(T("<tt>400</tt>  invalid request", 32, RED), T("<tt>429</tt>  spend cap", 32, RED), T("<tt>529</tt>  overloaded", 32, GREEN)).arrange(DOWN, aligned_edge=LEFT, buff=0.55).shift(LEFT * 2.6 + DOWN * 0.1)
        m = [self.marks([False] * 5, rows[0]), self.marks([False] * 5, rows[1]), self.marks([False, True], rows[2])]
        for r, mk in zip(rows, m):
            mk.align_to(m[0], LEFT)
        self.go(s, 1, FadeIn(rows[0]), LaggedStart(*[FadeIn(d) for d in m[0]], lag_ratio=0.4), rt=1.6)
        self.go(s, 2, FadeIn(rows[1]), LaggedStart(*[FadeIn(d) for d in m[1]], lag_ratio=0.4), rt=1.6)
        self.go(s, 3, FadeIn(rows[2]), LaggedStart(*[FadeIn(d) for d in m[2]], lag_ratio=0.6), rt=1.0)
        tail = T("One error in three was worth a retry.", 34, GOLD).to_edge(DOWN, buff=0.7)
        self.play(Write(tail), run_time=0.8)
        self.close(s)

        # 3 · A busy helpline
        s = "helpline"; self.title(3, "A busy helpline")
        hd = T("Think of a busy helpline.", 42).to_edge(UP, buff=1.2)
        self.go(s, 0, Write(hd))
        lines = [("busy signal", "call again", "<tt>529</tt>, <tt>429</tt>", GOLD),
                 ("wrong number", "fix the number", "<tt>400</tt>, <tt>401</tt>, <tt>404</tt>", RED),
                 ("line suspended", "pay the bill", "spend cap", VIOLET)]
        rows = VGroup(*[VGroup(T(a, 32, c), T("→  " + b, 32, INK), T("=  " + d, 32, c)).arrange(RIGHT, buff=0.5) for a, b, d, c in lines]).arrange(DOWN, aligned_edge=LEFT, buff=0.6).shift(DOWN * 0.2)
        for i in range(3):
            self.go(s, i + 1, FadeIn(rows[i], shift=RIGHT * 0.2))
        self.close(s)

        # 4 · Who has to act?
        s = "groups"; self.title(4, "Who has to act?")
        hd = T("Who has to act before a retry can work?", 40).to_edge(UP, buff=1.2)
        self.go(s, 0, Write(hd))
        boxes = VGroup(node("You fix the request", RED, w=3.9), node("You wait, then retry", GOLD, w=3.9), node("A human acts", VIOLET, w=3.9)).arrange(RIGHT, buff=0.35).shift(UP * 0.2)
        codes = VGroup(T("<tt>400 401 403 404</tt>", 28, RED), T("<tt>429 5xx 529</tt>, timeouts", 28, GOLD), T("spend cap, billing", 28, VIOLET))
        for c, b in zip(codes, boxes):
            c.next_to(b, DOWN, buff=0.35)
        self.go(s, 1, LaggedStart(*[FadeIn(VGroup(b, c), shift=UP * 0.2) for b, c in zip(boxes, codes)], lag_ratio=0.4), rt=1.6)
        only = T("Only the middle group gets a retry.", 34, GREEN).to_edge(DOWN, buff=0.8)
        self.go(s, 2, boxes[1][0].animate.set_stroke(GREEN, width=6), boxes[0].animate.set_opacity(0.4), boxes[2].animate.set_opacity(0.4), Write(only))
        self.close(s)

        # 5 · One code, two groups
        s = "twice"; self.title(5, "One code, two groups")
        q = T("<tt>429</tt> always means wait?", 42).to_edge(UP, buff=1.2)
        self.go(s, 0, Write(q))
        src = T("<tt>429</tt>", 48, INK).shift(LEFT * 4.2 + DOWN * 0.2)
        up = T("<tt>rate_limit_error</tt>  →  wait, then retry", 30, GOLD).shift(RIGHT * 1.6 + UP * 0.7)
        dn = T("<tt>enforced_spend_limit_reached</tt>  →  stop", 30, RED).shift(RIGHT * 1.6 + DOWN * 1.1)
        au, ad = Arrow(src.get_right(), up.get_left(), buff=0.2, color=GOLD, stroke_width=4), Arrow(src.get_right(), dn.get_left(), buff=0.2, color=RED, stroke_width=4)
        self.play(FadeIn(src), GrowArrow(au), FadeIn(up), run_time=0.8)
        self.go(s, 1, GrowArrow(ad), FadeIn(dn))
        rd = T("Read the details: <tt>error.details.error_code</tt>", 32, VIOLET).to_edge(DOWN, buff=1.4)
        self.go(s, 2, FadeIn(rd))
        mt = T("Match the class or the type. Never the message text.", 32, INK).to_edge(DOWN, buff=0.6)
        self.go(s, 3, Write(mt))
        self.close(s)

        # 6 · What the SDK does
        s = "sdk"; self.title(6, "What the SDK does")
        q = T("When your code sees an error, how many tries happened?", 38).to_edge(UP, buff=1.2)
        self.go(s, 0, Write(q))
        ax = NumberLine(x_range=[0, 2, 0.5], length=9, include_numbers=True, font_size=24, color=DIM).shift(DOWN * 0.2)
        unit = T("seconds", 24, DIM).next_to(ax, RIGHT, buff=0.3)
        ticks = VGroup(*[Dot(ax.n2p(t), radius=0.13, color=RED) for t in (0, 0.5, 1.5)])
        labs = VGroup(T("try 1", 28, INK), T("retry 1", 28, GOLD), T("retry 2", 28, GOLD))
        for l, d in zip(labs, ticks):
            l.next_to(d, UP, buff=0.35)
        three = T("Three tries: the first, plus two retries.", 34, GREEN).to_edge(DOWN, buff=1.4)
        self.go(s, 1, Create(ax), FadeIn(unit), LaggedStart(*[FadeIn(VGroup(d, l)) for d, l in zip(ticks, labs)], lag_ratio=0.5), rt=1.6)
        self.play(Write(three), run_time=0.7)
        ra = T("<tt>retry-after</tt> first. Else about 0.5 s, then double, up to 8 s, plus jitter.", 28, VIOLET).next_to(ax, DOWN, buff=0.5)
        self.go(s, 2, FadeIn(ra))
        to = T("Default timeout: 10 minutes", 34, RED).to_edge(DOWN, buff=0.6)
        self.go(s, 3, FadeIn(to))
        self.close(s)

        # 7 · Catch it right
        s = "catch"; self.title(7, "Catch it right")
        c1 = T("<tt>client = anthropic.Anthropic(timeout=20.0, max_retries=0)</tt>", 28, INK).to_edge(UP, buff=1.4)
        self.go(s, 0, FadeIn(c1, shift=DOWN * 0.2))
        e1 = T("<tt>except anthropic.OverloadedError</tt>    the 529, its own class", 30, GREEN)
        e2 = T("<tt>except anthropic.InternalServerError</tt>    misses the 529", 30, RED)
        g = VGroup(e1, e2).arrange(DOWN, aligned_edge=LEFT, buff=0.45).shift(UP * 0.1)
        self.go(s, 1, FadeIn(e1, shift=RIGHT * 0.2))
        self.play(FadeIn(e2, shift=RIGHT * 0.2), run_time=0.6)
        sc = T("A spend-cap <tt>429</tt> fails both SDK retries. Stop, and alert a human.", 32, VIOLET).to_edge(DOWN, buff=0.9)
        self.go(s, 2, FadeIn(sc))
        self.close(s)

        # 8 · The moral
        s = "moral"; self.title(8, "The moral")
        q = T("Three errors. One question: who has to act?", 40).to_edge(UP, buff=1.2)
        self.go(s, 0, Write(q))
        m = VGroup(T("Fix the request.", 38, RED), T("Wait and retry.", 38, GOLD), T("Stop, and call a human.", 38, VIOLET)).arrange(DOWN, buff=0.4).shift(UP * 0.1)
        self.go(s, 1, LaggedStart(*[FadeIn(x, shift=UP * 0.2) for x in m], lag_ratio=0.4), rt=1.4)
        tail = T("Sort first. Retry only what clears with time.", 36, GREEN).to_edge(DOWN, buff=0.7)
        self.go(s, 2, Write(tail))
        self.close(s)
        self.until(TL["duration"])
