"""3Blue1Brown-style twin of "Watch a few numbers, and alert on change" (w10d1-monitor), Manim CE with LaTeX.
Each scene waits for its narration lines by their start times in the timeline, and is padded to its exact length.
Numbers: GPT-4 accuracy on one task fell from 84% to 51% (March to June 2023). The monitor script flags a judge pass rate
5 points below baseline, or a cost 25% above it.
render: TIMELINE=.../w10d1-monitor.timeline.json manim -r 2560,1440 --fps 30 w10d1-monitor.manim.py WatchNumbers"""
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


def metric(name, color, w=3.6):
    return node(name, color, w=w, h=0.8, size=28)


class WatchNumbers(Scene):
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
        # 1 · One trace, or all of them
        s = "ask"; self.title(1, "One trace, or all of them")
        one = node("one trace", VIOLET, w=2.6).shift(LEFT * 4 + UP * 0.8)
        why = T("explains one request", 26, DIM).next_to(one, DOWN, buff=0.25)
        self.go(s, 0, FadeIn(one), FadeIn(why), rt=0.6)
        reqs = VGroup(*[Dot(radius=0.09, color=BLUE) for _ in range(60)]).arrange_in_grid(6, 10, buff=0.28).shift(RIGHT * 2.4 + UP * 0.8)
        self.mid(s, 0, 0.45, LaggedStart(*[FadeIn(d) for d in reqs], lag_ratio=0.02), rt=1.2)
        mon = T("monitoring watches every request", 30, GREEN).next_to(reqs, DOWN, buff=0.4)
        self.play(FadeIn(mon), run_time=0.5)
        rule = T("Rule one: keep the dashboard small.", 36, GOLD).to_edge(DOWN, buff=0.8)
        self.go(s, 1, Write(rule), rt=0.8)
        self.close(s)

        # 2 · Quality, refusals, errors
        s = "quality"; self.title(2, "Quality, refusals, errors")
        q = metric("judge pass rate", GREEN, w=4.0).shift(LEFT * 3.2 + UP * 1.4)
        qn = T("on a sample of live traffic", 26, DIM).next_to(q, DOWN, buff=0.2)
        self.go(s, 0, FadeIn(q), FadeIn(qn), rt=0.6)
        on = T("an eval on live traffic = an online eval", 30, VIOLET).shift(LEFT * 1.0 + DOWN * 0.3)
        self.mid(s, 0, 0.6, Write(on), rt=0.8)
        r = VGroup(metric("refusals", GOLD, w=3.0), metric("errors and guardrail trips", RED, w=5.0)).arrange(RIGHT, buff=0.6).shift(DOWN * 1.9)
        self.go(s, 1, LaggedStart(FadeIn(r[0]), FadeIn(r[1]), lag_ratio=0.5), rt=0.9)
        self.close(s)

        # 3 · Latency, cost, feedback
        s = "speed"; self.title(3, "Latency, cost, feedback")
        hs = [0.4, 1.1, 1.8, 1.5, 1.0, 0.7, 0.45, 0.3, 0.2, 0.12]
        hist = VGroup(*[Rectangle(width=0.42, height=h, stroke_width=0, fill_color=BLUE, fill_opacity=0.75) for h in hs]).arrange(RIGHT, buff=0.06, aligned_edge=DOWN).shift(LEFT * 3.2 + UP * 0.2)
        ax = Line(hist.get_corner(DL) + LEFT * 0.1, hist.get_corner(DR) + RIGHT * 0.2, color=DIM)
        self.go(s, 0, Create(ax), LaggedStart(*[GrowFromEdge(b, DOWN) for b in hist], lag_ratio=0.1), rt=1.0)
        p95 = DashedLine(hist[8].get_bottom() + UP * 2.0, hist[8].get_bottom(), color=GOLD)
        pl = T("p95: 95% finish faster", 26, GOLD).next_to(p95, UP, buff=0.12)
        self.play(Create(p95), FadeIn(pl), run_time=0.6)
        tt = T("also: time to the first token", 26, DIM).next_to(ax, DOWN, buff=0.3)
        self.mid(s, 0, 0.65, FadeIn(tt), rt=0.5)
        c = rows([("cost per request", INK), ("tokens in and out", INK), ("thumbs down per rated reply", GOLD)], 30).shift(RIGHT * 3.4 + UP * 0.2)
        self.go(s, 1, FadeIn(c[0]), FadeIn(c[1]), rt=0.6)
        self.mid(s, 1, 0.5, FadeIn(c[2]), rt=0.5)
        self.close(s)

        # 4 · The depot manager
        s = "depot"; self.title(4, "The depot manager")
        h = T("A depot manager watches a few numbers", 34, INK).shift(UP * 2.4)
        ps = VGroup(metric("parcels late", GOLD), metric("parcels lost", RED), metric("parcels sent back", VIOLET)).arrange(DOWN, buff=0.35).shift(LEFT * 3.2 + DOWN * 0.2)
        self.go(s, 0, Write(h), LaggedStart(*[FadeIn(p) for p in ps], lag_ratio=0.5), rt=1.4)
        ms = VGroup(metric("latency", GOLD, w=3.0), metric("errors", RED, w=3.0), metric("thumbs down", VIOLET, w=3.0))
        for m, p in zip(ms, ps):
            m.move_to(p).shift(RIGHT * 6.0)
        ar = VGroup(*[Arrow(p.get_right(), m.get_left(), buff=0.15, color=DIM, stroke_width=3) for p, m in zip(ps, ms)])
        self.go(s, 1, LaggedStart(*[AnimationGroup(GrowArrow(a), FadeIn(m)) for a, m in zip(ar, ms)], lag_ratio=0.6), rt=2.2)
        j = T("The late count jumps: pull ten parcels, read their scans.", 30, GREEN).to_edge(DOWN, buff=0.5)
        self.go(s, 2, Write(j), rt=0.9)
        self.close(s)

        # 5 · Metrics notice, traces explain
        s = "metrics"; self.title(5, "Metrics notice, traces explain")
        ms = rows([("1  a token count", BLUE), ("2  the time of each call", BLUE), ("3  the time to the first chunk", BLUE)], 32).shift(LEFT * 2.5 + UP * 1.0)
        self.go(s, 0, LaggedStart(*[FadeIn(m) for m in ms], lag_ratio=0.5), rt=1.4)
        days = [1.0, 1.05, 0.95, 1.0, 2.2]
        b, ls, _ = bars(days, ["", "", "", "", "today"], [BLUE] * 4 + [RED], unit=0.9, w=0.5, buff=0.25)
        VGroup(b, ls).shift(RIGHT * 4.0 + DOWN * 0.8)
        self.go(s, 1, LaggedStart(*[GrowFromEdge(x, DOWN) for x in b], lag_ratio=0.15), FadeIn(ls), rt=1.0)
        tr = T("open ten traces from that day", 30, GREEN).shift(DOWN * 2.6)
        self.mid(s, 1, 0.3, Write(tr), rt=0.8)
        ea = T("error analysis, on real traffic", 28, VIOLET).next_to(tr, UP, buff=0.25)
        self.mid(s, 1, 0.65, FadeIn(ea), rt=0.5)
        self.close(s)

        # 6 · Drift
        s = "drift"; self.title(6, "Drift")
        d = rows([("drift: a slow change in what users ask,", INK), ("or in what the model answers", INK), ("same model name, a new model behind it", GOLD)], 30).shift(UP * 1.6)
        self.go(s, 0, FadeIn(d[0]), FadeIn(d[1]), rt=0.6)
        self.mid(s, 0, 0.55, FadeIn(d[2]), rt=0.5)
        b, ls, ts = bars([0.84, 0.51], ["March 2023", "June 2023"], [GREEN, RED], unit=2.4, w=1.2, buff=1.4, tops=["84%", "51%"])
        g = VGroup(b, ls, ts).shift(DOWN * 1.4)
        lab = T("one study: GPT-4 on one task", 26, DIM).next_to(g, RIGHT, buff=0.8)
        self.go(s, 1, FadeIn(lab), GrowFromEdge(b[0], DOWN), FadeIn(ls[0]), FadeIn(ts[0]), rt=0.8)
        self.play(GrowFromEdge(b[1], DOWN), FadeIn(ls[1]), FadeIn(ts[1]), run_time=0.8)
        self.close(s)

        # 7 · Simple shapes
        s = "shapes"; self.title(7, "Simple shapes")
        h = VGroup(T("baseline week", 30, DIM), T("this week", 30, INK)).arrange(RIGHT, buff=2.0).shift(UP * 2.2 + RIGHT * 2.0)
        names = ["average question length", "mix of router labels", "average answer length", "refusal rate"]
        rs = VGroup(*[T(n, 30, BLUE) for n in names]).arrange(DOWN, buff=0.45, aligned_edge=LEFT).shift(LEFT * 3.4 + DOWN * 0.3)
        cmp_ = VGroup(*[VGroup(Rectangle(width=1.3, height=0.3, stroke_width=0, fill_color=DIM, fill_opacity=0.8), Rectangle(width=w, height=0.3, stroke_width=0, fill_color=c, fill_opacity=0.8)).arrange(RIGHT, buff=1.2).next_to(r, RIGHT, buff=0.8)
                        for r, w, c in zip(rs, [1.4, 1.2, 2.2, 1.3], [GREEN, GREEN, GOLD, GREEN])])
        for c in cmp_:
            c.set_x(h.get_x() + 0.2)
        self.go(s, 0, FadeIn(h), FadeIn(rs[0]), FadeIn(cmp_[0]), rt=0.6)
        self.mid(s, 0, 0.55, FadeIn(rs[1]), FadeIn(cmp_[1]), rt=0.5)
        self.go(s, 1, FadeIn(rs[2]), FadeIn(cmp_[2]), rt=0.5)
        self.play(FadeIn(rs[3]), FadeIn(cmp_[3]), run_time=0.5)
        self.close(s)

        # 8 · Alerts a person can act on
        s = "alert"; self.title(8, "Alerts a person can act on")
        a = rows([("Alert on what users feel.", INK), ("A person can act on every alert. (Google SRE book)", GREEN)], 32).shift(UP * 2.0)
        self.go(s, 0, FadeIn(a[0]), rt=0.5)
        self.mid(s, 0, 0.5, FadeIn(a[1]), rt=0.5)
        n = VGroup(T("compare with the baseline, and wait for enough samples", 28, INK), T("a judge rate from 12 answers is noise", 28, RED)).arrange(DOWN, buff=0.2).shift(UP * 0.3)
        self.go(s, 1, FadeIn(n[0]), rt=0.5)
        self.mid(s, 1, 0.55, FadeIn(n[1]), rt=0.5)
        f = VGroup(node("judge pass rate: 5 points below baseline", GOLD, w=6.4, h=0.7, size=26), node("cost: 25% above baseline", GOLD, w=6.4, h=0.7, size=26)).arrange(DOWN, buff=0.25).shift(DOWN * 1.5)
        self.go(s, 2, FadeIn(f), rt=0.7)
        tn = T("starting points: tune until alerts are rare and real", 28, VIOLET).to_edge(DOWN, buff=0.35)
        self.mid(s, 2, 0.55, FadeIn(tn), rt=0.5)
        self.close(s)

        # 9 · A few numbers, a baseline
        s = "moral"; self.title(9, "A few numbers, a baseline")
        m = T("Watch a few numbers against a baseline.", 38, INK).shift(UP * 1.8)
        self.go(s, 0, Write(m), rt=0.9)
        two = VGroup(node("metrics: notice a change", BLUE, w=4.8), node("traces: explain it", VIOLET, w=4.0)).arrange(RIGHT, buff=0.8)
        self.play(FadeIn(two[0]), run_time=0.5)
        self.play(GrowArrow(link(two[0], two[1])), FadeIn(two[1]), run_time=0.6)
        n = T("Next, in Guardrails: fast safety checks, and where they sit", 28, GOLD).to_edge(DOWN, buff=0.6)
        self.fin(s, 1, FadeIn(n), rt=0.5)
        self.close(s)
