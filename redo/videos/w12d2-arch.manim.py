"""3Blue1Brown-style twin of "Workflow first, and where the money rules live" (w12d2-arch), Manim CE with LaTeX.
Each scene waits for its narration lines by their start times in the timeline, and is padded to its exact length.
render: TIMELINE=.../w12d2-arch.timeline.json manim -r 2560,1440 --fps 30 w12d2-arch.manim.py ArchRules"""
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
           ("“", "``"), ("”", "''"), ("’", "'"), ("→", r"$\rightarrow$"), ("←", r"$\leftarrow$"), ("⇒", r"$\Rightarrow$"),
           ("×", r"$\times$"), ("·", r"$\cdot$"), ("    ", r"\quad ")]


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


def link(a, b, color=INK, both=False, buff=0.1):
    """An arrow between the nearest sides of two nodes."""
    A = a.get_right() if a.get_x() < b.get_x() - 0.5 else a.get_left() if a.get_x() > b.get_x() + 0.5 else (a.get_bottom() if a.get_y() > b.get_y() else a.get_top())
    B = b.get_left() if a.get_x() < b.get_x() - 0.5 else b.get_right() if a.get_x() > b.get_x() + 0.5 else (b.get_top() if a.get_y() > b.get_y() else b.get_bottom())
    k = DoubleArrow if both else Arrow
    return k(A, B, buff=buff, stroke_width=4, color=color, max_tip_length_to_length_ratio=0.12)


def table(rows, size=32):
    """Rows of (left, right) pairs joined by an arrow, the arrows in one column."""
    t = VGroup(*[VGroup(T(a, size, GOLD), T("→", size, DIM), T(b, size)) for a, b in rows])
    w = max(r[0].width for r in t)
    for r in t:
        r[1].next_to(r[0], RIGHT, buff=0.35 + w - r[0].width); r[2].next_to(r[1], RIGHT, buff=0.35)
    return t.arrange(DOWN, aligned_edge=LEFT, buff=0.28)


