"""3Blue1Brown-style twin of "Inside the loop: a run that recovers from a bad ID" (w08d3-recover), Manim CE with LaTeX.
Each scene waits for its narration lines by their start times in the timeline, and is padded to its exact length.
render: TIMELINE=.../w08d3-recover.timeline.json manim -r 2560,1440 --fps 30 w08d3-recover.manim.py LoopRecover"""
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


def arrow(a, b, color=INK, buff=0.12):
    return Arrow(a.get_right() if a.get_x() < b.get_x() else a.get_left(), b.get_left() if a.get_x() < b.get_x() else b.get_right(),
                 buff=buff, stroke_width=4, color=color, max_tip_length_to_length_ratio=0.12)


def varrow(a, b, color=INK, buff=0.12):  # top to bottom, or bottom to top
    down = a.get_y() > b.get_y()
    return Arrow(a.get_bottom() if down else a.get_top(), b.get_top() if down else b.get_bottom(), buff=buff, stroke_width=4, color=color,
                 max_tip_length_to_length_ratio=0.15)


class LoopRecover(Scene):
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

    def travel(self, a, color=GOLD, rt=0.9):  # a dot along an arrow
        d = Dot(color=color, radius=0.1).move_to(a.get_start())
        self.add(d)
        self.play(MoveAlongPath(d, Line(a.get_start(), a.get_end())), run_time=rt)
        self.remove(d)

    def construct(self):
        # 1 · The question
        s = "ask"; self.title(1, "The question")
        q1 = T("“How much is BILL-1001?”", 36).to_edge(UP, buff=1.2)
        one = T("one round trip: enough", 32, GREEN).next_to(q1, DOWN, buff=0.35)
        self.go(s, 0, Write(q1), FadeIn(one))
        q2 = T("“What happened to my payment 43?”", 40).move_to(q1)
        self.go(s, 1, FadeOut(one), ReplacementTransform(q1, q2))
        calls = VGroup(*[node(t, VIOLET, w=2.2, size=28) for t in ["call 1", "call 2", "?"]]).arrange(RIGHT, buff=0.8).shift(DOWN * 0.2)
        arr = VGroup(arrow(calls[0], calls[1]), arrow(calls[1], calls[2]))
        self.go(s, 2, FadeIn(calls[0]), rt=0.4)
        self.play(GrowArrow(arr[0]), FadeIn(calls[1]), run_time=0.5)
        self.play(GrowArrow(arr[1]), FadeIn(calls[2]), run_time=0.5)
        dep = T("It depends on what each call returns.", 36, GOLD).to_edge(DOWN, buff=1.2)
        self.go(s, 3, Write(dep), rt=1.0)
        self.close(s)

        # 2 · A retry loop
        s = "retry"; self.title(2, "A retry loop")
        code, svc = node("Your code", GREEN, w=2.6), node("A service", BLUE, w=2.6)
        VGroup(code, svc).arrange(RIGHT, buff=3.0).shift(UP * 1.2)
        go_ = Arrow(code.get_right() + UP * 0.15, svc.get_left() + UP * 0.15, buff=0.1, stroke_width=4, color=INK, max_tip_length_to_length_ratio=0.08)
        back = Arrow(svc.get_left() + DOWN * 0.15, code.get_right() + DOWN * 0.15, buff=0.1, stroke_width=4, color=DIM, max_tip_length_to_length_ratio=0.08)
        self.go(s, 0, FadeIn(code), FadeIn(svc), GrowArrow(go_), GrowArrow(back))
        cnt = T("attempt 1 of 3", 30, GOLD).next_to(code, DOWN, buff=0.4)
        self.go(s, 1, FadeIn(cnt), rt=0.4)
        for k in (2, 3):
            self.travel(go_, GOLD, 0.6); self.travel(back, RED if k < 3 else GREEN, 0.6)
            self.play(Transform(cnt, T(f"attempt {k} of 3", 30, GOLD).move_to(cnt)), run_time=0.3)
        model = node("The model", VIOLET, w=2.6).move_to(svc)
        who = T("Here the model decides whether to go round again.", 34, VIOLET).next_to(VGroup(code, svc), DOWN, buff=1.0)
        self.go(s, 2, ReplacementTransform(svc, model), FadeOut(cnt), Write(who), rt=1.0)
        maps = [("one attempt", "one model call"), ("the history", "the message list"), ("max attempts", "the step cap")]
        table = VGroup(*[VGroup(T(a, 32, GOLD), T("→", 32, DIM), T(b, 32)) for a, b in maps])
        w = max(r[0].width for r in table)
        for r in table:
            r[1].next_to(r[0], RIGHT, buff=0.35 + w - r[0].width); r[2].next_to(r[1], RIGHT, buff=0.35)
        table.arrange(DOWN, aligned_edge=LEFT, buff=0.22).to_edge(DOWN, buff=0.6)
        self.go(s, 3, FadeIn(table[0], shift=RIGHT * 0.2), rt=0.5)
        self.wait(1.3); self.play(FadeIn(table[1], shift=RIGHT * 0.2), run_time=0.5)
        self.wait(1.3); self.play(FadeIn(table[2], shift=RIGHT * 0.2), run_time=0.5)
        self.close(s)

        # 3 · The loop
        s = "loop"; self.title(3, "The loop")
        hd = T(r"The loop, in about 60 lines", 42).to_edge(UP, buff=1.1)
        self.go(s, 0, Write(hd))
        steps = VGroup(node("check the guards", GOLD, w=3.6, size=28), node("call the model", BLUE, w=3.6, size=28),
                       node("<tt>tool_use</tt>? run every tool", VIOLET, w=4.4, size=28), node("all results, one message", GREEN, w=4.4, size=28))
        steps[0].move_to(UP * 1.0 + LEFT * 3.2); steps[1].move_to(UP * 1.0 + RIGHT * 3.2)
        steps[2].move_to(DOWN * 1.2 + RIGHT * 3.2); steps[3].move_to(DOWN * 1.2 + LEFT * 3.2)
        a01, a12 = arrow(steps[0], steps[1]), varrow(steps[1], steps[2])
        a23, a30 = arrow(steps[2], steps[3]), varrow(steps[3], steps[0])
        self.go(s, 1, FadeIn(steps[0]), rt=0.4)
        self.play(GrowArrow(a01), FadeIn(steps[1]), run_time=0.6)
        self.go(s, 2, GrowArrow(a12), FadeIn(steps[2]), rt=0.6)
        self.play(GrowArrow(a23), FadeIn(steps[3]), run_time=0.6)
        out = T("any other stop reason: return the text", 30, DIM).to_edge(DOWN, buff=0.5)
        self.go(s, 3, GrowArrow(a30), rt=0.6)
        k = self.fit(s, 2.3)
        for a in (a01, a12, a23, a30):
            self.travel(a, GOLD, 0.45 * k)
        self.play(FadeIn(out), run_time=0.5 * k)
        self.close(s)

        # 4 · Make a guess
        s = "guess"; self.title(4, "Make a guess")
        q = T("“What happened to my payment 43?”", 36).to_edge(UP, buff=1.1)
        bad = T("no ID in the right format", 30, GOLD).next_to(q, DOWN, buff=0.3)
        self.go(s, 0, FadeIn(q), FadeIn(bad))
        qm = T("?", 120, GOLD).shift(UP * 0.2)
        self.go(s, 1, Write(qm))
        l1 = T("step 1: <tt>get_payment_status(43)</tt>", 32, VIOLET)
        e1 = T("No record '43'. IDs look like PAY-0042.", 32, RED)
        l2 = T("step 2: <tt>get_payment_status(PAY-0043)</tt>", 32, VIOLET)
        r2 = T("FAILED: the bank account closed", 32, GOLD)
        lst = VGroup(l1, e1, l2, r2).arrange(DOWN, aligned_edge=LEFT, buff=0.3).shift(DOWN * 0.6)
        self.go(s, 2, FadeOut(qm), FadeIn(l1, shift=DOWN * 0.1))
        self.wait(1.6); self.play(FadeIn(e1, shift=DOWN * 0.1), run_time=0.5)
        self.go(s, 3, FadeIn(l2, shift=DOWN * 0.1), rt=0.5)
        self.wait(3.0); self.play(FadeIn(r2, shift=DOWN * 0.1), run_time=0.5)
        self.close(s)

        # 5 · The step nobody planned
        s = "choose"; self.title(5, "The step nobody planned")
        hd = T(r"Step 3: no code planned it.", 42).to_edge(UP, buff=1.1)
        self.go(s, 0, Write(hd))
        l3 = T("step 3: <tt>get_bill(BILL-1002)</tt>", 34, VIOLET).shift(UP * 0.6)
        r3 = T("Metro Water, $41.75", 32, GREEN).next_to(l3, DOWN, buff=0.3)
        self.go(s, 1, FadeIn(l3, shift=DOWN * 0.1))
        self.wait(1.6); self.play(FadeIn(r3), run_time=0.5)
        l4 = T("step 4: <tt>end_turn</tt>. The account closed, and $41.75 is due.", 32, GOLD).next_to(r3, DOWN, buff=0.6)
        self.go(s, 2, FadeIn(l4, shift=DOWN * 0.1))
        moral = T(r"The model chose the path from the results.", 36, VIOLET).to_edge(DOWN, buff=0.9)
        self.go(s, 3, Write(moral), rt=1.0)
        self.close(s)

        # 6 · Memory and the cap
        s = "memory"; self.title(6, "Memory and the cap")
        hd = T(r"The memory: the message list", 40).to_edge(UP, buff=1.1)
        self.go(s, 0, Write(hd))
        msgs = [("user: the question", INK), ("assistant: <tt>tool_use</tt>", VIOLET), ("tool: error", RED), ("assistant: <tt>tool_use</tt>", VIOLET),
                ("tool: FAILED", GOLD), ("assistant: <tt>tool_use</tt>", VIOLET), ("tool: the bill", GREEN)]
        lst = VGroup(*[T(t, 28, c) for t, c in msgs]).arrange(DOWN, aligned_edge=LEFT, buff=0.12).shift(LEFT * 3.6 + DOWN * 0.4)
        self.play(LaggedStart(*[FadeIn(x, shift=RIGHT * 0.1) for x in lst], lag_ratio=0.3), run_time=2.0)
        grow = T("each call sends them all", 32, GOLD).next_to(lst, RIGHT, buff=1.2).shift(UP * 1.0)
        self.go(s, 1, FadeIn(grow))
        run4 = T("this run: 4 model calls", 32).next_to(grow, DOWN, buff=0.35, aligned_edge=LEFT)
        cap3 = T("cap 3: stops before the answer", 32, RED).next_to(run4, DOWN, buff=0.35, aligned_edge=LEFT)
        self.go(s, 2, FadeIn(run4), rt=0.5)
        self.wait(1.4); self.play(FadeIn(cap3), run_time=0.5)
        never = T("no cap, and “43” forever: it never stops", 32, RED).next_to(cap3, DOWN, buff=0.35, aligned_edge=LEFT)
        pick = T("Pick a cap above your normal runs. Log each hit.", 34, GREEN).to_edge(DOWN, buff=0.5)
        self.go(s, 3, FadeIn(never))
        self.wait(2.6); self.play(Write(pick), run_time=1.0)
        self.close(s)

        # 7 · The moral
        s = "moral"; self.title(7, "The moral")
        q = T(r"How many calls does a question need?", 42).to_edge(UP, buff=1.2)
        self.go(s, 0, Write(q))
        m1 = T(r"Nobody knows in advance. So your code loops, and the model picks each step.", 34, GOLD).next_to(q, DOWN, buff=0.6)
        self.go(s, 1, FadeIn(m1, shift=UP * 0.2))
        m2 = T(r"Your code owns the loop, the guards and the memory.", 38, GREEN).shift(DOWN * 0.6)
        self.go(s, 2, Write(m2), rt=1.0)
        nx = T(r"Next: every way a loop can stop", 30, DIM).to_edge(DOWN, buff=0.5)
        self.go(s, 3, FadeIn(nx))
        self.close(s)
        self.until(TL["duration"])
