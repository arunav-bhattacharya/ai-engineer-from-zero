"""3Blue1Brown-style twin of "A rule you can use: checkers, briefs and cost" (w09d3-rule), Manim CE with LaTeX.
Each scene waits for its narration lines by their start times in the timeline, and is padded to its exact length.
Example prices $3 per million input, $15 per million output: one agent 20,000 in + 500 out, about 7 cents; five workers 6,000 in + 300 out each, lead 3,000 in + 400 out, about 13 cents.
render: TIMELINE=.../w09d3-rule.timeline.json manim -r 2560,1440 --fps 30 w09d3-rule.manim.py SplitRule"""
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


class SplitRule(Scene):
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
        # 1 · When a split works
        s = "pickup"; self.title(1, "When a split works")
        bx, ar = chain(["planner", "payer", "notifier"], [VIOLET, GOLD, GREEN], w=2.6, buff=0.8)
        VGroup(bx, ar).shift(UP * 1.2)
        one = T("each step needs the last: one agent", 28, INK).next_to(bx, DOWN, buff=0.4)
        self.go(s, 0, FadeIn(bx), Create(ar), FadeIn(one), rt=0.8)
        q = T("When the parts are independent, what makes a split work?", 30, GOLD).shift(DOWN * 1.4)
        self.go(s, 1, FadeIn(q), rt=0.6)
        self.close(s)

        # 2 · The rule
        s = "rule"; self.title(2, "The rule")
        r = T("Split only work whose parts do not depend on each other.", 34, GOLD).shift(UP * 1.8)
        self.go(s, 0, Write(r), rt=1.0)
        a = VGroup(T("parallel, separable", 30, GREEN), T("a lead, workers, a checker on every result", 26, INK)).arrange(DOWN, buff=0.2).shift(LEFT * 3.3 + DOWN * 0.3)
        b = VGroup(T("steps depend on each other", 30, BLUE), T("one agent, good tools, a short history", 26, INK)).arrange(DOWN, buff=0.2).shift(RIGHT * 3.3 + DOWN * 0.3)
        self.go(s, 1, FadeIn(a), rt=0.5)
        self.mid(s, 1, 0.55, FadeIn(b), rt=0.5)
        self.close(s)

        # 3 · Sort two jobs
        s = "sort"; self.title(3, "Sort two jobs")
        bx, ar = chain(["find bill", "check amount", "schedule", "confirm"], [BLUE, BLUE, BLUE, BLUE], w=2.6, buff=0.5, size=26)
        VGroup(bx, ar).shift(UP * 1.3)
        pl = T("payment flow: one agent", 28, BLUE).next_to(bx, DOWN, buff=0.3)
        self.go(s, 0, LaggedStart(*[FadeIn(b_) for b_ in bx], lag_ratio=0.3), Create(ar), rt=1.2)
        self.mid(s, 0, 0.7, FadeIn(pl), rt=0.4)
        ws = VGroup(*[node(f"payee {k}", GREEN, w=1.8, h=0.6, size=22) for k in "ABCD"]).arrange(RIGHT, buff=0.3).shift(LEFT * 1.4 + DOWN * 1.3)
        sm = node("summary", GOLD, w=2.2, h=0.6, size=22).shift(RIGHT * 4.2 + DOWN * 1.3)
        sl = T("statement review: it splits", 28, GREEN).next_to(ws, DOWN, buff=0.3)
        self.go(s, 1, FadeIn(ws), rt=0.6)
        self.mid(s, 1, 0.6, FadeIn(sm), GrowArrow(arr(ws, sm)), FadeIn(sl), rt=0.6)
        self.close(s)

        # 4 · A vague brief
        s = "vague"; self.title(4, "A vague brief")
        b = node("“Look at these bills.”", DIM, w=4.6).shift(UP * 1.4)
        self.go(s, 0, FadeIn(b), rt=0.5)
        e = T("early Anthropic research system", 28, DIM).shift(UP * 0.1)
        fx = VGroup(T("50 subagents for simple queries", 30, RED), T("the same work done twice", 30, RED)).arrange(RIGHT, buff=1.2).shift(DOWN * 1.0)
        self.go(s, 1, FadeIn(e), rt=0.5)
        self.mid(s, 1, 0.4, FadeIn(fx[0]), rt=0.5)
        self.mid(s, 1, 0.75, FadeIn(fx[1]), rt=0.5)
        self.close(s)

        # 5 · A card from the head cook
        s = "card"; self.title(5, "A card from the head cook")
        cd = VGroup(T("“Cut the carrots in small cubes,", 28, INK), T("with the big knife, into the blue bowl,", 28, INK), T("and stop there.”", 28, INK)).arrange(DOWN, buff=0.15)
        cdb = VGroup(SurroundingRectangle(cd, buff=0.3, color=GOLD, corner_radius=0.1), cd).shift(LEFT * 2.8 + UP * 0.6)
        vg = T("not: “help with the vegetables”", 26, DIM).next_to(cdb, UP, buff=0.3)
        self.go(s, 0, FadeIn(vg), rt=0.5)
        self.mid(s, 0, 0.45, FadeIn(cdb), rt=0.8)
        mp = rows([("the job = objective", VIOLET), ("cubes, bowl = output format", VIOLET), ("the knife = tool guidance", VIOLET), ("stop there = task boundary", VIOLET)], 26, 0.2).shift(RIGHT * 3.8 + UP * 0.6)
        self.go(s, 1, LaggedStart(*[FadeIn(x) for x in mp], lag_ratio=0.6), rt=2.2)
        self.close(s)

        # 6 · A format that code can check
        s = "format"; self.title(6, "A format that code can check")
        p = VGroup(*[node(x, GOLD, w=2.6, h=0.75, size=24) for x in ["objective", "output format", "tool guidance", "task boundary"]]).arrange(RIGHT, buff=0.3).shift(UP * 1.3)
        self.go(s, 0, FadeIn(p), rt=0.6)
        self.mid(s, 0, 0.3, p[1][0].animate.set_stroke(GREEN, 5), rt=0.4)
        n = code(['{"payee": "City Power", "amount_usd": 84.20}'], 28).shift(DOWN * 0.4)
        cc = T("a set format: code can check it", 28, GREEN).next_to(n, DOWN, buff=0.3)
        self.mid(s, 0, 0.6, FadeIn(n), FadeIn(cc), rt=0.6)
        self.close(s)

        # 7 · The taste is the checker
        s = "checker"; self.title(7, "The taste is the checker")
        ws = VGroup(*[node("note", GREEN, w=1.6, h=0.6, size=22) for _ in range(3)]).arrange(DOWN, buff=0.3).shift(LEFT * 4.6 + UP * 0.4)
        ck = node("checker", GOLD, w=2.2).shift(LEFT * 1.2 + UP * 0.4)
        ld = node("lead", VIOLET, w=2.0).shift(RIGHT * 2.4 + UP * 0.4)
        self.go(s, 0, FadeIn(ws), FadeIn(ck), GrowArrow(arr(ws, ck)), rt=0.7)
        rl = T("every dollar amount must match a real bill", 26, GOLD).next_to(ck, DOWN, buff=0.35).align_to(ck, LEFT)
        self.go(s, 1, FadeIn(rl), rt=0.5)
        self.mid(s, 1, 0.45, GrowArrow(arr(ck, ld)), FadeIn(ld), rt=0.6)
        st = T("a failing note never reaches the lead", 28, RED).shift(DOWN * 1.8)
        self.mid(s, 1, 0.7, FadeIn(st), rt=0.5)
        self.close(s)

        # 8 · A judge, calibrated
        s = "judge"; self.title(8, "A judge, calibrated")
        j = VGroup(T("a rule that does not fit in code:", 28, DIM), T("a model judge, one written rule", 32, VIOLET)).arrange(DOWN, buff=0.25).shift(UP * 1.0)
        self.go(s, 0, FadeIn(j), rt=0.6)
        c = T("calibrate first: its grades vs your hand labels", 30, GOLD).shift(DOWN * 0.8)
        self.go(s, 1, FadeIn(c), rt=0.5)
        self.close(s)

        # 9 · The cost math
        s = "cost"; self.title(9, "The cost math")
        pr = T("example prices: $3 per million input, $15 per million output", 26, DIM).shift(UP * 2.3)
        o = MathTex(r"20{,}000 \times 3 + 500 \times 15 \;\approx\; 7\text{ cents}", font_size=40, color=INK).shift(UP * 1.2)
        ol = T("one agent", 26, BLUE).next_to(o, LEFT, buff=0.4)
        self.go(s, 0, FadeIn(pr), rt=0.5)
        self.mid(s, 0, 0.55, Write(o), FadeIn(ol), rt=0.9)
        t = MathTex(r"5\,(6{,}000 \times 3 + 300 \times 15) + (3{,}000 \times 3 + 400 \times 15)", font_size=36, color=INK).shift(DOWN * 0.1)
        tl = T("the team", 26, GOLD).next_to(t, UP, buff=0.2)
        self.go(s, 1, FadeIn(tl), Write(t), rt=1.0)
        g = T("Pause, and make a guess.", 28, VIOLET).shift(DOWN * 1.2)
        self.mid(s, 1, 0.75, FadeIn(g), rt=0.4)
        a = T("about 13 cents: nearly twice as much", 34, RED).shift(DOWN * 1.2)
        self.go(s, 2, FadeOut(g), FadeIn(a), rt=0.5)
        self.close(s)

        # 10 · Measure it, and survive errors
        s = "guard"; self.title(10, "Measure it, and survive errors")
        m = VGroup(T("the split must buy measurable speed or quality", 30, GOLD), T("both setups on your eval set: quality vs cost", 26, INK)).arrange(DOWN, buff=0.2).shift(UP * 1.0)
        self.go(s, 0, FadeIn(m), rt=0.6)
        r = VGroup(T("errors compound", 30, RED), T("resume from a checkpoint, as a Temporal workflow does", 26, INK)).arrange(DOWN, buff=0.2).shift(DOWN * 1.0)
        self.go(s, 1, FadeIn(r), rt=0.6)
        self.close(s)

        # 11 · The moral
        s = "moral"; self.title(11, "The moral")
        a = VGroup(T("payment flow", 30, BLUE), T("one agent", 28, INK)).arrange(DOWN, buff=0.2).shift(LEFT * 3.2 + UP * 1.0)
        b = VGroup(T("statement review", 30, GREEN), T("fans out", 28, INK)).arrange(DOWN, buff=0.2).shift(RIGHT * 3.2 + UP * 1.0)
        self.go(s, 0, FadeIn(a), FadeIn(b), rt=0.6)
        c = T("a four-part brief per worker; code checks every note", 30, GOLD).shift(DOWN * 0.6)
        self.mid(s, 0, 0.5, FadeIn(c), rt=0.5)
        n = T("Next: Multi-agent frameworks", 30, GOLD).to_edge(DOWN, buff=0.6)
        self.go(s, 1, FadeIn(n), rt=0.5)
        self.close(s)
