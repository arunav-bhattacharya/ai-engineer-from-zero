"""Manim version of "Prompt experiments: tune on one set, choose on another, judge on a sealed one" (w10d13-sealed).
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


def short(a, b, color=INK):
    """A short arrow between two boxes in a row, with a tip big enough to see."""
    return Arrow(a.get_right(), b.get_left(), buff=0.08, stroke_width=4, color=color, max_tip_length_to_length_ratio=0.4, max_stroke_width_to_length_ratio=12)


def mark(kind, text, size=30, color=None):
    m = Tex({"ok": r"$\checkmark$", "bad": r"$\times$"}.get(kind, r"$\cdot$"), font_size=size + 2, color={"ok": GREEN, "bad": RED}.get(kind, DIM))
    return VGroup(m, T(text, size, color or INK)).arrange(RIGHT, buff=0.3)


def splits(final="final: sealed"):
    """The three splits, as on the lesson stage: the prompt on top, tuning and selection below it, the sealed final set at the bottom."""
    n = {"pr": node("prompt", VIOLET, w=2.0, size=26), "tu": node("tuning: 20", GOLD, w=2.4, size=26),
         "se": node("selection: 20", BLUE, w=2.8, size=26), "fi": node(final, GREEN, w=3.3, size=26)}
    n["pr"].move_to(UP * 1.5); n["tu"].move_to(LEFT * 3.6 + DOWN * 0.1); n["se"].move_to(RIGHT * 3.6 + DOWN * 0.1); n["fi"].move_to(DOWN * 1.7)
    a = {"tp": link(n["tu"], n["pr"], both=True), "ps": link(n["pr"], n["se"]),
         "sf": DashedLine(n["se"].get_left() + DOWN * 0.1, n["fi"].get_top() + RIGHT * 0.8, color=DIM, stroke_width=3)}
    return n, a


class SealedTest(Scene):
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

    def at(self, sid, k, dt, *anims, rt=0.6):
        self.until(self.line(sid, k) + dt)
        self.play(*anims, run_time=rt)

    def close(self, sid):
        self.until(SC[sid]["end"] - 0.55)
        if self.mobjects:
            self.play(*[FadeOut(m) for m in self.mobjects], run_time=0.45)
        self.until(SC[sid]["end"])

    def title(self, n, text):
        self.add(T(f"<b>{n}</b>    {text}", 28, DIM).to_corner(UL, buff=0.45))

    def show(self, n, a):
        return [FadeIn(m) for m in n.values()] + [GrowArrow(m) for m in a.values()]

    def construct(self):
        # 1 · The question
        s = "ask"; self.title(1, "The question")
        en, pr, qu = node("a teammate", VIOLET, w=2.2, size=26), node("triage prompt", GOLD, w=2.7, size=26), node("queues", BLUE, w=1.8, size=26)
        VGroup(en, pr, qu).arrange(RIGHT, buff=1.3).shift(UP * 0.8)
        self.go(s, 0, FadeIn(en), FadeIn(pr), FadeIn(qu), GrowArrow(link(en, pr)), GrowArrow(link(pr, qu)), rt=1.0)
        ln = VGroup(*[T("+ one more line", 24, GOLD) for _ in range(3)]).arrange(DOWN, buff=0.12).next_to(pr, DOWN, buff=0.3)
        self.go(s, 1, FadeIn(ln[0]), rt=0.4)
        self.at(s, 1, 1.2, FadeIn(ln[1]), rt=0.4)
        self.at(s, 1, 2.4, FadeIn(ln[2]), rt=0.4)
        sc = VGroup(T("new prompt: 20 of 20", 30, GREEN), T("old prompt: 13 of 20", 30, DIM)).arrange(RIGHT, buff=1.4).shift(DOWN * 1.6)
        self.at(s, 2, 1.2, FadeIn(sc[0]))
        self.at(s, 2, 3.6, FadeIn(sc[1]))
        q = T("What do you know about the new prompt?", 32, GOLD).to_edge(DOWN, buff=0.5)
        self.go(s, 3, FadeIn(q, shift=UP * 0.2))
        self.close(s)

        # 2 · It learned the cases
        s = "trap"; self.title(2, "It learned the cases")
        hd = T("Monday morning: the queues look no better", 32).to_edge(UP, buff=1.1)
        self.go(s, 0, FadeIn(hd))
        ph = VGroup(*[T(f"``exact phrase {i}''", 26, RED) for i in (1, 2, 3)]).arrange(DOWN, buff=0.15).shift(UP * 0.6)
        nb = T("those phrases never come back", 28, DIM).next_to(ph, DOWN, buff=0.35)
        self.go(s, 1, FadeIn(ph), rt=0.6)
        self.at(s, 1, 2.6, FadeIn(nb))
        lj = T("It learned the 20 messages, not the job.", 32, GOLD).next_to(nb, DOWN, buff=0.5)
        self.go(s, 2, FadeIn(lj))
        vs = VGroup(T("v3 on its own cases: 20/20", 28, GREEN), T("v3 on new cases: 13/20", 28, RED)).arrange(RIGHT, buff=1.2).to_edge(DOWN, buff=0.6)
        self.at(s, 3, 0.6, FadeIn(vs[0]))
        self.at(s, 3, 2.4, FadeIn(vs[1]))
        self.close(s)

        # 3 · A cooking contest
        s = "kitchen"; self.title(3, "A cooking contest")
        hd = T("A cooking contest with a practice kitchen", 32).to_edge(UP, buff=1.1)
        self.go(s, 0, FadeIn(hd))
        tb = table([("practice: taste often", "the tuning set"), ("heats: scores, no comments", "the selection set"),
                    ("a fresh judge, once", "the sealed final set"), ("the head chef signs", "the approval")], 30).shift(UP * 0.1)
        self.at(s, 1, 0.2, FadeIn(tb[0], shift=RIGHT * 0.2))
        self.at(s, 1, 3.0, FadeIn(tb[1], shift=RIGHT * 0.2))
        self.go(s, 2, FadeIn(tb[2], shift=RIGHT * 0.2))
        self.at(s, 2, 3.0, FadeIn(tb[3], shift=RIGHT * 0.2))
        br = mark("bad", "a prompt can memorise a test case word for word", 30, RED).to_edge(DOWN, buff=0.7)
        self.go(s, 4, FadeIn(br, shift=UP * 0.2))
        self.close(s)

        # 4 · Three splits, three jobs
        s = "splits"; self.title(4, "Three splits, three jobs")
        n, a = splits()
        hd = T("60 cases: three sets of 20, one job each", 32).to_edge(UP, buff=0.9)
        self.go(s, 0, FadeIn(hd), FadeIn(n["pr"]), FadeIn(n["tu"]), FadeIn(n["se"]), GrowArrow(a["tp"]), GrowArrow(a["ps"]), rt=1.0)
        t1 = T("read failures, edit, run again", 24, GOLD).next_to(n["tu"], DOWN, buff=0.25)
        self.go(s, 1, FadeIn(t1), Indicate(n["tu"], color=GOLD), rt=0.8)
        t2 = T("scores only, never messages", 24, BLUE).next_to(n["se"], DOWN, buff=0.25)
        self.go(s, 2, FadeIn(t2), Indicate(n["se"], color=BLUE), rt=0.8)
        self.go(s, 3, FadeIn(n["fi"]), Create(a["sf"]), rt=0.8)
        sb = T("a second opening: SealBroken", 26, RED).next_to(n["fi"], DOWN, buff=0.25)
        self.at(s, 3, 3.6, FadeIn(sb))
        self.close(s)

        # 5 · Round one
        s = "round"; self.title(5, "Round one")
        n, a = splits()
        hd = T("Current: v1, 13 of 20. Two candidates.", 32).to_edge(UP, buff=0.9)
        self.go(s, 0, FadeIn(hd), *[FadeIn(m) for m in n.values()], *[GrowArrow(a[k]) for k in ("tp", "ps")], Create(a["sf"]), rt=1.0)
        v3t = T("v3: 20/20", 26, GREEN).next_to(n["tu"], DOWN, buff=0.25)
        v3s = T("v3: 13/20, rejected", 26, RED).next_to(n["se"], DOWN, buff=0.25)
        self.at(s, 1, 0.8, FadeIn(v3t))
        self.at(s, 1, 3.0, FadeIn(v3s))
        v2t = T("v2: 19/20", 26, GREEN).next_to(v3t, DOWN, buff=0.15)
        v2s = T("v2: 19/20, +6: finalist", 26, GREEN).next_to(v3s, DOWN, buff=0.15)
        self.at(s, 2, 0.8, FadeIn(v2t))
        self.at(s, 2, 2.6, FadeIn(v2s))
        fo = T("opened once: v2 19 vs v1 13", 26, GREEN).next_to(n["fi"], DOWN, buff=0.25)
        self.at(s, 3, 1.2, FadeIn(fo), n["fi"][0].animate.set_fill(GREEN, opacity=0.35), rt=0.7)
        self.close(s)

        # 6 · Margin, rounds, budget
        s = "limits"; self.title(6, "Margin, rounds, budget")
        hd = T("Three limits: honest and cheap", 32).to_edge(UP, buff=1.1)
        self.go(s, 0, FadeIn(hd))
        lm = VGroup(node("margin: win by 2", GOLD, w=3.2, size=26), node("at most 3 rounds", BLUE, w=3.2, size=26), node("budget: $1.00", GREEN, w=2.8, size=26)).arrange(RIGHT, buff=0.6).shift(UP * 0.4)
        self.go(s, 1, FadeIn(lm[0]))
        nz = T("one flip in 20 is noise", 26, DIM).next_to(lm[0], DOWN, buff=0.3)
        self.at(s, 1, 2.0, FadeIn(nz))
        self.go(s, 2, FadeIn(lm[1]))
        self.at(s, 2, 1.6, FadeIn(lm[2]))
        dr = T("More rounds: selection tunes the prompt too", 30, RED).shift(DOWN * 1.4)
        self.at(s, 2, 3.4, FadeIn(dr))
        r1 = T("Round 1 costs $0.32", 30, GREEN).to_edge(DOWN, buff=0.6)
        self.at(s, 3, 2.4, FadeIn(r1))
        self.close(s)

        # 7 · No improvement is a result
        s = "none"; self.title(7, "No improvement is a result")
        hd = T("v4: a friendlier tone.    v5: no line about other.", 32).to_edge(UP, buff=1.1)
        self.go(s, 0, FadeIn(hd))
        rs = VGroup(mark("bad", "v4: 19 vs 19 (+0)", 30, GOLD), mark("bad", "v5: 16 vs 19 (-3)", 30, RED)).arrange(RIGHT, buff=1.4).shift(UP * 0.6)
        self.at(s, 1, 0.6, FadeIn(rs[0]))
        self.at(s, 1, 2.4, FadeIn(rs[1]))
        ni = T("Result: no improvement. v2 stays. The final set stays closed.", 30, GREEN).shift(DOWN * 0.6)
        self.go(s, 2, FadeIn(ni))
        wd = T("Write it down like a win: tone has no effect, the line about other stays", 28, VIOLET).to_edge(DOWN, buff=0.7)
        self.go(s, 3, FadeIn(wd, shift=UP * 0.2))
        self.close(s)

        # 8 · A person approves
        s = "approve"; self.title(8, "A person approves")
        fn, gt, lv = node("v2: the winner", GREEN, w=2.8, size=26), node("approval", GOLD, w=2.2, size=26), node("live: v1", BLUE, w=2.0, size=26)
        VGroup(fn, gt, lv).arrange(RIGHT, buff=1.3).shift(UP * 0.8)
        self.go(s, 0, FadeIn(fn), FadeIn(gt), FadeIn(lv), GrowArrow(link(fn, gt)), GrowArrow(link(gt, lv)), rt=0.9)
        aw = T("no approver: awaiting approval, v1 stays live", 28, GOLD).shift(DOWN * 0.6)
        self.go(s, 1, FadeIn(aw))
        ps = T("a person reads the scores, the changes and the cost", 28, INK).next_to(aw, DOWN, buff=0.35)
        lv2 = node("live: v2", GREEN, w=2.0, size=26).move_to(lv)
        self.go(s, 2, FadeIn(ps))
        self.at(s, 2, 2.6, Transform(lv, lv2), gt[0].animate.set_stroke(GREEN), rt=0.7)
        self.close(s)

        # 9 · The canary check
        s = "canary"; self.title(9, "The canary check")
        hd = T("After the release: 6 newer messages", 32).to_edge(UP, buff=1.1)
        self.go(s, 0, FadeIn(hd))
        rf = T("``please refund my late fee''", 32, GOLD).shift(UP * 1.0)
        self.go(s, 1, FadeIn(rf))
        sc = VGroup(T("v2: 1 of 6 right", 32, RED), T("v1: 4 of 6 right", 32, GREEN)).arrange(RIGHT, buff=1.6)
        self.at(s, 2, 0.3, FadeIn(sc[0]))
        self.at(s, 2, 2.2, FadeIn(sc[1]))
        rb = T("A drop of 3, more than the margin: roll back to v1", 30, RED).to_edge(DOWN, buff=0.8)
        self.go(s, 3, FadeIn(rb, shift=UP * 0.2))
        self.close(s)

        # 10 · Roll back, then fix
        s = "fix"; self.title(10, "Roll back, then fix")
        hd = T("The rollback: the safe first move, not the fix", 32).to_edge(UP, buff=0.9)
        n, a = splits()
        self.go(s, 0, FadeIn(hd))
        self.go(s, 1, *[FadeIn(m) for m in n.values()], *[GrowArrow(a[k]) for k in ("tp", "ps")], Create(a["sf"]), rt=0.9)
        cn = T("+ 6 canary cases", 26, GOLD).next_to(n["tu"], DOWN, buff=0.25)
        self.at(s, 1, 1.2, FadeIn(cn))
        rk = T("Risk rules: a holdout, a sign-off, a watch after release", 28, GREEN).to_edge(DOWN, buff=0.3)
        self.go(s, 2, FadeIn(rk, shift=UP * 0.2))
        self.close(s)

        # 11 · The moral
        s = "moral"; self.title(11, "The moral")
        q = T("20 of 20 on its own cases?", 34).to_edge(UP, buff=1.1)
        self.go(s, 0, FadeIn(q))
        lt = mark("bad", "very little: cases that shaped a prompt cannot judge it", 30, RED).shift(UP * 1.0)
        self.go(s, 1, FadeIn(lt))
        st = VGroup(*[node(x, c, w=w, size=24) for x, c, w in [("tune", GOLD, 1.5), ("choose", BLUE, 1.7), ("open once", GREEN, 2.2),
                                                               ("sign", VIOLET, 1.4), ("watch", RED, 1.6)]]).arrange(RIGHT, buff=0.85).shift(DOWN * 0.3)
        sa = [short(st[i], st[i + 1]) for i in range(4)]
        self.go(s, 2, FadeIn(st[0]), rt=0.4)
        for i in range(4):
            self.at(s, 2, 0.9 + 0.9 * i, GrowArrow(sa[i]), FadeIn(st[i + 1]), rt=0.4)
        mo = T("Keep the judge out of the practice kitchen.", 32, GOLD).to_edge(DOWN, buff=0.8)
        self.go(s, 3, FadeIn(mo, shift=UP * 0.2))
        self.close(s)
        self.until(TL["duration"] + 0.02)
