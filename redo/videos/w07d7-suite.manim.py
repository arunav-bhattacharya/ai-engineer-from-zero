"""3Blue1Brown-style twin of "The suite: adapter, trials and the gate" (w07d7-suite), Manim CE with LaTeX.
Each scene waits for its narration lines by their start times in the timeline, and is padded to its exact length.
render: TIMELINE=.../w07d7-suite.timeline.json manim -r 2560,1440 --fps 30 w07d7-suite.manim.py TheSuite"""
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
           ("“", "``"), ("”", "''"), ("’", "'"), ("→", r"$\rightarrow$"), ("±", r"$\pm$"), ("    ", r"\quad "), (" > ", r" \textgreater{} ")]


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


class TheSuite(Scene):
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

    def chain(self):  # test set -> runner -> adapter -> bot, and runner -> scorecard -> gate
        top = VGroup(node("test set", VIOLET, w=2.3), node("runner", BLUE, w=2.0), node("adapter", GOLD, w=2.1), node("your bot", BLUE, w=2.2)).arrange(RIGHT, buff=0.75).shift(UP * 1.0)
        low = VGroup(node("scorecard", GREEN, w=2.5), node("gate", RED, w=1.7)).arrange(RIGHT, buff=0.9)
        low.next_to(top[1], DOWN, buff=1.1).align_to(top[1], LEFT)
        ta = VGroup(*[arrow(top[i], top[i + 1]) for i in range(3)])
        down = Arrow(top[1].get_bottom(), low[0].get_top(), buff=0.12, stroke_width=4, color=INK, max_tip_length_to_length_ratio=0.15)
        la = arrow(low[0], low[1])
        return top, low, ta, down, la

    def construct(self):
        # 1 · The question
        s = "ask"; self.title(1, "The question")
        names = [("test set", VIOLET), ("adapter", GOLD), ("code checks", GREEN), ("judge", BLUE), ("compare runs", VIOLET)]
        pcs = VGroup(*[node(n, c, w=2.3) for n, c in names]).arrange(RIGHT, buff=0.3).shift(UP * 0.8)
        self.go(s, 0, LaggedStart(*[FadeIn(p, shift=UP * 0.15) for p in pcs], lag_ratio=0.3), rt=2.0)
        sc = VGroup(*[T(n, 24, DIM).next_to(p, DOWN, buff=0.2) for n, p in zip(["lint_testset.py", "bot.py", "checks.py", "judge.py", "a diff by hand"], pcs)])
        self.go(s, 1, LaggedStart(*[FadeIn(x) for x in sc], lag_ratio=0.3), rt=1.5)
        q = T("How do you know that a change to your bot is safe?", 38).to_edge(DOWN, buff=0.8)
        self.go(s, 2, Write(q))
        self.close(s)

        # 2 · Five scripts by hand
        s = "pain"; self.title(2, "Five scripts by hand")
        pcs = VGroup(*[node(n, c, w=2.3) for n, c in names]).arrange(RIGHT, buff=0.3).shift(UP * 0.8)
        hd = T("Before a release, you run the tests.", 34).to_edge(UP, buff=1.2)
        self.go(s, 0, FadeIn(hd), FadeIn(pcs))
        late = T("it is late: four scripts skipped", 30, RED).next_to(pcs, DOWN, buff=0.5)
        self.go(s, 1, *[p.animate.set_opacity(0.25) for i, p in enumerate(pcs) if i != 2], FadeIn(late, shift=UP * 0.1))
        ship = T("one script ran: ship it", 30, GREEN).next_to(late, DOWN, buff=0.35)
        self.go(s, 2, FadeIn(ship, shift=UP * 0.1))
        vc = T("A vibe check again, with more steps.", 36, RED).to_edge(DOWN, buff=0.7)
        self.go(s, 3, Write(vc))
        self.close(s)

        # 3 · A regression pack
        s = "pack"; self.title(3, "A regression pack")
        row = VGroup(node("payment tests", VIOLET, w=3.0), node("summary + failures", GREEN, w=3.6), node("release", BLUE, w=2.1)).arrange(RIGHT, buff=0.9).shift(UP * 0.6)
        ra = VGroup(arrow(row[0], row[1]), arrow(row[1], row[2]))
        self.go(s, 0, FadeIn(row[0]))
        many = T("hundreds of tests before every release", 28, DIM).next_to(row[0], DOWN, buff=0.3)
        self.go(s, 1, FadeIn(many))
        self.go(s, 2, GrowArrow(ra[0]), FadeIn(row[1]))
        stop = T("the numbers drop: the release stops", 32, RED).to_edge(DOWN, buff=1.0)
        self.go(s, 3, GrowArrow(ra[1]), FadeIn(row[2]), rt=0.6)
        self.play(row[2][0].animate.set_stroke(RED), FadeIn(stop, shift=UP * 0.1), run_time=0.6)
        self.close(s)

        # 4 · Map it to your bot
        s = "map"; self.title(4, "Map it to your bot")
        top, low, ta, down, la = self.chain()
        m0 = T("each payment test = one case", 28, VIOLET).next_to(top[0], UP, buff=0.3)
        self.go(s, 0, FadeIn(top[0]), FadeIn(m0))
        self.go(s, 1, GrowArrow(ta[0]), FadeIn(top[1]), GrowArrow(ta[1]), FadeIn(top[2]), GrowArrow(ta[2]), FadeIn(top[3]), rt=1.4)
        m2 = T("a new bot: a new adapter, nothing else", 28, GOLD).next_to(top[2], UP, buff=0.3).shift(RIGHT * 0.6)
        self.go(s, 2, top[2].animate.scale(1.08), FadeIn(m2))
        self.go(s, 3, GrowArrow(down), FadeIn(low[0]))
        m4 = T("the rule that stops the release = the gate", 30, RED).to_edge(DOWN, buff=0.6)
        self.go(s, 4, GrowArrow(la), FadeIn(low[1]), FadeIn(m4))
        self.close(s)

        # 5 · Two of three
        s = "break"; self.title(5, "Two of three")
        hd = T("The runner asks each question three times.", 34).to_edge(UP, buff=1.2)
        self.go(s, 0, Write(hd))
        tr = VGroup(T("trial 1: right", 32, GREEN), T("trial 2: right", 32, GREEN), T("trial 3: wrong", 32, RED)).arrange(RIGHT, buff=0.9).shift(UP * 0.6)
        self.go(s, 1, LaggedStart(*[FadeIn(x, shift=UP * 0.1) for x in tr], lag_ratio=0.5), rt=1.8)
        g = T("Is two of three a pass?", 36, GOLD).shift(DOWN * 0.8)
        self.go(s, 2, Write(g))
        no = T("No. A customer gets one answer, and no vote.", 34, RED).move_to(g)
        self.go(s, 3, ReplacementTransform(g, no))
        rule = T("<b>A case passes only when every trial passes.</b>", 38, GREEN).to_edge(DOWN, buff=0.8)
        self.go(s, 4, Write(rule))
        self.close(s)

        # 6 · The gate
        s = "gate"; self.title(6, "The gate")
        nm = T("<b>The gate</b>", 52, GOLD).shift(UP * 2.2)
        mp = T("<tt>MIN_PASS = 0.80</tt>", 36, BLUE).next_to(nm, DOWN, buff=0.5)
        self.go(s, 0, Write(nm), FadeIn(mp), rt=1.0)
        r1 = T("16 of 21 = 76%: blocked", 32, RED).shift(DOWN * 0.1)
        self.go(s, 1, FadeIn(r1, shift=UP * 0.1))
        r2 = T("one failed must-pass case (pii, adversarial): blocked", 30, VIOLET).next_to(r1, DOWN, buff=0.4)
        self.go(s, 2, FadeIn(r2, shift=UP * 0.1))
        ex = T("exit code 1 → CI stops the merge", 36, RED).to_edge(DOWN, buff=0.8)
        self.go(s, 3, Write(ex))
        self.close(s)

        # 7 · Where it breaks
        s = "guard"; self.title(7, "Where it breaks")
        hd = T("A payment test is green or red.", 36).to_edge(UP, buff=1.2)
        self.go(s, 0, Write(hd))
        mg = T("21 cases at 80%: a margin of about ± 17 points", 34, BLUE).shift(UP * 0.6)
        self.go(s, 1, FadeIn(mg, shift=UP * 0.1))
        ns = T("one case up or down is noise: read the flips, run again", 30, GOLD).next_to(mg, DOWN, buff=0.5)
        self.go(s, 2, FadeIn(ns, shift=UP * 0.1))
        nv = T("Never lower the gate. Fix the bot, or fix a wrong case with proof.", 32, GREEN).to_edge(DOWN, buff=0.8)
        self.go(s, 3, Write(nv), rt=1.2)
        self.close(s)

        # 8 · The moral
        s = "moral"; self.title(8, "The moral")
        q = T("How do you know that a change is safe?", 38).to_edge(UP, buff=1.2)
        self.go(s, 0, Write(q))
        m1 = T("One command runs every case through the adapter, three times each.", 32, BLUE).shift(UP * 0.5)
        self.go(s, 1, FadeIn(m1, shift=UP * 0.2))
        m2 = T("A case passes only when every trial passes.", 34, GOLD).next_to(m1, DOWN, buff=0.5)
        self.go(s, 2, Write(m2), rt=1.0)
        m3 = T("The gate says no for you, on every pull request.", 34, GREEN).next_to(m2, DOWN, buff=0.45)
        self.go(s, 3, FadeIn(m3, shift=UP * 0.2))
        self.go(s, 4, FadeIn(T("Next: the adapter, one small file.", 28, DIM).next_to(m3, DOWN, buff=0.5)))
        self.close(s)
        self.until(TL["duration"])
