"""Manim version of "Cite or refuse: the policy path and checks in code" (w12d4-cite).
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


class CiteOrRefuse(Scene):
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
        md, rp, cu = node("model", BLUE, w=1.8), node("reply", GOLD, w=1.8), node("customer", GREEN, w=2.2)
        VGroup(md, rp, cu).arrange(RIGHT, buff=1.2).shift(UP * 0.4)
        say = T("``The late fee is $30. [late-fees.md#9]''", 30, GOLD).to_edge(UP, buff=1.1)
        self.go(s, 0, FadeIn(md), GrowArrow(link(md, rp)), FadeIn(rp), GrowArrow(link(rp, cu)), FadeIn(cu), rt=1.2)
        self.play(FadeIn(say, shift=DOWN * 0.2), run_time=0.6)
        q = T("Is that answer safe to show?", 34).next_to(VGroup(md, rp, cu), DOWN, buff=1.0)
        self.go(s, 1, FadeIn(q, shift=UP * 0.2))
        g = T("Make a guess.", 28, DIM).next_to(q, DOWN, buff=0.3)
        self.go(s, 2, FadeIn(g))
        self.close(s)

        # 2 · A source looks like proof
        s = "trust"; self.title(2, "A source looks like proof")
        hd = T("A source in brackets looks like proof.", 32, GOLD).to_edge(UP, buff=1.1)
        self.go(s, 0, FadeIn(hd))
        md = node("model", BLUE, w=1.8).shift(LEFT * 4.6)
        ww = T("one word at a time", 24, DIM).next_to(md, DOWN, buff=0.3)
        self.go(s, 1, FadeIn(md), FadeIn(ww), rt=0.8)
        ok, bad = node("[late-fees.md#1]", GREEN, w=3.6, size=26), node("[late-fees.md#9]", RED, w=3.6, size=26)
        VGroup(ok, bad).arrange(DOWN, buff=1.0).shift(LEFT * 0.4)
        okl, badl = T("copied from the prompt", 24, GREEN).next_to(ok, RIGHT, buff=0.3), T("invented, looks right", 24, RED).next_to(bad, RIGHT, buff=0.3)
        a1 = Arrow(md.get_right(), ok.get_left(), buff=0.12, stroke_width=4, color=INK)
        a2 = Arrow(md.get_right(), bad.get_left(), buff=0.12, stroke_width=4, color=INK)
        self.go(s, 2, GrowArrow(a1), FadeIn(ok), FadeIn(okl), rt=0.9)
        self.go(s, 3, GrowArrow(a2), FadeIn(bad), FadeIn(badl), rt=0.9)
        self.close(s)

        # 3 · A strict schema?
        s = "schema"; self.title(3, "A strict schema?")
        hd = T("The obvious fix: a strict schema with a sources field", 30, GOLD).to_edge(UP, buff=1.1)
        sc = node("strict schema", GOLD, w=2.8).shift(LEFT * 3.6 + DOWN * 0.3)
        self.go(s, 0, FadeIn(hd), FadeIn(sc), rt=0.8)
        ci = node("citations: on", GREEN, w=2.8).shift(LEFT * 3.6 + UP * 1.2)
        rq = node("one request", BLUE, w=2.6).shift(LEFT * 0.2 + UP * 0.45)
        cl_ = node("Claude", VIOLET, w=2.0).shift(RIGHT * 3.4 + UP * 0.45)
        self.go(s, 1, FadeIn(ci), FadeIn(rq), GrowArrow(link(ci, rq)), GrowArrow(link(sc, rq)), rt=1.0)
        er = T("400 error", 30, RED).next_to(cl_, DOWN, buff=0.35)
        a3 = link(rq, cl_, color=RED)
        self.go(s, 2, GrowArrow(a3), FadeIn(cl_), rt=0.8)
        self.play(FadeIn(er, shift=UP * 0.1), run_time=0.5)
        sh = T("A schema checks the shape. It cannot know which chunks you retrieved.", 28, RED).to_edge(DOWN, buff=0.6)
        self.go(s, 3, sc[0].animate.set_stroke(RED), FadeIn(sh, shift=UP * 0.2), rt=0.8)
        self.close(s)

        # 4 · Accounts payable
        s = "invoice"; self.title(4, "Accounts payable")
        hd = T("Accounts payable: pay a bill only if its invoice number is real", 30, GOLD).to_edge(UP, buff=1.1)
        self.go(s, 0, FadeIn(hd))
        mp = table([("the bill", "the answer"), ("the invoice number", "the chunk id"), ("the invoice system", "the chunks that the search returned")], 28).shift(UP * 0.2)
        self.go(s, 1, FadeIn(mp[0][0], shift=RIGHT * 0.2), rt=0.5)
        self.play(FadeIn(mp[0][1]), FadeIn(mp[0][2], shift=RIGHT * 0.2), FadeIn(mp[1]), run_time=0.9)
        rj = T("A made-up number: rejected at once.", 28, RED).next_to(mp, DOWN, buff=0.5)
        self.go(s, 2, FadeIn(mp[2]), FadeIn(rj), rt=0.9)
        brk = T("The break: a real id proves retrieval, not support.", 28, VIOLET).to_edge(DOWN, buff=0.6)
        self.go(s, 3, FadeIn(brk, shift=UP * 0.2))
        self.close(s)

        # 5 · Gate two at work
        s = "gate"; self.title(5, "Gate two at work")
        got = node("retrieved: #0 to #3", GREEN, w=3.8, size=26).shift(LEFT * 3.2 + UP * 1.0)
        self.go(s, 0, FadeIn(got))
        rep = node("reply cites #9", RED, w=3.8, size=26).shift(LEFT * 3.2 + DOWN * 0.6)
        self.go(s, 1, FadeIn(rep))
        g2 = node("gate 2: compare", GOLD, w=3.2, size=26).shift(RIGHT * 1.6 + UP * 0.2)
        nl = T("#9 is not on the list", 26, RED).next_to(g2, DOWN, buff=0.35)
        self.go(s, 2, FadeIn(g2), GrowArrow(link(got, g2)), GrowArrow(link(rep, g2)), rt=0.9)
        self.play(FadeIn(nl), run_time=0.5)
        rf = T("``I do not know, based on the docs.''", 30, BLUE).to_edge(DOWN, buff=0.6)
        self.go(s, 3, g2[0].animate.set_stroke(RED), FadeIn(rf, shift=UP * 0.2), rt=0.8)
        self.close(s)

        # 6 · Name it: cite or refuse
        s = "name"; self.title(6, "Name it: cite or refuse")
        nm = T("Cite or refuse", 40, GOLD).to_edge(UP, buff=1.1)
        self.go(s, 0, FadeIn(nm))
        r1 = self.rows([("ok", "every answer names chunks that the search returned"), ("dot", "or the helper says that it does not know")], 28).shift(UP * 0.5)
        self.go(s, 1, LaggedStart(*[FadeIn(x, shift=RIGHT * 0.2) for x in r1], lag_ratio=0.6), rt=1.4)
        md, cd = node("model: writes ids", BLUE, w=3.2, size=26), node("code: checks ids", GREEN, w=3.2, size=26)
        VGroup(md, cd).arrange(RIGHT, buff=1.4).next_to(r1, DOWN, buff=0.7)
        self.go(s, 2, FadeIn(md), GrowArrow(link(md, cd)), FadeIn(cd), rt=0.9)
        an = T("Claude, OpenAI or your local model", 28, VIOLET).to_edge(DOWN, buff=0.6)
        self.go(s, 3, FadeIn(an, shift=UP * 0.2))
        self.close(s)

        # 7 · What the id does not prove
        s = "guard"; self.title(7, "What the id does not prove")
        q = T("Is a checked id the whole story?", 32).to_edge(UP, buff=1.1)
        self.go(s, 0, FadeIn(q))
        r = self.rows([("ok", "it proves retrieval"), ("bad", "it does not prove support: a judge in the evals checks that")], 28).shift(UP * 0.3)
        self.go(s, 1, LaggedStart(*[FadeIn(x, shift=RIGHT * 0.2) for x in r], lag_ratio=0.6), rt=1.4)
        f = T("A refusal on an easy question is a failure too. Count it, and fix it.", 28, GOLD).to_edge(DOWN, buff=0.7)
        self.go(s, 2, FadeIn(f, shift=UP * 0.2))
        self.close(s)

        # 8 · The moral
        s = "moral"; self.title(8, "The moral")
        a1 = T("Is the answer with chunk 9 safe to show? No.", 32).shift(UP * 1.5)
        self.go(s, 0, FadeIn(a1))
        a2 = T("A citation is a claim, not a proof.", 38, GOLD).next_to(a1, DOWN, buff=0.6)
        self.go(s, 1, FadeIn(a2, shift=UP * 0.2))
        a3 = T("The model writes the ids. Code checks them against what the search returned.", 28, VIOLET).next_to(a2, DOWN, buff=0.6)
        self.go(s, 2, FadeIn(a3))
        nx = T("Next: a small agent with read tools takes the account questions.", 28, DIM).to_edge(DOWN, buff=0.5)
        self.go(s, 3, FadeIn(nx))
        self.close(s)
