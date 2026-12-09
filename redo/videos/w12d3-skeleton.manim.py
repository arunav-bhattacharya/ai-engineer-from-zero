"""Manim version of "A walking skeleton, and a router that fails safe" (w12d3-skeleton).
Every animation starts at its line from the timeline in $TIMELINE (the estimate, or the voiced timeline)."""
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


class WalkingSkeleton(Scene):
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


    def chain(self, labels, colors, w=1.75):
        ns = VGroup(*[node(a, c, w=w, size=26) for a, c in zip(labels, colors)]).arrange(RIGHT, buff=0.95)
        ar = VGroup(*[link(ns[i], ns[i + 1]) for i in range(len(ns) - 1)])
        return ns, ar

    def construct(self):
        P5 = ["router", "RAG", "agent", "approval", "payments"]
        C5 = [GOLD, GREEN, BLUE, RED, VIOLET]

        # 1 · The question
        s = "ask"; self.title(1, "The question")
        hd = T("The night before the demo", 32, GOLD).to_edge(UP, buff=1.1)
        ns, ar = self.chain(P5, C5)
        ns.shift(UP * 0.2); ar = VGroup(*[link(ns[i], ns[i + 1]) for i in range(4)])
        self.go(s, 0, FadeIn(hd), LaggedStart(*[FadeIn(n) for n in ns], lag_ratio=0.2), rt=1.2)
        ok = VGroup(*[T("tests pass", 22, GREEN).next_to(n, DOWN, buff=0.25) for n in ns])
        q = T("How many fail together?", 32).to_edge(DOWN, buff=0.9)
        self.go(s, 1, LaggedStart(*[FadeIn(x) for x in ok], lag_ratio=0.15), FadeIn(q), rt=1.0)
        g = T("Make a guess.", 28, DIM).next_to(q, DOWN, buff=0.3)
        self.go(s, 2, FadeIn(g))
        self.close(s)

        # 2 · Built alone
        s = "alone"; self.title(2, "Built alone")
        ns, _ = self.chain(P5, C5)
        ns.shift(UP * 0.4)
        self.go(s, 0, LaggedStart(*[FadeIn(n, shift=DOWN * 0.1) for n in ns], lag_ratio=0.35), rt=1.8)
        ok = VGroup(*[T("own tests", 22, GREEN).next_to(n, DOWN, buff=0.25) for n in ns])
        self.go(s, 1, LaggedStart(*[FadeIn(x) for x in ok], lag_ratio=0.15), rt=0.9)
        ar = VGroup(*[link(ns[i], ns[i + 1]) for i in range(4)])
        fail = VGroup(*[T("fails", 22, RED).next_to(ns[k], DOWN, buff=0.25) for k in (1, 2, 3)])
        self.go(s, 2, LaggedStart(*[GrowArrow(a) for a in ar], lag_ratio=0.2), rt=0.9)
        self.play(*[FadeOut(ok[k]) for k in (1, 2, 3)], *[FadeIn(f) for f in fail], *[ns[k][0].animate.set_stroke(RED) for k in (1, 2, 3)], run_time=0.8)
        hid = T("Each error hides the next one.", 28, RED).to_edge(DOWN, buff=1.2)
        self.play(FadeIn(hid, shift=UP * 0.2), run_time=0.6)
        wq = T("Which part broke first?", 30).to_edge(DOWN, buff=0.5)
        self.go(s, 3, FadeIn(wq))
        self.close(s)

        # 3 · More tests per part?
        s = "joins"; self.title(3, "More tests per part?")
        hd = T("The obvious fix: more tests on each part", 30, GOLD).to_edge(UP, buff=1.1)
        ns, _ = self.chain(P5, C5)
        ns.shift(UP * 0.2)
        ok = VGroup(*[T("more tests", 22, GREEN).next_to(n, DOWN, buff=0.25) for n in ns])
        self.go(s, 0, FadeIn(hd), FadeIn(ns), LaggedStart(*[FadeIn(x) for x in ok], lag_ratio=0.15), rt=1.2)
        q = T("Does the first full run work now?", 30).to_edge(DOWN, buff=1.2)
        self.go(s, 1, FadeIn(q))
        ar = VGroup(*[link(ns[i], ns[i + 1], color=RED) for i in range(4)])
        jq = VGroup(*[T(t, 24, RED).move_to([ar[i].get_x(), ns.get_top()[1] + 0.45, 0]) for i, t in enumerate(["a label?", "a field?", "a path?"])])
        no = T("Still no. The errors live in the joins.", 30, RED).move_to(q)
        self.go(s, 2, FadeOut(q), FadeIn(no), LaggedStart(*[GrowArrow(a) for a in ar], lag_ratio=0.2), rt=1.0)
        self.play(LaggedStart(*[FadeIn(x, shift=DOWN * 0.1) for x in jq], lag_ratio=0.4), run_time=1.2)
        last = T("And the joins get their first test at the very end.", 28, GOLD).to_edge(DOWN, buff=0.5)
        self.go(s, 3, FadeIn(last, shift=UP * 0.2))
        self.close(s)

        # 4 · A fake back end
        s = "screen"; self.title(4, "A fake back end")
        hd = T("A new bill-payment screen on a fake back end", 30, GOLD).to_edge(UP, buff=1.1)
        self.go(s, 0, FadeIn(hd))
        mp = table([("every click goes into a log", "the trace"), ("the screens show fixed text", "the stubs"),
                    ("swap in one real service at a time", "one stub per lesson")], 28).shift(UP * 0.2)
        for k in range(3):
            self.go(s, k + 1, FadeIn(mp[k][0], shift=RIGHT * 0.2), rt=0.5)
            self.play(FadeIn(mp[k][1]), FadeIn(mp[k][2], shift=RIGHT * 0.2), run_time=0.6)
        brk = T("The break: the router is a model. It gets its own tests.", 28, RED).to_edge(DOWN, buff=0.6)
        self.go(s, 4, FadeIn(brk, shift=UP * 0.2))
        self.close(s)

        # 5 · One turn
        s = "slice"; self.title(5, "One turn")
        us, rt_, st, lg = node("user", GOLD, w=1.6), node("router", GOLD, w=1.7), node("policy stub", DIM, w=2.3), node("trace", GREEN, w=1.6)
        VGroup(us, rt_, st, lg).arrange(RIGHT, buff=0.85).shift(UP * 0.6)
        ask = T("``When does AutoPay run?''", 28, GOLD).next_to(us, UP, buff=0.5).align_to(us, LEFT)
        self.go(s, 0, FadeIn(us), FadeIn(ask), rt=0.8)
        lb = T("policy", 22, DIM)
        a1 = link(us, rt_); a2 = link(rt_, st); lb.next_to(a2, UP, buff=0.1)
        self.go(s, 1, GrowArrow(a1), FadeIn(rt_), GrowArrow(a2), FadeIn(lb), FadeIn(st), rt=1.0)
        an = T("``Policy answers arrive later.''", 26).next_to(st, DOWN, buff=0.5)
        line_ = T("route, message, answer, ms", 24, GREEN).next_to(lg, DOWN, buff=0.5)
        self.go(s, 2, FadeIn(an), GrowArrow(link(st, lg)), FadeIn(lg), rt=0.9)
        self.play(FadeIn(line_), run_time=0.5)
        rb = node("RAG bot", GREEN, w=2.3).move_to(st)
        one = T("Same turn. One part changed.", 30, VIOLET).to_edge(DOWN, buff=0.6)
        self.go(s, 3, ReplacementTransform(st, rb), FadeOut(an), rt=0.9)
        self.play(FadeIn(one, shift=UP * 0.2), run_time=0.6)
        self.close(s)

        # 6 · Name it: a walking skeleton
        s = "safe"; self.title(6, "Name it: a walking skeleton")
        nm = T("A walking skeleton: end to end, on the first day", 30, GOLD).to_edge(UP, buff=1.1)
        self.go(s, 0, FadeIn(nm))
        rp = T("``policy, or maybe account''", 28).shift(LEFT * 3.6 + UP * 0.6)
        mt = node("match the label", GOLD, w=3.0).shift(LEFT * 3.6 + DOWN * 0.6)
        self.go(s, 1, FadeIn(rp), FadeIn(mt), rt=0.8)
        dst = VGroup(node("policy", GREEN, w=2.4, size=26), node("account", BLUE, w=2.4, size=26), node("other: no action", GOLD, w=3.2, size=26)).arrange(DOWN, buff=0.4).shift(RIGHT * 2.8 + DOWN * 0.2)
        ars = [Arrow(mt.get_right(), d.get_left(), buff=0.12, stroke_width=4, color=DIM) for d in dst]
        self.play(*[FadeIn(d) for d in dst], *[GrowArrow(a) for a in ars], run_time=0.8)
        two = T("two labels match", 24, RED).next_to(mt, DOWN, buff=0.35)
        self.go(s, 2, FadeIn(two), ars[0].animate.set_color(RED), ars[1].animate.set_color(RED), rt=0.6)
        self.play(ars[2].animate.set_color(GREEN).set_stroke(width=6), dst[2][0].animate.set_fill(GOLD, 0.35), run_time=0.7)
        fs = T("A router that fails safe: a confused label never starts a payment.", 28, VIOLET).to_edge(DOWN, buff=0.5)
        self.go(s, 3, FadeIn(fs, shift=UP * 0.2))
        self.close(s)

        # 7 · What it does not prove
        s = "guard"; self.title(7, "What it does not prove")
        q = T("Does the skeleton prove that the helper works?", 30).to_edge(UP, buff=1.1)
        self.go(s, 0, FadeIn(q))
        r1 = self.rows([("ok", "the parts connect"), ("bad", "the quality: the stubs answer with fixed text")], 28).shift(UP * 0.5)
        self.go(s, 1, LaggedStart(*[FadeIn(x, shift=RIGHT * 0.2) for x in r1], lag_ratio=0.6), rt=1.6)
        r2 = self.rows([("bad", "``payment went through'' from a stub hides a missing check")], 28).next_to(r1, DOWN, buff=0.5).align_to(r1, LEFT)
        self.go(s, 2, FadeIn(r2, shift=RIGHT * 0.2))
        ev = T("Quality comes from evals, part by part.", 30, VIOLET).to_edge(DOWN, buff=0.6)
        self.go(s, 3, FadeIn(ev, shift=UP * 0.2))
        self.close(s)

        # 8 · The moral
        s = "moral"; self.title(8, "The moral")
        a1 = T("How many fail the night before? None. That night never comes.", 30).shift(UP * 1.5)
        self.go(s, 0, FadeIn(a1))
        a2 = T("Run it whole first. Then make it good.", 38, GOLD).next_to(a1, DOWN, buff=0.6)
        self.go(s, 1, FadeIn(a2, shift=UP * 0.2))
        a3 = T("thin slice, honest stubs, one trace line, a router that fails safe", 28, VIOLET).next_to(a2, DOWN, buff=0.6)
        self.go(s, 2, FadeIn(a3))
        nx = T("Next: the RAG bot replaces the policy stub.", 28, DIM).to_edge(DOWN, buff=0.5)
        self.go(s, 3, FadeIn(nx))
        self.close(s)
