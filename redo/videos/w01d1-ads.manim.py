"""3Blue1Brown-style twin of "What the 2026 job ads ask for" (w01d1-ads), Manim CE with LaTeX.
Each scene waits for its narration lines by their start times in the timeline, and is padded to its exact length.
render: TIMELINE=.../w01d1-ads.timeline.json manim -r 2560,1440 --fps 30 w01d1-ads.manim.py Ads"""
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


class Ads(Scene):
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
        mgr = T("Your manager at PayRiver:", 32, DIM).to_edge(UP, buff=1.3)
        q = T("“What do AI engineer jobs actually ask for?”", 40, GOLD).next_to(mgr, DOWN, buff=0.35)
        self.go(s, 0, FadeIn(mgr))
        self.go(s, 1, Write(q))
        ad = node("one job ad", BLUE, w=2.8, size=30).shift(LEFT * 3 + DOWN * 0.6)
        what = self.rows([("one team", DIM), ("one wish list", DIM)], 30, 0.25).next_to(ad, RIGHT, buff=0.8)
        self.go(s, 2, FadeIn(ad), FadeIn(what, shift=RIGHT * 0.2))
        pile = T("So what does a big pile of ads say?", 36, VIOLET).to_edge(DOWN, buff=1.0)
        self.play(Write(pile), run_time=0.9)
        self.close(s)

        # 2 · A pile of ads
        s = "pile"; self.title(2, "A pile of ads")
        h = T("Start with something that you know: a pile of job ads.", 34, INK).to_edge(UP, buff=1.3)
        self.go(s, 0, Write(h))
        grid = VGroup(*[Square(0.16, stroke_width=1, stroke_color=BLUE, fill_color=BLUE, fill_opacity=0.25) for _ in range(300)])
        grid.arrange_in_grid(rows=10, cols=30, buff=0.07).next_to(h, DOWN, buff=0.6)
        cap = T("AI Shipping Labs: 889 AI engineer ads  ·  5 cities, US and Europe  ·  January 2026", 28, GOLD).next_to(grid, DOWN, buff=0.35)
        self.go(s, 1, LaggedStart(*[FadeIn(g) for g in grid], lag_ratio=0.004), FadeIn(cap), rt=1.6)
        chg = self.rows([("the titles change", RED), ("the tools change", RED), ("the wish lists change", RED)], 28, 0.18)
        chg.arrange(RIGHT, buff=0.8).next_to(cap, DOWN, buff=0.45)
        self.go(s, 2, LaggedStart(*[FadeIn(c, shift=UP * 0.15) for c in chg], lag_ratio=0.5), rt=1.8)
        wish = T("The wish: a count that shows the shape of the whole pile.", 32, GREEN).to_edge(DOWN, buff=0.5)
        self.go(s, 3, Write(wish))
        self.close(s)

        # 3 · A mail room
        s = "sort"; self.title(3, "A mail room")
        h = T("A mail room with three cubbies.", 36, INK).to_edge(UP, buff=1.3)
        self.go(s, 0, Write(h))
        mp = T("ad = letter    ·    cubby = one kind of role    ·    letters in a cubby = its share", 28, VIOLET).next_to(h, DOWN, buff=0.4)
        self.go(s, 1, FadeIn(mp))
        data = [("apps on models (RAG, agents)", .70, GREEN, "about 70%"), ("platform and backend", .285, GOLD, "about 28.5%"),
                ("classic model training", .015, RED, "under 2%")]
        labs, bars, vals = self.chart(data, 6.0, x0=-0.6, top=0.4, step=0.95, size=30)
        for i in range(3):
            self.go(s, i + 2, FadeIn(labs[i]), GrowFromEdge(bars[i], LEFT), FadeIn(vals[i]), rt=0.9)
        corner = SurroundingRectangle(VGroup(bars[2], vals[2]), color=RED, buff=0.12)
        self.play(Create(corner), run_time=0.6)
        self.close(s)

        # 4 · In production
        s = "prod"; self.title(4, "In production")
        h = T("Now look across all three cubbies at once.", 34, INK).to_edge(UP, buff=1.3)
        self.go(s, 0, Write(h))
        big = T("95.6%", 120, GREEN).shift(UP * 0.2)
        sub = T("of the roles were about systems in production", 32, INK).next_to(big, DOWN, buff=0.35)
        self.go(s, 1, FadeIn(big, scale=0.8), FadeIn(sub))
        sys = VGroup(node("a system that runs for real", BLUE, w=4.6, size=28), node("a model", VIOLET, w=2.2, size=28)).arrange(RIGHT, buff=0.9)
        ar = Arrow(sys[0].get_right(), sys[1].get_left(), buff=0.12, stroke_width=4, color=INK, max_tip_length_to_length_ratio=0.2)
        VGroup(sys, ar).to_edge(DOWN, buff=0.8)
        self.go(s, 2, FadeIn(sys[0]), GrowArrow(ar), FadeIn(sys[1]))
        self.close(s)

        # 5 · Make a guess
        s = "guess"; self.title(5, "Make a guess")
        h = T("Which AI skill did the ads ask for most? Pause, and make a guess.", 32, VIOLET).to_edge(UP, buff=1.3)
        self.go(s, 0, Write(h))
        data = [("RAG", .359, GREEN, None), ("prompt engineering", .291, BLUE, None), ("model APIs", .254, BLUE, None),
                ("agents", .144, BLUE, None), ("fine-tuning", .085, DIM, None), ("model training", .064, DIM, None)]
        labs, bars, vals = self.chart(data, 12.0, x0=-1.4, top=1.3, step=0.6, size=28)
        qs = VGroup(*[T("?", 28, DIM).move_to(b.get_left() + RIGHT * 0.3) for b in bars])
        self.play(FadeIn(labs), FadeIn(qs), run_time=0.8)
        self.go(s, 1, FadeOut(qs[0]), GrowFromEdge(bars[0], LEFT), FadeIn(vals[0]))
        rag = T("RAG: look up your own documents, and hand the right parts to the model.", 28, GREEN).to_edge(DOWN, buff=0.5)
        self.play(FadeIn(rag), run_time=0.6)
        self.go(s, 2, *[a for i in (1, 2, 3) for a in (FadeOut(qs[i]), GrowFromEdge(bars[i], LEFT), FadeIn(vals[i]))], rt=1.2)
        small = T("small asks", 28, GOLD).next_to(VGroup(vals[4], vals[5]), RIGHT, buff=0.6)
        self.go(s, 3, *[a for i in (4, 5) for a in (FadeOut(qs[i]), GrowFromEdge(bars[i], LEFT), FadeIn(vals[i]))], rt=1.0)
        self.play(FadeIn(small), run_time=0.5)
        self.close(s)

        # 6 · How far to trust it
        s = "trust"; self.title(6, "How far to trust it")
        h = T("How far can you trust these numbers?", 36, INK).to_edge(UP, buff=1.3)
        self.go(s, 0, Write(h))
        brk = self.rows([("A real clerk reads each letter.", DIM), ("This study used an AI model to sort the ads: close estimates.", RED)], 28, 0.2).next_to(h, DOWN, buff=0.45)
        self.go(s, 1, FadeIn(brk[0]))
        self.play(FadeIn(brk[1]), run_time=0.6)
        st2 = T("Study 2, Axial Search: 43,480 US ads, January to early July 2026", 28, GOLD).next_to(brk, DOWN, buff=0.4, aligned_edge=LEFT)
        self.go(s, 2, FadeIn(st2))
        wk = T("about 1,550 ads a week  ·  median posted salary $176,000", 28, GOLD).next_to(st2, DOWN, buff=0.2, aligned_edge=LEFT)
        self.go(s, 3, FadeIn(wk))
        data = [("Python, study 1", .825, BLUE, "82.5%"), ("Python, study 2", .62, BLUE, "62%")]
        labs, bars, vals = self.chart(data, 5.0, x0=-0.4, top=-1.0, step=0.55, size=28)
        self.go(s, 4, FadeIn(labs), *[GrowFromEdge(b, LEFT) for b in bars], FadeIn(vals), rt=1.0)
        jv = T("Java and other JVM languages: not in the study 1 skill list", 28, RED).next_to(VGroup(labs, bars), DOWN, buff=0.35)
        self.go(s, 5, FadeIn(jv))
        rule = T("Two counts, two answers. Trust the shape of the pile more than each decimal.", 30, GREEN).to_edge(DOWN, buff=0.4)
        self.go(s, 6, FadeOut(brk), FadeOut(jv), Write(rule), rt=1.0)
        self.close(s)

        # 7 · The moral
        s = "moral"; self.title(7, "The moral")
        q = T("What do AI engineer jobs ask for?", 38, INK).to_edge(UP, buff=1.3)
        self.go(s, 0, Write(q))
        three = self.rows([("About 70% build apps on models. Under 2% train them.", GREEN),
                           ("RAG, prompts and model APIs lead the skill list.", BLUE)], 34, 0.45).next_to(q, DOWN, buff=0.8)
        self.go(s, 1, FadeIn(three[0], shift=RIGHT * 0.2))
        self.go(s, 2, FadeIn(three[1], shift=RIGHT * 0.2))
        nx = T("Next: a typical week of that work.", 30, DIM).to_edge(DOWN, buff=0.6)
        self.go(s, 3, FadeIn(nx))
        self.close(s)
