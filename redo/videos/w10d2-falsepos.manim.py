"""3Blue1Brown-style twin of "False positives, and what guardrails cannot do" (w10d2-falsepos), Manim CE with LaTeX.
Each scene waits for its narration lines by their start times in the timeline, and is padded to its exact length.
Facts: a 16-digit order number matches the rough card regex (a Luhn check fixes it); a 1% total can hide a rule that blocks
a third of all AutoPay questions; a filter that catches 95% of attacks fails in security (Simon Willison).
render: TIMELINE=.../w10d2-falsepos.timeline.json manim -r 2560,1440 --fps 30 w10d2-falsepos.manim.py FalsePositives"""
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
           ("“", "``"), ("”", "''"), ("’", "'"), ("→", r"$\rightarrow$"), ("×", r"$\times$"), ("·", r"$\cdot$"),
           ("≈", r"$\approx$"), ("…", r"\dots{}"), ("    ", r"\quad ")]


def tex(s):
    s = "".join(TEX_ESC.get(c, c) for c in s)
    for a, b in TEX_SUB:
        s = s.replace(a, b)
    return s


def T(s, size=36, color=INK):
    return Tex(tex(s), font_size=size, color=color)


def node(label, color, w=2.3, h=0.9, size=28):
    box = RoundedRectangle(corner_radius=0.18, width=w, height=h, stroke_color=color, stroke_width=3, fill_color=color, fill_opacity=0.12)
    return VGroup(box, T(label, size)).arrange(ORIGIN)


def link(a, b, color=DIM, buff=0.1, dashed=False):
    """An arrow between the nearest sides of two mobjects."""
    dx, dy = b.get_x() - a.get_x(), b.get_y() - a.get_y()
    if abs(dx) > abs(dy) * 1.2:
        A, B = (a.get_right(), b.get_left()) if dx > 0 else (a.get_left(), b.get_right())
    else:
        A, B = (a.get_bottom(), b.get_top()) if dy < 0 else (a.get_top(), b.get_bottom())
    ar = Arrow(A, B, buff=buff, stroke_width=3, color=color, max_tip_length_to_length_ratio=0.25, max_stroke_width_to_length_ratio=8)
    return DashedVMobject(ar, num_dashes=12) if dashed else ar


def rows(items, size=30, buff=0.28):
    """A left-aligned list of (text, colour) rows."""
    return VGroup(*[T(t, size, c) for t, c in items]).arrange(DOWN, buff=buff, aligned_edge=LEFT)


def bars(vals, labels, colors, unit=1.0, w=0.9, buff=0.7, size=26, tops=None):
    """Bars on a common floor, a label under each and an optional value on top."""
    g = VGroup(*[Rectangle(width=w, height=max(0.02, v * unit), stroke_width=0, fill_color=c, fill_opacity=0.85) for v, c in zip(vals, colors)])
    g.arrange(RIGHT, buff=buff, aligned_edge=DOWN)
    ls = VGroup(*[T(l, size, DIM).next_to(b, DOWN, buff=0.18) for b, l in zip(g, labels)])
    ts = VGroup(*[T(t, size, c).next_to(b, UP, buff=0.12) for b, t, c in zip(g, tops, colors)]) if tops else VGroup()
    return g, ls, ts


