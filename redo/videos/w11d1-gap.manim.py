"""3Blue1Brown-style twin of "How far open models trail closed ones" (w11d1-gap), Manim CE with LaTeX.
Each scene waits for its narration lines by their start times in the timeline, and is padded to its exact length.
Numbers from the lesson: Epoch AI, about 4 months behind since January 2026 (about 3 in October 2025);
Artificial Analysis Intelligence Index, October 2026: closed 58, open 46 (12 points); Kimi K3.1 Pro expected to cut it to 3.
render: TIMELINE=.../w11d1-gap.timeline.json manim -r 2560,1440 --fps 30 w11d1-gap.manim.py OpenGap"""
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
           ("≈", r"$\approx$"), ("…", r"\dots{}"), ("    ", r"\quad "), ("≤", r"$\leq$"), ("≥", r"$\geq$")]


def tex(s):
    s = "".join(TEX_ESC.get(c, c) for c in s)
    for a, b in TEX_SUB:
        s = s.replace(a, b)
    return s


def T(s, size=36, color=INK):
    m = Tex(tex(s), font_size=size, color=color)
    if m.width > 13.0:  # never wider than the frame
        m.scale_to_fit_width(13.0)
    return m


def node(label, color, w=2.3, h=0.9, size=28):
    box = RoundedRectangle(corner_radius=0.18, width=w, height=h, stroke_color=color, stroke_width=3, fill_color=color, fill_opacity=0.12)
    t = T(label, size)
    if t.width > w - 0.25:
        t.scale_to_fit_width(w - 0.25)
    return VGroup(box, t).arrange(ORIGIN)


def arrow(a, b, color=DIM, buff=0.1):
    return Arrow(a, b, buff=buff, stroke_width=3, color=color, max_tip_length_to_length_ratio=0.15)


def chain(labels, colors, w=2.6, buff=0.8, h=0.9, size=28):
    boxes = VGroup(*[node(t, c, w=w, h=h, size=size) for t, c in zip(labels, colors)]).arrange(RIGHT, buff=buff)
    arrows = VGroup(*[Arrow(boxes[i].get_right(), boxes[i + 1].get_left(), buff=0.06, stroke_width=3, color=DIM,
                            max_tip_length_to_length_ratio=0.3) for i in range(len(boxes) - 1)])
    return boxes, arrows


def rows(items, size=30, buff=0.3):  # items: (text, color)
    return VGroup(*[T(t, size, c) for t, c in items]).arrange(DOWN, buff=buff, aligned_edge=LEFT)


def code(lines, size=24, color=INK):
    return VGroup(*[T("<tt>" + l + "</tt>", size, color) for l in lines]).arrange(DOWN, buff=0.14, aligned_edge=LEFT)


def bars(vals, colors, labels, unit=1.0, w=1.1, buff=0.9, size=26):  # bars standing on one base line
    bs = VGroup(*[Rectangle(width=w, height=max(0.02, v * unit), stroke_width=0, fill_color=c, fill_opacity=0.85) for v, c in zip(vals, colors)])
    bs.arrange(RIGHT, buff=buff, aligned_edge=DOWN)
    ls = VGroup(*[T(l, size, c).next_to(b, DOWN, buff=0.2) for l, c, b in zip(labels, colors, bs)])
    return bs, ls


def person(color, r=0.28):
    h = Circle(radius=r, color=color, fill_opacity=0.3, stroke_width=3)
    b = Arc(radius=r * 1.6, start_angle=PI * 0.1, angle=PI * 0.8, color=color, stroke_width=3).next_to(h, DOWN, buff=0.08)
    return VGroup(h, b)