class ArchRules(Scene):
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

    def rows(self, items, size=30):
        """Rows of (mark, text): a tick, a cross or a dot, then the text, in one column."""
        out = VGroup()
        for mark, text in items:
            m = Tex({"ok": r"$\checkmark$", "bad": r"$\times$"}.get(mark, r"$\cdot$"), font_size=size, color={"ok": GREEN, "bad": RED}.get(mark, DIM))
            out.add(VGroup(m, T(text, size)).arrange(RIGHT, buff=0.3))
        return out.arrange(DOWN, aligned_edge=LEFT, buff=0.26)


    def construct(self):
        # 1 · The question
        s = "ask"; self.title(1, "The question")
        ag, ex, pay = node("agent", BLUE, w=1.8), node("executor", GREEN, w=2.2), node("payments", VIOLET, w=2.2)
        VGroup(ag, ex, pay).arrange(RIGHT, buff=1.2).shift(UP * 0.4)
        prop = T("``Pay $9,000 to the power company''", 30, GOLD).to_edge(UP, buff=1.1)
        self.go(s, 0, Write(prop), FadeIn(ag), FadeIn(ex), FadeIn(pay), GrowArrow(link(ag, ex)), GrowArrow(link(ex, pay)), rt=1.2)
        q = T("Which line of code says no?", 34).next_to(VGroup(ag, ex, pay), DOWN, buff=1.0)
        self.go(s, 1, FadeIn(q, shift=UP * 0.2))
        pt = T("Pick a file.", 28, GREEN).to_edge(DOWN, buff=0.6)
        self.until(self.line(s, 1) + 1.8)
        self.play(FadeIn(pt), run_time=0.8)
        self.close(s)

        # 2 · The rule in the prompt
        s = "prompt"; self.title(2, "The rule in the prompt")
        pr = node("prompt: never pay more than $10,000", GOLD, w=6.4).to_edge(UP, buff=1.2)
        md = node("model", BLUE, w=1.8).next_to(pr, DOWN, buff=1.0)
        self.go(s, 0, FadeIn(pr), FadeIn(md), GrowArrow(link(pr, md)), rt=0.9)
        r = self.rows([("ok", "most days: the model follows it")], 28).next_to(md, DOWN, buff=0.7)
        self.go(s, 1, FadeIn(r, shift=RIGHT * 0.2))
        r2 = self.rows([("dot", "a prompt is a request"), ("dot", "the model predicts the next words")], 28).next_to(r, DOWN, buff=0.3).align_to(r, LEFT)
        self.go(s, 2, LaggedStart(*[FadeIn(x, shift=RIGHT * 0.2) for x in r2], lag_ratio=0.5), rt=1.2)
        mt = T("Most of the time is not a rule.", 32, RED).to_edge(DOWN, buff=0.5)
        self.go(s, 3, FadeIn(mt, shift=UP * 0.2))
        self.close(s)

        # 3 · Say it louder?
        s = "louder"; self.title(3, "Say it louder?")
        loud = VGroup(*[T("NEVER PAY MORE THAN $10,000", 28, GOLD) for _ in range(3)]).arrange(DOWN, buff=0.18).to_edge(UP, buff=1.1)
        self.go(s, 0, LaggedStart(*[FadeIn(x) for x in loud], lag_ratio=0.3), rt=1.0)
        q = T("Refuses every large payment?", 30).next_to(loud, DOWN, buff=0.6)
        self.go(s, 1, FadeIn(q))
        why = self.rows([("bad", "a long chat"), ("bad", "a confusing bill"), ("bad", "text inside a document")], 28).next_to(q, DOWN, buff=0.5)
        ns = T("Not for sure.", 30, RED).next_to(why, RIGHT, buff=1.0)
        self.go(s, 2, FadeIn(ns), LaggedStart(*[FadeIn(x, shift=RIGHT * 0.2) for x in why], lag_ratio=0.4), rt=1.4)
        out = T("A louder request is still a request. The check lives outside the model.", 28, GREEN).to_edge(DOWN, buff=0.5)
        self.go(s, 3, FadeIn(out, shift=UP * 0.2))
        self.close(s)

        # 4 · A bank branch
        s = "branch"; self.title(4, "A bank branch")
        hd = T("A bank branch", 32, GOLD).to_edge(UP, buff=1.1)
        self.go(s, 0, FadeIn(hd))
        mp = table([("the greeter", "the router"), ("the information desk", "the policy path"), ("the account desk", "the agent"),
                    ("the back office, with your signature", "the executor, with the approval")], 28).shift(UP * 0.1)
        for k in range(4):
            self.go(s, k + 1, FadeIn(mp[k][0], shift=RIGHT * 0.2), rt=0.5)
            self.play(FadeIn(mp[k][1]), FadeIn(mp[k][2], shift=RIGHT * 0.2), run_time=0.6)
        brk = T("The break: a clerk understands. The model only predicts text.", 28, RED).to_edge(DOWN, buff=0.5)
        self.go(s, 5, FadeIn(brk, shift=UP * 0.2))
        self.close(s)

        # 5 · Three messages
        s = "paths"; self.title(5, "Three messages")
        rt_ = node("router: one cheap call", GOLD, w=3.8).shift(LEFT * 3.2 + UP * 0.3)
        self.go(s, 0, FadeIn(rt_))
        outs = [("policy question: a workflow", GREEN), ("bill question: a small agent", VIOLET), ("anything else: a handoff", GOLD)]
        dst = VGroup(*[node(b, c, w=5.2, size=26) for b, c in outs]).arrange(DOWN, buff=0.62).shift(RIGHT * 2.6 + UP * 0.3)
        sub = ["retrieve, answer, check", "steps depend on the tools", "no model call at all"]
        for k in range(3):
            ar = Arrow(rt_.get_right(), dst[k].get_left(), buff=0.12, stroke_width=4, color=INK)
            self.go(s, k + 1, GrowArrow(ar), FadeIn(dst[k]), rt=0.8)
            self.play(FadeIn(T(sub[k], 22, DIM).next_to(dst[k], DOWN, buff=0.06).align_to(dst[k], RIGHT)), run_time=0.4)
        self.close(s)

        # 6 · Name it: maker-checker
        s = "exec"; self.title(6, "Name it: maker-checker")
        ag, ex = node("agent: proposes", BLUE, w=2.7), node("executor", GREEN, w=2.0)
        gt, py = node("approval gate", RED, w=2.5), node("payments", VIOLET, w=2.0)
        VGroup(ag, ex, gt, py).arrange(RIGHT, buff=0.85).shift(UP * 0.8)
        self.go(s, 0, FadeIn(ag), FadeIn(ex), GrowArrow(link(ag, ex)), rt=0.8)
        ru = self.rows([("ok", "amount"), ("ok", "date window"), ("ok", "owner of the bill")], 26).next_to(ex, DOWN, buff=0.5)
        self.go(s, 1, LaggedStart(*[FadeIn(x, shift=DOWN * 0.1) for x in ru], lag_ratio=0.4), rt=1.2)
        yes = T("a person says yes", 24, GREEN).next_to(gt, DOWN, buff=0.4)
        self.go(s, 2, FadeIn(gt), GrowArrow(link(ex, gt)), FadeIn(yes), rt=0.8)
        self.play(gt[0].animate.set_stroke(GREEN).set_fill(GREEN, 0.12), FadeIn(py), GrowArrow(link(gt, py)), run_time=0.8)
        mc = T("maker: the model    checker: a person", 30, VIOLET).to_edge(DOWN, buff=0.6)
        self.go(s, 3, FadeIn(mc, shift=UP * 0.2))
        self.close(s)

        # 7 · Is an agent ever right?
        s = "guard"; self.title(7, "Is an agent ever right?")
        hd = T("Yes: where the steps depend on what the tools return.", 30, GOLD).to_edge(UP, buff=1.1)
        self.go(s, 0, FadeIn(hd))
        k1 = self.rows([("ok", "a step cap of six"), ("ok", "the approval as one more tool")], 28).shift(UP * 0.4)
        self.go(s, 1, LaggedStart(*[FadeIn(x, shift=RIGHT * 0.2) for x in k1], lag_ratio=0.4), rt=1.0)
        k2 = self.rows([("bad", "a second agent: a handoff to test, a new way to fail, no new ability")], 28).next_to(k1, DOWN, buff=0.6)
        self.go(s, 2, FadeIn(k2, shift=RIGHT * 0.2))
        self.close(s)

        # 8 · The moral
        s = "moral"; self.title(8, "The moral")
        a1 = T("Which line says no? A line in the executor.", 32).shift(UP * 1.4)
        self.go(s, 0, FadeIn(a1))
        a2 = T("A prompt asks. Code decides.", 38, GOLD).next_to(a1, DOWN, buff=0.6)
        self.go(s, 1, FadeIn(a2, shift=UP * 0.2))
        a3 = T("router, workflow, one small agent, every money rule in code", 28, VIOLET).next_to(a2, DOWN, buff=0.6)
        self.go(s, 2, FadeIn(a3))
        nx = T("Next: build the core, one layer at a time.", 28, DIM).to_edge(DOWN, buff=0.5)
        self.go(s, 3, FadeIn(nx))
        self.close(s)
