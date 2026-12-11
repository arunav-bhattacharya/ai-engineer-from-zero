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


class Errors(Scene):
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


    def arrow(self, a, b, color=INK):
        return Arrow(a.get_right(), b.get_left(), buff=0.12, color=color, stroke_width=3)

    def construct(self):
        # 1 · What do you measure first?
        s = "ask"; self.title(1, "What do you measure first?")
        h = T("An eval for the PayRiver support assistant", 36, INK).to_edge(UP, buff=1.3)
        g = node("<tt>def grade(reply):</tt>", BLUE, w=5.6, h=0.9, size=30).next_to(h, DOWN, buff=0.6)
        self.go(s, 0, Write(h)); self.wait(2.4); self.play(FadeIn(g), run_time=0.6)
        qs = VGroup(T("wrong numbers?", 32, GOLD), T("tone?", 32, GOLD), T("format?", 32, GOLD)).arrange(RIGHT, buff=0.9).next_to(g, DOWN, buff=0.7)
        self.go(s, 1); self.wait(1.6); self.play(FadeIn(qs[0]), run_time=0.3); self.wait(0.5); self.play(FadeIn(qs[1]), run_time=0.3); self.wait(0.3); self.play(FadeIn(qs[2]), run_time=0.3)
        no = T("You cannot measure everything.", 32, RED).next_to(qs, DOWN, buff=0.7)
        w = T("So what do you measure first?", 38, VIOLET).to_edge(DOWN, buff=0.9)
        self.go(s, 2, FadeIn(no)); self.wait(0.6); self.play(Write(w), run_time=0.8)
        self.close(s)

        # 2 · Measure what is easy
        s = "easy"; self.title(2, "Measure what is easy")
        h = T("The usual reflex: measure what is easy.", 36, INK).to_edge(UP, buff=1.3)
        self.go(s, 0, Write(h))
        ch = VGroup(node("reply length", GREEN, w=3.4, h=0.8, size=28), node("valid JSON", GREEN, w=3.4, h=0.8, size=28), node("a score from 1 to 5", GREEN, w=3.4, h=0.8, size=28)).arrange(RIGHT, buff=0.4).next_to(h, DOWN, buff=0.7)
        self.wait(1.4); self.play(LaggedStart(*[FadeIn(c) for c in ch], lag_ratio=0.6), run_time=2.4)
        gr = T("all pass:  the dashboard looks green", 32, GREEN).next_to(ch, DOWN, buff=0.6)
        self.go(s, 1, FadeIn(gr))
        cu = T("A customer:  “That fee is wrong.”", 32, GOLD).next_to(gr, DOWN, buff=0.7)
        ng = T("No grader checks that.", 30, RED).next_to(cu, DOWN, buff=0.3)
        self.go(s, 2, FadeIn(cu)); self.wait(1.8); self.play(FadeIn(ng), run_time=0.5)
        self.close(s)

        # 3 · A coach and the goal videos
        s = "coach"; self.title(3, "A coach and the goal videos")
        h = T("A football coach after a bad month", 38, INK).to_edge(UP, buff=1.2)
        self.go(s, 0, Write(h))
        st = VGroup(node("watch each goal", GOLD, w=3.4, h=0.8, size=28), node("write why", GOLD, w=3.4, h=0.8, size=28), node("group and count", GOLD, w=3.4, h=0.8, size=28)).arrange(RIGHT, buff=0.7).next_to(h, DOWN, buff=0.6)
        ar = VGroup(self.arrow(st[0], st[1]), self.arrow(st[1], st[2]))
        self.go(s, 1, FadeIn(st[0])); self.wait(2.6); self.play(GrowArrow(ar[0]), FadeIn(st[1]), run_time=0.6)
        why = T("a lost ball  ·  a missed header", 26, INK).next_to(st[1], DOWN, buff=0.25)
        self.wait(1.6); self.play(FadeIn(why), run_time=0.5)
        labs, bars, vals = self.chart([("lost ball", .5, GOLD, "5"), ("missed header", .3, GOLD, "3"), ("other", .1, DIM, "1")], 6.0, x0=-0.6, top=-0.3, step=0.55, size=26)
        self.go(s, 2, GrowArrow(ar[1]), FadeIn(st[2]), rt=0.6); self.play(FadeIn(labs), *[GrowFromEdge(b, LEFT) for b in bars], FadeIn(vals), run_time=1.0)
        bg = T("the biggest group gets the first practice", 26, GREEN).next_to(bars, DOWN, buff=0.35).set_x(0)
        self.wait(2.0); self.play(FadeIn(bg), run_time=0.5)
        mp = self.rows([("goal against = a failed output", VIOLET), ("note = a failure note", VIOLET)], 26, 0.15)
        mp2 = self.rows([("group = a failure type", VIOLET), ("count = what to fix first", VIOLET)], 26, 0.15)
        VGroup(mp, mp2).arrange(RIGHT, buff=1.2, aligned_edge=UP).to_edge(DOWN, buff=0.45)
        self.go(s, 3, FadeIn(mp[0])); self.wait(1.8); self.play(FadeIn(mp[1]), run_time=0.4); self.wait(1.6); self.play(FadeIn(mp2[0]), run_time=0.4); self.wait(1.6); self.play(FadeIn(mp2[1]), run_time=0.4)
        self.close(s)

        # 4 · Read real outputs
        s = "read"; self.title(4, "Read real outputs")
        h = T("Read at least 30 real outputs.", 36, INK).to_edge(UP, buff=1.3)
        sub = T("Note each failure in one plain sentence.", 30, GOLD).next_to(h, DOWN, buff=0.35)
        self.go(s, 0, Write(h)); self.wait(2.2); self.play(FadeIn(sub), run_time=0.5)
        notes = self.rows([("reply 1:  states a wrong number", INK), ("reply 2:  states a wrong number", INK), ("reply 3:  no failure", GREEN), ("reply 4:  used the wrong document", INK), ("reply 5:  states a wrong number", INK)], 30, 0.22).next_to(sub, DOWN, buff=0.6)
        self.go(s, 1, LaggedStart(*[FadeIn(n, shift=RIGHT * 0.2) for n in notes], lag_ratio=0.5), rt=3.0)
        ns = T("No scores yet. Only notes.", 36, VIOLET).to_edge(DOWN, buff=0.7)
        self.go(s, 2, Write(ns))
        self.close(s)

        # 5 · Make a guess
        s = "guess"; self.title(5, "Make a guess")
        g = self.rows([("1, 2, 5:  a wrong number", GOLD), ("4:  the wrong document", GOLD)], 32, 0.3).to_edge(UP, buff=1.3)
        self.go(s, 0, FadeIn(g[0])); self.wait(3.0); self.play(FadeIn(g[1]), run_time=0.5)
        q = T("How many failure types?  Which one first?  Pause, and make a guess.", 30, VIOLET).next_to(g, DOWN, buff=0.7)
        self.go(s, 1, FadeIn(q))
        labs, bars, vals = self.chart([("wrong number", .6, GREEN, "3 of 5"), ("wrong document", .2, BLUE, "1 of 5")], 6.0, x0=-0.4, top=-0.6, step=0.7, size=30)
        a = T("Two types. Fix the wrong number first.", 34, GREEN).to_edge(DOWN, buff=0.8)
        self.go(s, 2, FadeIn(labs), *[GrowFromEdge(b, LEFT) for b in bars], FadeIn(vals), rt=1.0); self.wait(1.6); self.play(Write(a), run_time=0.8)
        self.close(s)

        # 6 · Error analysis
        s = "test"; self.title(6, "Error analysis")
        nm = T("Error analysis", 48, GREEN).to_edge(UP, buff=1.2)
        gl = T("It tells you what to measure.", 30, INK).next_to(nm, DOWN, buff=0.3)
        self.go(s, 0, Write(nm)); self.wait(1.8); self.play(FadeIn(gl), run_time=0.5)
        r1 = VGroup(node("wrong number", GOLD, w=3.6, h=0.8, size=28), node("code: the reply must contain 25", BLUE, w=6.4, h=0.8, size=28)).arrange(RIGHT, buff=0.9).next_to(gl, DOWN, buff=0.7)
        a1 = self.arrow(r1[0], r1[1])
        self.go(s, 1, FadeIn(r1[0])); self.wait(2.0); self.play(GrowArrow(a1), FadeIn(r1[1]), run_time=0.6)
        r2 = VGroup(node("wrong document", GOLD, w=3.6, h=0.8, size=28), node("look at what search retrieved", BLUE, w=6.4, h=0.8, size=28)).arrange(RIGHT, buff=0.9).next_to(r1, DOWN, buff=0.4).align_to(r1, LEFT)
        a2 = self.arrow(r2[0], r2[1])
        tr = T("your trace already records it", 24, DIM).next_to(r2[1], DOWN, buff=0.15)
        self.go(s, 2, FadeIn(r2[0]), GrowArrow(a2), FadeIn(r2[1]), rt=0.8); self.wait(2.0); self.play(FadeIn(tr), run_time=0.4)
        js = T("each case: one line of JSON, in a file in git, next to the code", 28, VIOLET).next_to(tr, DOWN, buff=0.5).set_x(0)
        un = T("This failure cannot come back unseen.", 32, GREEN).to_edge(DOWN, buff=0.5)
        self.go(s, 3, FadeIn(js)); self.wait(4.2); self.play(Write(un), run_time=0.8)
        self.close(s)

        # 7 · Where the picture breaks
        s = "cheese"; self.title(7, "Where the picture breaks")
        b = self.rows([("a team: a few known mistakes", INK), ("a model: new kinds of failure after each change", RED)], 30, 0.25).to_edge(UP, buff=1.3)
        self.go(s, 0, FadeIn(b[0])); self.wait(2.4); self.play(FadeIn(b[1]), run_time=0.5)
        rd = T("Read new traces again and again, until no new failure types appear.", 28, GREEN).next_to(b, DOWN, buff=0.5)
        self.go(s, 1, FadeIn(rd))
        an = T("Anthropic:  “Read the transcripts.”", 34, GOLD).next_to(rd, DOWN, buff=0.5)
        self.go(s, 2, Write(an))
        layers = VGroup()
        for hy in [0.25, -0.3, 0.1]:
            sl = Rectangle(width=0.35, height=2.0, stroke_color=GOLD, stroke_width=2, fill_color=GOLD, fill_opacity=0.35)
            hole = Circle(radius=0.16, stroke_width=0, fill_color=BG, fill_opacity=1).move_to(sl.get_center() + UP * hy)
            layers.add(VGroup(sl, hole))
        layers.arrange(RIGHT, buff=1.2).next_to(an, DOWN, buff=0.6)
        y0 = layers[0][1].get_y()
        hit = Arrow([layers[0].get_left()[0] - 1.6, y0, 0], [layers[1].get_left()[0] - 0.02, y0, 0], buff=0, color=RED, stroke_width=5, max_tip_length_to_length_ratio=0.08)
        ne = T("No single eval catches everything.", 28, RED).to_edge(DOWN, buff=0.9)
        sv = T("Several layers together catch most problems.", 28, GREEN).to_edge(DOWN, buff=0.4)
        self.go(s, 3, FadeIn(ne), rt=0.5); self.wait(1.4); self.play(FadeIn(layers), run_time=0.8); self.play(GrowArrow(hit), run_time=1.0); self.wait(1.4); self.play(FadeIn(sv), run_time=0.5)
        self.close(s)

        # 8 · The moral
        s = "moral"; self.title(8, "The moral")
        h = T("What do you measure first?", 38, INK).to_edge(UP, buff=1.3)
        a = T("The failures that you found when you read the outputs.", 32, GREEN).next_to(h, DOWN, buff=0.45)
        self.go(s, 0, Write(h)); self.wait(1.8); self.play(FadeIn(a), run_time=0.5)
        steps = VGroup(*[node(t, c, w=2.4, h=0.8, size=24) for t, c in [("read", BLUE), ("group", BLUE), ("count", BLUE), ("fix the biggest", GOLD), ("a test", GREEN)]]).arrange(RIGHT, buff=0.25).next_to(a, DOWN, buff=0.7)
        self.go(s, 1, LaggedStart(*[FadeIn(x, shift=RIGHT * 0.2) for x in steps], lag_ratio=0.5), rt=2.6)
        yw = self.rows([("Your turn: one AI feature that you test by hand.", VIOLET), ("Write down five real inputs for it.", VIOLET)], 28, 0.2).next_to(steps, DOWN, buff=0.8)
        nx = T("Next: “Open models and fine-tuning in one picture”", 28, DIM).to_edge(DOWN, buff=0.6)
        self.go(s, 2, FadeIn(yw)); self.wait(5.4); self.play(FadeIn(nx), run_time=0.5)
        self.close(s)
