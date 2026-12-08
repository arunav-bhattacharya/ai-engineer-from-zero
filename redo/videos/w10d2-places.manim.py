"""3Blue1Brown-style twin of "Fast checks, and the three places they sit" (w10d2-places), Manim CE with LaTeX.
Each scene waits for its narration lines by their start times in the timeline, and is padded to its exact length.
render: TIMELINE=.../w10d2-places.timeline.json manim -r 2560,1440 --fps 30 w10d2-places.manim.py CheckPlaces"""
import json, os
from manim import *

TL = json.load(open(os.environ["TIMELINE"]))
SC = {s["id"]: s for s in TL["scenes"]}
BG, INK, DIM = "#0f1013", "#ece6da", "#6b6f7a"
BLUE, GREEN, RED, GOLD, VIOLET = "#58c4dd", "#83c167", "#fc6255", "#f0c674", "#b294f0"
config.background_color = BG

# Scripts write plain text with a little markup; tex() turns it into LaTeX, so "$84.20" stays a price, not math.
TEX_ESC = {"\\": r"\textbackslash{}", "&": r"\&", "%": r"\%", "$": r"\$", "#": r"\#", "_": r"\_",
           "{": r"\{", "}": r"\}", "~": r"\textasciitilde{}", "^": r"\textasciicircum{}"}
TEX_SUB = [("<b>", r"\textbf{"), ("</b>", "}"), ("<i>", r"\emph{"), ("</i>", "}"), ("<tt>", r"\texttt{"), ("</tt>", "}"),
           ("“", "``"), ("”", "''"), ("’", "'"), ("→", r"$\rightarrow$"), ("←", r"$\leftarrow$"), ("×", r"$\times$"),
           ("≈", r"$\approx$"), ("    ", r"\quad ")]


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


def down(a, b, color=INK, buff=0.12):
    return Arrow(a.get_bottom(), b.get_top(), buff=buff, stroke_width=4, color=color, max_tip_length_to_length_ratio=0.12)


