"""3Blue1Brown-style twin of "What the capstone has to prove, and why small" (w12d1-prove), Manim CE with LaTeX.
Each scene waits for its narration lines by their start times in the timeline, and is padded to its exact length.
render: TIMELINE=.../w12d1-prove.timeline.json manim -r 2560,1440 --fps 30 w12d1-prove.manim.py ProveSmall"""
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


class ProveSmall(Scene):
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


    def bars(self, data, H=2.6, w=0.7, gap=0.45, color=BLUE):
        """Bars for (label, share) pairs, each with its percent above and its label below."""
        g = VGroup()
        for i, (lab, p) in enumerate(data):
            r = Rectangle(width=w, height=max(0.05, p * H), stroke_color=color, stroke_width=3, fill_color=color, fill_opacity=0.25)
            r.move_to(RIGHT * i * (w + gap), aligned_edge=DOWN)
            g.add(VGroup(r, T(f"{round(p * 100)}%", 24).next_to(r, UP, buff=0.12), T(lab, 22, DIM).next_to(r, DOWN, buff=0.12)))
        return g

    def construct(self):
        # 1 · The question
        s = "ask"; self.title(1, "The question")
        boss = node("hiring manager", GOLD, w=3.0).shift(LEFT * 3.5 + UP * 0.6)
        readme = node("your README", VIOLET, w=2.6).shift(RIGHT * 0.6 + UP * 0.6)
        a = link(readme, boss)
        clock = T("five minutes", 30, RED).next_to(readme, RIGHT, buff=0.8)
        self.go(s, 0, FadeIn(boss), FadeIn(readme), GrowArrow(a), FadeIn(clock), rt=1.0)
        q = T("``What did you measure?''", 32, GOLD).next_to(VGroup(boss, readme), DOWN, buff=1.0)
        self.go(s, 1, Write(q), rt=0.9)
        g = T("Make a guess.", 30, GREEN).to_edge(DOWN, buff=0.7)
        self.go(s, 2, FadeIn(g, shift=UP * 0.2))
        self.close(s)

        # 2 · A thin wrapper
        s = "wrapper"; self.title(2, "A thin wrapper")
        user, app, llm = node("user", GOLD, w=1.6), node("chat app", BLUE, w=2.2), node("one model call", RED, w=2.8)
        VGroup(user, app, llm).arrange(RIGHT, buff=1.1).shift(UP * 1.3)
        pdf = node("a PDF", VIOLET, w=1.6).next_to(app, DOWN, buff=1.0)
        a1, a2, a3 = link(user, app, both=True), link(app, llm, both=True), link(pdf, app)
        self.go(s, 0, FadeIn(user), FadeIn(app), FadeIn(pdf), GrowArrow(a1), GrowArrow(a3), rt=1.0)
        tw = T("thin wrapper: one call, nothing around it", 30, RED).next_to(pdf, DOWN, buff=0.6)
        self.go(s, 1, FadeIn(llm), GrowArrow(a2), FadeIn(tw), rt=0.9)
        miss = self.rows([("bad", "no eval numbers"), ("bad", "no cost"), ("bad", "no latency"), ("bad", "no failure story")], 26)
        miss.to_edge(RIGHT, buff=1.0).shift(DOWN * 1.6)
        self.go(s, 2, LaggedStart(*[FadeIn(r, shift=LEFT * 0.2) for r in miss], lag_ratio=0.35), rt=2.0)
        lucky = T("A good system, or a lucky demo?", 30, GOLD).to_edge(DOWN, buff=0.4).to_edge(LEFT, buff=0.8)
        self.go(s, 3, FadeIn(lucky))
        self.close(s)

        # 3 · What they look for
        s = "readme"; self.title(3, "What they look for")
        op = T("opinion from people who hire, with no hiring data", 26, DIM).to_edge(UP, buff=1.1)
        rd = node("README", VIOLET, w=2.2).shift(DOWN * 0.2)
        self.go(s, 0, FadeIn(op), FadeIn(rd), rt=0.8)
        ev = node("eval numbers", GREEN, w=2.6).shift(LEFT * 4 + UP * 1.0)
        lat = node("cost and p95", BLUE, w=2.6).shift(RIGHT * 4 + UP * 1.0)
        fail = node("a failure, fixed", GOLD, w=3.0).shift(DOWN * 2.3)
        e1 = T("metric, baseline, result", 24, GREEN).next_to(ev, DOWN, buff=0.2)
        self.go(s, 1, FadeIn(ev), GrowArrow(link(ev, rd)), FadeIn(e1), rt=0.8)
        self.go(s, 2, FadeIn(lat), GrowArrow(link(lat, rd)), rt=0.8)
        self.go(s, 3, FadeIn(fail), GrowArrow(Arrow(fail.get_top(), rd.get_bottom(), buff=0.1, stroke_width=4, color=INK)), rt=0.8)
        self.close(s)

        # 4 · Build more?
        s = "big"; self.title(4, "Build more?")
        plan = T("build more: 5 agents, a cluster, voice", 30, GOLD).to_edge(UP, buff=1.1)
        self.go(s, 0, FadeIn(plan))
        data = [("1", .95), ("3", .86), ("5", .77), ("8", .66), ("12", .54)]
        b = self.bars(data).move_to(DOWN * 0.8)
        cap = T("steps in a row", 22, DIM).next_to(b, DOWN, buff=0.15)
        q = T("95% a step. Twelve steps in a row: ?", 28).next_to(plan, DOWN, buff=0.45)
        self.go(s, 1, FadeIn(q), FadeIn(cap), *[FadeIn(x[2]) for x in b], rt=0.8)
        self.go(s, 2, *[GrowFromEdge(x[0], DOWN) for x in b[:2]], *[FadeIn(x[1]) for x in b[:2]], rt=0.8)
        self.go(s, 3, *[GrowFromEdge(x[0], DOWN) for x in b[2:]], *[FadeIn(x[1]) for x in b[2:]], b[4][0].animate.set_color(RED), rt=1.0)
        moral = T("Every step: one more place to fail.", 30, RED).to_edge(DOWN, buff=0.4)
        self.go(s, 4, FadeIn(moral, shift=UP * 0.2))
        self.close(s)

        # 5 · The first release
        s = "release"; self.title(5, "The first release")
        hd = T("Release one of a payments feature", 32, GOLD).to_edge(UP, buff=1.1)
        self.go(s, 0, FadeIn(hd))
        mp = table([("read-only screens: ship first", "policy answers, bill lookups"), ("the money button: later, behind a flag", "the one payment")], 28).shift(UP * 0.3)
        self.go(s, 1, FadeIn(mp[0][0], shift=RIGHT * 0.2), rt=0.6)
        self.play(FadeIn(mp[0][1]), FadeIn(mp[0][2], shift=RIGHT * 0.2), run_time=0.6)
        self.go(s, 2, FadeIn(mp[1][0], shift=RIGHT * 0.2), rt=0.6)
        self.play(FadeIn(mp[1][1]), FadeIn(mp[1][2], shift=RIGHT * 0.2), run_time=0.6)
        no = self.rows([("bad", "refunds"), ("bad", "disputes")], 26).next_to(mp, DOWN, buff=0.6)
        self.go(s, 3, FadeIn(no))
        brk = T("The break: a reviewer reads the README.", 28, RED).to_edge(DOWN, buff=0.5)
        self.go(s, 4, FadeIn(brk, shift=UP * 0.2))
        self.close(s)

        # 6 · Name it: the scope
        s = "limits"; self.title(6, "Name it: the scope")
        hd = T("the scope: a written size", 32, GOLD).to_edge(UP, buff=1.1)
        self.go(s, 0, FadeIn(hd))
        helper = node("Bill-pay helper", BLUE, w=3.0).shift(LEFT * 2.8 + UP * 0.3)
        jobs = VGroup(*[node(t, c, w=3.6, size=26) for t, c in [("answer from the docs", GREEN), ("look up bills", GREEN), ("prepare one payment", RED)]]).arrange(DOWN, buff=0.35).shift(RIGHT * 2.6 + UP * 0.3)
        ar = VGroup(*[Arrow(helper.get_right(), j.get_left(), buff=0.12, stroke_width=4, color=INK) for j in jobs])
        self.go(s, 1, FadeIn(helper), FadeIn(jobs[0]), FadeIn(jobs[1]), GrowArrow(ar[0]), GrowArrow(ar[1]), rt=0.9)
        w1 = T("1 write action: after the user says yes", 26, RED).next_to(jobs, DOWN, buff=0.4)
        self.go(s, 2, FadeIn(jobs[2]), GrowArrow(ar[2]), FadeIn(w1), rt=0.8)
        imp = T("each part: imported in place", 26, GREEN).to_edge(DOWN, buff=0.5)
        self.go(s, 3, FadeIn(imp))
        self.close(s)

        # 7 · Is bigger ever right?
        s = "guard"; self.title(7, "Is bigger ever right?")
        hd = T("Bigger? Yes, later.", 34, GOLD).to_edge(UP, buff=1.1)
        self.go(s, 0, FadeIn(hd))
        r = self.rows([("dot", "a 4th job waits until the first three have numbers"),
                       ("dot", "a 2nd write action (a refund): its own limits, approval, evals"),
                       ("ok", "add it when every safety case passes"),
                       ("bad", "until then: out of scope, with the reason")], 28).shift(DOWN * 0.2)
        self.go(s, 1, FadeIn(r[0], shift=RIGHT * 0.2))
        self.go(s, 2, FadeIn(r[1], shift=RIGHT * 0.2))
        self.go(s, 3, FadeIn(r[2], shift=RIGHT * 0.2), rt=0.6)
        self.play(FadeIn(r[3], shift=RIGHT * 0.2), run_time=0.6)
        self.close(s)

        # 8 · The moral
        s = "moral"; self.title(8, "The moral")
        m = self.rows([("ok", "eval numbers, cost, latency"), ("ok", "a failure that you fixed")], 30).shift(UP * 1.2)
        self.go(s, 0, LaggedStart(*[FadeIn(x, shift=RIGHT * 0.2) for x in m], lag_ratio=0.4), rt=1.2)
        t2 = T("A small scope buys the time to measure them.", 30, GOLD).next_to(m, DOWN, buff=0.6)
        self.go(s, 1, FadeIn(t2))
        t3 = T("3 jobs, 1 write action, the rest: out of scope", 30, VIOLET).next_to(t2, DOWN, buff=0.5)
        self.go(s, 2, FadeIn(t3))
        nx = T("Next: one canvas, metrics that can fail.", 28, DIM).to_edge(DOWN, buff=0.5)
        self.go(s, 3, FadeIn(nx))
        self.close(s)
