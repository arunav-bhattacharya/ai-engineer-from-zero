"""3Blue1Brown-style twin of "A restart in the middle of a payment" (w14d3-replay), Manim CE with LaTeX.
Each scene waits for its narration lines by their start times in the timeline, and is padded to its exact length.
Facts: an idempotency key returns the first result; a restart from the top pays twice; the nurse's chart; the key from
Run ID + Activity ID (one payment) against a key with the attempt number (two); Temporal replay; three limits.
render: TIMELINE=.../w14d3-replay.timeline.json manim -r 2560,1440 --fps 30 w14d3-replay.manim.py ReplayRestart"""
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


class ReplayRestart(Scene):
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
        # 1 · The question
        s = "ask"; self.title(1, "The question")
        ds = VGroup(node("router", BLUE, w=2.2), node("fixed flows", GREEN, w=2.6), node("one agent", VIOLET, w=2.4)).arrange(RIGHT, buff=0.5).shift(UP * 2.0)
        self.go(s, 0, LaggedStart(*[FadeIn(x) for x in ds], lag_ratio=0.3), rt=0.8)
        rs = T("the agent pays a bill; the server restarts mid-run", 28, RED).shift(UP * 0.5)
        self.go(s, 1, FadeIn(rs), Indicate(ds[2], color=VIOLET), rt=0.6)
        q = T("How do you stop a second charge?", 32, GOLD).shift(DOWN * 1.0)
        self.go(s, 2, FadeIn(q), rt=0.5)
        self.close(s)

        # 2 · What you know
        s = "familiar"; self.title(2, "What you know")
        cl = node("client", BLUE, w=2.0).shift(LEFT * 4.2 + UP * 1.0)
        ap = node("payments API", GOLD, w=3.0).shift(RIGHT * 3.2 + UP * 1.0)
        self.go(s, 0, FadeIn(cl), FadeIn(ap), rt=0.5)
        r1 = Arrow(cl.get_right() + UP * 0.15, ap.get_left() + UP * 0.15, buff=0.15, color=DIM, stroke_width=3, tip_length=0.2)
        dr = T("reply dropped", 24, RED).next_to(r1, UP, buff=0.15)
        r2 = Arrow(cl.get_right() + DOWN * 0.2, ap.get_left() + DOWN * 0.2, buff=0.15, color=DIM, stroke_width=3, tip_length=0.2)
        self.go(s, 1, GrowArrow(r1), FadeIn(dr), rt=0.5)
        self.mid(s, 1, 0.6, GrowArrow(r2), rt=0.5)
        ik = VGroup(T("same idempotency key on both", 26, GOLD), T("the API returns the first result: the customer pays once", 26, GREEN)).arrange(DOWN, buff=0.25).shift(DOWN * 1.2)
        self.go(s, 2, FadeIn(ik[0]), rt=0.4)
        self.mid(s, 2, 0.5, FadeIn(ik[1]), rt=0.4)
        self.close(s)

        # 3 · Start again?
        s = "break"; self.title(3, "Start again?")
        st = VGroup(*[node(t, c, w=2.4, h=0.75, size=24) for t, c in [("plan", BLUE), ("read the bill", BLUE), ("pay", GOLD)]]).arrange(RIGHT, buff=0.5).shift(LEFT * 1.0 + UP * 1.9)
        hd = T("state in memory; after a restart, run from the top", 24, DIM).next_to(st, UP, buff=0.25)
        self.go(s, 0, FadeIn(hd), FadeIn(st), rt=0.6)
        st2 = st.copy().shift(DOWN * 1.4)
        self.go(s, 1, FadeIn(st2), rt=0.6)
        two = T("paid twice", 30, RED).shift(RIGHT * 4.6 + UP * 1.2)
        self.go(s, 2, FadeIn(two), Indicate(st[2], color=RED), Indicate(st2[2], color=RED), rt=0.7)
        mm = T("memory goes away with the process: the run needs a record that stays", 26, GOLD).shift(DOWN * 1.4)
        self.go(s, 3, FadeIn(mm), rt=0.5)
        self.close(s)

        # 4 · The chart
        s = "analogy"; self.title(4, "The chart")
        hd = T("the hospital, at a change of shift", 26, DIM).shift(UP * 2.5)
        self.go(s, 0, FadeIn(hd), rt=0.4)
        ch = VGroup(*[VGroup(T(a, 26, INK), T(b, 26, GREEN)).arrange(RIGHT, buff=0.6) for a, b in [("dose 1", "08:00 given"), ("dose 2", "12:00 given")]]).arrange(DOWN, buff=0.2, aligned_edge=LEFT).shift(LEFT * 2.6 + UP * 1.2)
        self.go(s, 1, FadeIn(ch), rt=0.5)
        nn = T("the next nurse reads the chart first, and skips each dose on it", 24, INK).shift(RIGHT * 0.0 + UP * 0.1)
        self.go(s, 2, FadeIn(nn), rt=0.4)
        mp = T("chart = event history;  next nurse = the worker after the restart", 26, GOLD).shift(DOWN * 1.0)
        self.go(s, 3, FadeIn(mp), rt=0.5)
        br = VGroup(T("breaks: a workflow cannot see if the payment in flight went through", 24, RED), T("so that step needs a key", 26, RED)).arrange(DOWN, buff=0.15).shift(DOWN * 2.1)
        self.go(s, 4, FadeIn(br[0]), rt=0.4)
        self.mid(s, 4, 0.4, FadeIn(br[1]), rt=0.4)
        self.close(s)

        # 5 · Make a guess
        s = "predict"; self.title(5, "Make a guess")
        hd = T("schedule one payment, crash, retry", 26, DIM).shift(UP * 2.5)
        self.go(s, 0, FadeIn(hd), rt=0.4)
        k1 = VGroup(T("key = Run ID + Activity ID", 28, GREEN), T("stored payments: 1", 28, GREEN)).arrange(RIGHT, buff=1.0).shift(UP * 1.4)
        self.go(s, 1, FadeIn(k1[0]), rt=0.4)
        self.mid(s, 1, 0.6, FadeIn(k1[1]), rt=0.4)
        k2 = VGroup(T("key = ... + attempt number", 28, RED), T("stored payments: ?", 28, VIOLET)).arrange(RIGHT, buff=1.0).shift(UP * 0.2)
        self.go(s, 2, FadeIn(k2[0]), rt=0.4)
        self.go(s, 3, FadeIn(k2[1]), rt=0.4)
        a2 = T("stored payments: 2", 28, RED).move_to(k2[1])
        self.go(s, 4, Transform(k2[1], a2), rt=0.5)
        ex = T("Temporal raises the attempt number on every retry: a new key, a new payment", 24, INK).shift(DOWN * 1.0)
        self.mid(s, 4, 0.3, FadeIn(ex), rt=0.4)
        nv = T("a key must never include the attempt number", 30, GOLD).shift(DOWN * 2.2)
        self.go(s, 5, FadeIn(nv), rt=0.5)
        self.close(s)

        # 6 · Durable execution
        s = "name"; self.title(6, "Durable execution")
        de = VGroup(T("durable execution", 36, GOLD), T("the engine saves the progress of a run, step by step", 26, INK)).arrange(DOWN, buff=0.2).shift(UP * 2.0)
        self.go(s, 0, FadeIn(de), rt=0.5)
        ac = VGroup(T("Temporal: each model call and tool call is an Activity,", 24, BLUE), T("with retries and timeouts", 24, BLUE)).arrange(DOWN, buff=0.12).shift(UP * 0.7)
        self.go(s, 1, FadeIn(ac), rt=0.5)
        hs = VGroup(*[Square(0.6, color=GREEN if i < 3 else GOLD if i == 3 else DIM, fill_opacity=0.5 if i < 3 else 0.2) for i in range(5)]).arrange(RIGHT, buff=0.25).shift(DOWN * 0.6)
        hl = T("replay: read each finished step from the history", 24, INK).next_to(hs, DOWN, buff=0.25)
        self.go(s, 2, FadeIn(hs), FadeIn(hl), rt=0.6)
        fl = T("finished steps do not run again; the step in flight retries with the same key", 24, GREEN).shift(DOWN * 2.3)
        self.go(s, 3, FadeIn(fl), Indicate(hs[3], color=GOLD), rt=0.7)
        self.close(s)

        # 7 · Three limits
        s = "guard"; self.title(7, "Three limits")
        hd = T("three limits come with it", 26, DIM).shift(UP * 2.5)
        self.go(s, 0, FadeIn(hd), rt=0.4)
        lm = VGroup(T("1. the payments API must store the key and return the first result", 26, GOLD),
                    T("2. an approval waits on a Signal, with a timeout: silence never approves", 26, BLUE),
                    T("3. updates must not break runs in flight: a rainbow deployment (Anthropic)", 26, VIOLET)).arrange(DOWN, buff=0.5, aligned_edge=LEFT).shift(DOWN * 0.1)
        self.go(s, 1, FadeIn(lm[0]), rt=0.5)
        self.go(s, 2, FadeIn(lm[1]), rt=0.5)
        self.go(s, 3, FadeIn(lm[2]), rt=0.5)
        self.close(s)

        # 8 · The moral
        s = "moral"; self.title(8, "The moral")
        q = T("How do you stop a second charge after a restart?", 28, VIOLET).shift(UP * 2.0)
        self.go(s, 0, FadeIn(q), rt=0.5)
        a = T("the history skips finished steps; the key turns the retry into the first result", 24, INK).shift(UP * 0.9)
        self.go(s, 1, FadeIn(a), rt=0.5)
        m = T("Save every step, and key every write.", 32, GOLD).shift(DOWN * 0.3)
        self.go(s, 2, FadeIn(m), rt=0.5)
        nx = T("Next: what the agent can touch, and the gateway in front of its tools", 26, VIOLET).to_edge(DOWN, buff=0.5)
        self.fin(s, 3, FadeIn(nx), rt=0.5)
        self.close(s)
