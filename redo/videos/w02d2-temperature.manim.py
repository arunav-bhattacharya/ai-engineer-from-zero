"""3Blue1Brown-style twin of "Temperature and top-p, worked by hand" (w02d2-temperature), Manim CE with LaTeX.
Each scene waits for its narration lines by their start times in the timeline, and is padded to its exact length.
The bars follow softmax(scores / T) through a ValueTracker, so a change of temperature reshapes them on screen.
render: TIMELINE=.../w02d2-temperature.timeline.json manim -r 2560,1440 --fps 30 w02d2-temperature.manim.py TemperatureByHand"""
import json, math, os
from manim import *

TL = json.load(open(os.environ["TIMELINE"]))
SC = {s["id"]: s for s in TL["scenes"]}
BG, INK, DIM = "#0f1013", "#ece6da", "#6b6f7a"
BLUE, GREEN, RED, GOLD, VIOLET = "#58c4dd", "#83c167", "#fc6255", "#f0c674", "#b294f0"
config.background_color = BG

TEX_ESC = {"\\": r"\textbackslash{}", "&": r"\&", "%": r"\%", "$": r"\$", "#": r"\#", "_": r"\_",
           "{": r"\{", "}": r"\}", "~": r"\textasciitilde{}", "^": r"\textasciicircum{}"}
TEX_SUB = [("<b>", r"\textbf{"), ("</b>", "}"), ("<i>", r"\emph{"), ("</i>", "}"), ("<tt>", r"\texttt{"), ("</tt>", "}"),
           ("“", "``"), ("”", "''"), ("’", "'"), ("→", r"$\rightarrow$"), ("≥", r"$\geq$"), ("·", r"\textperiodcentered{}"), ("<", r"$<$"), ("    ", r"\quad ")]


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
    return Arrow(a.get_right(), b.get_left(), buff=buff, stroke_width=4, color=color, max_tip_length_to_length_ratio=0.12)


TOK, SCORE = ["received", "declined", "lost"], [3, 2, 0]
COLORS = [BLUE, VIOLET, GOLD]


def soft(t):
    e = [math.exp(s / t) for s in SCORE]
    z = sum(e)
    return [v / z for v in e]


class Bars(VGroup):
    """Three bars on a base line, with token names under them. heights(values) sets each bar from 0 to 1."""

    def __init__(self, H=3.0, W=1.2, gap=0.7, **kw):
        super().__init__(**kw)
        self.H, self.W = H, W
        self.base = Line(LEFT * 2.6, RIGHT * 2.6, color=DIM, stroke_width=3)
        self.xs = [(-1 + i) * (W + gap) for i in range(3)]
        self.names = VGroup(*[T(f"<tt>{n}</tt>", 30).move_to([x, -0.35, 0]) for n, x in zip(TOK, self.xs)])
        self.bars = VGroup(*[Rectangle(width=W, height=0.02, stroke_color=c, stroke_width=3, fill_color=c, fill_opacity=0.35)
                             for c in COLORS])
        self.add(self.base, self.names, self.bars)
        self.set_values([0.02, 0.02, 0.02])

    def set_values(self, vals):
        for b, v, x in zip(self.bars, vals, self.xs):
            h = max(0.02, v * self.H)
            b.stretch_to_fit_height(h)
            b.move_to(self.base.get_center() + np.array([x, h / 2, 0]))
        return self

    def tags(self, texts, color=INK, size=30):
        return VGroup(*[T(t, size, color).next_to(b, UP, buff=0.15) for t, b in zip(texts, self.bars)])


