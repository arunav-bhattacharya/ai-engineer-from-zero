"""3Blue1Brown-style twin of "Why the same prompt gives different answers" (w01d2-vary), Manim CE with LaTeX.
Each scene waits for its narration lines by their start times in the timeline, and is padded to its exact length.
render: TIMELINE=.../w01d2-vary.timeline.json manim -r 2560,1440 --fps 30 w01d2-vary.manim.py Vary"""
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


def hbar(label, p, color, unit=9.0, size=28, val=None):
    """One labelled horizontal bar: label | bar of length p * unit | value."""
    lab = T(label, size, INK)
    bar = Rectangle(width=max(0.04, p * unit), height=0.34, stroke_width=0, fill_color=color, fill_opacity=0.85)
    v = T(val if val is not None else f"{round(p * 100, 1)}%", size - 2, color)
    return lab, bar, v


class Vary(Scene):
    def until(self, t):
        dt = t - self.renderer.time
        if dt > 1e-3:
            self.wait(dt)

    def line(self, sid, k):
        return SC[sid]["lines"][k]["start"]

    def go(self, sid, k, *anims, rt=0.8):
        t, lim = self.line(sid, k), SC[sid]["end"] - 1.65  # every line fully drawn by the scene end minus 1.6 s
        if anims:
            rt = min(rt, max(0.4, lim - t)); t = min(t, lim - rt)
        self.until(t)
        if anims:
            self.play(*anims, run_time=rt)

    def mid(self, sid, k, frac, *anims, rt=0.5):  # an animation part way through line k
        ln = SC[sid]["lines"][k]
        self.until(ln["start"] + frac * (ln["end"] - ln["start"]))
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


    def wheel(self, fr, r=1.9):
        """A prize wheel: one sector per chance, the first slice starting at 90 degrees, counter-clockwise."""
        cols = [BLUE, GOLD, RED, DIM]
        g, a = VGroup(), PI / 2
        for f, c in zip(fr, cols):
            if f > 0:
                g.add(Sector(radius=r, angle=f * TAU, start_angle=a, fill_color=c, fill_opacity=0.55, stroke_color=INK, stroke_width=2))
            a += f * TAU
        g.add(Circle(radius=r, stroke_color=INK, stroke_width=3), Dot(radius=0.07, color=INK))
        return g

    def tokens(self, words, colors, size=30):
        boxes = VGroup()
        for w, c in zip(words, colors):
            t = T(w, size, c)
            b = SurroundingRectangle(t, color=c, buff=0.14, corner_radius=0.1, stroke_width=2)
            boxes.add(VGroup(b, t))
        return boxes.arrange(RIGHT, buff=0.18)

    def construct(self):
        # 1 · Two answers
        s = "ask"; self.title(1, "Two answers")
        q = T("“When is my bill due?”", 44, GOLD).to_edge(UP, buff=1.4)
        self.go(s, 0, Write(q))
        r1 = T("run 1:  “Your bill is due on the 5th.”", 36, BLUE).next_to(q, DOWN, buff=0.9)
        r2 = T("run 2:  “Your bill is due tomorrow.”", 36, GREEN).next_to(r1, DOWN, buff=0.35)
        self.go(s, 1, FadeIn(r1, shift=RIGHT * 0.2))
        self.wait(2.0); self.play(FadeIn(r2, shift=RIGHT * 0.2), run_time=0.8)
        same = T("Same question, two answers.", 36, INK).next_to(r2, DOWN, buff=0.9)
        broken = T("Is the model broken?", 40, RED).next_to(same, DOWN, buff=0.35)
        self.go(s, 2, FadeIn(same)); self.play(Write(broken), run_time=0.8)
        self.close(s)

        # 2 · Fixed math
        s = "fixed"; self.title(2, "Fixed math")
        a = node("“Your bill is due”", BLUE, w=3.6, size=28).shift(LEFT * 4.6 + UP * 1.2)
        m = node("the model", VIOLET, w=2.4).next_to(a, RIGHT, buff=1.0)
        ar = Arrow(a.get_right(), m.get_left(), buff=0.1, color=INK, stroke_width=3)
        data = [("on", .6, BLUE, "60%"), ("tomorrow", .3, BLUE, "30%"), ("banana", .01, DIM, "tiny")]
        labs, bars, vals = self.chart(data, 4.0, x0=3.0, top=1.9, step=0.55, size=28)
        ar2 = Arrow(m.get_right(), [labs.get_left()[0] - 0.1, m.get_center()[1], 0], buff=0.1, color=INK, stroke_width=3)
        self.go(s, 0, FadeIn(a), GrowArrow(ar), FadeIn(m))
        self.play(GrowArrow(ar2), FadeIn(labs), LaggedStart(*[GrowFromEdge(b, LEFT) for b in bars], lag_ratio=0.2), FadeIn(vals), run_time=1.2)
        sc = T("a score for every possible next token", 28, VIOLET).next_to(bars, DOWN, buff=0.35).align_to(labs, LEFT)
        self.play(FadeIn(sc), run_time=0.5)
        runs = self.rows([("run 1:  on 60%  ·  tomorrow 30%", INK), ("run 2:  on 60%  ·  tomorrow 30%", INK)], 32, 0.25).shift(DOWN * 1.2 + LEFT * 2.2)
        self.go(s, 1, FadeIn(runs[0]))
        self.wait(1.2); self.play(FadeIn(runs[1]), run_time=0.6)
        ok = T("same tokens → same scores, every time", 32, GREEN).next_to(runs, RIGHT, buff=0.8)
        self.play(FadeIn(ok), run_time=0.6)
        pick = T("The randomness comes in at the pick.", 38, GOLD).to_edge(DOWN, buff=0.7)
        self.go(s, 2, Write(pick))
        self.close(s)

        # 3 · A prize wheel
        s = "wheel"; self.title(3, "A prize wheel")
        fr = [.6, .3, .01, .09]
        w = self.wheel(fr).shift(LEFT * 3.2 + DOWN * 0.4)
        ptr = Triangle(color=RED, fill_opacity=1, stroke_width=0).scale(0.22).rotate(PI).next_to(w, UP, buff=0.02)
        h = T("A prize wheel at a fair: one slice per possible next token.", 34, INK).to_edge(UP, buff=1.2)
        self.go(s, 0, Write(h), FadeIn(w), FadeIn(ptr))
        ln = VGroup(T("on", 30, INK).move_to(w.get_center() + LEFT * 0.9 + UP * 0.5), T("tomorrow", 28, INK).move_to(w.get_center() + RIGHT * 0.6 + DOWN * 0.95))
        bn = T("banana", 26, RED).move_to(w.get_center() + RIGHT * 2.35 + UP * 0.95)
        big = T("big chance: big slice", 30, GREEN).move_to([2.6, 1.3, 0])
        thin = T("tiny chance: thin slice", 30, RED).next_to(big, DOWN, buff=0.3).align_to(big, LEFT)
        self.go(s, 1, FadeIn(ln), FadeIn(big))
        self.wait(1.8); self.play(FadeIn(bn), FadeIn(thin), run_time=0.6)
        self.go(s, 2, FadeOut(ln), FadeOut(bn), rt=0.3)
        # land with the pointer (at 90 degrees) inside the "on" slice: on spans 90..306 degrees counter-clockwise,
        # so a turn of 290 degrees moves it to 20..236, around the pointer
        self.play(Rotate(w, angle=3 * TAU + 290 * DEGREES, about_point=w.get_center()), run_time=2.6, rate_func=rate_functions.ease_out_cubic)
        res = T("the pointer stops on: on", 30, BLUE).next_to(w, DOWN, buff=0.3)
        self.play(FadeIn(res), run_time=0.4)
        mp = self.rows([("slices = the chances", VIOLET), ("the spin = the pick", VIOLET), ("slice under the pointer = the next token", VIOLET)], 30, 0.25)
        mp.next_to(thin, DOWN, buff=0.8).align_to(big, LEFT)
        self.go(s, 3, FadeIn(mp[0]))
        self.wait(1.4); self.play(FadeIn(mp[1]), run_time=0.5)
        self.wait(1.0); self.play(FadeIn(mp[2]), run_time=0.5)
        flat = T("always the biggest slice: flat and repetitive", 30, RED).to_edge(DOWN, buff=0.6)
        self.go(s, 4, FadeIn(flat))
        self.close(s)

        # 4 · Temperature
        s = "temp"; self.title(4, "Temperature")
        h = T("Temperature", 60, GOLD).to_edge(UP, buff=1.1)
        sub = T("controls how random the pick is", 32, INK).next_to(h, DOWN, buff=0.25)
        self.go(s, 0, Write(h), FadeIn(sub))
        ctx = T("“Your bill is due” + ?      (made-up numbers)", 30, DIM).next_to(sub, DOWN, buff=0.5)
        def bars_for(p0, p1, tag):
            labs, bars, vals = self.chart([("on", p0, BLUE, f"{round(p0 * 100)}%"), ("tomorrow", p1, GOLD, f"{round(p1 * 100)}%")], 6.0, x0=-1.2, top=-0.4, step=0.75, size=32)
            t = T(tag, 30, VIOLET).next_to(VGroup(labs, bars, vals), DOWN, buff=0.45)
            return VGroup(labs, bars, vals, t)
        b0 = bars_for(.6, .3, "as given")
        self.go(s, 1, FadeIn(ctx), FadeIn(b0))
        b1 = bars_for(.95, .05, "low temperature: the big slice grows")
        self.go(s, 2, Transform(b0, b1), rt=1.0)
        b2 = bars_for(.45, .35, "high temperature: the slices even out")
        self.go(s, 3, Transform(b0, b2), rt=1.0)
        use = T("low: labels and extraction      ·      higher: brainstorming", 32, GREEN).to_edge(DOWN, buff=0.6)
        self.go(s, 4, FadeIn(use))
        self.close(s)

        # 5 · Make a guess
        s = "steer"; self.title(5, "Make a guess")
        q = T("How much of the reply does one spin change? Pause, and make a guess.", 34, VIOLET).to_edge(UP, buff=1.3)
        self.go(s, 0, Write(q))
        r1 = self.tokens(["run 1:", "Your bill is due", "on", "the", "5th."], [DIM, INK, GREEN, GOLD, GOLD]).shift(UP * 0.4)
        r2 = self.tokens(["run 2:", "Your bill is due", "tomorrow", "."], [DIM, INK, GREEN, GOLD]).next_to(r1, DOWN, buff=0.6).align_to(r1, LEFT)
        ev = T("Everything after it.", 36, INK).next_to(q, DOWN, buff=0.6)
        self.go(s, 1, FadeIn(ev), FadeIn(r1[:3]))
        self.play(LaggedStart(*[FadeIn(x, shift=RIGHT * 0.15) for x in r1[3:]], lag_ratio=0.6), run_time=1.4)
        self.go(s, 2, FadeIn(r2[:3]))
        self.play(FadeIn(r2[3:], shift=RIGHT * 0.15), run_time=0.7)
        steer = T("One early pick steers the rest of the reply.", 36, GOLD).to_edge(DOWN, buff=0.7)
        self.go(s, 3, Write(steer))
        self.close(s)

        # 6 · The easy fix
        s = "zero"; self.title(6, "The easy fix")
        h = T("Temperature 0: always take the biggest slice.", 36, INK).to_edge(UP, buff=1.3)
        self.go(s, 0, Write(h))
        gl = T("Anthropic glossary: not fully repeatable on a hosted model", 30, GOLD).next_to(h, DOWN, buff=0.5)
        self.go(s, 1, FadeIn(gl))
        tm = T("Thinking Machines, September 2025: one prompt, 1,000 runs at temperature 0", 30, INK).next_to(gl, DOWN, buff=0.5)
        self.go(s, 2, FadeIn(tm))
        n80 = T("80", 120, RED).shift(DOWN * 0.7 + LEFT * 2.4)
        lab = self.rows([("different replies", RED), ("the same first 102 tokens, then a split", DIM)], 30, 0.25).next_to(n80, RIGHT, buff=0.6)
        self.go(s, 3, FadeIn(n80, scale=0.6), FadeIn(lab))
        well = T("Well. So much for the easy fix.", 34, VIOLET).to_edge(DOWN, buff=0.6)
        self.go(s, 4, FadeIn(well))
        self.close(s)

        # 7 · Why it drifts
        s = "batch"; self.title(7, "Why it drifts")
        h = T("A server groups the requests of many users into one batch.", 34, INK).to_edge(UP, buff=1.3)
        def batch(k):
            sq = VGroup(*[Square(0.42, stroke_color=GREEN if i == 0 else BLUE, stroke_width=2.5, fill_color=GREEN if i == 0 else BLUE, fill_opacity=0.35) for i in range(k)])
            return sq.arrange(RIGHT, buff=0.12).move_to(LEFT * 3.4 + UP * 0.9)
        bt = batch(3)
        you = T("yours", 24, GREEN).next_to(bt[0], DOWN, buff=0.15)
        self.go(s, 0, Write(h), FadeIn(bt), FadeIn(you))
        load = T("the batch size depends on the load: a tiny shift in the math", 28, VIOLET).move_to([2.7, 0.9, 0])
        self.go(s, 1, Transform(bt, batch(6)), FadeIn(load), rt=0.8)
        self.play(Transform(bt, batch(2)), run_time=0.8)
        labs, bars, vals = self.chart([("on", .5, BLUE, ""), ("tomorrow", .49, BLUE, "")], 6.0, x0=-0.4, top=-0.7, step=0.7, size=30)
        tie = T("almost tied", 28, GOLD).next_to(bars, RIGHT, buff=0.5)
        self.go(s, 2, FadeIn(labs), FadeIn(bars), FadeIn(tie))
        labs2, bars2, vals2 = self.chart([("on", .49, BLUE, ""), ("tomorrow", .5, GREEN, "")], 6.0, x0=-0.4, top=-0.7, step=0.7, size=30)
        flip = T("a tiny shift flips the pick", 28, RED).next_to(tie, DOWN, buff=0.2).align_to(tie, LEFT)
        self.wait(1.2); self.play(Transform(bars, bars2), FadeIn(flip), run_time=0.9)
        api = T("current Claude: no temperature setting   ·   GPT-6: only with reasoning off", 28, DIM).to_edge(DOWN, buff=1.3)
        self.go(s, 3, FadeIn(api))
        rule = T("Temperature 0 is no promise. Never test a model for an exact string.", 32, RED).to_edge(DOWN, buff=0.55)
        self.go(s, 4, Write(rule))
        self.close(s)

        # 8 · The moral
        s = "moral"; self.title(8, "The moral")
        h = T("Is the model broken? No.", 44, INK).to_edge(UP, buff=1.3)
        self.go(s, 0, Write(h))
        r = self.rows([("The same tokens give the same scores.", GREEN), ("The pick adds the randomness; temperature sets how much.", BLUE)], 34, 0.3).next_to(h, DOWN, buff=0.7)
        self.go(s, 1, FadeIn(r))
        r2 = self.rows([("One early pick steers the rest.", GOLD), ("Even temperature 0 can drift on a busy server.", RED)], 34, 0.3).next_to(r, DOWN, buff=0.45).align_to(r, LEFT)
        self.go(s, 2, FadeIn(r2))
        nx = T("Next: a late fee that PayRiver never published.", 30, DIM).to_edge(DOWN, buff=0.6)
        self.go(s, 3, FadeIn(nx))
        self.close(s)
