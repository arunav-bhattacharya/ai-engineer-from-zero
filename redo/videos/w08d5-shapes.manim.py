"""3Blue1Brown-style twin of "Five shapes from one building block" (w08d5-shapes), Manim CE with LaTeX.
Each scene waits for its narration lines by their start times in the timeline, and is padded to its exact length.
render: TIMELINE=.../w08d5-shapes.timeline.json manim -r 2560,1440 --fps 30 w08d5-shapes.manim.py FiveShapes"""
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


class FiveShapes(Scene):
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

    def fit(self, sid, need, lead=1.7):  # k for a scene's last steps (need s at k = 1), so they end by the scene end - lead (rule: 1.6 s)
        return max(0.3, min(1.0, (SC[sid]["end"] - lead - self.renderer.time) / need))

    def title(self, n, text):
        self.add(T(f"<b>{n}</b>    {text}", 28, DIM).to_corner(UL, buff=0.45))

    def travel(self, arrows, color=GOLD, rt=0.9):  # dots along arrows, all at once
        dots = [Dot(color=color, radius=0.1).move_to(a.get_start()) for a in arrows]
        self.add(*dots)
        self.play(*[MoveAlongPath(d, Line(a.get_start(), a.get_end())) for d, a in zip(dots, arrows)], run_time=rt)
        self.remove(*dots)

    def construct(self):
        # 1 · The question
        s = "ask"; self.title(1, "The question")
        big = node("", GOLD, w=9.0, h=1.5)
        jobs = VGroup(*[T(t, 32) for t in ["label", "look up", "write", "check"]]).arrange(RIGHT, buff=0.9).move_to(big)
        hd = T("One big prompt. One call.", 36, GOLD).next_to(big, UP, buff=0.45)
        grp = VGroup(hd, big, jobs).shift(UP * 0.8)
        self.go(s, 0, FadeIn(big), Write(hd), rt=0.8)
        self.play(LaggedStart(*[FadeIn(j, shift=UP * 0.1) for j in jobs], lag_ratio=0.5), run_time=2.4)
        fail = T("Which part failed?", 40, RED).next_to(big, DOWN, buff=0.55)
        qs = VGroup(*[T("?", 40, RED).next_to(j, DOWN, buff=0.32) for j in jobs])
        self.go(s, 1, big[0].animate.set_stroke(RED).set_fill(RED, 0.12), Write(fail), rt=0.8)
        self.wait(0.6); self.play(LaggedStart(*[FadeIn(q) for q in qs], lag_ratio=0.3), run_time=1.2)
        split = T("Split the work: one small job per call.", 34, GREEN).to_edge(DOWN, buff=1.4)
        how = T("How many ways to wire the calls?", 40, GOLD).to_edge(DOWN, buff=0.6)
        self.go(s, 2); k = self.fit(s, 5.8)
        self.wait(2.0 * k); self.play(FadeOut(qs), FadeIn(split, shift=UP * 0.1), run_time=0.6 * k)
        self.wait(2.2 * k); self.play(Write(how), run_time=1.0 * k)
        self.close(s)

        # 2 · One cook, one kitchen
        s = "block"; self.title(2, "One cook, one kitchen")
        hd = T("A restaurant kitchen", 36, GOLD).to_edge(UP, buff=1.1)
        names = ["the pantry", "the cook", "the knives", "the order slip"]
        maps = [("retrieval", VIOLET), ("the model", BLUE), ("tools", VIOLET), ("memory", VIOLET)]
        row = VGroup(*[node(t, BLUE if t == "the cook" else DIM, w=2.9, size=30) for t in names]).arrange(RIGHT, buff=0.45).shift(UP * 0.9)
        self.go(s, 0, Write(hd), rt=0.6)
        self.play(FadeIn(row[1], shift=UP * 0.1), run_time=0.5)
        self.play(LaggedStart(*[FadeIn(row[i], shift=UP * 0.1) for i in (0, 2, 3)], lag_ratio=0.4), run_time=1.4)
        eq = VGroup(*[VGroup(T("=", 30, DIM), T(m, 32, c)).arrange(DOWN, buff=0.15).next_to(b, DOWN, buff=0.3) for b, (m, c) in zip(row, maps)])
        block = T("The building block: the augmented LLM", 34, BLUE).next_to(eq, DOWN, buff=0.5)
        self.go(s, 1, FadeIn(eq[1], shift=DOWN * 0.1), rt=0.5)
        self.play(Write(block), run_time=1.0)
        self.wait(1.8)
        for i in (0, 2, 3):
            self.play(FadeIn(eq[i], shift=DOWN * 0.1), run_time=0.5); self.wait(1.0)
        five = VGroup(*[node(t, c, w=2.45, h=0.72, size=24) for t, c in
                        [("a recipe", GREEN), ("a waiter", GREEN), ("several cooks", GREEN), ("a head chef", VIOLET), ("a taster", GOLD)]]).arrange(RIGHT, buff=0.2)
        five.to_edge(DOWN, buff=0.55)
        self.go(s, 2, FadeOut(block), rt=0.3)
        k = self.fit(s, 4.2)
        self.wait(0.8 * k); self.play(LaggedStart(*[FadeIn(f, shift=UP * 0.1) for f in five], lag_ratio=0.3), run_time=2.0 * k)
        same = T("Same cook, different wiring.", 32, GOLD).next_to(five, UP, buff=0.3)
        self.wait(0.6 * k); self.play(Write(same), run_time=0.8 * k)
        self.close(s)

        # 3 · One: a recipe
        s = "chain"; self.title(3, "One: a recipe")
        hd = T("Fixed steps, in order, with a check between steps.", 34, GOLD).to_edge(UP, buff=1.1)
        st = [("1 · label", VIOLET), ("2 · gate", GREEN), ("3 · find ID", GREEN), ("4 · rule", GREEN), ("5 · reply", VIOLET)]
        steps = VGroup(*[node(t, c, w=1.8, h=0.85, size=26) for t, c in st]).arrange(RIGHT, buff=0.82).shift(UP * 0.5)
        links = VGroup(*[arrow(steps[i], steps[i + 1], DIM) for i in range(4)])
        checks = VGroup(*[T("check", 24, GREEN).next_to(l, UP, buff=0.14) for l in links])
        self.go(s, 0, Write(hd), rt=0.8)
        self.play(LaggedStart(*[FadeIn(b, shift=RIGHT * 0.1) for b in steps], lag_ratio=0.3), *[GrowArrow(l) for l in links], run_time=1.6)
        self.play(FadeIn(checks), run_time=0.5)
        nm = T("Prompt chaining", 38, GREEN).next_to(steps, DOWN, buff=0.7)
        self.wait(0.8); self.play(Write(nm), run_time=0.8)
        own = VGroup(*[T("model" if c == VIOLET else "code", 24, c).next_to(b, DOWN, buff=0.2) for (t, c), b in zip(st, steps)])
        w1 = T("From Workflow or agent: the waiver workflow, a chain of five steps.", 32).next_to(nm, DOWN, buff=0.45)
        self.go(s, 1, FadeOut(nm), FadeIn(own), FadeIn(w1, shift=UP * 0.1), rt=0.6)
        self.wait(1.2); self.travel([links[0]], GOLD, 0.5); self.travel([links[1]], GOLD, 0.5); self.travel([links[2]], GOLD, 0.5); self.travel([links[3]], GOLD, 0.5)
        good = T("each call: an easier job", 32, GREEN)
        cost = T("the cost: more calls", 32, RED)
        VGroup(good, cost).arrange(RIGHT, buff=1.2).to_edge(DOWN, buff=0.6)
        self.play(FadeIn(good, shift=UP * 0.1), run_time=0.5)
        self.wait(1.2); self.play(FadeIn(cost, shift=UP * 0.1), run_time=0.5)
        self.close(s)

        # 4 · Two: a waiter
        s = "route"; self.title(4, "Two: a waiter")
        q = T("“Why was I charged a late fee this month?”", 32, GOLD).to_edge(UP, buff=1.1)
        router = node("router: a small model", BLUE, w=4.2).shift(LEFT * 3.6 + DOWN * 0.2)
        outs = VGroup(*[node(t, DIM, w=3.4, h=0.8, size=28) for t in ["billing prompt", "payments prompt", "a safe answer"]]).arrange(DOWN, buff=0.4)
        outs.shift(RIGHT * 3.6 + DOWN * 0.2)
        roads = VGroup(*[Arrow(router.get_right(), o.get_left(), buff=0.15, stroke_width=4, color=DIM, max_tip_length_to_length_ratio=0.08) for o in outs])
        self.go(s, 0, Write(q), rt=0.8)
        self.play(FadeIn(router), FadeIn(outs), *[GrowArrow(r) for r in roads], run_time=0.8)
        nm = T("Routing", 38, GREEN).next_to(router, UP, buff=0.5)
        self.wait(1.2); self.play(Write(nm), run_time=0.6)
        word = T("returns one word: <tt>billing</tt>", 28, VIOLET).next_to(router, DOWN, buff=0.4)
        table = T("code: <tt>ROUTES[\"billing\"]</tt>", 28, GREEN).next_to(word, DOWN, buff=0.25)
        self.go(s, 1, FadeIn(word, shift=DOWN * 0.1), rt=0.5)
        self.wait(1.4); self.play(FadeIn(table, shift=DOWN * 0.1), roads[0].animate.set_color(GREEN), outs[0][0].animate.set_stroke(GREEN), run_time=0.6)
        self.travel([roads[0]], GREEN, 0.8)
        guess = T("What goes wrong with a waiter?", 40, GOLD).to_edge(DOWN, buff=0.7)
        self.go(s, 2, Write(guess), rt=1.0)
        wrong = T("returns: <tt>payments</tt>", 28, RED).move_to(word)
        self.go(s, 3, FadeOut(guess), FadeOut(table), Transform(word, wrong), roads[0].animate.set_color(DIM), outs[0][0].animate.set_stroke(DIM),
                roads[1].animate.set_color(RED), outs[1][0].animate.set_stroke(RED), rt=0.6)
        self.travel([roads[1]], RED, 0.8)
        bad = T("A confident, wrong answer.", 34, RED).to_edge(DOWN, buff=1.3)
        fix = T("Measure the router on its own.", 34, GREEN).to_edge(DOWN, buff=0.6)
        self.wait(0.4); self.play(FadeIn(bad, shift=UP * 0.1), run_time=0.5)
        self.wait(2.0); self.play(Write(fix), run_time=0.8)
        self.close(s)

        # 5 · Three: several cooks
        s = "parallel"; self.title(5, "Three: several cooks")
        reply = node("“Sure! Your late fee is waived.”", GOLD, w=4.6, h=0.9, size=26).shift(LEFT * 3.7 + UP * 0.6)
        checks = VGroup(*[node(t, BLUE, w=3.2, h=0.8, size=28) for t in ["polite?", "promises?", "clear?"]]).arrange(DOWN, buff=0.4).shift(RIGHT * 1.6 + UP * 0.6)
        fan = VGroup(*[Arrow(reply.get_right(), c.get_left(), buff=0.15, stroke_width=4, color=DIM, max_tip_length_to_length_ratio=0.08) for c in checks])
        nm = T("Parallelization", 38, GREEN).to_edge(UP, buff=1.1)
        self.go(s, 0, Write(nm), rt=0.8)
        self.play(FadeIn(reply), FadeIn(checks), *[GrowArrow(f) for f in fan], run_time=0.8)
        res = VGroup(T("yes", 30, GREEN), T("yes", 30, RED), T("yes", 30, GREEN))
        for r, c in zip(res, checks):
            r.next_to(c, RIGHT, buff=0.4)
        self.go(s, 1); self.wait(0.6); self.travel(fan, GOLD, 1.0)
        self.wait(1.0); self.play(LaggedStart(*[FadeIn(r) for r in res], lag_ratio=0.3), checks[1][0].animate.set_stroke(RED), run_time=1.0)
        bars = VGroup(*[Rectangle(width=w, height=0.22, stroke_width=0, fill_color=BLUE, fill_opacity=0.7) for w in (2.2, 3.4, 2.8)]).arrange(DOWN, buff=0.12, aligned_edge=LEFT)
        bars.to_edge(DOWN, buff=0.9).shift(LEFT * 3.4)
        wait = T("the wait ≈ the slowest call", 30, GOLD).next_to(bars, RIGHT, buff=0.5).shift(UP * 0.25)
        pay = T("the cost = 3 calls", 30, RED).next_to(wait, DOWN, buff=0.2, aligned_edge=LEFT)
        first = T("Run the free code checks first.", 32, GREEN).to_edge(DOWN, buff=0.25)
        self.go(s, 2, LaggedStart(*[GrowFromEdge(b, LEFT) for b in bars], lag_ratio=0.1), FadeIn(wait), rt=1.0)
        self.wait(1.6); self.play(FadeIn(pay, shift=UP * 0.1), run_time=0.5)
        self.wait(1.6); self.play(Write(first), run_time=0.8)
        self.close(s)

        # 6 · Four: a head chef
        s = "lead"; self.title(6, "Four: a head chef")
        lead = node("lead model", VIOLET, w=3.0).shift(UP * 2.1)
        workers = VGroup(*[node(t, BLUE, w=2.6, h=0.8, size=28) for t in ["cost", "speed", "risk"]]).arrange(RIGHT, buff=0.7).shift(DOWN * 0.1)
        legs = VGroup(*[Arrow(lead.get_bottom(), w.get_top(), buff=0.12, stroke_width=4, color=DIM, max_tip_length_to_length_ratio=0.15) for w in workers])
        nm = T("Orchestrator-workers", 36, GREEN).next_to(lead, LEFT, buff=0.8)
        self.go(s, 0, FadeIn(lead), rt=0.5)
        self.wait(1.4); self.play(*[GrowArrow(l) for l in legs], LaggedStart(*[FadeIn(w, shift=DOWN * 0.1) for w in workers], lag_ratio=0.3), run_time=1.0)
        self.travel(legs, GOLD, 0.8)
        self.wait(0.6); self.play(Write(nm), run_time=0.8)
        r1 = T("Anthropic's research system: +90.2% over one agent", 32, GREEN).shift(DOWN * 1.3)
        r2 = T("on Anthropic's own eval", 26, DIM).next_to(r1, DOWN, buff=0.15)
        self.go(s, 1, FadeIn(r1, shift=UP * 0.1), rt=0.6)
        self.wait(2.6); self.play(FadeIn(r2), run_time=0.5)
        c1 = T("about 15 × the tokens of a chat", 32, RED).to_edge(DOWN, buff=1.0)
        c2 = T("early versions: 50 sub agents for a simple question", 28, RED).to_edge(DOWN, buff=0.45)
        self.go(s, 2, FadeIn(c1, shift=UP * 0.1), rt=0.6)
        self.wait(2.6); self.play(FadeIn(c2, shift=UP * 0.1), run_time=0.6)
        self.close(s)

        # 7 · The moral
        s = "moral"; self.title(7, "The moral")
        five = VGroup(*[node(t, c, w=2.45, h=0.72, size=24) for t, c in
                        [("a recipe", GREEN), ("a waiter", GREEN), ("several cooks", GREEN), ("a head chef", VIOLET), ("a taster", GOLD)]]).arrange(RIGHT, buff=0.2)
        five.shift(UP * 1.2)
        nx = T("next lesson", 24, GOLD).next_to(five[4], DOWN, buff=0.2)
        self.go(s, 0, LaggedStart(*[FadeIn(f, shift=UP * 0.1) for f in five[:4]], lag_ratio=0.2), rt=1.0)
        self.wait(0.6); self.play(FadeIn(five[4]), FadeIn(nx), run_time=0.6)
        m1 = T("Five shapes cover most systems.", 38, INK).shift(DOWN * 0.4)
        self.go(s, 1); self.wait(2.4); self.play(Write(m1), run_time=1.0)
        m2 = T("All five start from the same block.", 32, BLUE).next_to(m1, DOWN, buff=0.4)
        m3 = T("Pick the simplest shape that passes your evals.", 36, GOLD).to_edge(DOWN, buff=0.8)
        self.go(s, 2, FadeIn(m2, shift=UP * 0.1), rt=0.6)
        self.wait(1.8); self.play(Write(m3), run_time=1.2)
        self.close(s)
        self.until(TL["duration"])
