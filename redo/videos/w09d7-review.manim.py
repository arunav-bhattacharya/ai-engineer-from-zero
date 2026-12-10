"""3Blue1Brown-style twin of "One path to production: the recap" (w09d7-review), Manim CE with LaTeX.
Each scene waits for its narration lines by their start times in the timeline, and is padded to its exact length.
render: TIMELINE=.../w09d7-review.timeline.json manim -r 2560,1440 --fps 30 w09d7-review.manim.py ReviewPath"""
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


class ReviewPath(Scene):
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
        msg = T("``How do you make the bill-pay agent ready for production?''", 32, GOLD).to_edge(UP, buff=1.1)
        self.go(s, 0, Write(msg), rt=1.0)
        parts = VGroup(*[node(t, c, w=2.0, size=28) for t, c in [("MCP", GREEN), ("approvals", GOLD), ("Temporal", BLUE), ("teams", VIOLET), ("A2A", INK)]]).arrange(RIGHT, buff=0.35).shift(UP * 0.2)
        self.go(s, 1, LaggedStart(*[FadeIn(p, shift=UP * 0.2) for p in parts], lag_ratio=0.25), rt=1.6)
        ask = T("One path, in order, in two minutes?", 34).next_to(parts, DOWN, buff=0.8)
        joins = VGroup(*[Line(parts[i].get_right(), parts[i + 1].get_left(), color=DIM, stroke_width=3) for i in range(4)])
        self.go(s, 2, FadeIn(ask), Create(joins), rt=0.9)
        tr = T("Try it with me now.", 28, GREEN).to_edge(DOWN, buff=0.6)
        self.until(min(self.line(s, 3), SC[s]["end"] - 2.3)); self.play(FadeIn(tr), run_time=0.6)
        self.close(s)

        # 2 · From demo to production
        s = "demo"; self.title(2, "From demo to production")
        app = node("your service: a laptop demo", GOLD, w=5.0).to_edge(UP, buff=1.2)
        self.go(s, 0, FadeIn(app, shift=DOWN * 0.2))
        mp = table([("a standard interface", "MCP"), ("a choice of scale", "one agent or a team"),
                    ("access control", "the approval gate"), ("a runtime that survives a crash", "Temporal")], 30).next_to(app, DOWN, buff=0.6)
        self.go(s, 1, LaggedStart(*[FadeIn(r[0], shift=RIGHT * 0.2) for r in mp], lag_ratio=0.3), rt=1.6)
        self.go(s, 2, FadeIn(mp[0][1]), FadeIn(mp[0][2], shift=RIGHT * 0.2), rt=0.6)
        self.play(FadeIn(mp[1][1]), FadeIn(mp[1][2], shift=RIGHT * 0.2), run_time=0.6)
        self.go(s, 3, FadeIn(mp[2][1]), FadeIn(mp[2][2], shift=RIGHT * 0.2), rt=0.6)
        self.play(FadeIn(mp[3][1]), FadeIn(mp[3][2], shift=RIGHT * 0.2), run_time=0.6)
        brk = T("The picture breaks in one place.", 30, RED).to_edge(DOWN, buff=0.6)
        self.go(s, 4, FadeIn(brk, shift=UP * 0.2))
        self.close(s)

        # 3 · One pass
        s = "path"; self.title(3, "One pass")
        bill = T("BILL-1001, $84.20", 30, GOLD).to_edge(UP, buff=1.1)
        you, ag, tl = node("account holder", GOLD, w=2.8), node("one agent", BLUE, w=2.2), node("3 MCP tools", GREEN, w=2.4)
        VGroup(you, ag, tl).arrange(RIGHT, buff=1.0).shift(UP * 1.0)
        a1 = link(you, ag, both=True)
        self.go(s, 0, Write(bill), FadeIn(you), FadeIn(ag), GrowArrow(a1), rt=1.0)
        a2 = link(ag, tl, both=True)
        uid = T("user id: from the token, not the model", 24, GREEN).next_to(tl, DOWN, buff=0.3)
        self.go(s, 1, FadeIn(tl), GrowArrow(a2), rt=0.8)
        self.play(FadeIn(uid), run_time=0.5)
        gate = node("approval gate", RED, w=2.6).next_to(ag, DOWN, buff=1.3)
        a3 = link(ag, gate)
        req = T("shows the exact request", 24, RED).next_to(gate, LEFT, buff=0.75)
        self.go(s, 2, FadeIn(gate), GrowArrow(a3), FadeIn(req), rt=0.8)
        pay = node("payments table", VIOLET, w=2.8).next_to(gate, RIGHT, buff=1.2)
        a4 = link(gate, pay)
        yes = T("yes: this request, before the deadline", 24, GREEN).next_to(gate, DOWN, buff=0.75)
        self.go(s, 3, gate[0].animate.set_stroke(GREEN).set_fill(GREEN, 0.12), FadeIn(yes), rt=0.6)
        self.play(FadeIn(pay), GrowArrow(a4), run_time=0.6)
        box = DashedVMobject(SurroundingRectangle(VGroup(ag, tl, gate, pay), color=BLUE, buff=0.35, corner_radius=0.2), num_dashes=60)
        tmp = T("Temporal: each step is an activity", 24, BLUE).next_to(box, UP, buff=0.1).align_to(box, RIGHT)
        log = T("log: proposal → yes → payment", 26, GOLD).to_edge(DOWN, buff=0.4)
        self.go(s, 4, Create(box), FadeIn(tmp), FadeOut(bill), rt=0.8)
        self.play(FadeIn(log), run_time=0.5)
        self.close(s)

        # 4 · Make a guess
        s = "crash"; self.title(4, "Make a guess")
        q = VGroup(T("The worker crashes after the payment call.", 30), T("Temporal retries it.", 30, BLUE),
                   T("How many payments?", 38, GOLD)).arrange(DOWN, buff=0.25).to_edge(UP, buff=1.1)
        self.go(s, 0, FadeIn(q[0]), rt=0.6)
        self.play(FadeIn(q[1]), run_time=0.5)
        self.play(FadeIn(q[2], scale=1.1), run_time=0.5)
        one = T("One.", 44, GREEN).next_to(q, DOWN, buff=0.4)
        key = T("because of the idempotency key", 28, GOLD).next_to(one, DOWN, buff=0.15)
        self.go(s, 1, FadeIn(one, scale=1.2), FadeIn(key), rt=0.7)
        flow = VGroup(node("retry", BLUE, w=1.6), node("same key", GOLD, w=2.0), node("first payment found", GREEN, w=3.4)).arrange(RIGHT, buff=0.7).next_to(key, DOWN, buff=0.45)
        fl = VGroup(link(flow[0], flow[1]), link(flow[1], flow[2]))
        self.go(s, 2, FadeIn(flow), Create(fl), rt=0.9)
        cmp = VGroup(T("A service: same input, same output.", 28), T("An agent: it can choose differently on every run.", 28, RED)).arrange(DOWN, aligned_edge=LEFT, buff=0.22).to_edge(DOWN, buff=0.9)
        self.go(s, 3, FadeOut(q), FadeIn(cmp[0]), rt=0.6)
        out = T("So every control sits outside the model.", 30, GOLD).to_edge(DOWN, buff=0.35)
        self.go(s, 4, FadeIn(cmp[1]), rt=0.6)
        self.play(FadeIn(out, shift=UP * 0.2), run_time=0.6)
        self.close(s)

        # 5 · The same rules, for a team
        s = "team"; self.title(5, "The same rules, for a team")
        head = T("The same rules hold for a team.", 32, GOLD).to_edge(UP, buff=1.1)
        self.go(s, 0, Write(head))
        co, bl, hp = node("coordinator", BLUE, w=2.4), node("billing agent", GREEN, w=2.6), node("help agent", VIOLET, w=2.4)
        gt, py = node("gate", RED, w=1.4), node("payments", VIOLET, w=2.0)
        co.move_to(LEFT * 4.6 + UP * 0.3); bl.move_to(LEFT * 1.2 + UP * 0.3); hp.move_to(LEFT * 1.2 + DOWN * 1.5)
        gt.move_to(RIGHT * 1.6 + UP * 0.3); py.move_to(RIGHT * 4.0 + UP * 0.3)
        ls = VGroup(link(co, bl), link(co, hp, both=True), link(bl, gt), link(gt, py))
        only = T("only billing can pay", 24, GREEN).next_to(bl, UP, buff=0.25)
        self.go(s, 1, FadeIn(co), FadeIn(bl), FadeIn(hp), FadeIn(gt), FadeIn(py), Create(ls), rt=1.0)
        self.play(FadeIn(only), run_time=0.5)
        sc = self.rows([("ok", "route"), ("ok", "handoffs"), ("ok", "each agent"), ("ok", "end state")], 26).to_corner(DR, buff=0.6)
        blame = T("first failing check = the agent to blame", 24, GOLD).next_to(sc, UP, buff=0.25).align_to(sc, RIGHT)
        self.go(s, 2, FadeIn(sc, shift=LEFT * 0.2), rt=0.7)
        self.play(FadeIn(blame), run_time=0.5)
        far = DashedVMobject(SurroundingRectangle(hp, color=DIM, buff=0.25, corner_radius=0.2), num_dashes=40)
        a2a = T("another team: A2A, your code checks every token", 24, VIOLET).next_to(far, DOWN, buff=0.15)
        self.go(s, 3, Create(far), FadeIn(a2a), rt=0.8)
        self.close(s)

        # 6 · Name it
        s = "name"; self.title(6, "Name it")
        head = T("Two names tie it all together.", 32, GOLD).to_edge(UP, buff=1.1)
        self.go(s, 0, Write(head))
        d1 = VGroup(T("<b>Durable execution</b>", 34, BLUE), T("a runtime that saves each step,", 26), T("so a crash or a long wait loses no work", 26)).arrange(DOWN, buff=0.15)
        d2 = VGroup(T("<b>End-state check</b>", 34, GREEN), T("an eval that reads the payments table,", 26), T("never the words of the reply", 26)).arrange(DOWN, buff=0.15)
        VGroup(d1, d2).arrange(RIGHT, buff=1.2).shift(UP * 0.1)
        self.go(s, 1, FadeIn(d1, shift=UP * 0.2), rt=0.7)
        self.go(s, 2, FadeIn(d2, shift=UP * 0.2), rt=0.7)
        rare = T("Rarely asked: raise the first one yourself.", 28, GOLD).to_edge(DOWN, buff=0.7)
        self.go(s, 3, FadeIn(rare), Indicate(d1[0], color=GOLD), rt=0.8)
        self.close(s)

        # 7 · Is a team always better?
        s = "guard"; self.title(7, "Is a team always better?")
        head = T("Is a team always better? No.", 34, GOLD).to_edge(UP, buff=1.1)
        self.go(s, 0, Write(head))
        nums = VGroup(T("tokens: about 15 × a chat", 30), T("no checker: errors up to 17.2 ×", 30, RED), T("with a checker: 4.4 ×", 30, GREEN),
                      T("step-by-step work: every multi-agent variant did worse", 30, VIOLET)).arrange(DOWN, aligned_edge=LEFT, buff=0.3).shift(UP * 0.1)
        self.go(s, 1, FadeIn(nums[0], shift=RIGHT * 0.2))
        self.go(s, 2, FadeIn(nums[1], shift=RIGHT * 0.2), rt=0.6)
        self.play(FadeIn(nums[2], shift=RIGHT * 0.2), run_time=0.6)
        self.go(s, 3, FadeIn(nums[3], shift=RIGHT * 0.2))
        rule = T("Start with one agent. Add a team only for parallel work, with a checker.", 28, GREEN).to_edge(DOWN, buff=0.6)
        self.go(s, 4, FadeIn(rule, shift=UP * 0.2))
        self.close(s)

        # 8 · The moral
        s = "moral"; self.title(8, "The moral")
        g = VGroup(T("MCP serves the tools, and one agent runs the flow.", 30, GREEN),
                   T("A gate in code waits for the yes.", 30, GOLD),
                   T("Temporal keeps the run alive, and the log proves what happened.", 30, BLUE),
                   T("A team adds new parts, but no new trust in the model.", 30, VIOLET)).arrange(DOWN, aligned_edge=LEFT, buff=0.4).shift(UP * 0.3)
        self.go(s, 0, FadeIn(g[0], shift=UP * 0.2))
        self.go(s, 1, FadeIn(g[1], shift=UP * 0.2), rt=0.6)
        self.play(FadeIn(g[2], shift=UP * 0.2), run_time=0.6)
        self.go(s, 2, FadeIn(g[3], shift=UP * 0.2))
        nx = T("Next: Tracing, every step of an agent run", 28, DIM).to_edge(DOWN, buff=0.5)
        self.go(s, 3, FadeIn(nx))
        self.close(s)
