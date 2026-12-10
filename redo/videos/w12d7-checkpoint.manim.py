"""Manim version of "Checkpoint: measure, log failures, check the scope" (w12d7-checkpoint).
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


class CheckpointHonest(Scene):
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
        q = T("``Walk me through a production AI system that broke.''", 30, GOLD).to_edge(UP, buff=1.1)
        iv, yo = node("interviewer", BLUE, w=2.6), node("you", GREEN, w=1.6)
        VGroup(iv, yo).arrange(RIGHT, buff=1.4).shift(UP * 0.6)
        self.go(s, 0, FadeIn(q), FadeIn(iv), GrowArrow(link(iv, yo)), FadeIn(yo), rt=1.0)
        dm = VGroup(Tex(r"$\times$", font_size=32, color=RED), T("a demo instead", 30, RED)).arrange(RIGHT, buff=0.3).shift(DOWN * 0.8)
        cl = VGroup(Tex(r"$\times$", font_size=32, color=RED), T("``100%'', with no scorecard", 30, RED)).arrange(RIGHT, buff=0.3).next_to(dm, DOWN, buff=0.35)
        self.go(s, 1, FadeIn(dm))
        self.until(self.line(s, 1) + 2.0); self.play(FadeIn(cl), run_time=0.5)
        gs = T("What makes the answer land?", 32).to_edge(DOWN, buff=0.8)
        self.go(s, 2, FadeIn(gs, shift=UP * 0.2))
        self.close(s)

        # 2 · The month-end close
        s = "close"; self.title(2, "The month-end close")
        bk, rc, df = node("the books", VIOLET, w=2.4), node("reconcile", GREEN, w=2.4), node("what does not match", GOLD, w=3.6)
        VGroup(bk, rc, df).arrange(RIGHT, buff=0.8).shift(UP * 1.0)
        self.go(s, 0, FadeIn(bk))
        st = T("new entries: stopped", 26, DIM).next_to(bk, DOWN, buff=0.3)
        self.go(s, 1, FadeIn(st), GrowArrow(link(bk, rc)), FadeIn(rc), rt=0.9)
        self.go(s, 2, GrowArrow(link(rc, df)), FadeIn(df), rt=0.9)
        tb = table([("a close", "zero differences"), ("a checkpoint", "an honest list of gaps")], 30).shift(DOWN * 1.2)
        self.go(s, 3, FadeIn(tb[0], shift=RIGHT * 0.2))
        self.until(self.line(s, 3) + 3.4); self.play(FadeIn(tb[1], shift=RIGHT * 0.2), run_time=0.6)
        self.close(s)

        # 3 · Run it all
        s = "run"; self.title(3, "Run it all")
        cd, mt, rl, ev, rp = (node("clean data", VIOLET, w=2.0, size=26), node("money tests", GREEN, w=2.2, size=26), node("recall", BLUE, w=1.4, size=26),
                              node("evals, 3 trials", GOLD, w=2.5, size=26), node("the report", GOLD, w=1.9, size=26))
        ch = VGroup(cd, mt, rl, ev, rp).arrange(RIGHT, buff=0.75).shift(UP * 0.6)
        ar = VGroup(*[link(ch[i], ch[i + 1], buff=0.06) for i in range(4)])
        self.go(s, 0, FadeIn(cd))
        mp = T("must pass", 24, GREEN).next_to(mt, DOWN, buff=0.3)
        self.go(s, 1, GrowArrow(ar[0]), FadeIn(mt), FadeIn(mp), rt=0.8)
        self.go(s, 2, GrowArrow(ar[1]), FadeIn(rl), rt=0.6)
        self.play(GrowArrow(ar[2]), FadeIn(ev), run_time=0.6)
        sp = T("It stops at the first step that fails.", 30, RED).to_edge(DOWN, buff=0.9)
        self.go(s, 3, GrowArrow(ar[3]), FadeIn(rp), rt=0.7)
        self.until(self.line(s, 3) + 2.0); self.play(FadeIn(sp, shift=UP * 0.2), run_time=0.6)
        self.close(s)

        # 4 · The numbers you defend
        s = "numbers"; self.title(4, "The numbers you defend")
        hd = T("CHECKPOINT.md", 34, GOLD).to_edge(UP, buff=1.1)
        self.go(s, 0, FadeIn(hd))
        nb = table([("strict score", "75%"), ("loose score", "83%"), ("must-pass failures", "none"),
                    ("latency", "median and 95th percentile"), ("cost", "per run")], 30).shift(DOWN * 0.1)
        self.go(s, 1, FadeIn(nb[0]), FadeIn(nb[1]), rt=0.6)
        self.until(self.line(s, 1) + 2.4); self.play(FadeIn(nb[2]), run_time=0.5)
        hide = T("The slowest turns hide inside an average.", 28, VIOLET).to_edge(DOWN, buff=0.8)
        self.go(s, 2, FadeIn(nb[3]))
        self.until(self.line(s, 2) + 2.6); self.play(FadeIn(hide, shift=UP * 0.2), run_time=0.5)
        self.until(min(self.line(s, 3), SC[s]["end"] - 2.2)); self.play(FadeIn(nb[4]), run_time=0.5)
        self.close(s)

        # 5 · The failure log
        s = "log"; self.title(5, "The failure log")
        bad = T("``The helper was sometimes wrong.''", 32, RED).shift(UP * 1.6)
        self.go(s, 0, FadeIn(bad))
        no = T("Proves nothing. Use four parts.", 28, DIM).next_to(bad, DOWN, buff=0.35)
        self.go(s, 1, FadeIn(no), bad.animate.set_opacity(0.4), rt=0.6)
        fl = table([("symptom", "refused 1 late-fee question in 3"), ("cause", "a chunk the search never returned"),
                    ("fix", "the answer step"), ("guard", "the late-fee task, 3 trials")], 28).shift(DOWN * 1.0)
        self.go(s, 2, FadeIn(fl[0]))
        self.until(self.line(s, 2) + 3.4); self.play(FadeIn(fl[1]), run_time=0.5)
        self.go(s, 3, FadeIn(fl[2]))
        self.until(self.line(s, 3) + 2.2); self.play(FadeIn(fl[3]), run_time=0.5)
        self.close(s)

        # 6 · The evidence
        s = "evidence"; self.title(6, "The evidence")
        hd = T("Capture it while the details are fresh.", 32, GOLD).to_edge(UP, buff=1.1)
        self.go(s, 0, FadeIn(hd))
        rec, sc, nt = node("a 1-minute recording", GOLD, w=3.6, size=26), node("the scorecard", GREEN, w=2.7, size=26), node("AI session notes", VIOLET, w=3.0, size=26)
        rd = node("README, later", GREEN, w=2.8, size=28)
        VGroup(rec, sc, nt).arrange(RIGHT, buff=0.6).shift(UP * 0.4)
        rd.shift(DOWN * 1.6)
        self.go(s, 1, FadeIn(rec))
        self.go(s, 2, FadeIn(sc), rt=0.5)
        self.until(self.line(s, 2) + 2.4); self.play(FadeIn(nt), run_time=0.5)
        self.go(s, 3, FadeIn(rd), *[GrowArrow(Arrow(x.get_bottom(), rd.get_top() + RIGHT * d, buff=0.1, stroke_width=4, color=INK, max_tip_length_to_length_ratio=0.12)) for x, d in ((rec, -0.7), (sc, 0), (nt, 0.7))], rt=0.9)
        so = T("A screenshot outlives a broken demo.", 26, DIM).next_to(rd, DOWN, buff=0.4)
        self.until(self.line(s, 3) + 2.4); self.play(FadeIn(so), run_time=0.5)
        self.close(s)

        # 7 · Check the scope
        s = "scope"; self.title(7, "Check the scope")
        hd = T("Each target from SCOPE.md: the number now, and next.", 30).to_edge(UP, buff=1.1)
        self.go(s, 0, FadeIn(hd))
        r1 = self.rows([("ok", "payment safety: 5 of 5 must-pass tasks. Met.")], 30).shift(UP * 0.4)
        self.go(s, 1, FadeIn(r1))
        r2 = self.rows([("bad", "policy: 1 of 4, against a target of 90%")], 30).next_to(r1, DOWN, buff=0.4, aligned_edge=LEFT)
        kc = T("every gap has a known cause", 26, GREEN).next_to(r2, DOWN, buff=0.3, aligned_edge=LEFT).shift(RIGHT * 0.6)
        self.go(s, 2, FadeIn(r2))
        self.until(self.line(s, 2) + 3.6); self.play(FadeIn(kc), run_time=0.5)
        nx = T("Next: at most three fixes, each with its number.", 30, GOLD).to_edge(DOWN, buff=0.8)
        self.go(s, 3, FadeIn(nx, shift=UP * 0.2))
        self.close(s)

        # 8 · The moral
        s = "moral"; self.title(8, "The moral")
        q = T("What makes the answer land?", 34).to_edge(UP, buff=1.1)
        self.go(s, 0, FadeIn(q))
        n1 = VGroup(Tex(r"$\times$", font_size=32, color=RED), T("a demo", 30, INK)).arrange(RIGHT, buff=0.3)
        n2 = VGroup(Tex(r"$\times$", font_size=32, color=RED), T("a claim of 100%", 30, INK)).arrange(RIGHT, buff=0.3)
        VGroup(n1, n2).arrange(RIGHT, buff=1.2).shift(UP * 0.7)
        self.go(s, 1, FadeIn(n1), FadeIn(n2), rt=0.6)
        y1 = VGroup(Tex(r"$\checkmark$", font_size=32, color=GREEN), T("one failure, in four parts", 30, GREEN)).arrange(RIGHT, buff=0.3)
        y2 = VGroup(Tex(r"$\checkmark$", font_size=32, color=GREEN), T("one number, before and after a fix", 30, GREEN)).arrange(RIGHT, buff=0.3)
        VGroup(y1, y2).arrange(DOWN, buff=0.35, aligned_edge=LEFT).shift(DOWN * 0.6)
        self.go(s, 2, FadeIn(y1), rt=0.5)
        self.until(self.line(s, 2) + 1.8); self.play(FadeIn(y2), run_time=0.5)
        mo = T("Measure first. An honest gap beats a claim.", 32, GOLD).to_edge(DOWN, buff=0.8)
        self.go(s, 3, FadeIn(mo, shift=UP * 0.2))
        self.close(s)
