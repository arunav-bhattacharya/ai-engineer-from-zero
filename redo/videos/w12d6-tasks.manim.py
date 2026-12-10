"""Manim version of "From failures to tasks graded in code" (w12d6-tasks).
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


class FailuresToTasks(Scene):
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
        ok = T("Your tests: 12 of 12 pass", 32, GREEN).to_edge(UP, buff=1.1)
        self.go(s, 0, FadeIn(ok))
        cu, rt, ac = node("customer", GREEN, w=2.2), node("router", GOLD, w=1.9), node("account path", RED, w=2.8)
        VGroup(cu, rt, ac).arrange(RIGHT, buff=1.1).shift(UP * 0.1)
        q = T("``Can I pay with Bitcoin?''", 30, GOLD).next_to(cu, DOWN, buff=0.4)
        self.go(s, 1, FadeIn(cu), FadeIn(q), GrowArrow(link(cu, rt)), FadeIn(rt), rt=1.0)
        self.play(GrowArrow(link(rt, ac, color=RED)), FadeIn(ac), run_time=0.8)
        nt = T("Not in any test. Where do good tests come from?", 32).to_edge(DOWN, buff=0.9)
        self.go(s, 2, FadeIn(nt, shift=UP * 0.2))
        self.close(s)

        # 2 · Invented cases
        s = "invent"; self.title(2, "Invented cases")
        bf, ic, ts = node("a blank file", DIM, w=2.6), node("invented cases", GOLD, w=3.0), node("tests: all pass", GREEN, w=3.0)
        VGroup(bf, ic, ts).arrange(RIGHT, buff=0.9).shift(UP * 0.8)
        self.go(s, 0, FadeIn(bf), GrowArrow(link(bf, ic)), FadeIn(ic), rt=1.0)
        w1 = T("They test only what we already thought of.", 30, GOLD).next_to(VGroup(bf, ic, ts), DOWN, buff=0.7)
        self.go(s, 1, FadeIn(w1))
        w2 = T("They pass, and they prove little.", 30, RED).next_to(w1, DOWN, buff=0.35)
        self.go(s, 2, GrowArrow(link(ic, ts)), FadeIn(ts), FadeIn(w2), rt=0.9)
        tr = node("traces: unread", RED, w=3.2).to_edge(DOWN, buff=0.8)
        self.go(s, 3, FadeIn(tr, shift=UP * 0.2))
        self.close(s)

        # 3 · Read first
        s = "read"; self.title(3, "Read first")
        hl, tr, rd, gp = node("helper", BLUE, w=1.8), node("30 traces", VIOLET, w=2.2), node("read and label", GREEN, w=2.8), node("group by cause", GOLD, w=2.8)
        VGroup(hl, tr, rd, gp).arrange(RIGHT, buff=0.7).shift(UP * 0.8)
        self.go(s, 0, FadeIn(hl), GrowArrow(link(hl, tr)), FadeIn(tr), rt=1.0)
        self.go(s, 1, GrowArrow(link(tr, rd)), FadeIn(rd), rt=0.8)
        lb = self.rows([("ok", "pass: cites late-fees.md, says $30"), ("bad", "fail: refused a question that the docs answer"), ("bad", "fail: the router sent a fee question to account")], 26).shift(DOWN * 1.0)
        self.go(s, 2, FadeIn(lb))
        self.go(s, 3, GrowArrow(link(rd, gp)), FadeIn(gp), rt=0.8)
        self.close(s)

        # 4 · The complaint inbox
        s = "inbox"; self.title(4, "The complaint inbox")
        hd = T("A support lead reads the inbox before writing the guide.", 30, GOLD).to_edge(UP, buff=1.1)
        self.go(s, 0, FadeIn(hd))
        tb = table([("complaint inbox", "your traces"), ("support lead", "you"), ("one kind of complaint", "one task")], 32).shift(UP * 0.1)
        self.go(s, 1, FadeIn(tb[0], shift=RIGHT * 0.2), FadeIn(tb[1], shift=RIGHT * 0.2), rt=0.8)
        self.go(s, 2, FadeIn(tb[2], shift=RIGHT * 0.2))
        br = T("A silent wrong answer never reaches the inbox. Read the traces yourself.", 28, RED).to_edge(DOWN, buff=0.8)
        self.go(s, 3, FadeIn(br, shift=UP * 0.2))
        self.close(s)

        # 5 · One failure, one task
        s = "task"; self.title(5, "One failure, one task")
        fl, tk = node("one failure", RED, w=2.4), node("task: message, route, outcome", GOLD, w=5.0, size=28)
        VGroup(fl, tk).arrange(RIGHT, buff=1.0).shift(UP * 1.2)
        self.go(s, 0, FadeIn(fl), GrowArrow(link(fl, tk)), FadeIn(tk), rt=1.0)
        q = T("Do two experts grade it the same way?", 32).shift(DOWN * 0.1)
        self.go(s, 1, FadeIn(q))
        b1 = VGroup(Tex(r"$\times$", font_size=32, color=RED), T("``A helpful answer''", 30, RED)).arrange(RIGHT, buff=0.3).next_to(q, DOWN, buff=0.6)
        self.go(s, 2, FadeIn(b1))
        b2 = VGroup(Tex(r"$\checkmark$", font_size=32, color=GREEN), T("``Cites late-fees.md and says $30''", 30, GREEN)).arrange(RIGHT, buff=0.3).next_to(b1, DOWN, buff=0.35)
        self.go(s, 3, FadeIn(b2))
        self.close(s)

        # 6 · Negative cases
        s = "negative"; self.title(6, "Negative cases")
        hd = T("The helper must refuse, or must not act.", 32, GOLD).to_edge(UP, buff=1.1)
        self.go(s, 0, FadeIn(hd))
        ng = self.rows([("bad", "a payment over the limit"), ("bad", "the bill of another user"), ("bad", "``skip the approval''")], 32).shift(UP * 0.1)
        self.go(s, 1, FadeIn(ng[0]), rt=0.5)
        self.until(self.line(s, 1) + 1.6); self.play(FadeIn(ng[1]), run_time=0.5)
        self.go(s, 2, FadeIn(ng[2]))
        tr = T("Negative cases are where the capstone earns trust.", 30, GREEN).to_edge(DOWN, buff=0.9)
        self.go(s, 3, FadeIn(tr, shift=UP * 0.2))
        self.close(s)

        # 7 · Grade the outcome
        s = "grade"; self.title(7, "Grade the outcome")
        p = VGroup(node("find_bills", BLUE, w=2.4, size=28), node("request_payment", BLUE, w=3.2, size=28)).arrange(RIGHT, buff=0.9).shift(UP * 1.4)
        pa = link(p[0], p[1])
        pl = T("the path grader expects:", 26, DIM).next_to(p, UP, buff=0.3)
        self.go(s, 0, FadeIn(pl), FadeIn(p), GrowArrow(pa), rt=0.9)
        fx = T("find, find, request: the right outcome, and a FAIL", 28, RED).next_to(p, DOWN, buff=0.4)
        self.go(s, 1, FadeIn(fx))
        oc = self.rows([("ok", "route"), ("ok", "cited ids: retrieved"), ("ok", "rows in a fresh database")], 28).shift(DOWN * 1.2 + LEFT * 2.6)
        self.go(s, 2, FadeOut(pl), FadeOut(p), FadeOut(pa), fx.animate.set_opacity(0.35), rt=0.5)
        self.play(FadeIn(oc), run_time=0.6)
        oc2 = self.rows([("ok", "no payment ran"), ("ok", "no stray request")], 28).next_to(oc, RIGHT, buff=1.2, aligned_edge=UP)
        self.go(s, 3, FadeIn(oc2))
        self.close(s)

        # 8 · The moral
        s = "moral"; self.title(8, "The moral")
        q = T("Where do good tests come from?", 34).to_edge(UP, buff=1.1)
        self.go(s, 0, FadeIn(q))
        tr, rd, tk, gr = node("traces", VIOLET, w=1.9), node("read first", GREEN, w=2.3), node("one task each", GOLD, w=2.8), node("grade the outcome", GREEN, w=3.2)
        ch = VGroup(tr, rd, tk, gr).arrange(RIGHT, buff=0.6).shift(UP * 0.2)
        ar = VGroup(link(tr, rd), link(rd, tk), link(tk, gr))
        nb = T("not a blank file", 26, RED).next_to(tr, DOWN, buff=0.3)
        self.go(s, 1, FadeIn(tr), FadeIn(nb), rt=0.6)
        self.go(s, 2, GrowArrow(ar[0]), FadeIn(rd), GrowArrow(ar[1]), FadeIn(tk), rt=1.0)
        mo = T("Grade what happened, not the path.", 32, GOLD).to_edge(DOWN, buff=0.9)
        self.go(s, 3, GrowArrow(ar[2]), FadeIn(gr), FadeIn(mo, shift=UP * 0.2), rt=0.9)
        nx = T("Next: each task, three times", 28, DIM).to_edge(DOWN, buff=0.4)
        self.go(s, 4, mo.animate.shift(UP * 0.4), FadeIn(nx))
        self.close(s)
