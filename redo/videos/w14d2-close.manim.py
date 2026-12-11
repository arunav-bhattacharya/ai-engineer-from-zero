"""3Blue1Brown-style twin of "Failure handling, evals and the close" (w14d2-close), Manim CE with LaTeX.
Each scene waits for its narration lines by their start times in the timeline, and is padded to its exact length.
Facts: timeouts, bounded retries with jitter, a circuit breaker, failover, degraded mode, human handoff; the kitchen;
a judge on every answer doubles calls at 46 per second; two tiers (DoorDash: hallucinations -90%, severe -99%); evals.
render: TIMELINE=.../w14d2-close.timeline.json manim -r 2560,1440 --fps 30 w14d2-close.manim.py FailClose"""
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


class FailClose(Scene):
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
        # 1 · The provider times out
        s = "pickup"; self.title(1, "The provider times out")
        st = VGroup(*[node(str(i + 1), RED if i == 4 else BLUE, w=1.2, h=0.8) for i in range(6)]).arrange(RIGHT, buff=0.4).shift(UP * 1.6)
        to = T("the model provider times out at peak", 26, RED).next_to(st, DOWN, buff=0.3)
        self.go(s, 0, LaggedStart(*[FadeIn(x) for x in st], lag_ratio=0.15), rt=0.8)
        self.mid(s, 0, 0.6, FadeIn(to), Indicate(st[4], color=RED), rt=0.6)
        q = VGroup(T("What does the user see?", 30, VIOLET), T("And how do you close the interview?", 28, VIOLET)).arrange(DOWN, buff=0.25).shift(DOWN * 1.0)
        self.go(s, 1, FadeIn(q[0]), rt=0.4)
        self.mid(s, 1, 0.5, FadeIn(q[1]), rt=0.4)
        self.close(s)

        # 2 · Timeouts and retries
        s = "familiar"; self.title(2, "Timeouts and retries")
        to = node("a timeout on every hop", BLUE, w=4.2).shift(UP * 1.8)
        self.go(s, 0, FadeIn(to), rt=0.5)
        b, ls, tp = bars([1.0, 1.7, 1.3], ["try 1", "try 2", "try 3"], [GOLD, GOLD, GOLD], unit=0.9, w=1.0, buff=1.0, tops=["", "", ""])
        g = VGroup(b, ls).shift(LEFT * 3.0 + DOWN * 1.0)
        tx = VGroup(T("bounded: a few tries at most", 26, INK), T("jittered: a random wait,", 26, INK), T("so clients do not all retry at once", 26, INK)).arrange(DOWN, buff=0.2, aligned_edge=LEFT).shift(RIGHT * 2.6 + DOWN * 0.8)
        self.go(s, 1, LaggedStart(*[GrowFromEdge(x, DOWN) for x in b], lag_ratio=0.3), FadeIn(ls), rt=0.9)
        self.mid(s, 1, 0.35, FadeIn(tx[0]), rt=0.4)
        self.mid(s, 1, 0.6, FadeIn(tx[1:]), rt=0.4)
        self.close(s)

        # 3 · A ladder of fallbacks
        s = "fallback"; self.title(3, "A ladder of fallbacks")
        ld = VGroup(*[node(t, c, w=5.2, h=0.75, size=26) for t, c in [("circuit breaker on each provider", GOLD), ("fail over: a second model or provider", BLUE),
                     ("degraded: search results or the cache", VIOLET), ("a human handoff that always works", GREEN)]]).arrange(DOWN, buff=0.3).shift(DOWN * 0.1)
        self.go(s, 0, FadeIn(ld[0]), rt=0.4)
        self.go(s, 1, FadeIn(ld[1]), rt=0.4)
        self.mid(s, 1, 0.55, FadeIn(ld[2]), rt=0.4)
        self.go(s, 2, FadeIn(ld[3]), rt=0.4)
        self.close(s)

        # 4 · The kitchen stays open
        s = "analogy"; self.title(4, "The kitchen stays open")
        kt = VGroup(*[node(t, c, w=2.8) for t, c in [("main oven", RED), ("second oven", BLUE), ("cold menu", VIOLET), ("a manager", GREEN)]]).arrange(RIGHT, buff=0.35).shift(UP * 1.8)
        self.go(s, 0, FadeIn(kt[0]), rt=0.4)
        self.go(s, 1, FadeIn(kt[1]), rt=0.4)
        self.mid(s, 1, 0.45, FadeIn(kt[2]), rt=0.4)
        self.mid(s, 1, 0.75, FadeIn(kt[3]), rt=0.4)
        mp = VGroup(*[T(t, 24, GOLD) for t in ["provider", "failover", "degraded mode", "human handoff"]])
        for m, k in zip(mp, kt): m.next_to(k, DOWN, buff=0.3)
        self.go(s, 2, LaggedStart(*[FadeIn(m) for m in mp], lag_ratio=0.3), rt=0.9)
        br = VGroup(T("breaks: a guest sees a cold dish at once;", 26, RED), T("a user cannot always see a wrong answer: the answers need checks", 26, RED)).arrange(DOWN, buff=0.2).shift(DOWN * 1.2)
        self.go(s, 3, FadeIn(br), rt=0.5)
        self.close(s)

        # 5 · A judge on every answer
        s = "break"; self.title(5, "A judge on every answer")
        an = node("answer", BLUE, w=2.2).shift(LEFT * 3.0 + UP * 1.2)
        jd = node("LLM judge", GOLD, w=2.4).shift(RIGHT * 1.0 + UP * 1.2)
        self.go(s, 0, FadeIn(an), FadeIn(jd), GrowArrow(link(an, jd)), rt=0.6)
        jl = T("a second model call that grades the answer", 24, DIM).next_to(VGroup(an, jd), DOWN, buff=0.3)
        self.mid(s, 0, 0.6, FadeIn(jl), rt=0.4)
        cs = VGroup(T("at 46 calls each second: double the model calls", 28, RED), T("and latency on every reply", 28, RED)).arrange(DOWN, buff=0.2).shift(DOWN * 1.2)
        self.go(s, 1, FadeIn(cs), rt=0.5)
        self.close(s)

        # 6 · Two tiers
        s = "predict"; self.title(6, "Two tiers")
        q = T("Check every answer, with no judge on every answer? Pause and guess.", 26, VIOLET).shift(UP * 2.4)
        self.go(s, 0, FadeIn(q), rt=0.5)
        t1 = node("cheap check: every answer vs the source chunks", GREEN, w=6.4).shift(UP * 1.1)
        t2 = node("judge: only when flagged", GOLD, w=4.0).shift(DOWN * 0.3)
        self.go(s, 1, FadeIn(t1), rt=0.5)
        self.mid(s, 1, 0.45, GrowArrow(Arrow(t1.get_bottom(), t2.get_top(), buff=0.1, color=DIM, stroke_width=3, tip_length=0.2)), FadeIn(t2), rt=0.5)
        dd = VGroup(T("DoorDash: hallucinations fell 90%, severe compliance issues 99%", 24, INK), T("answers that still failed went to human agents", 24, GREEN)).arrange(DOWN, buff=0.2).shift(DOWN * 1.8)
        self.go(s, 2, FadeIn(dd[0]), rt=0.5)
        self.mid(s, 2, 0.6, FadeIn(dd[1]), rt=0.4)
        self.close(s)

        # 7 · Always a human
        s = "human"; self.title(7, "Always a human")
        hp = node("the human path is a requirement", GREEN, w=5.2).shift(UP * 1.8)
        self.go(s, 0, FadeIn(hp), rt=0.5)
        pc = VGroup(T("a large payments company, after complaints about generic answers,", 24, INK), T("turned back to human reps", 24, INK)).arrange(DOWN, buff=0.15).shift(UP * 0.4)
        self.mid(s, 0, 0.4, FadeIn(pc), rt=0.5)
        ceo = T("its CEO: customers always need the option to speak with a human", 26, GOLD).shift(DOWN * 0.9)
        self.go(s, 1, FadeIn(ceo), rt=0.5)
        self.close(s)

        # 8 · The eval plan
        s = "evals"; self.title(8, "The eval plan")
        of = VGroup(node("offline: a frozen test set, before a release", BLUE, w=6.4), T("recall at k on labeled questions", 24, INK), T("a judge scores faithfulness; check it against human labels", 24, INK)).arrange(DOWN, buff=0.2).shift(UP * 1.4)
        self.go(s, 0, FadeIn(of[0]), rt=0.5)
        self.go(s, 1, FadeIn(of[1]), rt=0.4)
        self.mid(s, 1, 0.45, FadeIn(of[2]), rt=0.4)
        on = VGroup(node("online: live traffic", GREEN, w=4.0), T("handoff rate, refusal rate, cost per successful answer", 24, INK)).arrange(DOWN, buff=0.2).shift(DOWN * 1.5)
        self.go(s, 2, FadeIn(on[0]), rt=0.4)
        self.mid(s, 2, 0.45, FadeIn(on[1]), rt=0.4)
        self.close(s)

        # 9 · Three lines to close
        s = "close"; self.title(9, "Three lines to close")
        cl = VGroup(*[VGroup(T(a, 28, c), T(b, 24, INK)).arrange(DOWN, buff=0.15) for a, b, c in [
            ("1. optimized for", "about $15,500 a day, down from $60,000", GREEN),
            ("2. main risk", "a wrong answer that sounds sure", RED),
            ("3. main trade off", "the judge adds latency, only to flagged answers", GOLD)]]).arrange(DOWN, buff=0.5).shift(DOWN * 0.1)
        self.go(s, 0, FadeIn(cl[0]), rt=0.5)
        self.go(s, 1, FadeIn(cl[1]), rt=0.4)
        self.mid(s, 1, 0.4, FadeIn(cl[2]), rt=0.4)
        self.close(s)

        # 10 · Never a dead end
        s = "moral"; self.title(10, "Never a dead end")
        lad = VGroup(node("second model", BLUE, w=2.8), node("search results", VIOLET, w=2.8), node("a person", GREEN, w=2.4)).arrange(RIGHT, buff=0.7).shift(UP * 1.6)
        self.go(s, 0, FadeIn(lad[0]), rt=0.4)
        self.mid(s, 0, 0.3, GrowArrow(link(lad[0], lad[1])), FadeIn(lad[1]), rt=0.4)
        self.mid(s, 0, 0.55, GrowArrow(link(lad[1], lad[2])), FadeIn(lad[2]), rt=0.4)
        ne = T("Never a dead end.", 34, GOLD).shift(UP * 0.2)
        self.mid(s, 0, 0.8, FadeIn(ne), rt=0.4)
        cl = T("end the round in three lines: the goal with a number, the risk, the trade off", 24, INK).shift(DOWN * 1.0)
        self.go(s, 1, FadeIn(cl), rt=0.5)
        nx = T("Next, in System design: agent platform: the same round for an agent", 26, VIOLET).to_edge(DOWN, buff=0.5)
        self.fin(s, 2, FadeIn(nx), rt=0.5)
        self.close(s)
