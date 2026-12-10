"""3Blue1Brown-style twin of "Six parts to cover, and workflow first" (w14d3-workflow), Manim CE with LaTeX.
Each scene waits for its narration lines by their start times in the timeline, and is padded to its exact length.
Numbers (Anthropic, 2025): an agent uses about 4x the tokens of a chat, many agents about 15x. From w14/agent_tokens.py:
$2,400 a day with every request on the agent, $960 a day with 1 in 5 (example price $2 per million input tokens).
render: TIMELINE=.../w14d3-workflow.timeline.json manim -r 2560,1440 --fps 30 w14d3-workflow.manim.py WorkflowFirst"""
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
           ("“", "``"), ("”", "''"), ("’", "'"), ("→", r"$\rightarrow$"), ("×", r"$\times$"), ("·", r"$\cdot$"),
           ("≈", r"$\approx$"), ("…", r"\dots{}"), ("    ", r"\quad ")]


def tex(s):
    s = "".join(TEX_ESC.get(c, c) for c in s)
    for a, b in TEX_SUB:
        s = s.replace(a, b)
    return s


def T(s, size=36, color=INK):
    return Tex(tex(s), font_size=size, color=color)


def node(label, color, w=2.3, h=0.9, size=28):
    box = RoundedRectangle(corner_radius=0.18, width=w, height=h, stroke_color=color, stroke_width=3, fill_color=color, fill_opacity=0.12)
    return VGroup(box, T(label, size)).arrange(ORIGIN)


def chain(labels, colors, w=2.6, buff=0.8):
    boxes = VGroup(*[node(t, c, w=w) for t, c in zip(labels, colors)]).arrange(RIGHT, buff=buff)
    arrows = VGroup(*[Arrow(boxes[i].get_right(), boxes[i + 1].get_left(), buff=0.06, stroke_width=3, color=DIM,
                            max_tip_length_to_length_ratio=0.3) for i in range(len(boxes) - 1)])
    return boxes, arrows


