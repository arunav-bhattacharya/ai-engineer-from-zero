"""3Blue1Brown-style twin of "A small team: shared state and handoffs" (w09d9-state), Manim CE with LaTeX.
Each scene waits for its narration lines by their start times in the timeline, and is padded to its exact length.
render: TIMELINE=.../w09d9-state.timeline.json manim -r 2560,1440 --fps 30 w09d9-state.manim.py SmallTeam"""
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


class SmallTeam(Scene):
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

    def team(self):
        """you -> coordinator, the help agent above and the billing agent below; billing -> approve -> pay tool."""
        you, co = node("you", GOLD, w=1.2), node("coordinator", BLUE, w=2.4)
        help_, bill = node("help agent", BLUE, w=2.4), node("billing agent", BLUE, w=2.6)
        gate, pay = node("approve", GREEN, w=1.8), node("pay tool", VIOLET, w=1.8)
        you.move_to(LEFT * 5.4 + UP * 1.0); co.move_to(LEFT * 2.4 + UP * 1.0); help_.move_to(RIGHT * 1.6 + UP * 1.0)
        bill.move_to(LEFT * 2.4 + DOWN * 1.2); gate.move_to(RIGHT * 0.9 + DOWN * 1.2); pay.move_to(RIGHT * 4.0 + DOWN * 1.2)
        ns = dict(you=you, co=co, help=help_, bill=bill, gate=gate, pay=pay)
        ls = dict(uc=link(you, co, both=True), ch=link(co, help_, both=True), cb=link(co, bill, both=True), bg=link(bill, gate), gp=link(gate, pay))
        return ns, ls

    def construct(self):
        # 1 · The question
        s = "ask"; self.title(1, "The question")
        msg = T("``How much is the late fee, and pay my power bill in full on its due date.''", 32, GOLD).to_edge(UP, buff=1.2)
        self.go(s, 0, Write(msg), rt=1.2)
        jobs = VGroup(node("job 1: read the help docs", VIOLET, w=4.6), node("job 2: move money", RED, w=4.6)).arrange(RIGHT, buff=0.8).shift(UP * 0.3)
        self.go(s, 1, LaggedStart(*[FadeIn(j, shift=UP * 0.2) for j in jobs], lag_ratio=0.5), rt=1.2)
        q = VGroup(T("How do two agents share one run?", 36), T("Who stops the ping-pong?", 34, RED)).arrange(DOWN, buff=0.25).to_edge(DOWN, buff=0.9)
        self.go(s, 2, FadeIn(q[0]))
        self.play(FadeIn(q[1]), run_time=0.5)
        keep = T("We answer both at the end.", 28, DIM).next_to(jobs, DOWN, buff=0.5)
        self.go(s, 3, FadeIn(keep))
        self.close(s)

        # 2 · One agent, every tool
        s = "one"; self.title(2, "One agent, every tool")
        one = node("one agent", BLUE, w=2.4).shift(LEFT * 1.5)
        docs, find, pay = node("help docs", GREEN, w=2.2), node("find bills", GREEN, w=2.2), node("pay tool", VIOLET, w=2.2)
        VGroup(docs, find, pay).arrange(DOWN, buff=0.5).shift(RIGHT * 2.6)
        arr = [link(one, x) for x in (docs, find, pay)]
        self.go(s, 0, FadeIn(one), *[FadeIn(x) for x in (docs, find, pay)], *[GrowArrow(a) for a in arr], rt=1.0)
        self.go(s, 1, Indicate(docs, color=GREEN), Indicate(pay, color=GOLD), rt=1.0)
        warn = T("a late-fee question, in a loop that can pay", 32, RED).to_edge(DOWN, buff=1.3)
        self.go(s, 2, FadeIn(warn), arr[2].animate.set_color(RED), pay[0].animate.set_stroke(RED))
        wish = T("The wish: only the part that pays can reach the pay tool.", 32, GREEN).to_edge(DOWN, buff=0.6)
        self.go(s, 3, FadeIn(wish))
        self.close(s)

        # 3 · A dispatcher
        s = "dispatch"; self.title(3, "A dispatcher")
        cust, disp, sheet = node("customer", GOLD, w=1.9), node("dispatcher", BLUE, w=2.1), node("job sheet", VIOLET, w=2.0)
        t1, t2 = node("technician", BLUE, w=2.2), node("technician", BLUE, w=2.2)
        cust.move_to(LEFT * 5.7 + UP * 0.8); disp.move_to(LEFT * 2.6 + UP * 0.8); sheet.move_to(RIGHT * 0.6 + UP * 0.8)
        t1.move_to(RIGHT * 4.4 + UP * 1.9); t2.move_to(RIGHT * 4.4 + DOWN * 0.3)
        a = [link(cust, disp), link(disp, sheet, both=True), link(sheet, t1, both=True), link(sheet, t2, both=True)]
        self.go(s, 0, FadeIn(disp))
        self.go(s, 1, FadeIn(cust), FadeIn(sheet), FadeIn(t1), FadeIn(t2), *[GrowArrow(x) for x in a], rt=1.0)
        self.go(s, 2, Indicate(sheet, color=VIOLET), Indicate(disp, color=BLUE), rt=1.0)
        mp = table([("the dispatcher", "the coordinator"), ("the technicians", "the help and billing agents"), ("the job sheet", "the shared state")], 30)
        mp.to_edge(DOWN, buff=0.9)
        self.go(s, 3, FadeIn(mp))
        br = T("It breaks: an agent knows only the ticket and the state.", 30, RED).to_edge(DOWN, buff=0.35)
        self.go(s, 4, FadeOut(mp), Write(br), rt=1.0)
        self.close(s)

        # 4 · The job sheet
        s = "state"; self.title(4, "The job sheet")
        head = T("One state object. Every key has one owner.", 36, GOLD).to_edge(UP, buff=1.1)
        self.go(s, 0, Write(head))
        rows = [("task, answer", "the coordinator"), ("notes", "each worker adds one"), ("billing_msgs", "billing only: private"), ("user_id", "not in the state: config")]
        t = VGroup(*[VGroup(T(k, 32, GOLD), T("→", 32, DIM), T(v, 32)) for k, v in rows])
        w = max(r[0].width for r in t)
        for r in t:
            r[1].next_to(r[0], RIGHT, buff=0.35 + w - r[0].width); r[2].next_to(r[1], RIGHT, buff=0.35)
        t.arrange(DOWN, aligned_edge=LEFT, buff=0.32).shift(DOWN * 0.3)
        self.go(s, 1, Indicate(head))
        self.go(s, 2, FadeIn(t[0], shift=RIGHT * 0.2))
        self.play(FadeIn(t[1], shift=RIGHT * 0.2), run_time=0.5)
        self.go(s, 3, FadeIn(t[2], shift=RIGHT * 0.2))
        self.go(s, 4, FadeIn(t[3], shift=RIGHT * 0.2))
        self.close(s)

        # 5 · A handoff
        s = "handoff"; self.title(5, "A handoff")
        ns, ls = self.team()
        self.go(s, 0, *[FadeIn(n) for n in ns.values()], *[GrowArrow(x) for x in ls.values()], rt=1.0)
        cmd = Tex(r"\texttt{Command(goto=billing, update=\{...\})}", font_size=34, color=GOLD).to_edge(UP, buff=1.0)
        self.go(s, 1, Write(cmd), rt=1.0)
        both = T("one return value: route and write", 28, DIM).next_to(cmd, DOWN, buff=0.2)
        self.play(FadeIn(both), run_time=0.5)
        self.go(s, 2, Indicate(ns["bill"], color=BLUE), ls["cb"].animate.set_color(GOLD), rt=1.0)
        self.play(Indicate(ns["gate"], color=GREEN), run_time=0.8)
        self.go(s, 3, ls["gp"].animate.set_color(GREEN), Indicate(ns["co"], color=BLUE), rt=1.0)
        sup = T("a supervisor: one extra model call, one place to audit", 30, GREEN).to_edge(DOWN, buff=0.5)
        self.go(s, 4, FadeIn(sup))
        self.close(s)

        # 6 · Make a guess
        s = "loop"; self.title(6, "Make a guess")
        co, bill = node("coordinator", BLUE, w=2.8), node("billing agent", BLUE, w=2.8)
        VGroup(co, bill).arrange(RIGHT, buff=3.0).shift(UP * 0.6)
        top = CurvedArrow(co.get_top() + RIGHT * 0.4, bill.get_top() + LEFT * 0.4, angle=-TAU / 6, color=INK)
        low = CurvedArrow(bill.get_bottom() + LEFT * 0.4, co.get_bottom() + RIGHT * 0.4, angle=-TAU / 6, color=INK)
        q = T("No gas bill. What happens?", 34).to_edge(DOWN, buff=0.9)
        self.go(s, 0, FadeIn(co), FadeIn(bill), FadeIn(q), rt=0.8)
        tk = T("ticket: find the gas bill", 26, GOLD).next_to(top, UP, buff=0.1)
        nt = T("note: no matching bill", 26, RED).next_to(low, DOWN, buff=0.1)
        self.go(s, 1, FadeOut(q), Create(top), FadeIn(tk), rt=0.8)
        self.play(Create(low), FadeIn(nt), run_time=0.8)
        again = T("Try again: find the gas bill", 26, RED).move_to(tk)
        self.go(s, 2, Transform(tk, again), Indicate(co, color=RED), rt=1.0)
        self.play(Indicate(bill, color=RED), run_time=0.8)
        pp = VGroup(T("ping-pong", 36, RED), T("the default limit of LangGraph: 10,007 steps", 30, DIM)).arrange(DOWN, buff=0.25).to_edge(DOWN, buff=0.6)
        self.go(s, 3, FadeIn(pp[0]), top.animate.set_color(RED), low.animate.set_color(RED))
        self.play(FadeIn(pp[1]), run_time=0.5)
        self.close(s)

        # 7 · Stacked limits
        s = "limits"; self.title(7, "Stacked limits")
        head = T("Stack your limits in code. A model does not stop itself.", 34, GOLD).to_edge(UP, buff=1.1)
        self.go(s, 0, Write(head), rt=1.0)
        lim = [("MAX\\_VISITS = 2", "two tickets per worker: stops ping-pong"), ("MAX\\_HOPS = 4", "four tickets in all"),
               ("MAX\\_MODEL\\_CALLS = 12", "a budget for one question"), ("BILLING\\_STEPS = 6", "steps for each billing ticket"),
               ("RECURSION\\_LIMIT = 40", "the backstop inside LangGraph")]
        t = VGroup(*[VGroup(Tex(r"\texttt{" + k + "}", font_size=30, color=GOLD), T("→", 30, DIM), T(v, 30)) for k, v in lim])
        w = max(r[0].width for r in t)
        for r in t:
            r[1].next_to(r[0], RIGHT, buff=0.35 + w - r[0].width); r[2].next_to(r[1], RIGHT, buff=0.35)
        t.arrange(DOWN, aligned_edge=LEFT, buff=0.28).shift(DOWN * 0.2)
        self.go(s, 1, FadeIn(t[0], shift=RIGHT * 0.2))
        seven = T("here: it stops after 7 model calls", 26, GREEN).next_to(t[0], UP, buff=0.15).align_to(t[0], LEFT)
        self.play(FadeIn(seven), run_time=0.5)
        self.go(s, 2, FadeOut(seven), LaggedStart(*[FadeIn(x, shift=RIGHT * 0.2) for x in t[1:4]], lag_ratio=0.6), rt=2.4)
        self.go(s, 3, FadeIn(t[4], shift=RIGHT * 0.2))
        sorry = T("Then: a plain sorry, plus what the workers found.", 30, GREEN).to_edge(DOWN, buff=0.4)
        self.go(s, 4, FadeIn(sorry))
        self.close(s)

        # 8 · The moral
        s = "moral"; self.title(8, "The moral")
        g = VGroup(T("Share a run: one state, every key with one owner.", 32, GREEN),
                   T("Hand off: a command that routes and writes.", 32, VIOLET),
                   T("Stop the ping-pong: stacked limits, in your code.", 32, GOLD),
                   T("Split for a reason: only billing can pay.", 32, BLUE)).arrange(DOWN, aligned_edge=LEFT, buff=0.4).shift(UP * 0.3)
        self.go(s, 0, FadeIn(g[0], shift=UP * 0.2))
        self.go(s, 1, FadeIn(g[1], shift=UP * 0.2))
        self.go(s, 2, FadeIn(g[2], shift=UP * 0.2))
        self.go(s, 3, FadeIn(g[3], shift=UP * 0.2))
        nx = T("Next: a paused run, and a process that stops", 28, DIM).to_edge(DOWN, buff=0.5)
        self.go(s, 4, FadeIn(nx))
        self.close(s)
