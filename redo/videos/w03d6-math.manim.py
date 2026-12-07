"""3Blue1Brown-style twin of "Pricing a call by hand" (w03d6-math), Manim CE with LaTeX.
Each scene waits for its narration lines by their start times in the timeline, and is padded to its exact length.
render: TIMELINE=.../w03d6-math.timeline.json manim -r 2560,1440 --fps 30 w03d6-math.manim.py PriceCall"""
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
           ("“", "``"), ("”", "''"), ("’", "'"), ("→", r"$\rightarrow$"), ("←", r"$\leftarrow$"), ("⇒", r"$\Rightarrow$"), ("×", r"$\times$"), ("÷", r"$\div$"), ("    ", r"\quad ")]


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


class PriceCall(Scene):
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


    def page(self, color, w=1.1, h=1.4, n=4):  # a sheet of paper with text lines
        box = RoundedRectangle(corner_radius=0.08, width=w, height=h, stroke_color=color, stroke_width=3, fill_color=color, fill_opacity=0.1)
        lines = VGroup(*[Line(LEFT * w * 0.3, RIGHT * w * 0.3, stroke_width=2, color=color) for _ in range(n)]).arrange(DOWN, buff=h / (n + 2))
        return VGroup(box, lines.move_to(box))

    def barrow(self, label, value, vmax, color, val, y, x0=-2.6, w=5.2):  # label, track, fill, value
        lab = T(label, 30, color).move_to([x0 - 0.3, y, 0], aligned_edge=RIGHT)
        track = Rectangle(width=w, height=0.42, stroke_color=DIM, stroke_width=1.5).move_to([x0 + w / 2, y, 0])
        fill = Rectangle(width=max(0.05, w * value / vmax), height=0.42, stroke_color=color, stroke_width=2.5, fill_color=color, fill_opacity=0.4)
        fill.move_to([x0 + fill.width / 2, y, 0])
        v = T(val, 30, color).next_to(track, RIGHT, buff=0.3)
        return VGroup(lab, track, fill, v)

    def grow(self, b):
        return [FadeIn(b[0]), FadeIn(b[1]), GrowFromEdge(b[2], LEFT), FadeIn(b[3])]

    def construct(self):
        # 1 · The question
        s = "ask"; self.title(1, "The question")
        user, code, model = node("Customer", GOLD), node("Your code", GREEN), node("Claude", BLUE)
        row = VGroup(user, code, model).arrange(RIGHT, buff=1.4).shift(UP * 0.6)
        a1, a2 = arrow(user, code, GOLD), arrow(code, model)
        flows = VGroup(T("→   2,000 tokens in", 34, GOLD), T("←   500 tokens out", 34, GREEN)).arrange(DOWN, aligned_edge=LEFT, buff=0.35).next_to(VGroup(code, model), DOWN, buff=0.8)
        self.go(s, 0, FadeIn(row), GrowArrow(a1), GrowArrow(a2))
        self.travel(a2, GOLD)
        self.play(FadeIn(flows[0], shift=RIGHT * 0.2), run_time=0.6)
        self.play(FadeIn(flows[1], shift=LEFT * 0.2), run_time=0.6)
        hd = T("Which side costs more?", 42).to_edge(UP, buff=1.2)
        self.go(s, 1, Write(hd))
        self.close(s)

        # 2 · A translation agency
        s = "agency"; self.title(2, "A translation agency")
        hd = T("Think of a translation agency.", 42).to_edge(UP, buff=1.2)
        doc, tr, out = self.page(GOLD), person(VIOLET, 0.32), self.page(GREEN)
        grp = VGroup(doc, tr, out).arrange(RIGHT, buff=3.2).shift(UP * 0.2)
        labs = VGroup(T("Your document", 28, GOLD).next_to(doc, DOWN, buff=0.3), T("Translator", 28, VIOLET).next_to(tr, DOWN, buff=0.3),
                      T("The translation", 28, GREEN).next_to(out, DOWN, buff=0.3))
        r1, r2 = arrow(doc, tr, GOLD, buff=0.25), arrow(tr, out, GREEN, buff=0.25)
        self.go(s, 0, Write(hd), FadeIn(doc), FadeIn(tr), FadeIn(labs[0]), FadeIn(labs[1]))
        dots = VGroup(*[Dot(radius=0.09, color=GOLD) for _ in range(5)]).arrange(DOWN, buff=0.12).move_to(r1.get_start())
        self.go(s, 1, GrowArrow(r1), FadeIn(dots))
        self.play(dots.animate.move_to(r1.get_end()), run_time=0.8)
        self.remove(dots)
        m1 = T("all at once = <b>input</b>", 30, GOLD).move_to([r1.get_center()[0], -2.1, 0])
        self.play(FadeIn(m1), run_time=0.5)
        self.go(s, 2, GrowArrow(r2), FadeIn(out), FadeIn(labs[2]))
        for _ in range(4):
            self.travel(r2, GREEN, rt=0.5)
        m2 = T("word by word = <b>output</b>", 30, GREEN).move_to([r2.get_center()[0], -2.1, 0])
        self.play(FadeIn(m2), run_time=0.5)
        k = T("Each written word costs more: 5 × on Claude 5.5.", 34, INK).to_edge(DOWN, buff=0.6)
        self.go(s, 3, Write(k), rt=1.0)
        self.close(s)

        # 3 · Price it by hand
        s = "predict"; self.title(3, "Price it by hand")
        f = T("For each side: tokens × price ÷ 1,000,000", 38).to_edge(UP, buff=1.2)
        self.go(s, 0, Write(f))
        r_in = T("input:    2,000 × $2 ÷ 1M  =  <b>$0.004</b>", 34, GOLD)
        r_out = T("output:    500 × $10 ÷ 1M  =  <b>$0.005</b>", 34, GREEN)
        VGroup(r_in, r_out).arrange(DOWN, aligned_edge=LEFT, buff=0.45).move_to(UP * 0.9)
        bi, bo = self.barrow("input", 4, 5, GOLD, "$0.004", -0.7), self.barrow("output", 5, 5, GREEN, "$0.005", -1.4)
        self.go(s, 1, FadeIn(r_in, shift=DOWN * 0.2))
        self.play(*self.grow(bi), run_time=0.9)
        self.go(s, 2, FadeIn(r_out, shift=DOWN * 0.2))
        self.play(*self.grow(bo), run_time=0.9)
        tot = T("Total: <b>$0.009</b>. Output costs more, with a quarter of the tokens.", 32, VIOLET).to_edge(DOWN, buff=0.7)
        self.go(s, 3, Write(tot), rt=1.0)
        self.play(Indicate(bo[2], color=GREEN), run_time=0.8)
        self.close(s)

        # 4 · A million turns
        s = "scale"; self.title(4, "A million turns")
        hd = T("1 million turns a month", 42).to_edge(UP, buff=1.2)
        self.go(s, 0, Write(hd))
        bs = self.barrow("Sonnet 5.5", 9000, 9000, GOLD, "$9,000", 0.6, x0=-2.2, w=6.0)
        bh = self.barrow("Haiku 5.5", 450, 9000, GREEN, "$450", -0.3, x0=-2.2, w=6.0)
        self.go(s, 1, *self.grow(bs), rt=1.0)
        self.go(s, 2, *self.grow(bh), rt=1.0)
        k = T("The model choice changes the bill about 20 times.", 34, GREEN).to_edge(DOWN, buff=0.9)
        self.play(FadeIn(k, shift=UP * 0.2), run_time=0.7)
        self.close(s)

        # 5 · A chat of 20 turns
        s = "chat"; self.title(5, "A chat of 20 turns")
        hd = T("Output is the big cost. Right?", 42).to_edge(UP, buff=1.2)
        self.go(s, 0, Write(hd))
        base, sc = -2.0, 3.0 / 13000
        cols = VGroup()
        for k in range(1, 21):
            tin, x = 1300 + 600 * (k - 1), -5.2 + (k - 1) * 0.55
            b_in = Rectangle(width=0.4, height=tin * sc, stroke_color=GOLD, stroke_width=1.5, fill_color=GOLD, fill_opacity=0.4).move_to([x, base + tin * sc / 2, 0])
            b_out = Rectangle(width=0.4, height=300 * sc, stroke_color=GREEN, stroke_width=1.5, fill_color=GREEN, fill_opacity=0.6).next_to(b_in, UP, buff=0)
            cols.add(VGroup(b_in, b_out))
        axis = Line([-5.6, base, 0], [5.8, base, 0], stroke_width=2, color=DIM)
        t1, t20 = T("turn 1", 24, DIM).next_to(cols[0], DOWN, buff=0.2), T("turn 20", 24, DIM).next_to(cols[19], DOWN, buff=0.2)
        hd2 = T("Every turn sends the whole history again.", 40).to_edge(UP, buff=1.2)
        self.go(s, 1, ReplacementTransform(hd, hd2), Create(axis), FadeIn(t1), FadeIn(t20))
        self.play(LaggedStart(*[GrowFromEdge(c, DOWN) for c in cols], lag_ratio=0.15), run_time=2.6)
        tot = VGroup(T("input: 140,000 tokens = <b>$0.28</b>", 32, GOLD), T("output: 6,000 tokens = <b>$0.06</b>", 32, GREEN)).arrange(DOWN, aligned_edge=LEFT, buff=0.3).move_to([-3.0, 0.7, 0])
        self.go(s, 2, FadeIn(tot[0], shift=DOWN * 0.2))
        self.play(FadeIn(tot[1], shift=DOWN * 0.2), run_time=0.6)
        k = T("In a chat, the history is the big cost. It grows faster than the chat.", 32, VIOLET).to_edge(DOWN, buff=0.45)
        self.go(s, 3, Write(k), rt=1.0)
        self.close(s)

        # 6 · Three cautions
        s = "limits"; self.title(6, "Three cautions")
        hd = T("Three cautions before you promise a number", 40).to_edge(UP, buff=1.2)
        self.go(s, 0, Write(hd))
        items = [("Example prices from October 2026. Prices change.", GOLD),
                 ("Claude 4.7 and later: about 30% more tokens for the same text.", VIOLET),
                 ("Hidden thinking is billed as output.", RED)]
        rows = VGroup(*[T(f"{i + 1}.    {t}", 32, c) for i, (t, c) in enumerate(items)]).arrange(DOWN, aligned_edge=LEFT, buff=0.55).shift(DOWN * 0.1)
        for i in range(3):
            self.go(s, i + 1, FadeIn(rows[i], shift=RIGHT * 0.2))
        k = T("Count the tokens of your own prompts.", 34, GREEN).to_edge(DOWN, buff=0.8)
        self.play(FadeIn(k), run_time=0.6)
        self.close(s)

        # 7 · The moral
        s = "moral"; self.title(7, "The moral")
        hd = T("One answer: $0.004 in, $0.005 out.", 40).to_edge(UP, buff=1.2)
        bi, bo = self.barrow("input", 4, 5, GOLD, "$0.004", 0.9), self.barrow("output", 5, 5, GREEN, "$0.005", 0.2)
        self.go(s, 0, Write(hd), FadeIn(bi), FadeIn(bo))
        f = T("cost = (tokens in × price in + tokens out × price out) ÷ 1,000,000", 32).shift(DOWN * 1.0)
        self.go(s, 1, Write(f), rt=1.2)
        k = T("In a chat, most of the tokens are history.", 38, GREEN).to_edge(DOWN, buff=0.8)
        self.go(s, 2, FadeIn(k, shift=UP * 0.2))
        self.close(s)
