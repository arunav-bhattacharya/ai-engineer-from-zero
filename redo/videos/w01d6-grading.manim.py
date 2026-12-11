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


class Grading(Scene):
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
        # 1 · Pass, pass, fail
        s = "ask"; self.title(1, "Pass, pass, fail")
        h = T("Your eval runs the late-fee task three times.", 34, INK).to_edge(UP, buff=1.3)
        res = VGroup(node("pass", GREEN, w=1.8, h=0.8, size=30), node("pass", GREEN, w=1.8, h=0.8, size=30), node("fail", RED, w=1.8, h=0.8, size=30)).arrange(RIGHT, buff=0.5).next_to(h, DOWN, buff=0.7)
        self.go(s, 0, Write(h)); self.wait(1.6); self.play(LaggedStart(*[FadeIn(r) for r in res], lag_ratio=0.5), run_time=1.4)
        q = T("Is that task a pass, or a fail?", 38, GOLD).next_to(res, DOWN, buff=0.7)
        self.go(s, 1, Write(q))
        w = T("And before that: who decides what pass means for one reply?", 30, VIOLET).to_edge(DOWN, buff=0.9)
        self.go(s, 2, FadeIn(w))
        self.close(s)

        # 2 · A code check
        s = "code"; self.title(2, "A code check")
        h = T("Start with what you know: plain code.", 36, INK).to_edge(UP, buff=1.3)
        self.go(s, 0, Write(h))
        r = self.rows([("Is the reply valid JSON?", BLUE), ("Does it mention $25?", BLUE)], 32, 0.3).next_to(h, DOWN, buff=0.7)
        c = T("cheap  ·  fast  ·  exact", 36, GREEN).next_to(r, DOWN, buff=0.6)
        self.go(s, 1, FadeIn(r[0])); self.wait(1.4); self.play(FadeIn(r[1]), run_time=0.5); self.wait(1.4); self.play(Write(c), run_time=0.8)
        q = self.rows([("the tone of a reply?", RED), ("a complete reply?", RED)], 32, 0.25).next_to(c, DOWN, buff=0.8)
        self.go(s, 2, FadeIn(q[0])); self.wait(1.8); self.play(FadeIn(q[1]), run_time=0.5)
        self.close(s)

        # 3 · A bakery checks its bread
        s = "bakery"; self.title(3, "A bakery checks its bread")
        h = T("A bakery checks its bread", 40, INK).to_edge(UP, buff=1.2)
        self.go(s, 0, Write(h))
        cols = VGroup(node("a scale", GOLD, w=3.2, h=0.9, size=30), node("a taster", GOLD, w=3.2, h=0.9, size=30), node("the head baker", GOLD, w=3.2, h=0.9, size=30)).arrange(RIGHT, buff=0.8).next_to(h, DOWN, buff=0.7)
        d = VGroup(T("every loaf: fast, cheap, exact", 22, INK), T("scores the crust on a scorecard", 22, INK), T("tastes a few, notices the new", 22, INK))
        for x, n in zip(d, cols):
            x.next_to(n, DOWN, buff=0.2)
        self.go(s, 1, FadeIn(cols[0]), FadeIn(d[0]))
        self.go(s, 2, FadeIn(cols[1]), FadeIn(d[1])); self.wait(3.0); self.play(FadeIn(cols[2]), FadeIn(d[2]), run_time=0.6)
        m = VGroup(T("= a code check", 28, VIOLET), T("= an LLM judge, with your rubric", 28, VIOLET), T("= human review", 28, VIOLET))
        for x, n in zip(m, d):
            x.next_to(n, DOWN, buff=0.35)
        self.go(s, 3, FadeIn(m[0])); self.wait(1.6); self.play(FadeIn(m[1]), run_time=0.5)
        sl = T("slow, and where you find new kinds of failure", 28, GREEN).to_edge(DOWN, buff=0.8)
        self.go(s, 4, FadeIn(m[2])); self.wait(1.4); self.play(FadeIn(sl), run_time=0.5)
        self.close(s)

        # 4 · Rules for a judge
        s = "judge"; self.title(4, "Rules for a judge")
        h = T("Use the cheapest grader that can judge what you care about.", 32, GOLD).to_edge(UP, buff=1.3)
        self.go(s, 0, Write(h))
        hs = T("Three rules for judges (Husain and Shankar)", 30, DIM).next_to(h, DOWN, buff=0.6)
        r = self.rows([("1 · a plain pass or fail, no 1 to 5 scale", INK), ("2 · one judge per failure type:  “Did it promise a refund?”", INK), ("3 · check it against 100 to 200 of your own labels", INK)], 30, 0.35).next_to(hs, DOWN, buff=0.5)
        self.go(s, 1, FadeIn(hs)); self.wait(2.4); self.play(FadeIn(r[0]), run_time=0.5)
        self.go(s, 2, FadeIn(r[1]))
        wr = T("A judge is a model too, and it can be wrong.", 30, RED).to_edge(DOWN, buff=0.8)
        self.go(s, 3, FadeIn(r[2])); self.wait(4.6); self.play(FadeIn(wr), run_time=0.5)
        self.close(s)

        # 5 · Count the trials
        s = "count"; self.title(5, "Count the trials")
        h = T("Outputs vary, so run each task several times.", 34, INK).to_edge(UP, buff=1.3)
        res = VGroup(node("pass", GREEN, w=1.6, h=0.7, size=28), node("pass", GREEN, w=1.6, h=0.7, size=28), node("fail", RED, w=1.6, h=0.7, size=28)).arrange(RIGHT, buff=0.4).next_to(h, DOWN, buff=0.6)
        self.go(s, 0, Write(h), FadeIn(res), rt=1.0)
        a1 = T("pass@k: did at least one of k trials pass?", 32, BLUE).next_to(res, DOWN, buff=0.7)
        y1 = T("here: yes", 32, GREEN).next_to(a1, DOWN, buff=0.2)
        self.go(s, 1, FadeIn(a1)); self.wait(3.0); self.play(FadeIn(y1), run_time=0.4)
        a2 = T("pass^k: did all k trials pass?", 32, VIOLET).next_to(y1, DOWN, buff=0.5)
        n2 = T("here: no", 32, RED).next_to(a2, DOWN, buff=0.2)
        self.go(s, 2, FadeIn(a2)); self.wait(3.0); self.play(FadeIn(n2), run_time=0.4)
        g = T("k grows:  pass@k goes up,  pass^k goes down", 30, GOLD).to_edge(DOWN, buff=0.6)
        self.go(s, 3, Write(g))
        self.close(s)

        # 6 · Make a guess
        s = "guess"; self.title(6, "Make a guess")
        q = T("One trial passes 75% of the time. Do all three pass?", 34, INK).to_edge(UP, buff=1.3)
        p = T("Pause, and make a guess.", 32, VIOLET).next_to(q, DOWN, buff=0.4)
        self.go(s, 0, Write(q)); self.wait(4.0); self.play(FadeIn(p), run_time=0.5)
        labs, bars, vals = self.chart([("pass^3", .42, VIOLET, "about 42%"), ("pass@3", .98, BLUE, "about 98%")], 6.0, x0=-2.0, top=0.0, step=0.9, size=30)
        f = T("0.75 · 0.75 · 0.75 = about 0.42", 30, DIM).next_to(q, DOWN, buff=0.4)
        self.go(s, 1, FadeOut(p), FadeIn(labs[0]), GrowFromEdge(bars[0], LEFT), FadeIn(vals[0]), rt=0.9); self.play(FadeIn(f), run_time=0.5)
        sm = T("The same task: two very different numbers.", 32, GOLD).to_edge(DOWN, buff=0.8)
        self.go(s, 2, FadeIn(labs[1]), GrowFromEdge(bars[1], LEFT), FadeIn(vals[1]), rt=0.9); self.wait(2.2); self.play(Write(sm), run_time=0.8)
        self.close(s)

        # 7 · The regular customer
        s = "daily"; self.title(7, "The regular customer")
        h = T("So which number tells the truth?", 36, INK).to_edge(UP, buff=1.3)
        self.go(s, 0, Write(h))
        two = VGroup(node("the shop window", GOLD, w=4.2, h=0.9, size=30), node("a regular customer", GOLD, w=4.2, h=0.9, size=30)).arrange(RIGHT, buff=1.0).next_to(h, DOWN, buff=0.7)
        dd = VGroup(T("one good loaf in three: pass@k", 26, BLUE), T("meets every loaf: pass^k", 26, VIOLET))
        for x, n in zip(dd, two):
            x.next_to(n, DOWN, buff=0.25)
        self.go(s, 1, FadeIn(two[0]), FadeIn(dd[0])); self.wait(3.2); self.play(FadeIn(two[1]), FadeIn(dd[1]), run_time=0.6)
        hn = T("Your customers are the regulars: pass^k is the honest number.", 30, GREEN).next_to(dd, DOWN, buff=0.8)
        self.go(s, 2, FadeIn(hn))
        ev = T("0.99 per trial, 10 in a row: all pass only about 90% of the time", 30, RED).to_edge(DOWN, buff=0.8)
        self.go(s, 3, FadeIn(ev))
        self.close(s)

        # 8 · The moral
        s = "moral"; self.title(8, "The moral")
        h = T("Is pass, pass, fail a pass?", 38, INK).to_edge(UP, buff=1.3)
        a = VGroup(T("pass@3:  yes", 34, GREEN), T("pass^3:  no", 34, RED)).arrange(RIGHT, buff=1.4).next_to(h, DOWN, buff=0.6)
        self.go(s, 0, Write(h)); self.wait(1.6); self.play(FadeIn(a[0]), run_time=0.4); self.wait(1.2); self.play(FadeIn(a[1]), run_time=0.4)
        m = self.rows([("Use the cheapest grader that works.", VIOLET), ("Pick the number that matches what your customer sees.", VIOLET)], 32, 0.3).next_to(a, DOWN, buff=0.8)
        self.go(s, 1, FadeIn(m[0])); self.wait(2.0); self.play(FadeIn(m[1]), run_time=0.5)
        nx = T("Next video: what do you measure at all?", 28, DIM).to_edge(DOWN, buff=0.6)
        self.go(s, 2, FadeIn(nx))
        self.close(s)