class TemperatureByHand(Scene):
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

    def chart(self, shift=DOWN * 1.2 + LEFT * 2.4):
        return Bars().shift(shift)

    def live(self, bars, tr):
        """Bars and percent tags that follow softmax(scores / T) for the tracker tr (DecimalNumber: no LaTeX per frame)."""
        bars.add_updater(lambda m: m.set_values(soft(tr.get_value())))
        tags = VGroup(*[DecimalNumber(0, num_decimal_places=1, unit=r"\%", font_size=30, color=INK) for _ in range(3)])
        for i, d in enumerate(tags):
            d.add_updater(lambda m, i=i: m.set_value(soft(tr.get_value())[i] * 100).next_to(bars.bars[i], UP, buff=0.15))
        word = T("temperature", 34, GOLD)
        num = DecimalNumber(1.0, num_decimal_places=1, font_size=34, color=GOLD)
        temp = VGroup(word, num).arrange(RIGHT, buff=0.2).move_to(LEFT * 5 + UP * 2.3, aligned_edge=LEFT)
        num.add_updater(lambda m: m.set_value(tr.get_value()))
        tags.update(); bars.update()
        return tags, temp

    def construct(self):
        # 1 · The question
        s = "ask"; self.title(1, "The question")
        app, model = node("Your app", BLUE), node("The model", BLUE, w=2.6)
        VGroup(app, model).arrange(RIGHT, buff=1.6).shift(UP * 1.6)
        a = arrow(app, model)
        txt = T("Your payment of $40 was ...", 36, GOLD).next_to(VGroup(app, model), DOWN, buff=0.7)
        self.go(s, 0, FadeIn(app), FadeIn(model), GrowArrow(a))
        self.play(Write(txt), run_time=0.8)
        self.go(s, 1, Indicate(txt, color=GOLD))
        cands = VGroup(*[T(f"<tt>{n}</tt>?", 34, c) for n, c in zip(TOK, COLORS)]).arrange(RIGHT, buff=0.9).next_to(txt, DOWN, buff=0.7)
        self.go(s, 2, LaggedStart(*[FadeIn(c, shift=UP * 0.15) for c in cands], lag_ratio=0.35), rt=1.2)
        q = T("Who sets the odds? Can you change them?", 38).to_edge(DOWN, buff=0.7)
        self.go(s, 3, Write(q))
        self.close(s)

        # 2 · Scores are no odds
        s = "scores"; self.title(2, "Scores are no odds")
        bars = self.chart()
        self.go(s, 0, FadeIn(bars))
        self.go(s, 1, bars.animate.set_values([s_ / 3 * 0.8 for s_ in SCORE]), rt=1.0)
        tags = bars.tags(["3", "2", "0"])
        self.play(FadeIn(tags), run_time=0.5)
        lab = T("raw scores (logits)", 32, VIOLET).to_edge(RIGHT, buff=0.8).shift(UP * 1.2)
        self.play(FadeIn(lab), run_time=0.5)
        no = T("a score is no probability", 32, RED).next_to(lab, DOWN, buff=0.4).align_to(lab, RIGHT)
        what = T("3 out of what?", 32, GOLD).next_to(no, DOWN, buff=0.3).align_to(lab, RIGHT)
        self.go(s, 2, Write(no))
        self.play(FadeIn(what), run_time=0.5)
        need = T("We need odds that add up to 1.", 34, GREEN).next_to(what, DOWN, buff=0.5).align_to(lab, RIGHT)
        self.go(s, 3, Write(need))
        self.close(s)

        # 3 · The obvious fix
        s = "divide"; self.title(3, "The obvious fix")
        bars = self.chart().set_values([s_ / 3 * 0.8 for s_ in SCORE])
        hd = T("Divide each score by the total?", 38).to_edge(UP, buff=1.1)
        self.go(s, 0, FadeIn(bars), Write(hd))
        eq = MathTex(r"\frac{3}{5}=60\%\quad \frac{2}{5}=40\%\quad \frac{0}{5}=0\%", font_size=40, color=INK).to_edge(RIGHT, buff=0.6).shift(UP * 0.9)
        tags = bars.tags(["60%", "40%", "0%"])
        self.go(s, 1, Write(eq), FadeIn(tags), rt=1.0)
        neg = MathTex(r"\text{score } {-2.7}\ ?", font_size=40, color=VIOLET).next_to(eq, DOWN, buff=0.5)
        self.go(s, 2, Write(neg))
        bad = T("a negative chance: no die rolls that", 32, RED).next_to(neg, DOWN, buff=0.4)
        self.go(s, 3, FadeIn(bad, shift=UP * 0.15))
        well = T("Well. That fix lasted about one slide.", 32, DIM).to_edge(DOWN, buff=0.4)
        self.go(s, 4, FadeIn(well))
        self.close(s)

        # 4 · A loaded die
        s = "die"; self.title(4, "A loaded die")
        bars = self.chart().set_values(soft(1))
        hd = T("A loaded die", 42).to_edge(UP, buff=1.1)
        self.go(s, 0, FadeIn(bars), Write(hd))
        often = T("big faces: often · tiny faces: rarely, but still", 30, GOLD).next_to(hd, DOWN, buff=0.3)
        self.go(s, 1, FadeIn(often))
        rows = [("a face", "a token", INK), ("face size", "its probability", INK), ("softmax", "paints the faces", VIOLET),
                ("temperature", "reshapes the die", GREEN)]
        maps = VGroup(*[T(f"{a} → {b}", 32, c) for a, b, c in rows]).arrange(DOWN, aligned_edge=LEFT, buff=0.32)
        maps.to_edge(RIGHT, buff=0.6).shift(DOWN * 0.4)
        self.go(s, 2, Indicate(bars, color=GOLD, scale_factor=1.03))
        for k in range(4):
            self.go(s, 3 + k, FadeIn(maps[k], shift=LEFT * 0.2), rt=0.6)
        self.close(s)

        # 5 · Make a guess
        s = "hand"; self.title(5, "Make a guess")
        tr = ValueTracker(1.0)
        bars = self.chart().set_values([s_ / 3 * 0.8 for s_ in SCORE])
        ex = MathTex(r"e^{3}\approx 20.1", r"\quad e^{2}\approx 7.4", r"\quad e^{0}=1", font_size=40, color=INK).to_edge(RIGHT, buff=0.6).shift(UP * 1.6)
        self.go(s, 0, FadeIn(bars), Write(ex), rt=1.0)
        tot = MathTex(r"\text{total } 28.5", font_size=40, color=GOLD).next_to(ex, DOWN, buff=0.35)
        self.go(s, 1, Write(tot))
        tags, temp = self.live(bars, tr)
        pct = MathTex(r"\tfrac{20.1}{28.5}=70.5\%", font_size=40, color=GREEN).next_to(tot, DOWN, buff=0.35)
        self.go(s, 2, FadeIn(tags), FadeIn(temp), Write(pct), rt=1.0)
        guess = T("Make a guess: does <tt>lost</tt> grow or shrink?", 34).to_edge(DOWN, buff=0.5)
        self.go(s, 3, Write(guess))
        half = MathTex(r"\tfrac{3}{0.5},\tfrac{2}{0.5},\tfrac{0}{0.5}=6,4,0", font_size=38, color=VIOLET).move_to(tot).align_to(ex, RIGHT)
        self.go(s, 4, FadeOut(guess), FadeOut(pct), FadeOut(ex), Transform(tot, half), tr.animate.set_value(0.5), rt=1.4)
        two = MathTex(r"\tfrac{3}{2},\tfrac{2}{2},\tfrac{0}{2}=1.5,1,0", font_size=38, color=VIOLET).move_to(tot)
        self.go(s, 5, Transform(tot, two), tr.animate.set_value(2.0), rt=1.6)
        risk = T("<tt>lost</tt>: 3.5% → 12.2%, a real risk", 34, RED).to_edge(DOWN, buff=0.5)
        self.go(s, 6, Write(risk), Indicate(bars.bars[2], color=RED))
        self.close(s)
        bars.clear_updaters()

        # 6 · Name it
        s = "name"; self.title(6, "Name it")
        tr = ValueTracker(1.0)
        bars = self.chart()
        tags, temp = self.live(bars, tr)
        w1 = T("<b>Temperature</b>", 46, GREEN).to_edge(UP, buff=0.8).shift(LEFT * 2.2)
        w2 = T("<b>Top-p</b>", 46, DIM).next_to(w1, RIGHT, buff=1.2)
        self.go(s, 0, FadeIn(bars), FadeIn(tags), FadeIn(temp), Write(w1), FadeIn(w2))
        rule = T("low: sharper · high: flatter", 32, GOLD).to_edge(RIGHT, buff=0.6).shift(UP * 0.8)
        self.go(s, 1, FadeIn(rule), tr.animate.set_value(0.5), rt=1.2)
        self.play(tr.animate.set_value(2.0), run_time=1.4)
        self.play(tr.animate.set_value(1.0), run_time=0.8)
        p = T("top-p 0.9: keep the top tokens up to 90%", 30, VIOLET).move_to(rule).align_to(rule, RIGHT)
        self.go(s, 2, w2.animate.set_color(GREEN), w1.animate.set_color(DIM), FadeOut(rule), FadeIn(p))
        k2 = T("T 1: 70.5 + 25.9 = 96.4% ≥ 90%: keep 2", 30, GREEN).next_to(p, DOWN, buff=0.35).align_to(p, RIGHT)
        self.go(s, 3, FadeIn(k2), bars.bars[2].animate.set_opacity(0.15), rt=0.7)
        k3 = T("T 2: 54.7 + 33.1 = 87.8% < 90%: keep 3", 30, GOLD).next_to(k2, DOWN, buff=0.3).align_to(p, RIGHT)
        self.go(s, 4, FadeIn(k3), tr.animate.set_value(2.0), rt=1.2)
        self.play(bars.bars[2].animate.set_fill(opacity=0.35).set_stroke(opacity=1), run_time=0.5)
        self.close(s)
        bars.clear_updaters()

        # 7 · Where it stops
        s = "limits"; self.title(7, "Where it stops")
        q = T("Where do the dials stop working?", 40).to_edge(UP, buff=1.1)
        self.go(s, 0, Write(q))
        one = T("one dial at a time", 32, VIOLET).next_to(q, DOWN, buff=0.4)
        self.go(s, 1, FadeIn(one))
        app = node("Your app", BLUE).shift(LEFT * 4.2 + DOWN * 0.8)
        local, hosted = node("Local model", GREEN, w=2.8), node("Claude 5.5 (hosted)", GOLD, w=3.6)
        local.shift(RIGHT * 1.2 + DOWN * 2.2); hosted.shift(RIGHT * 1.2 + UP * 0.4)
        a1 = Arrow(app.get_right(), local.get_left(), buff=0.12, stroke_width=4, color=INK)
        a2 = Arrow(app.get_right(), hosted.get_left(), buff=0.12, stroke_width=4, color=INK)
        zero = T("temperature 0: no promise here", 28, GOLD).next_to(hosted, UP, buff=0.25)
        self.go(s, 2, FadeIn(app), FadeIn(hosted), FadeIn(local), GrowArrow(a1), GrowArrow(a2), FadeIn(zero), rt=1.0)
        err = T("400 error: temperature rejected", 28, RED).next_to(hosted, DOWN, buff=0.25).align_to(hosted, LEFT)
        self.go(s, 3, a2.animate.set_color(RED), Write(err))
        ok = T("all the dials work", 28, GREEN).next_to(local, RIGHT, buff=0.3)
        eff = T("hosted: steer with the prompt and effort", 28, GREEN).to_edge(DOWN, buff=0.4)
        self.go(s, 4, a1.animate.set_color(GREEN), FadeIn(ok), FadeIn(eff))
        self.close(s)

        # 8 · The moral
        s = "moral"; self.title(8, "The moral")
        q = T("Who sets the odds?", 40).to_edge(UP, buff=1.1)
        bars = self.chart().set_values(soft(1))
        tags = bars.tags([f"{p * 100:.1f}%" for p in soft(1)])
        self.go(s, 0, Write(q), FadeIn(bars), FadeIn(tags))
        rows = [("the model", "the scores", INK), ("softmax", "a loaded die", VIOLET), ("temperature", "reshapes the die", GOLD),
                ("top-p", "trims the tiny faces", GREEN)]
        lines = VGroup(*[T(f"{a}: {b}", 32, c) for a, b, c in rows]).arrange(DOWN, aligned_edge=LEFT, buff=0.32)
        lines.to_edge(RIGHT, buff=0.6).shift(DOWN * 0.2)
        self.go(s, 1, FadeIn(lines[0]), FadeIn(lines[1]))
        self.go(s, 2, FadeIn(lines[2]), FadeIn(lines[3]))
        nxt = T("Next: why temperature 0 can wobble", 32, DIM).to_edge(DOWN, buff=0.5)
        self.go(s, 3, FadeIn(nxt))
        self.close(s)