class WorkflowFirst(Scene):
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

    def construct(self):
        # 1 · The question
        s = "ask"; self.title(1, "The question")
        p = T("Design a platform where many teams run AI agents at scale", 34, INK).shift(UP * 2.2)
        self.go(s, 0, Write(p), rt=1.0)
        big = node("one big agent", RED, w=3.6, h=1.0, size=32)
        reqs = VGroup(*[node("request", BLUE, w=1.9, h=0.6, size=22) for _ in range(4)]).arrange(DOWN, buff=0.18).shift(LEFT * 4.0 + DOWN * 0.5)
        big.shift(RIGHT * 1.2 + DOWN * 0.5)
        arr = VGroup(*[Arrow(r.get_right(), big.get_left(), buff=0.1, stroke_width=3, color=DIM, max_tip_length_to_length_ratio=0.08) for r in reqs])
        self.go(s, 1, FadeIn(reqs), FadeIn(big), Create(arr), rt=1.0)
        q = T("Is that the right start?", 40, VIOLET).to_edge(DOWN, buff=0.7)
        self.go(s, 2, Write(q), rt=0.8)
        self.close(s)

        # 2 · What you know
        s = "familiar"; self.title(2, "What you know")
        lab = T("payment orchestration", 34, DIM).shift(UP * 2.4)
        self.go(s, 0, FadeIn(lab), rt=0.5)
        boxes, arrows = chain(["check", "authorize", "settle"], [BLUE, BLUE, GREEN], w=2.6)
        VGroup(boxes, arrows).shift(UP * 0.8)
        self.go(s, 1, LaggedStart(*[FadeIn(b) for b in boxes], lag_ratio=0.4), Create(arrows), rt=1.4)
        tags = VGroup(*[T("timeout · retry · limit", 24, GOLD).next_to(b, DOWN, buff=0.25) for b in boxes])
        self.go(s, 2, LaggedStart(*[FadeIn(t) for t in tags], lag_ratio=0.3), rt=1.0)
        same = T("Most payments: the same path, in code.", 34, GREEN).to_edge(DOWN, buff=1.0)
        self.go(s, 3, Write(same), rt=0.8)
        self.close(s)

        # 3 · One agent for all?
        s = "break"; self.title(3, "One agent for all?")
        plan = T("The obvious plan: one agent picks every step", 34, GOLD).to_edge(UP, buff=1.2)
        self.go(s, 0, Write(plan), rt=0.9)
        ask = T("“Pay my power bill on the due date.”", 32, INK).next_to(plan, DOWN, buff=0.5)
        self.go(s, 1, FadeIn(ask), rt=0.5)
        loop_ = VGroup(*[node(x, VIOLET, w=1.8, h=0.7, size=24) for x in ["plan", "call tools", "check", "repeat"]]).arrange(RIGHT, buff=0.45).next_to(ask, DOWN, buff=0.6)
        la = VGroup(*[Arrow(loop_[i].get_right(), loop_[i + 1].get_left(), buff=0.05, stroke_width=3, color=DIM, max_tip_length_to_length_ratio=0.35) for i in range(3)])
        one = VGroup(T("a fixed flow:", 30, GREEN), node("one call", GREEN, w=2.0, h=0.7, size=24)).arrange(RIGHT, buff=0.3).next_to(loop_, DOWN, buff=0.55)
        self.go(s, 2, LaggedStart(*[FadeIn(b) for b in loop_], lag_ratio=0.3), Create(la), rt=1.4)
        self.play(FadeIn(one), run_time=0.5)
        grow = T("Every request on the agent: the bill grows fast.", 34, RED).to_edge(DOWN, buff=0.6)
        self.go(s, 3, Write(grow), rt=0.9)
        self.close(s)

        # 4 · The triage desk
        s = "analogy"; self.title(4, "The triage desk")
        h = T("A hospital", 40, INK).shift(UP * 2.5)
        self.go(s, 0, Write(h), rt=0.6)
        sign = node("the sign at the door", GOLD, w=3.6)
        clinic = node("clinic: broken arms", GREEN, w=3.6)
        doc = node("triage doctor", VIOLET, w=3.6)
        sign.shift(LEFT * 3.2 + UP * 0.6); clinic.shift(RIGHT * 2.2 + UP * 1.3); doc.shift(RIGHT * 2.2 + DOWN * 0.1)
        a1 = Arrow(sign.get_right(), clinic.get_left(), buff=0.1, color=DIM, stroke_width=3)
        a2 = Arrow(sign.get_right(), doc.get_left(), buff=0.1, color=DIM, stroke_width=3)
        self.go(s, 1, FadeIn(sign), FadeIn(clinic), GrowArrow(a1), rt=0.9)
        self.go(s, 2, FadeIn(doc), GrowArrow(a2), rt=0.7)
        mp = VGroup(T("the sign = the router", 30, VIOLET), T("a clinic = a fixed flow", 30, VIOLET), T("the triage doctor = the agent", 30, GREEN)).arrange(DOWN, buff=0.18).shift(DOWN * 1.6)
        self.go(s, 3, LaggedStart(*[FadeIn(m) for m in mp], lag_ratio=0.6), rt=2.2)
        brk = T("Where it breaks: an agent can pick any step. The platform sets the limits.", 28, RED).to_edge(DOWN, buff=0.35)
        self.go(s, 4, FadeIn(brk), rt=0.6)
        self.close(s)

        # 5 · Make a guess
        s = "predict"; self.title(5, "Make a guess")
        self.go(s, 0, FadeIn(T("tokens per request (Anthropic)", 30, DIM).shift(UP * 2.6)), rt=0.5)
        base = DOWN * 0.6
        bars = VGroup(*[Rectangle(width=1.2, height=0.22 * k, stroke_width=0, fill_color=c, fill_opacity=0.85) for k, c in [(1, BLUE), (4, GOLD), (15, RED)]])
        bars.arrange(RIGHT, buff=1.2, aligned_edge=DOWN).move_to(base, aligned_edge=DOWN).shift(DOWN * 1.2 + LEFT * 3.4)
        labs = VGroup(T("chat: 1x", 28, INK), T("one agent: 4x", 28, GOLD), T("many agents: 15x", 28, RED))
        for b, l in zip(bars, labs):
            l.next_to(b, DOWN, buff=0.2)
        self.add(bars[0]); self.play(FadeIn(labs[0]), run_time=0.4)
        g = T("Pause and guess: one agent?", 34, VIOLET).shift(RIGHT * 3.6 + UP * 1.2)
        self.go(s, 1, Write(g), rt=0.7)
        self.go(s, 2, FadeOut(g), GrowFromEdge(bars[1], DOWN), FadeIn(labs[1]), rt=0.7)
        self.play(GrowFromEdge(bars[2], DOWN), FadeIn(labs[2]), run_time=0.8)
        c1 = T("every request on the agent: $2,400 a day", 30, RED)
        c2 = T("1 in 5 on the agent: $960 a day", 32, GREEN)
        VGroup(c1, c2).arrange(DOWN, buff=0.35, aligned_edge=LEFT).shift(RIGHT * 3.5 + UP * 1.0)
        self.go(s, 3, FadeIn(c1), rt=0.5)
        self.go(s, 4, FadeIn(c2), rt=0.5)
        self.close(s)

        # 6 · Name it
        s = "name"; self.title(6, "Name it")
        nm = T("workflow first, agent where it pays", 46, VIOLET).shift(UP * 2.2)
        self.go(s, 0, Write(nm), rt=1.0)
        w = VGroup(T("workflow", 34, GREEN), T("your code picks the path", 30, INK)).arrange(DOWN, buff=0.2)
        a = VGroup(T("agent", 34, GOLD), T("the model picks the path", 30, INK)).arrange(DOWN, buff=0.2)
        VGroup(w, a).arrange(RIGHT, buff=2.2).shift(DOWN * 0.2)
        self.go(s, 1, FadeIn(w), rt=0.6)
        self.go(s, 2, FadeIn(a), rt=0.6)
        self.close(s)

        # 7 · Three limits
        s = "guard"; self.title(7, "Three limits")
        q = T("Three limits come with it", 38, GOLD).shift(UP * 2.3)
        self.go(s, 0, Write(q), rt=0.8)
        items = [("1", "Even the agent path needs a platform: six parts.", INK),
                 ("2", "Caps on steps, dollars and time, checked in code.", INK),
                 ("3", "Many agents pay only for broad research in parallel.", RED)]
        rows = VGroup(*[VGroup(T(f"<b>{n}</b>", 34, GOLD), T(t, 30, c)).arrange(RIGHT, buff=0.4) for n, t, c in items]).arrange(DOWN, buff=0.55, aligned_edge=LEFT).shift(DOWN * 0.3)
        for k in range(3):
            self.go(s, k + 1, FadeIn(rows[k], shift=RIGHT * 0.2), rt=0.6)
        self.close(s)

        # 8 · The moral
        s = "moral"; self.title(8, "The moral")
        q = T("Do you start with one big agent?", 38, INK).shift(UP * 2.4)
        self.go(s, 0, Write(q), rt=0.8)
        r = node("router", GOLD, w=2.2)
        f = node("fixed flow: most requests", GREEN, w=4.2)
        ag = node("agent: the unclear ones", VIOLET, w=4.2)
        r.shift(LEFT * 3.4 + UP * 0.3); f.shift(RIGHT * 1.6 + UP * 0.9); ag.shift(RIGHT * 1.6 + DOWN * 0.3)
        ar = VGroup(Arrow(r.get_right(), f.get_left(), buff=0.1, color=DIM, stroke_width=3), Arrow(r.get_right(), ag.get_left(), buff=0.1, color=DIM, stroke_width=3))
        self.go(s, 1, FadeIn(r), FadeIn(f), FadeIn(ag), Create(ar), rt=1.0)
        m = T("Workflow first, agent where it pays.", 40, GREEN).shift(DOWN * 1.6)
        self.go(s, 2, Write(m), rt=0.9)
        n = T("Next: a restart in the middle of a payment", 28, GOLD).to_edge(DOWN, buff=0.5)
        self.go(s, 3, FadeIn(n), rt=0.5)
        self.close(s)