class OpenGap(Scene):
    def until(self, t):
        dt = t - self.renderer.time
        if dt > 1e-3:
            self.wait(dt)

    def line(self, sid, k):
        return SC[sid]["lines"][k]["start"]

    def go(self, sid, k, *anims, rt=0.8):
        t = min(self.line(sid, k), SC[sid]["end"] - 1.75 - rt)  # every line fully drawn by the scene end minus 1.6 s
        self.until(t)
        if anims:
            self.play(*anims, run_time=rt)

    def mid(self, sid, k, frac, *anims, rt=0.5):  # an animation part way through line k
        ln = SC[sid]["lines"][k]
        self.until(min(ln["start"] + frac * (ln["end"] - ln["start"]), SC[sid]["end"] - 1.75 - rt))
        self.play(*anims, run_time=rt)

    def close(self, sid):
        self.until(SC[sid]["end"] - 0.55)
        if self.mobjects:
            self.play(*[FadeOut(m) for m in self.mobjects], run_time=0.45)
        self.until(SC[sid]["end"])

    def title(self, n, text):
        self.add(T(f"<b>{n}</b>    {text}", 28, DIM).to_corner(UL, buff=0.45))

    def bars2(self, a, b, unit=0.07):
        bs, ls = bars([a, b], [BLUE, GREEN], [f"top closed: {a}", f"top open: {b}"], unit=unit, w=1.6, buff=1.6, size=28)
        return bs, ls

    def construct(self):
        # 1 · The next question
        s = "pickup"; self.title(1, "The next question")
        box = node("open model", GREEN, w=3.2, h=1.6, size=32).shift(LEFT * 3.2 + UP * 0.3)
        lab = T("the label: what you may do", 28, GOLD).next_to(box, DOWN, buff=0.3)
        q = T("how good is it? the label does not say", 28, RED).next_to(lab, DOWN, buff=0.25)
        self.go(s, 0, FadeIn(box), FadeIn(lab), rt=0.7)
        self.mid(s, 0, 0.6, FadeIn(q), rt=0.5)
        c = node("best closed", BLUE, w=2.8).shift(RIGHT * 2.8 + UP * 1.2)
        o = node("best open", GREEN, w=2.8).shift(RIGHT * 2.8 + DOWN * 0.4)
        gap = DoubleArrow(c.get_bottom(), o.get_top(), buff=0.05, color=GOLD, stroke_width=3)
        h = T("How far behind? Does the gap matter for your task?", 30, INK).to_edge(DOWN, buff=0.6)
        self.go(s, 1, FadeIn(c), FadeIn(o), GrowFromCenter(gap), rt=0.8)
        self.mid(s, 1, 0.4, Write(h), rt=0.8)
        self.close(s)

        # 2 · Four months behind
        s = "months"; self.title(2, "Four months behind")
        ax = NumberLine(x_range=[0, 6, 1], length=10, color=DIM, include_numbers=False).shift(DOWN * 0.4)
        ml = T("months", 24, DIM).next_to(ax, RIGHT, buff=0.3)
        cd = Dot(ax.n2p(5), color=BLUE, radius=0.14); cl = T("closed frontier: still ahead", 26, BLUE).next_to(cd, UP, buff=0.35)
        e = T("Epoch AI measures the gap in months", 30, INK).to_edge(UP, buff=1.1)
        self.go(s, 0, Create(ax), FadeIn(ml), FadeIn(cd), FadeIn(cl), rt=0.8)
        self.mid(s, 0, 0.55, FadeIn(e), rt=0.5)
        od = Dot(ax.n2p(1), color=GREEN, radius=0.14)
        br = BraceBetweenPoints(ax.n2p(1), ax.n2p(5), DOWN, color=GOLD).shift(DOWN * 0.5)
        bl = T("since January 2026: about 4 months, on average", 26, GOLD).next_to(br, DOWN, buff=0.15)
        ol = T("best open", 26, GREEN).next_to(od, UP, buff=0.35)
        self.go(s, 1, FadeIn(od), FadeIn(ol), GrowFromCenter(br), FadeIn(bl), rt=0.9)
        od2 = Dot(ax.n2p(2), color=VIOLET, radius=0.11)
        l2 = T("October 2025: about 3 months", 26, VIOLET).next_to(od2, UP, buff=0.9)
        f = T("the gap moves, and it stays small", 30, GREEN).to_edge(DOWN, buff=0.4)
        self.go(s, 2, FadeIn(od2), FadeIn(l2), rt=0.6)
        self.mid(s, 2, 0.6, FadeIn(f), rt=0.5)
        self.close(s)

        # 3 · The cake in a box
        s = "analogy"; self.title(3, "The cake in a box")
        shop = node("in the shop: by the slice", BLUE, w=3.9).shift(LEFT * 3.8 + UP * 1.3)
        boxd = node("in a box, to take home", GREEN, w=3.9).shift(RIGHT * 3.8 + UP * 1.3)
        a = arrow(shop.get_right(), boxd.get_left(), GOLD)
        w = T("about 4 months later", 26, GOLD).next_to(a, UP, buff=0.15)
        self.go(s, 0, FadeIn(shop), rt=0.6)
        self.mid(s, 0, 0.55, GrowArrow(a), FadeIn(w), FadeIn(boxd), rt=0.8)
        m = rows([("1 · the shop cake = the best closed model", BLUE), ("2 · the boxed cake = the best open model", GREEN), ("3 · the wait = the gap", GOLD)], 30, 0.3).shift(DOWN * 0.8)
        self.go(s, 1, LaggedStart(*[FadeIn(r, shift=RIGHT * 0.2) for r in m], lag_ratio=0.7), rt=2.4)
        b = T("Where it breaks: a model does many jobs, and the gap differs from job to job", 26, RED).to_edge(DOWN, buff=0.45)
        self.go(s, 2, FadeIn(b), rt=0.6)
        self.close(s)

        # 4 · Make a guess
        s = "predict"; self.title(4, "Make a guess")
        h = VGroup(T("Artificial Analysis", 32, INK), T("Intelligence Index, October 2026", 26, DIM), T("many tests, one combined score", 26, DIM)).arrange(DOWN, buff=0.15).to_corner(UR, buff=0.7).shift(DOWN * 0.4)
        bs, ls = self.bars2(58, 46)
        VGroup(bs, ls).shift(LEFT * 2.6 + DOWN * 0.4)
        self.go(s, 0, FadeIn(h), rt=0.7)
        self.go(s, 1, GrowFromEdge(bs[0], DOWN), FadeIn(ls[0]), rt=0.8)
        qm = T("?", 72, GREEN).move_to(bs[1].get_bottom() + UP * 1.4)
        g = T("What score did the top open model reach? Pause and guess.", 28, VIOLET).to_edge(DOWN, buff=0.35)
        self.mid(s, 1, 0.55, FadeIn(qm), Write(g), rt=0.8)
        d = T("12 points behind, on one combined score", 30, GOLD).next_to(h, DOWN, buff=0.6).to_edge(RIGHT, buff=0.5)
        self.go(s, 2, FadeOut(qm), FadeOut(g), GrowFromEdge(bs[1], DOWN), FadeIn(ls[1]), FadeIn(d), rt=0.8)
        self.close(s)

        # 5 · A promise
        s = "promise"; self.title(5, "A promise")
        bs, ls = self.bars2(58, 46)
        VGroup(bs, ls).shift(LEFT * 2.6 + DOWN * 0.4)
        p = T("Promised: open weights for Kimi K3.1 Pro, November 2026", 28, VIOLET).to_edge(UP, buff=1.0)
        self.go(s, 0, FadeIn(bs), FadeIn(ls), Write(p), rt=0.9)
        ghost = DashedVMobject(Rectangle(width=1.6, height=55 * 0.07, color=VIOLET), num_dashes=30).move_to(bs[1], aligned_edge=DOWN)
        e = T("expected: a gap of 3 points", 30, VIOLET).shift(RIGHT * 3.4 + UP * 0.6)
        c = T("a promise is not a result: check it", 30, RED).next_to(e, DOWN, buff=0.5)
        self.go(s, 1, Create(ghost), FadeIn(e), rt=0.8)
        self.mid(s, 1, 0.55, FadeIn(c), rt=0.5)
        self.close(s)

        # 6 · An open model for every job?
        s = "break"; self.title(6, "An open model for every job?")
        h = T("The obvious conclusion: 4 months is nothing, so open fits every job", 30, GOLD).shift(UP * 2.3)
        self.go(s, 0, Write(h), rt=0.9)
        om = node("open model", GREEN, w=2.8).shift(LEFT * 4.0 + DOWN * 0.4)
        nl = T("Nathan Lambert: three weak spots", 28, INK).shift(RIGHT * 1.4 + UP * 1.1)
        ws = VGroup(node("long context: 200 pages", RED, w=4.4, h=0.7, size=24), node("context inside agents", RED, w=4.4, h=0.7, size=24),
                    node("tests unlike its training data", RED, w=4.4, h=0.7, size=24)).arrange(DOWN, buff=0.25).next_to(nl, DOWN, buff=0.35)
        arr = VGroup(*[arrow(om.get_right(), w.get_left(), RED) for w in ws])
        self.go(s, 1, FadeIn(om), FadeIn(nl), rt=0.6)
        self.mid(s, 1, 0.5, FadeIn(ws[0]), GrowArrow(arr[0]), rt=0.6)
        self.go(s, 2, FadeIn(ws[1]), GrowArrow(arr[1]), rt=0.5)
        self.mid(s, 2, 0.3, FadeIn(ws[2]), GrowArrow(arr[2]), rt=0.5)
        f = T("one average can hide a weak spot on your one job", 28, RED).to_edge(DOWN, buff=0.45)
        self.mid(s, 2, 0.6, FadeIn(f), rt=0.5)
        self.close(s)

        # 7 · Where the gap matters little
        s = "narrow"; self.title(7, "Where the gap matters little")
        h = T("Narrow jobs with a clear scope: the gap often does not matter", 30, GREEN).shift(UP * 2.3)
        th = T("Thoughtworks hosts: about mid-tier frontier, for:", 28, INK).shift(UP * 1.2)
        self.go(s, 0, Write(h), rt=0.9)
        self.mid(s, 0, 0.5, FadeIn(th), rt=0.5)
        js = VGroup(*[node(t, GREEN, w=3.9, h=0.8, size=24) for t in ["knowledge search", "document summaries", "code changes with a clear scope"]]).arrange(RIGHT, buff=0.3)
        self.go(s, 1, LaggedStart(*[FadeIn(j, shift=UP * 0.2) for j in js], lag_ratio=0.5), rt=1.4)
        o = T("an opinion: no benchmark tests it", 28, GOLD).shift(DOWN * 1.4)
        y = T("your own cases: your eval decides", 30, VIOLET).next_to(o, DOWN, buff=0.4)
        self.go(s, 2, FadeIn(o), rt=0.5)
        self.mid(s, 2, 0.5, FadeIn(y), rt=0.5)
        self.close(s)

        # 8 · The moral
        s = "moral"; self.title(8, "The moral")
        a = rows([("about 4 months behind, on average", GOLD), ("12 points on one leaderboard, October 2026", GOLD)], 30, 0.25).shift(UP * 1.8)
        self.go(s, 0, LaggedStart(*[FadeIn(r) for r in a], lag_ratio=0.6), rt=1.2)
        b = rows([("long context and agents: check with care", RED), ("narrow jobs: often fine", GREEN)], 30, 0.25).next_to(a, DOWN, buff=0.5, aligned_edge=LEFT)
        y = T("Your own eval decides.", 36, VIOLET).next_to(b, DOWN, buff=0.45)
        self.go(s, 1, LaggedStart(*[FadeIn(r) for r in b], lag_ratio=0.6), rt=1.0)
        self.mid(s, 1, 0.75, Write(y), rt=0.6)
        n = T("Next: where the data goes, how cost grows, who can take it away", 28, GOLD).to_edge(DOWN, buff=0.5)
        self.go(s, 2, FadeIn(n), rt=0.6)
        self.close(s)
