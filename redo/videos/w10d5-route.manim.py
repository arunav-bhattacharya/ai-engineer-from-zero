"""3Blue1Brown-style twin of "Routing, caching and batching: the $197 month" (w10d5-route), Manim CE with LaTeX.
Each scene waits for its narration lines by their start times in the timeline, and is padded to its exact length.
Facts: the router script (a rule, escalation, a daily budget); cache write +25%, read a tenth (a twentieth on Sonnet
and Opus); Batch API at half price; all Sonnet $1,500 a month, the 80/20 mix $360, with the cache about $197.
render: TIMELINE=.../w10d5-route.timeline.json manim -r 2560,1440 --fps 30 w10d5-route.manim.py RouteCacheBatch"""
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


class RouteCacheBatch(Scene):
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
        # 1 · Why pay full price?
        s = "ask"; self.title(1, "Why pay full price?")
        qs = VGroup(*[Dot(radius=0.13, color=GREEN if i % 5 else GOLD) for i in range(20)]).arrange_in_grid(2, 10, buff=0.35).shift(UP * 1.0)
        sm = node("strong model", VIOLET, w=3.2).shift(DOWN * 1.2)
        self.go(s, 0, LaggedStart(*[FadeIn(d) for d in qs], lag_ratio=0.03), rt=0.8)
        self.mid(s, 0, 0.35, FadeIn(sm), rt=0.4)
        q = T("most questions are easy: why pay the strong model for all?", 28, GOLD).shift(DOWN * 2.4)
        self.mid(s, 0, 0.6, FadeIn(q), rt=0.4)
        self.close(s)

        # 2 · Bike or truck
        s = "courier"; self.title(2, "Bike or truck")
        dp = node("dispatcher = router", GOLD, w=3.8).shift(LEFT * 3.6 + UP * 1.2)
        bk = node("bike = cheap model", GREEN, w=3.6).shift(RIGHT * 3.4 + UP * 2.0)
        tk = node("truck = strong model", VIOLET, w=3.8).shift(RIGHT * 3.4 + UP * 0.4)
        self.go(s, 0, FadeIn(dp), rt=0.4)
        self.mid(s, 0, 0.25, FadeIn(bk), GrowArrow(link(dp, bk)), rt=0.5)
        self.mid(s, 0, 0.45, FadeIn(tk), GrowArrow(link(dp, tk)), rt=0.5)
        br = VGroup(T("a dispatcher weighs a parcel; a router cannot weigh how hard a question is", 26, RED),
                    T("a cheap model answers a hard question with confidence, and gets it wrong", 26, RED)).arrange(DOWN, buff=0.3).shift(DOWN * 1.6)
        self.go(s, 1, FadeIn(br[0]), rt=0.5)
        self.mid(s, 1, 0.55, FadeIn(br[1]), rt=0.5)
        self.close(s)

        # 3 · Three cheap ideas
        s = "router"; self.title(3, "Three cheap ideas")
        ideas = VGroup(*[VGroup(T(f"<b>{i + 1}</b>", 30, GOLD), T(a, 28, INK)).arrange(RIGHT, buff=0.4) for i, a in enumerate([
            "a rule: long, multi-part or why questions go to the strong model",
            "escalation: cheap model says not sure, the strong model gets one try",
            "a daily budget: once it runs out, everything stays on the cheap model"])]).arrange(DOWN, buff=0.45, aligned_edge=LEFT).shift(UP * 0.4)
        self.go(s, 0, FadeIn(ideas[0], shift=RIGHT * 0.2), rt=0.5)
        self.go(s, 1, FadeIn(ideas[1], shift=RIGHT * 0.2), rt=0.5)
        bo = T("an escalated question pays for both calls", 26, DIM).next_to(ideas, DOWN, buff=0.5)
        self.mid(s, 1, 0.65, FadeIn(bo), rt=0.4)
        self.go(s, 2, FadeIn(ideas[2], shift=RIGHT * 0.2), rt=0.5)
        self.close(s)

        # 4 · Quality drops quietly
        s = "quiet"; self.title(4, "Quality drops quietly")
        a = VGroup(node("cheap model", GREEN, w=2.8), T("a worse answer, and nothing errors", 28, RED)).arrange(RIGHT, buff=0.5).shift(UP * 1.6)
        self.go(s, 0, FadeIn(a[0]), rt=0.4)
        self.mid(s, 0, 0.5, FadeIn(a[1]), rt=0.4)
        b = VGroup(node("proxy", BLUE, w=2.0), T("rate limit: falls back to another model, still returns 200", 26, RED)).arrange(RIGHT, buff=0.5).shift(UP * 0.2)
        self.go(s, 1, FadeIn(b), rt=0.5)
        ev = T("run your eval suite with the router on; compare pass rates per tier", 28, GREEN).shift(DOWN * 1.6)
        self.mid(s, 1, 0.55, FadeIn(ev), rt=0.5)
        self.close(s)

        # 5 · Prompt caching
        s = "cache"; self.title(5, "Prompt caching")
        st = Rectangle(width=7.0, height=0.8, color=GREEN, fill_opacity=0.25).shift(LEFT * 1.2 + UP * 1.8)
        qn = Rectangle(width=2.4, height=0.8, color=GOLD, fill_opacity=0.25).next_to(st, RIGHT, buff=0)
        stl = T("system prompt + policy docs: the same every time", 24, INK).move_to(st)
        qnl = T("question", 24, INK).move_to(qn)
        self.go(s, 0, FadeIn(st), FadeIn(stl), rt=0.5)
        self.mid(s, 0, 0.4, FadeIn(qn), FadeIn(qnl), rt=0.4)
        pr = VGroup(T("cache write: a quarter more than normal input", 28, RED),
                    T("cache read: a tenth", 28, GREEN), T("a twentieth on Sonnet and Opus", 26, GREEN)).arrange(DOWN, buff=0.22).shift(UP * 0.0)
        self.go(s, 1, FadeIn(pr[0]), rt=0.4)
        self.mid(s, 1, 0.4, FadeIn(pr[1]), rt=0.4)
        self.mid(s, 1, 0.7, FadeIn(pr[2]), rt=0.4)
        ex = VGroup(T("only an exact start matches: stable text first, the question last", 26, GOLD),
                    T("a timestamp near the top breaks every hit", 26, RED)).arrange(DOWN, buff=0.22).shift(DOWN * 1.9)
        self.go(s, 2, FadeIn(ex[0]), rt=0.4)
        self.mid(s, 2, 0.55, FadeIn(ex[1]), rt=0.4)
        self.close(s)

        # 6 · Batch what can wait
        s = "batch"; self.title(6, "Batch what can wait")
        bt = node("Batch API: half price", BLUE, w=4.0).shift(UP * 1.8)
        self.go(s, 0, FadeIn(bt), rt=0.5)
        ok = VGroup(T("nightly eval runs", 28, GREEN), T("statement summaries read in the morning", 28, GREEN), T("live chat: no", 28, RED)).arrange(DOWN, buff=0.25).shift(UP * 0.0)
        self.mid(s, 0, 0.35, FadeIn(ok[0]), rt=0.4)
        self.mid(s, 0, 0.55, FadeIn(ok[1]), rt=0.4)
        self.mid(s, 0, 0.85, FadeIn(ok[2]), rt=0.3)
        zd = T("from PII and privacy: Batch is not eligible for zero data retention", 26, GOLD).shift(DOWN * 2.0)
        self.go(s, 1, FadeIn(zd), rt=0.5)
        self.close(s)

        # 7 · Price the mix
        s = "mix"; self.title(7, "Price the mix")
        sp = VGroup(T("Haiku: the easy 80%", 28, GREEN), T("Sonnet: the hard 20%", 28, VIOLET)).arrange(RIGHT, buff=1.0).shift(UP * 2.3)
        self.go(s, 0, FadeIn(sp), rt=0.5)
        b, ls, tp = bars([1500, 360], ["all Sonnet", "the mix"], [VIOLET, GREEN], unit=0.0021, w=1.4, buff=2.0, tops=["$1,500 / month", "$360 / month"])
        g = VGroup(b, ls, tp).shift(DOWN * 0.6)
        self.mid(s, 0, 0.35, GrowFromEdge(b[0], DOWN), FadeIn(ls[0]), FadeIn(tp[0]), rt=0.6)
        gs = T("What does the mix cost? Make a guess.", 30, VIOLET).to_edge(DOWN, buff=0.5)
        self.mid(s, 0, 0.75, FadeIn(gs), rt=0.4)
        r = T("about a tenth of a cent a question: $12 a day, 76% less", 28, GREEN).to_edge(DOWN, buff=0.5)
        self.go(s, 1, FadeOut(gs), GrowFromEdge(b[1], DOWN), FadeIn(ls[1]), FadeIn(tp[1]), rt=0.7)
        self.mid(s, 1, 0.3, FadeIn(r), rt=0.4)
        self.close(s)

        # 8 · Add the cache
        s = "cachemix"; self.title(8, "Add the cache")
        st = Rectangle(width=7.2, height=0.8, color=GREEN, fill_opacity=0.25).shift(LEFT * 0.9 + UP * 1.6)
        nw = Rectangle(width=1.8, height=0.8, color=GOLD, fill_opacity=0.25).next_to(st, RIGHT, buff=0)
        sl = T("1,200 tokens that never change", 26, INK).move_to(st); nl = T("300 new", 24, INK).move_to(nw)
        cap = T("1,500 input tokens per question", 24, DIM).next_to(VGroup(st, nw), UP, buff=0.25)
        self.go(s, 0, FadeIn(cap), FadeIn(st), FadeIn(sl), rt=0.5)
        self.mid(s, 0, 0.6, FadeIn(nw), FadeIn(nl), rt=0.4)
        b, ls, tp = bars([1500, 360, 197], ["all Sonnet", "the mix", "mix + cache"], [VIOLET, GREEN, GOLD], unit=0.0016, w=1.2, buff=1.6, tops=["$1,500", "$360", "$197"])
        g = VGroup(b, ls, tp).shift(DOWN * 1.4)
        self.go(s, 1, LaggedStart(*[GrowFromEdge(x, DOWN) for x in b], lag_ratio=0.3), FadeIn(ls), FadeIn(tp), rt=1.0)
        d = T("about $6.60 a day", 26, GOLD).next_to(tp[2], RIGHT, buff=0.4)
        self.mid(s, 1, 0.5, FadeIn(d), rt=0.4)
        self.close(s)

        # 9 · Route, cache, batch
        s = "moral"; self.title(9, "Route, cache, batch")
        cv = VGroup(T("cache writes cost extra: check the usage fields for real hits", 26, GOLD),
                    T("the 80/20 split holds only if your evals say so", 26, GOLD)).arrange(DOWN, buff=0.25).shift(UP * 2.0)
        self.go(s, 0, FadeIn(cv[0]), rt=0.4)
        self.mid(s, 0, 0.5, FadeIn(cv[1]), rt=0.4)
        fl = VGroup(node("route easy to cheap", GREEN, w=3.4), node("escalate when unsure", VIOLET, w=3.6),
                    node("cache the stable start", GOLD, w=3.8), node("batch what can wait", BLUE, w=3.6)).arrange_in_grid(2, 2, buff=(0.5, 0.35)).shift(DOWN * 0.4)
        self.go(s, 1, LaggedStart(*[FadeIn(x) for x in fl], lag_ratio=0.25), rt=1.0)
        nx = T("Next: budgets and caps, and how each one fails", 28, VIOLET).to_edge(DOWN, buff=0.5)
        self.mid(s, 1, 0.75, FadeIn(nx), rt=0.4)
        self.close(s)
