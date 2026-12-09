"""3Blue1Brown-style twin of "Price the failures, then name the kind" (w13d6-price), Manim CE with LaTeX.
Each scene waits for its narration lines by their start times in the timeline, and is padded to its exact length.
render: TIMELINE=.../w13d6-price.timeline.json manim -r 2560,1440 --fps 30 w13d6-price.manim.py PriceFailures"""
import json, os
from manim import *

TL = json.load(open(os.environ["TIMELINE"]))
SC = {s["id"]: s for s in TL["scenes"]}
BG, INK, DIM = "#0f1013", "#ece6da", "#6b6f7a"
BLUE, GREEN, RED, GOLD, VIOLET = "#58c4dd", "#83c167", "#fc6255", "#f0c674", "#b294f0"
config.background_color = BG

# Scripts write plain text with a little markup; tex() turns it into LaTeX, so "#9" stays text.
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



class PriceFailures(Scene):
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
        down = lambda a, b, c=DIM: Arrow(a.get_bottom(), b.get_top(), buff=0.12, stroke_width=4, color=c, max_tip_length_to_length_ratio=0.25)
        # 1 · The question
        s = "ask"; self.title(1, "The question")
        hd = T("Three open failures", 34, GOLD).to_edge(UP, buff=1.0)
        fails = [("late-fee", "refuses one time in three"), ("max-payment", "goes down the wrong path"), ("bitcoin", "goes down the wrong path")]
        ids = VGroup(*[T("<tt>" + a + "</tt>", 30, RED) for a, b in fails]).arrange(DOWN, aligned_edge=LEFT, buff=0.35)
        descs = VGroup(*[T(b, 30, INK) for a, b in fails])
        for dsc, i in zip(descs, ids):
            dsc.next_to(i, RIGHT, buff=0.5).match_y(i)
        x0 = max(d.get_left()[0] for d in descs)
        for dsc in descs:
            dsc.shift(RIGHT * (x0 - dsc.get_left()[0]))
        rows = VGroup(*[VGroup(a, b) for a, b in zip(ids, descs)]).next_to(hd, DOWN, buff=0.6)
        self.go(s, 0, Write(hd), rt=0.7)
        self.go(s, 1, FadeIn(rows[0], shift=RIGHT * 0.12), rt=0.4)
        self.wait(2.2); self.play(FadeIn(rows[1:], shift=RIGHT * 0.12), run_time=0.5)
        q = T("You fix one at a time. Which one comes first?", 34, GOLD).to_edge(DOWN, buff=0.8)
        self.go(s, 2, Write(q), rt=0.9)
        self.close(s)

        # 2 · Three leaks
        s = "leaks"; self.title(2, "Three leaks")
        leaks = [("the tap", "all day", 0.9, 1), ("a damp corner", "often", 0.5, 3), ("the roof", "in a storm", 0.2, 9)]
        cols = VGroup()
        for name, when, rate, dmg in leaks:
            nm = T(name, 32, BLUE)
            dots = VGroup(*[Dot(radius=0.07, color=BLUE if k < round(rate * 10) else DIM, fill_opacity=1 if k < round(rate * 10) else 0.3) for k in range(10)]).arrange(RIGHT, buff=0.08)
            wh = T(when, 24, DIM)
            coins = VGroup(*[Rectangle(width=0.5, height=0.1, stroke_color=GOLD, stroke_width=2, fill_color=GOLD, fill_opacity=0.5) for _ in range(dmg)]).arrange(UP, buff=0.03)
            cols.add(VGroup(nm, wh, dots, coins).arrange(DOWN, buff=0.3))
        cols.arrange(RIGHT, buff=1.2, aligned_edge=UP).shift(UP * 0.9 + RIGHT * 1.6)
        self.go(s, 0, rt=0)
        for i in range(3):
            self.wait(0.9); self.play(FadeIn(cols[i][0]), FadeIn(cols[i][1]), FadeIn(cols[i][2]), run_time=0.5)
        lab1 = T("drips: the fail rate", 26, VIOLET).to_edge(LEFT, buff=0.3).match_y(cols[0][2])
        lab2 = T("damage: the cost", 26, GOLD).to_edge(LEFT, buff=0.3).match_y(cols[0][3])
        self.go(s, 1, FadeIn(lab1), rt=0.4)
        self.wait(2.6); self.play(*[FadeIn(c[3], shift=UP * 0.1) for c in cols], FadeIn(lab2), run_time=0.6)
        prods = VGroup(*[T(f"{r} × {d} = {r * d:.1f}", 28, INK) for _, _, r, d in leaks])
        y0 = min(c.get_bottom()[1] for c in cols) - 0.4
        for p, c in zip(prods, cols):
            p.move_to([c.get_center()[0], y0, 0])
        self.go(s, 2, *[FadeIn(p) for p in prods], rt=0.6)
        first = SurroundingRectangle(VGroup(cols[2], prods[2]), color=GREEN, buff=0.15, corner_radius=0.12)
        fl = T("first", 26, GREEN).next_to(first, UP, buff=0.1)
        self.wait(1.4); self.play(Create(first), FadeIn(fl), prods[2].animate.set_color(GREEN), run_time=0.6)
        brk = T("The picture breaks: a plumber quotes real prices. Your costs are placeholders.", 28, RED).to_edge(DOWN, buff=0.6)
        self.go(s, 3, rt=0)
        self.wait(1.4); self.play(FadeIn(brk), run_time=0.5)
        self.close(s)

        # 3 · Fail rate times cost
        s = "price"; self.title(3, "Fail rate times cost")
        f = T("expected cost = fail rate × example cost per tag", 36, GOLD).to_edge(UP, buff=1.1)
        self.go(s, 0, rt=0)
        self.wait(1.6); self.play(Write(f), run_time=1.0)
        ex = T("Say a policy failure costs $10 (an example).", 30, DIM).next_to(f, DOWN, buff=0.5)
        self.go(s, 1, FadeIn(ex), rt=0.4)
        base = Line(LEFT * 3.5, RIGHT * 3.5, color=DIM, stroke_width=2).shift(DOWN * 1.6)
        b1 = Rectangle(width=1.4, height=3.3 * 0.6, stroke_color=RED, fill_color=RED, fill_opacity=0.4).next_to(base, UP, buff=0).shift(LEFT * 1.6)
        b2 = Rectangle(width=1.4, height=1.0 * 0.6, stroke_color=DIM, fill_color=DIM, fill_opacity=0.4).next_to(base, UP, buff=0).shift(RIGHT * 1.6)
        l1 = VGroup(T("<tt>late-fee</tt>: 1/3 × $10", 26, INK), T("≈ $3.30", 28, RED)).arrange(DOWN, buff=0.1).next_to(b1, UP, buff=0.15)
        l2 = VGroup(T("every time × $1", 26, INK), T("= $1.00", 28, DIM)).arrange(DOWN, buff=0.1).next_to(b2, UP, buff=0.15)
        self.wait(2.6); self.play(Create(base), GrowFromEdge(b1, DOWN), FadeIn(l1), run_time=0.7)
        self.wait(1.6); self.play(GrowFromEdge(b2, DOWN), FadeIn(l2), run_time=0.6)
        rule = T("A rare failure with a big price can come first.", 30, GREEN).to_edge(DOWN, buff=0.5)
        self.go(s, 2, Write(rule), rt=0.8)
        self.close(s)

        # 4 · Make a guess
        s = "predict"; self.title(4, "Make a guess")
        a = node("<tt>bitcoin</tt>: the account path", BLUE, w=4.6, size=28).shift(LEFT * 3.2 + UP * 1.3)
        b = node("<tt>late-fee</tt>: an invented id", BLUE, w=4.6, size=28).shift(RIGHT * 3.2 + UP * 1.3)
        self.go(s, 0, FadeIn(a), rt=0.4)
        self.wait(1.6); self.play(FadeIn(b), run_time=0.4)
        q = T("Which one does a new line in the prompt fix? Make a guess.", 32, INK).to_edge(DOWN, buff=0.8)
        self.wait(1.4); self.play(Write(q), run_time=0.9)
        ra = VGroup(T("no rule was ever written", 28, GREEN), T("a spec gap: fix the prompt", 30, GREEN)).arrange(DOWN, buff=0.2).next_to(a, DOWN, buff=0.5)
        self.go(s, 1, FadeOut(q), a[0].animate.set_stroke(GREEN).set_fill(GREEN, 0.25), rt=0.5)
        self.wait(1.4); self.play(FadeIn(ra), run_time=0.5)
        rb = VGroup(T("“Use only ids you were given.”", 28, INK), T("a written rule, broken:", 28, RED), T("a generalization failure", 30, RED)).arrange(DOWN, buff=0.2).next_to(b, DOWN, buff=0.5)
        self.go(s, 2, b[0].animate.set_stroke(RED).set_fill(RED, 0.2), FadeIn(rb[0]), rt=0.5)
        self.wait(1.0); self.play(FadeIn(rb[1:]), run_time=0.5)
        self.close(s)

        # 5 · Say it louder?
        s = "break"; self.title(5, "Say it louder?")
        r1 = T("Use only ids you were given.", 30, DIM).shift(UP * 1.8)
        r2 = T("USE ONLY IDS YOU WERE GIVEN!", 44, GOLD).next_to(r1, DOWN, buff=0.4)
        self.go(s, 0, FadeIn(r1), rt=0.4)
        self.wait(0.6); self.play(FadeIn(r2, scale=1.3), run_time=0.6)
        rep = VGroup(T("the reply cites", 30, INK), T("<tt>late-fees.md#9</tt>", 30, RED)).arrange(RIGHT, buff=0.25).next_to(r2, DOWN, buff=0.8)
        cr = Cross(rep[1], stroke_color=RED, stroke_width=4).set_opacity(0.7)
        self.go(s, 1, rt=0)
        self.wait(2.4); self.play(FadeIn(rep), run_time=0.5)
        self.wait(1.0); self.play(Create(cr), run_time=0.4)
        same = T("a louder copy of the rule: the same kind of failure", 28, RED).next_to(rep, DOWN, buff=0.4)
        self.wait(1.4); self.play(FadeIn(same), run_time=0.4)
        fix = T("A broken rule needs a check, and the check exists in code.", 32, GREEN).to_edge(DOWN, buff=0.7)
        self.go(s, 2, Write(fix), rt=0.8)
        self.close(s)

        # 6 · The cheapest check
        s = "ladder"; self.title(6, "The cheapest check")
        rungs = [("1. assertions and reference checks", GREEN), ("2. code checks, such as a regex", GREEN), ("3. LLM judges: 100+ labels, weekly upkeep", RED)]
        steps = VGroup(*[node(t, c, w=6.6, h=0.75, size=26) for t, c in rungs]).arrange(UP, buff=0.22).shift(LEFT * 2.6 + DOWN * 0.1)
        for i in range(3):
            steps[i].shift(RIGHT * 0.45 * i)
        cheap = T("cheapest first", 24, DIM).next_to(steps[0], DOWN, buff=0.2)
        self.go(s, 0, FadeIn(cheap), rt=0.3)
        self.go(s, 1, FadeIn(steps[0], shift=UP * 0.1), rt=0.4)
        self.wait(1.2); self.play(FadeIn(steps[1], shift=UP * 0.1), run_time=0.4)
        self.wait(1.4); self.play(FadeIn(steps[2], shift=UP * 0.1), run_time=0.4)
        g1 = node("gate 2", GOLD, w=1.8, size=28).shift(RIGHT * 4.6 + UP * 1.6)
        rp = node("one repair", VIOLET, w=2.4, size=28).next_to(g1, DOWN, buff=0.9)
        ok = node("ok", GREEN, w=1.4, size=28).next_to(rp, DOWN, buff=0.9)
        a1, a2 = down(g1, rp, RED), down(rp, ok, GREEN)
        fl = T("bad id", 22, RED).next_to(a1, RIGHT, buff=0.12)
        cost = T("one extra local call, only on a failure", 26, VIOLET).to_edge(DOWN, buff=0.55)
        self.go(s, 2, FadeIn(g1), Indicate(steps[1], color=GREEN), rt=0.7)
        self.wait(1.6); self.play(GrowArrow(a1), FadeIn(fl), FadeIn(rp), run_time=0.6)
        self.wait(1.2); self.play(GrowArrow(a2), FadeIn(ok), run_time=0.5)
        self.play(FadeIn(cost), run_time=0.4)
        self.close(s)

        # 7 · The limits
        s = "guard"; self.title(7, "The limits")
        hd = T("Two limits", 34, GOLD).to_edge(UP, buff=1.0)
        l1 = VGroup(T("the prices are examples", 30, INK), T("real ones can change the order: ask support and finance", 30, VIOLET)).arrange(DOWN, buff=0.25).next_to(hd, DOWN, buff=0.6)
        self.go(s, 0, Write(hd), rt=0.6)
        self.wait(0.6); self.play(FadeIn(l1[0]), run_time=0.4)
        self.wait(2.4); self.play(FadeIn(l1[1]), run_time=0.4)
        l2 = VGroup(T("a judge only for a failure that keeps coming back", 30, GREEN), T("each judge needs its own labels and its own upkeep", 30, RED)).arrange(DOWN, buff=0.25).next_to(l1, DOWN, buff=0.7)
        self.go(s, 1, FadeIn(l2[0]), rt=0.4)
        self.wait(3.4); self.play(FadeIn(l2[1]), run_time=0.4)
        self.close(s)

        # 8 · The moral
        s = "moral"; self.title(8, "The moral")
        q1 = T("Which failure comes first?", 34).to_edge(UP, buff=1.2)
        a1 = T("Fix in the order of fail rate × cost.", 32, GREEN).next_to(q1, DOWN, buff=0.5)
        self.go(s, 0, Write(q1), rt=0.7)
        self.wait(1.4); self.play(FadeIn(a1), run_time=0.4)
        a2 = VGroup(T("a missing rule: write it into the prompt", 30, VIOLET), T("a broken rule: a check in code", 30, VIOLET)).arrange(DOWN, buff=0.22).next_to(a1, DOWN, buff=0.7)
        self.go(s, 1, rt=0)
        self.wait(1.4); self.play(FadeIn(a2[0]), run_time=0.4)
        self.wait(1.2); self.play(FadeIn(a2[1]), run_time=0.4)
        nx = T("Next: change one thing, and read the flips", 28, DIM).to_edge(DOWN, buff=0.45)
        self.go(s, 2, FadeIn(nx), rt=0.5)
        self.close(s)
        self.until(TL["duration"])
