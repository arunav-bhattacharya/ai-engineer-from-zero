"""3Blue1Brown-style twin of "Budgets and caps, and how each one fails" (w10d5-caps), Manim CE with LaTeX.
Each scene waits for its narration lines by their start times in the timeline, and is padded to its exact length.
Facts: OWASP LLM10 unbounded consumption; a cap per call, run, user and account; LiteLLM budgets need Postgres and fail
open without it; on Claude a spend limit returns 400, the tier spend cap a 429 with no retry-after; alert at 80%.
render: TIMELINE=.../w10d5-caps.timeline.json manim -r 2560,1440 --fps 30 w10d5-caps.manim.py BudgetCaps"""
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


class BudgetCaps(Scene):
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
        # 1 · A bill ten times too big
        s = "ask"; self.title(1, "A bill ten times too big")
        b, ls, tp = bars([1, 1, 1, 10], ["Mon", "Tue", "Wed", "last night"], [DIM, DIM, DIM, RED], unit=0.42, w=0.9, buff=0.8, tops=["", "", "", "10x"])
        g = VGroup(b, ls, tp).shift(UP * 0.1)
        self.go(s, 0, LaggedStart(*[GrowFromEdge(x, DOWN) for x in b[:3]], lag_ratio=0.2), FadeIn(ls[:3]), rt=0.8)
        self.mid(s, 0, 0.25, GrowFromEdge(b[3], DOWN), FadeIn(ls[3]), FadeIn(tp), rt=0.7)
        q = T("Nobody touches the code. Where does the money go?", 30, GOLD).to_edge(DOWN, buff=0.5)
        self.mid(s, 0, 0.55, FadeIn(q), rt=0.5)
        self.close(s)

        # 2 · How costs run away
        s = "runaway"; self.title(2, "How costs run away")
        w = VGroup(node("an agent stuck in a loop", RED, w=4.4), node("a client that retries every error", RED, w=5.2),
                   node("one heavy user, or a script", RED, w=4.6)).arrange(DOWN, buff=0.35).shift(UP * 0.6)
        self.go(s, 0, FadeIn(w[0]), rt=0.4)
        self.mid(s, 0, 0.3, FadeIn(w[1]), rt=0.4)
        self.mid(s, 0, 0.55, FadeIn(w[2]), rt=0.4)
        ow = T("OWASP top ten for LLM apps, number ten: unbounded consumption", 28, GOLD).shift(DOWN * 2.2)
        self.go(s, 1, FadeIn(ow), rt=0.5)
        self.mid(s, 1, 0.4, Circumscribe(ow, color=GOLD, buff=0.15), rt=0.9)
        self.close(s)

        # 3 · Limits on the account
        s = "courier"; self.title(3, "Limits on the account")
        cr = VGroup(T("weight limit per parcel", 28, INK), T("stop limit per route", 28, INK), T("monthly spend limit", 28, INK)).arrange(DOWN, buff=0.55, aligned_edge=RIGHT).shift(LEFT * 3.0 + DOWN * 0.1)
        ai = VGroup(T("max tokens, per call", 28, BLUE), T("agent turns and tool calls", 28, VIOLET), T("budget, per user and per account", 28, GOLD))
        for a, c in zip(ai, cr): a.next_to(c, RIGHT, buff=2.2)
        VGroup(cr, ai).move_to(DOWN * 0.1)
        hd = T("the courier business account", 26, DIM).next_to(cr, UP, buff=0.5)
        self.go(s, 0, FadeIn(hd), FadeIn(cr[0]), rt=0.5)
        self.mid(s, 0, 0.45, FadeIn(cr[1]), rt=0.4)
        self.mid(s, 0, 0.75, FadeIn(cr[2]), rt=0.4)
        ar = VGroup(*[Arrow(c.get_right(), a.get_left(), buff=0.3, color=DIM, stroke_width=3, max_tip_length_to_length_ratio=0.12) for c, a in zip(cr, ai)])
        self.go(s, 1, GrowArrow(ar[0]), FadeIn(ai[0]), rt=0.5)
        self.mid(s, 1, 0.3, GrowArrow(ar[1]), FadeIn(ai[1]), rt=0.5)
        self.mid(s, 1, 0.65, GrowArrow(ar[2]), FadeIn(ai[2]), rt=0.5)
        self.close(s)

        # 4 · A cap at each level
        s = "levels"; self.title(4, "A cap at each level")
        lv = VGroup(*[VGroup(node(a, c, w=3.0), T(b, 26, INK)).arrange(RIGHT, buff=0.5) for a, b, c in [
            ("per call", "max tokens: a cut-off, not a target", BLUE), ("per agent run", "a limit on loop turns and tool calls", VIOLET),
            ("per user or key", "a daily budget, at a gateway or in code", GOLD), ("per account", "a spend limit at the provider", GREEN)]])
        lv.arrange(DOWN, buff=0.3, aligned_edge=LEFT).shift(DOWN * 0.2)
        self.go(s, 0, FadeIn(lv[0]), rt=0.5)
        self.go(s, 1, FadeIn(lv[1]), rt=0.4)
        self.mid(s, 1, 0.35, FadeIn(lv[2]), rt=0.4)
        self.mid(s, 1, 0.7, FadeIn(lv[3]), rt=0.4)
        self.close(s)

        # 5 · A budget that fails open
        s = "failopen"; self.title(5, "A budget that fails open")
        px = node("LiteLLM proxy: a budget per key, user or team", BLUE, w=6.8).shift(UP * 1.8)
        self.go(s, 0, FadeIn(px), rt=0.5)
        g = T("Does that budget always hold? Make a guess.", 32, VIOLET).shift(UP * 0.4)
        self.mid(s, 0, 0.6, FadeIn(g), rt=0.5)
        pg = node("Postgres database", GOLD, w=3.6).shift(LEFT * 3.0 + DOWN * 1.2)
        no = VGroup(T("without it: fails open", 30, RED), T("no limit applies at all", 28, RED)).arrange(DOWN, buff=0.2).shift(RIGHT * 3.2 + DOWN * 1.2)
        self.go(s, 1, FadeIn(pg), rt=0.5)
        self.mid(s, 1, 0.4, FadeIn(no), Indicate(pg, color=RED), rt=0.7)
        self.close(s)

        # 6 · Two caps, two errors
        s = "codes"; self.title(6, "Two caps, two errors")
        a = VGroup(node("your spend limit", GOLD, w=3.4), T("400", 60, GOLD)).arrange(DOWN, buff=0.5).shift(LEFT * 3.2 + UP * 0.4)
        b = VGroup(node("usage tier: monthly spend cap", RED, w=5.0), T("429", 60, RED)).arrange(DOWN, buff=0.5).shift(RIGHT * 3.0 + UP * 0.4)
        self.go(s, 0, FadeIn(a), rt=0.6)
        self.go(s, 1, FadeIn(b), rt=0.6)
        nr = VGroup(T("no retry-after header", 26, DIM), T("fails until access resumes", 26, DIM)).arrange(DOWN, buff=0.15).next_to(b, DOWN, buff=0.4)
        self.mid(s, 1, 0.5, FadeIn(nr), rt=0.5)
        self.close(s)

        # 7 · Never retry a spend cap
        s = "retry"; self.title(7, "Never retry a spend cap")
        cl = node("client", BLUE, w=2.4).shift(LEFT * 3.4 + UP * 1.2)
        ap = node("API", VIOLET, w=2.0).shift(RIGHT * 3.4 + UP * 1.2)
        a1 = Arrow(cl.get_right() + UP * 0.15, ap.get_left() + UP * 0.15, buff=0.15, color=DIM, stroke_width=3)
        a2 = Arrow(ap.get_left() + DOWN * 0.15, cl.get_right() + DOWN * 0.15, buff=0.15, color=RED, stroke_width=3)
        c4 = T("429", 30, RED).next_to(a2, DOWN, buff=0.15)
        self.go(s, 0, FadeIn(cl), FadeIn(ap), GrowArrow(a1), GrowArrow(a2), FadeIn(c4), rt=0.8)
        rl = T("rate limit: a short wait helps", 28, GREEN).shift(DOWN * 0.6)
        sc = T("spend cap: every retry fails, until access resumes", 28, RED).next_to(rl, DOWN, buff=0.3)
        self.mid(s, 0, 0.35, FadeIn(rl), rt=0.4)
        self.mid(s, 0, 0.6, FadeIn(sc), rt=0.4)
        rule = T("Read the error, stop, and tell a person.", 32, GOLD).to_edge(DOWN, buff=0.5)
        self.go(s, 1, Write(rule), rt=0.7)
        self.close(s)

        # 8 · Alert before the wall
        s = "alert"; self.title(8, "Alert before the wall")
        bar = Rectangle(width=9.0, height=0.5, color=DIM, stroke_width=2).shift(UP * 1.2)
        fill = Rectangle(width=7.2, height=0.5, color=GOLD, fill_opacity=0.85, stroke_width=0).align_to(bar, LEFT).shift(UP * 1.2)
        mk = DashedLine(bar.get_left() + RIGHT * 7.2 + UP * 0.5, bar.get_left() + RIGHT * 7.2 + DOWN * 0.5, color=RED)
        lb = T("router script: warn at 80% of the daily budget", 28, GOLD).next_to(bar, UP, buff=0.4)
        self.go(s, 0, Create(bar), FadeIn(lb), rt=0.5)
        self.mid(s, 0, 0.4, GrowFromEdge(fill, LEFT), Create(mk), rt=0.8)
        ch = VGroup(node("raise the limit", GREEN, w=3.2), node("find the leak", RED, w=3.0)).arrange(RIGHT, buff=0.8).shift(DOWN * 0.6)
        tr = T("a loop, a retry storm or one heavy user shows up in the trace", 26, DIM).shift(DOWN * 2.0)
        self.go(s, 1, FadeIn(ch), rt=0.5)
        self.mid(s, 1, 0.45, FadeIn(tr), rt=0.5)
        self.close(s)

        # 9 · Cap, know, alert
        s = "moral"; self.title(9, "Cap, know, alert")
        r = VGroup(T("Cap tokens per call, turns per run, spend per user and per account.", 30, INK),
                   T("Know how each cap fails.", 30, GOLD), T("Alert at 80%.", 30, GREEN)).arrange(DOWN, buff=0.35).shift(UP * 0.8)
        self.go(s, 0, FadeIn(r[0]), rt=0.5)
        self.mid(s, 0, 0.6, FadeIn(r[1]), rt=0.4)
        self.mid(s, 0, 0.8, FadeIn(r[2]), rt=0.4)
        nx = T("Next, in Serving behind an API: when a stream fails halfway", 28, VIOLET).to_edge(DOWN, buff=0.5)
        self.fin(s, 1, FadeIn(nx), rt=0.5)
        self.close(s)