class CheckPlaces(Scene):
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

    def travel(self, arrows, color=GOLD, rt=0.9):  # dots along arrows, all at once
        dots = [Dot(color=color, radius=0.1).move_to(a.get_start()) for a in arrows]
        self.add(*dots)
        self.play(*[MoveAlongPath(d, Line(a.get_start(), a.get_end())) for d, a in zip(dots, arrows)], run_time=rt)
        self.remove(*dots)

    def construct(self):
        ch = lambda a, b, c=DIM: Arrow(a.get_right(), b.get_left(), buff=0.12, stroke_width=4, color=c, max_tip_length_to_length_ratio=0.25)
        ln = lambda a, b, c=DIM: Arrow(a, b, buff=0.15, stroke_width=4, color=c, max_tip_length_to_length_ratio=0.18)
        # 1 · The question
        s = "ask"; self.title(1, "The question")
        rule = node("prompt: never repeat a card number", VIOLET, w=6.4, h=0.9, size=30).to_edge(UP, buff=1.1)
        say = T("“My card is 4111 1111 1111 1111.”", 34, GOLD).next_to(rule, DOWN, buff=0.6)
        self.go(s, 0, FadeIn(rule), rt=0.6)
        self.wait(2.2); self.play(Write(say), run_time=0.8)
        ok = T("the model obeys almost every time", 30, GREEN).next_to(say, DOWN, buff=0.6)
        bad = T("one card number in a reply: a real incident", 30, RED).next_to(ok, DOWN, buff=0.3)
        self.go(s, 1, FadeIn(ok), rt=0.5)
        self.wait(1.8); self.play(FadeIn(bad), run_time=0.5)
        q = T("Where does a real check belong, and what may it cost?", 32, GOLD).to_edge(DOWN, buff=0.6)
        self.go(s, 2, Write(q), rt=1.0)
        self.close(s)

        # 2 · The smoke detector
        s = "alarm"; self.title(2, "The smoke detector")
        hd = T("A smoke detector in a kitchen", 36, GOLD).to_edge(UP, buff=1.0)
        det = VGroup(node("smoke detector", RED, w=3.6), T("cheap · always on · instant", 26, DIM)).arrange(DOWN, buff=0.25).shift(LEFT * 3.2 + UP * 0.6)
        rev = VGroup(node("taste review", GOLD, w=3.6), T("later, at the table", 26, DIM)).arrange(DOWN, buff=0.25).shift(RIGHT * 3.2 + UP * 0.6)
        self.go(s, 0, Write(hd), rt=0.8)
        self.wait(0.8); self.play(FadeIn(det), run_time=0.6)
        m1 = T("= a guardrail", 30, VIOLET).next_to(det, DOWN, buff=0.35)
        m2 = T("smoke = a clear, costly failure", 28, VIOLET).next_to(m1, DOWN, buff=0.25)
        self.go(s, 1, FadeIn(m1), rt=0.4)
        self.wait(2.0); self.play(FadeIn(m2), run_time=0.4)
        m3 = T("= an evaluator", 30, VIOLET).next_to(rev, DOWN, buff=0.35)
        self.go(s, 2, rt=0)
        self.wait(1.6); self.play(FadeIn(rev), run_time=0.6)
        self.wait(2.0); self.play(FadeIn(m3), run_time=0.4)
        brk = VGroup(T("clever words never fool a smoke detector", 28, GREEN), T("a guardrail that uses a model can be fooled", 28, RED)).arrange(DOWN, buff=0.25).to_edge(DOWN, buff=0.45)
        self.go(s, 3, rt=0)
        self.wait(1.6); self.play(FadeIn(brk[0]), run_time=0.4)
        self.wait(1.4); self.play(FadeIn(brk[1]), run_time=0.4)
        self.close(s)

        # 3 · A fast check
        s = "fast"; self.title(3, "A fast check")
        cu, gt, bt = node("customer", GOLD, w=2.4), node("input check", RED, w=2.7), node("bill-pay bot", BLUE, w=2.7)
        row = VGroup(cu, gt, bt).arrange(RIGHT, buff=1.1).shift(UP * 1.6)
        a1, a2 = ch(cu, gt), ch(gt, bt)
        wait = T("the customer waits, so the check must be cheap", 28, DIM).next_to(row, DOWN, buff=0.4)
        self.go(s, 0, FadeIn(row), GrowArrow(a1), GrowArrow(a2), rt=0.7)
        self.wait(0.6); self.play(FadeIn(wait), run_time=0.4)
        rx = VGroup(T("a regex for 16 digits in a row", 30, INK), T("→", 30, DIM), T("microseconds", 30, GREEN)).arrange(RIGHT, buff=0.3).next_to(wait, DOWN, buff=0.5)
        self.go(s, 1, FadeIn(rx), rt=0.5)
        self.travel([a1], RED, 0.6); self.play(gt[0].animate.set_fill(RED, 0.35), run_time=0.3)
        rows = [("two people can argue about the result", "an evaluator", GOLD), ("anyone agrees in one second", "a guardrail", GREEN)]
        tb = VGroup(*[VGroup(T(a, 28, INK), T("→", 28, DIM), T(b, 28, c)).arrange(RIGHT, buff=0.3) for a, b, c in rows]).arrange(DOWN, aligned_edge=LEFT, buff=0.3).to_edge(DOWN, buff=0.6)
        self.go(s, 2, rt=0)
        self.wait(2.0); self.play(FadeIn(tb[0], shift=RIGHT * 0.1), run_time=0.4)
        self.wait(2.4); self.play(FadeIn(tb[1], shift=RIGHT * 0.1), run_time=0.4)
        self.close(s)

        # 4 · Make a guess
        s = "predict"; self.title(4, "Make a guess")
        hd = T("Time two checks", 36, GOLD).to_edge(UP, buff=1.0)
        lab = VGroup(T("code check", 30, INK), T("small model check", 30, INK)).arrange(DOWN, aligned_edge=RIGHT, buff=0.8).shift(LEFT * 3.6 + UP * 0.4)
        b1 = Rectangle(width=0.06, height=0.45, stroke_width=0, fill_color=GREEN, fill_opacity=1).next_to(lab[0], RIGHT, buff=0.4)
        b2 = Rectangle(width=6.4, height=0.45, stroke_width=0, fill_color=RED, fill_opacity=1).next_to(lab[1], RIGHT, buff=0.4)
        b1.align_to(b2, LEFT)
        self.go(s, 0, Write(hd), rt=0.7)
        self.wait(1.2); self.play(FadeIn(lab), run_time=0.5)
        self.play(GrowFromEdge(b1, LEFT), run_time=0.3)
        q = T("How much slower is the model check?", 34, GOLD).to_edge(DOWN, buff=1.0)
        self.go(s, 1, Write(q), rt=0.8)
        v1, v2 = T("under 0.001 ms", 26, GREEN).next_to(b1, RIGHT, buff=0.3), T("hundreds of ms", 26, INK).next_to(b2, DOWN, buff=0.15).align_to(b2, RIGHT)
        ans = T("about 100,000 times slower, or more", 34, RED).to_edge(DOWN, buff=1.0)
        self.go(s, 2, GrowFromEdge(b2, LEFT), FadeOut(q), rt=1.2)
        self.play(FadeIn(v1), FadeIn(v2), FadeIn(ans), run_time=0.5)
        so = T("So the model check goes after the cheap code checks.", 30, VIOLET).next_to(ans, DOWN, buff=0.3)
        self.go(s, 3, FadeIn(so), rt=0.5)
        self.close(s)

        # 5 · Three places
        s = "places"; self.title(5, "Three places")
        cu, ig, bt, md = node("customer", GOLD, w=2.3), node("input check", RED, w=2.6), node("bill-pay bot", BLUE, w=2.6), node("model", BLUE, w=1.8)
        og, tg, pt = node("output check", RED, w=2.7), node("tool check", RED, w=2.4), node("payment tool", GREEN, w=2.7)
        cu.move_to(LEFT * 5.2); ig.move_to(LEFT * 2.3 + DOWN * 1.3); og.move_to(LEFT * 2.3 + UP * 1.3); bt.move_to(RIGHT * 0.6)
        md.move_to(RIGHT * 3.6 + UP * 1.3); tg.move_to(RIGHT * 2.0 + DOWN * 1.8); pt.move_to(RIGHT * 5.5 + DOWN * 1.8)
        r_in = [ln(cu.get_bottom(), ig.get_left()), ln(ig.get_right(), bt.get_bottom() + LEFT * 0.4)]
        r_out = [ln(bt.get_top() + LEFT * 0.4, og.get_right()), ln(og.get_left(), cu.get_top())]
        r_md = ln(bt.get_right() + UP * 0.2, md.get_left())
        r_tl = [ln(bt.get_bottom() + RIGHT * 0.4, tg.get_top() + LEFT * 0.4), ln(tg.get_right(), pt.get_left())]
        self.go(s, 0, FadeIn(cu), FadeIn(bt), FadeIn(md), GrowArrow(r_md), rt=0.5)
        self.play(FadeIn(ig), *[GrowArrow(a) for a in r_in], run_time=0.5)
        self.travel([r_in[0]], GOLD, 0.6); self.travel([r_in[1]], GOLD, 0.6)
        self.go(s, 1, FadeIn(og), *[GrowArrow(a) for a in r_out], rt=0.5)
        self.travel([r_out[0]], GREEN, 0.6); self.travel([r_out[1]], GREEN, 0.6)
        self.go(s, 2, FadeIn(tg), FadeIn(pt), *[GrowArrow(a) for a in r_tl], rt=0.5)
        self.travel([r_tl[0]], GOLD, 0.6); self.travel([r_tl[1]], GOLD, 0.6)
        self.wait(0.6); self.play(Indicate(tg, color=RED), run_time=0.6)
        self.close(s)

        # 6 · The tripwire
        s = "trip"; self.title(6, "The tripwire")
        hd = T("A failed check sets off a tripwire, which halts the run.", 30, INK).to_edge(UP, buff=1.0)
        def lane(y, label, color):
            return VGroup(T(label, 26, DIM).move_to(LEFT * 5.0 + UP * y), Line(LEFT * 3.4 + UP * (y - 0.32), RIGHT * 5.6 + UP * (y - 0.32), color=DIM, stroke_width=2))
        def bar(x0, x1, y, text, color):
            r = RoundedRectangle(corner_radius=0.1, width=x1 - x0, height=0.5, stroke_color=color, stroke_width=3, fill_color=color, fill_opacity=0.2).move_to(RIGHT * (x0 + x1) / 2 + UP * y)
            return VGroup(r, T(text, 24, INK).move_to(r))
        d_hd = T("default: in parallel", 28, GOLD).move_to(LEFT * 3.6 + UP * 1.4, aligned_edge=LEFT)
        l1, l2 = lane(0.8, "check", RED), lane(0.1, "agent", BLUE)
        c1 = bar(-3.2, 1.6, 0.8, "input check", RED)
        g1, p1 = bar(-3.2, -0.6, 0.1, "agent", BLUE), bar(-0.5, 1.4, 0.1, "payment", RED)
        trip = T("tripwire, too late", 24, RED).next_to(c1, RIGHT, buff=0.2)
        self.go(s, 0, Write(hd), rt=0.8)
        self.go(s, 1, FadeIn(d_hd), FadeIn(l1), FadeIn(l2), rt=0.5)
        self.play(GrowFromEdge(c1, LEFT), GrowFromEdge(g1, LEFT), run_time=1.0)
        self.wait(1.0); self.play(GrowFromEdge(p1, LEFT), run_time=0.6)
        self.play(FadeIn(trip), run_time=0.4)
        f_hd = T("run_in_parallel=False", 28, GREEN).move_to(LEFT * 3.6 + DOWN * 1.0, aligned_edge=LEFT)
        l3, l4 = lane(-1.6, "check", RED), lane(-2.3, "agent", BLUE)
        c2 = bar(-3.2, -0.2, -1.6, "input check", RED)
        stop = T("the run halts: no payment", 24, GREEN).next_to(c2, RIGHT, buff=0.3)
        self.go(s, 2, FadeIn(f_hd), FadeIn(l3), FadeIn(l4), rt=0.5)
        self.play(GrowFromEdge(c2, LEFT), run_time=0.8)
        self.play(FadeIn(stop), run_time=0.4)
        self.close(s)

        # 7 · The moral
        s = "moral"; self.title(7, "The moral")
        q = T("Where does a check belong?", 36).to_edge(UP, buff=1.2)
        a = T("In your own code: at the input, the output and each tool call.", 30, GREEN).next_to(q, DOWN, buff=0.5)
        b = VGroup(T("Cheap code checks first, a model check after them.", 30, VIOLET), T("When money moves, the check blocks first.", 30, GOLD)).arrange(DOWN, buff=0.3).next_to(a, DOWN, buff=0.6)
        self.go(s, 0, Write(q), rt=0.8)
        self.wait(1.2); self.play(FadeIn(a), run_time=0.5)
        self.go(s, 1, FadeIn(b[0]), rt=0.4)
        self.wait(2.4); self.play(FadeIn(b[1]), run_time=0.4)
        nx = T("Next: three layers, and what to do when one fails", 28, DIM).to_edge(DOWN, buff=0.45)
        self.go(s, 2, FadeIn(nx), rt=0.5)
        self.close(s)
        self.until(TL["duration"])