class FalsePositives(Scene):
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

    def mid(self, sid, k, frac, *anims, rt=0.5):  # an animation part way through line k
        ln = SC[sid]["lines"][k]
        self.until(ln["start"] + frac * (ln["end"] - ln["start"]))
        self.play(*anims, run_time=rt)

    def fin(self, sid, k, *anims, rt=0.6):  # the last line: drawn by the scene end minus 1.6 s
        self.until(min(self.line(sid, k), SC[sid]["end"] - 1.75 - rt))
        self.play(*anims, run_time=rt)

    def close(self, sid):
        self.until(SC[sid]["end"] - 0.55)
        if self.mobjects:
            self.play(*[FadeOut(m) for m in self.mobjects], run_time=0.45)
        self.until(SC[sid]["end"])

    def title(self, n, text):
        self.add(T(f"<b>{n}</b>    {text}", 28, DIM).to_corner(UL, buff=0.45))

    def construct(self):
        # 1 · Blocks good requests too?
        s = "ask"; self.title(1, "Blocks good requests too?")
        g = node("guardrail", VIOLET, w=2.6).shift(UP * 0.8)
        bad = node("bad request", RED, w=2.8).shift(LEFT * 4.4 + UP * 1.6)
        good = node("fair request", GREEN, w=2.8).shift(LEFT * 4.4 + DOWN * 0.1)
        self.go(s, 0, FadeIn(g), FadeIn(bad), GrowArrow(link(bad, g)), rt=0.7)
        x1 = T("blocked", 28, GREEN).next_to(g, RIGHT, buff=0.4).shift(UP * 0.4)
        self.play(FadeIn(x1), run_time=0.4)
        self.mid(s, 0, 0.6, FadeIn(good), GrowArrow(link(good, g)), rt=0.6)
        x2 = T("blocked too", 28, RED).next_to(g, RIGHT, buff=0.4).shift(DOWN * 0.4)
        self.play(FadeIn(x2), run_time=0.4)
        d = VGroup(T("A false positive: a fair request that the guardrail blocks.", 30, INK), T("Hamel Husain: treat it as a production bug.", 30, GOLD)).arrange(DOWN, buff=0.25).shift(DOWN * 2.2)
        self.go(s, 1, FadeIn(d[1]), rt=0.5)
        self.mid(s, 1, 0.55, FadeIn(d[0]), rt=0.5)
        self.close(s)

        # 2 · An order number
        s = "orderid"; self.title(2, "An order number")
        on = T("order ID: 4000 1234 5678 9010", 36, INK).shift(UP * 1.9)
        rx = node("rough card regex", GOLD, w=3.6).shift(DOWN * 0.1)
        self.go(s, 0, FadeIn(on), FadeIn(rx), GrowArrow(link(on, rx)), rt=0.8)
        m = T("16 digits: a match", 28, RED).next_to(rx, RIGHT, buff=0.4)
        self.play(FadeIn(m), run_time=0.4)
        ask = T("``Please remove your card number.''", 32, RED).shift(DOWN * 1.6)
        self.go(s, 1, FadeIn(ask), rt=0.6)
        lu = T("The fix, in PII and privacy: a Luhn check. Real cards pass it.", 26, GREEN).to_edge(DOWN, buff=0.4)
        self.go(s, 2, FadeIn(lu), rt=0.6)
        self.close(s)

        # 3 · A detector that beeps at toast
        s = "toast"; self.title(3, "A detector that beeps at toast")
        sd = node("smoke detector", VIOLET, w=3.4).shift(UP * 1.0)
        t1 = node("toast", GOLD, w=2.0).shift(LEFT * 4.2 + UP * 1.0)
        self.go(s, 0, FadeIn(sd), FadeIn(t1), GrowArrow(link(t1, sd)), rt=0.7)
        bp = T("BEEP", 40, RED).next_to(sd, RIGHT, buff=0.5)
        self.play(FadeIn(bp, scale=1.4), run_time=0.4)
        nv = T("It never misses a fire, and it is still broken.", 30, INK).shift(DOWN * 0.6)
        self.mid(s, 0, 0.6, FadeIn(nv), rt=0.5)
        mp = rows([("toast = a fair request", VIOLET), ("the beep = a false positive", VIOLET)], 30).shift(DOWN * 2.0)
        self.go(s, 1, FadeIn(mp[0]), rt=0.4)
        self.mid(s, 1, 0.5, FadeIn(mp[1]), rt=0.4)
        self.close(s)

        # 4 · Three habits
        s = "habits"; self.title(4, "Three habits")
        hb = VGroup(*[VGroup(T(f"<b>{i + 1}</b>", 32, GOLD), T(t, 30)).arrange(RIGHT, buff=0.4) for i, t in enumerate(
            ["Version your rules.", "Log every trigger: rule and version, never the raw text.", "Watch trigger rates: a jump after a release means a change."])]).arrange(DOWN, buff=0.45, aligned_edge=LEFT).shift(UP * 0.6)
        self.go(s, 0, FadeIn(hb[0], shift=RIGHT * 0.2), rt=0.5)
        self.go(s, 1, FadeIn(hb[1], shift=RIGHT * 0.2), rt=0.5)
        self.mid(s, 1, 0.55, FadeIn(hb[2], shift=RIGHT * 0.2), rt=0.5)
        gs = T("the guards script: a rules version and a guard log", 28, GREEN).shift(DOWN * 2.0)
        self.go(s, 2, FadeIn(gs), rt=0.5)
        self.close(s)

        # 5 · Measure false positives
        s = "measure"; self.title(5, "Measure false positives")
        ts = node("test set: answer-type questions", BLUE, w=5.4).shift(LEFT * 2.4 + UP * 1.4)
        g = node("guardrail", VIOLET, w=2.6).shift(RIGHT * 3.6 + UP * 1.4)
        self.go(s, 0, FadeIn(ts), FadeIn(g), GrowArrow(link(ts, g)), rt=0.8)
        fair = T("all fair: the bot must answer them", 28, DIM).next_to(ts, DOWN, buff=0.3)
        self.go(s, 1, FadeIn(fair), rt=0.5)
        dots = VGroup(*[Dot(radius=0.12, color=RED if i in (7, 23) else GREEN) for i in range(30)]).arrange_in_grid(3, 10, buff=0.3).shift(DOWN * 1.4)
        self.mid(s, 1, 0.4, LaggedStart(*[FadeIn(d) for d in dots], lag_ratio=0.03), rt=1.0)
        fp = T("each refusal = a false positive", 30, RED).next_to(dots, DOWN, buff=0.3)
        self.play(FadeIn(fp), run_time=0.4)
        self.close(s)

        # 6 · One total hides a rule
        s = "perrule"; self.title(6, "One total hides a rule")
        tot = T("total false positive rate: 1%", 36, GREEN).shift(UP * 2.0)
        g = T("Is that safe? Make a guess.", 32, VIOLET).shift(DOWN * 0.2)
        self.go(s, 0, Write(tot), rt=0.7)
        self.play(FadeIn(g), run_time=0.4)
        b, ls, tp = bars([0.33, 0.004, 0.003], ["new rule: AutoPay", "rule B", "rule C"], [RED, GREEN, GREEN], unit=6.0, w=1.0, buff=1.4, tops=["a third", "", ""])
        gg = VGroup(b, ls, tp).shift(DOWN * 1.0)
        self.go(s, 1, FadeOut(g), LaggedStart(*[GrowFromEdge(x, DOWN) for x in b], lag_ratio=0.3), FadeIn(ls), FadeIn(tp), rt=1.2)
        pr = T("Track the rate per rule.", 32, GOLD).to_edge(DOWN, buff=0.4)
        self.mid(s, 1, 0.65, Write(pr), rt=0.6)
        self.close(s)

        # 7 · What guardrails cannot do
        s = "cannot"; self.title(7, "What guardrails cannot do")
        a = rows([("Guardrails catch clear, known patterns.", GREEN), ("They are weak against an attacker who keeps rephrasing.", RED)], 30).shift(UP * 1.9)
        self.go(s, 0, FadeIn(a[0]), rt=0.4)
        self.mid(s, 0, 0.5, FadeIn(a[1]), rt=0.4)
        bar = VGroup(Rectangle(width=6.0 * 0.95, height=0.5, stroke_width=0, fill_color=GREEN, fill_opacity=0.8), Rectangle(width=6.0 * 0.05, height=0.5, stroke_width=0, fill_color=RED, fill_opacity=0.9)).arrange(RIGHT, buff=0).shift(DOWN * 0.1)
        bl = T("95% caught: a failing grade in security (Simon Willison)", 28, GOLD).next_to(bar, DOWN, buff=0.3)
        self.go(s, 1, FadeIn(bar), FadeIn(bl), rt=0.7)
        ad = T("Prompt injection: adaptive attacks beat most published defences", 26, DIM).next_to(bl, DOWN, buff=0.25)
        self.mid(s, 1, 0.6, FadeIn(ad), rt=0.5)
        brk = T("Where the kitchen breaks: an attacker can talk a model check out of a block.", 28, RED).to_edge(DOWN, buff=0.35)
        self.go(s, 2, FadeIn(brk), rt=0.6)
        self.close(s)

        # 8 · Hard limits in code
        s = "limits"; self.title(8, "Hard limits in code")
        h = T("Guardrails are one layer. Hard limits sit where the model cannot argue.", 30, INK).shift(UP * 2.4)
        self.go(s, 0, FadeIn(h), rt=0.6)
        lm = VGroup(node("permissions: tools per route", BLUE, w=5.0), node("limits in code: amounts, payees, rates", BLUE, w=6.4), node("human approval: anything that moves money", GREEN, w=6.8)).arrange(DOWN, buff=0.25).shift(UP * 0.3)
        self.mid(s, 0, 0.6, FadeIn(lm[0]), rt=0.5)
        self.go(s, 1, FadeIn(lm[1]), rt=0.5)
        self.mid(s, 1, 0.55, FadeIn(lm[2]), rt=0.5)
        q = VGroup(T("Did I spot an injection?", 30, DIM), T("→", 30, DIM), T("Does this action break policy?", 30, GOLD)).arrange(RIGHT, buff=0.35).shift(DOWN * 2.2)
        gs = T("a better question for agents (Gray Swan)", 24, DIM).next_to(q, DOWN, buff=0.2)
        self.go(s, 2, FadeIn(q[0]), FadeIn(gs), rt=0.5)
        self.mid(s, 2, 0.6, FadeIn(q[1]), FadeIn(q[2]), rt=0.5)
        self.close(s)

        # 9 · A false positive is a bug
        s = "moral"; self.title(9, "A false positive is a bug")
        m = T("A false positive is a production bug.", 40, GOLD).shift(UP * 2.0)
        self.go(s, 0, Write(m), rt=0.8)
        r = rows([("version your rules", INK), ("log every trigger", INK), ("measure the rate per rule", INK), ("keep the hard limits in code", GREEN)], 30).shift(DOWN * 0.2)
        self.mid(s, 0, 0.35, LaggedStart(*[FadeIn(x) for x in r], lag_ratio=0.5), rt=2.0)
        n = T("Next, in Prompt injection: attacks that hide in the text your bot reads", 26, VIOLET).to_edge(DOWN, buff=0.5)
        self.fin(s, 1, FadeIn(n), rt=0.5)
        self.close(s)
