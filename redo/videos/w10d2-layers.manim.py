"""3Blue1Brown-style twin of "Layers, cheapest first, and what to do when one fails" (w10d2-layers), Manim CE with LaTeX.
Each scene waits for its narration lines by their start times in the timeline, and is padded to its exact length.
The guards script: code checks on the input (microseconds), a small topic classifier, the model call, output checks (Answer
schema, no card number). LangChain4j names the moves: failure, retry, reprompt, fatal. The statement summary feature.
render: TIMELINE=.../w10d2-layers.timeline.json manim -r 2560,1440 --fps 30 w10d2-layers.manim.py CheapestFirst"""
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


def pipe(labels, colors, w=2.6, size=24):
    b = VGroup(*[node(l, c, w=w, h=0.9, size=size) for l, c in zip(labels, colors)]).arrange(RIGHT, buff=0.55)
    a = VGroup(*[Arrow(b[i].get_right(), b[i + 1].get_left(), buff=0.06, stroke_width=3, color=DIM, max_tip_length_to_length_ratio=0.3) for i in range(len(b) - 1)])
    return b, a


class CheapestFirst(Scene):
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
        # 1 · Three layers, cheapest first
        s = "layers"; self.title(1, "Three layers, cheapest first")
        b, a = pipe(["1  code checks", "2  small model", "model call", "3  output checks"], [GREEN, GOLD, BLUE, VIOLET], w=2.7)
        VGroup(b, a).shift(UP * 0.4)
        h = T("three layers around one model call, cheapest first", 30, INK).shift(UP * 2.6)
        self.go(s, 0, FadeIn(h), FadeIn(b[2]), rt=0.6)
        n0 = VGroup(T("length, card-like numbers", 24, GREEN), T("microseconds", 24, GREEN)).arrange(DOWN, buff=0.1).next_to(b[0], DOWN, buff=0.3)
        self.go(s, 1, FadeIn(b[0]), GrowArrow(a[0]), FadeIn(n0), rt=0.6)
        n1 = VGroup(T("a topic classifier", 24, GOLD), T("yes or no", 24, GOLD)).arrange(DOWN, buff=0.1).next_to(b[1], DOWN, buff=0.3)
        self.mid(s, 1, 0.55, FadeIn(b[1]), GrowArrow(a[1]), FadeIn(n1), rt=0.6)
        n3 = VGroup(T("parses into Answer", 24, VIOLET), T("no card number", 24, VIOLET)).arrange(DOWN, buff=0.1).next_to(b[3], DOWN, buff=0.3)
        self.go(s, 2, GrowArrow(a[2]), FadeIn(b[3]), FadeIn(n3), rt=0.6)
        self.close(s)

        # 2 · What layer two costs
        s = "cost"; self.title(2, "What layer two costs")
        sm = node("2  small model", GOLD, w=3.0).shift(UP * 1.4)
        rq = VGroup(*[Dot(radius=0.1, color=GREEN) for _ in range(12)]).arrange(RIGHT, buff=0.25).shift(LEFT * 0.0 + DOWN * 0.1)
        c = T("one model call on every request, fair ones too", 30, INK).shift(DOWN * 1.0)
        self.go(s, 0, FadeIn(sm), LaggedStart(*[FadeIn(d) for d in rq], lag_ratio=0.1), rt=1.0)
        self.play(FadeIn(c), run_time=0.5)
        sec = T("on a laptop model: about one more second", 28, GOLD).next_to(c, DOWN, buff=0.3)
        self.mid(s, 0, 0.7, FadeIn(sec), rt=0.5)
        tm = T("Time it with the tracer from Tracing. Keep it only if it earns that second.", 28, GREEN).to_edge(DOWN, buff=0.45)
        self.go(s, 1, FadeIn(tm), rt=0.6)
        self.close(s)

        # 3 · Four moves in the kitchen
        s = "kitchen"; self.title(3, "Four moves in the kitchen")
        sd = node("the smoke detector beeps", RED, w=4.8).shift(UP * 2.0)
        self.go(s, 0, FadeIn(sd), rt=0.5)
        mv = VGroup(node("a sign: no dish tonight", GOLD, w=3.0, size=22), node("cook again", GOLD, w=3.0, size=22), node("cook again, less heat", GOLD, w=3.0, size=22), node("clear the kitchen", GOLD, w=3.0, size=22)).arrange(RIGHT, buff=0.3).shift(UP * 0.3)
        self.mid(s, 0, 0.3, LaggedStart(*[FadeIn(m, shift=DOWN * 0.2) for m in mv], lag_ratio=0.6), rt=3.0)
        mp = VGroup(T("refusal", 28, VIOLET), T("retry", 28, VIOLET), T("retry with a note", 28, VIOLET), T("hard stop", 28, VIOLET))
        ar = VGroup()
        for m, p in zip(mp, mv):
            m.next_to(p, DOWN, buff=0.9)
            ar.add(Arrow(p.get_bottom(), m.get_top(), buff=0.1, color=DIM, stroke_width=3))
        self.go(s, 1, LaggedStart(*[AnimationGroup(GrowArrow(x), FadeIn(m)) for x, m in zip(ar, mp)], lag_ratio=0.6), rt=2.6)
        self.close(s)

        # 4 · Failure, retry, reprompt, fatal
        s = "names"; self.title(4, "Failure, retry, reprompt, fatal")
        lc = T("LangChain4j names each move", 30, DIM).shift(UP * 2.6)
        nm = VGroup(*[VGroup(T(a, 32, c), T(b, 26, INK)).arrange(DOWN, buff=0.15) for a, b, c in
                      [("Failure", "refuse with a message", GOLD), ("Retry", "call the model again", BLUE), ("Reprompt", "again, with a note", VIOLET), ("Fatal", "stop at once", RED)]]).arrange(RIGHT, buff=0.7).shift(UP * 1.4)
        self.go(s, 0, FadeIn(lc), LaggedStart(*[FadeIn(n_) for n_ in nm], lag_ratio=0.7), rt=3.2)
        gs = T("the guards script: set messages for input problems, one retry on a bad output", 26, GREEN).shift(DOWN * 0.2)
        self.go(s, 1, FadeIn(gs), rt=0.6)
        w1 = node("a refusal the model writes: can leak hints, can be talked into more", RED, w=10.0, h=0.7, size=24).shift(DOWN * 1.5)
        w2 = node("a string you write in advance cannot", GREEN, w=6.0, h=0.7, size=24).shift(DOWN * 2.5)
        self.go(s, 2, FadeIn(w1), rt=0.5)
        self.mid(s, 2, 0.7, FadeIn(w2), rt=0.5)
        self.close(s)

        # 5 · A statement summary
        s = "statement"; self.title(5, "A statement summary")
        st, md, js = node("fake monthly statement", BLUE, w=4.0), node("model", VIOLET, w=2.0), node("JSON summary", GREEN, w=3.0)
        VGroup(st, md, js).arrange(RIGHT, buff=0.8).shift(UP * 1.9)
        self.go(s, 0, FadeIn(st), rt=0.4)
        self.play(GrowArrow(link(st, md)), FadeIn(md), GrowArrow(link(md, js)), FadeIn(js), run_time=0.8)
        fl = VGroup(*[T(t, 28, RED) for t in ["a card number in the summary", "JSON that does not parse", "a total due that differs from the statement", "a summary over 60 words"]]).arrange(DOWN, buff=0.22, aligned_edge=LEFT).shift(DOWN * 0.3 + LEFT * 1.0)
        hd = T("clear, costly failures:", 28, GOLD).next_to(fl, UP, buff=0.3, aligned_edge=LEFT)
        self.go(s, 1, FadeIn(hd), rt=0.4)
        self.mid(s, 1, 0.25, LaggedStart(*[FadeIn(f) for f in fl], lag_ratio=0.6), rt=2.4)
        tn = T("an unfriendly tone: to an evaluator, since people can argue about it", 26, VIOLET).to_edge(DOWN, buff=0.45)
        self.go(s, 2, FadeIn(tn), rt=0.6)
        self.close(s)

        # 6 · Does the total need a model?
        s = "total"; self.title(6, "Does the total need a model?")
        q = T("Does the total check need a model? Make a guess.", 34, VIOLET).shift(UP * 2.0)
        self.go(s, 0, Write(q), rt=0.9)
        nb = node("statement: new balance", BLUE, w=4.2).shift(LEFT * 3.4 + DOWN * 0.2)
        sm = node("summary: total due", GREEN, w=3.8).shift(RIGHT * 3.4 + DOWN * 0.2)
        eq = MathTex(r"=\,?", font_size=60, color=GOLD)
        cd = T("No. Code reads both, and compares.", 34, GREEN).shift(DOWN * 1.8)
        self.go(s, 1, FadeIn(nb), FadeIn(sm), Write(eq), rt=0.8)
        self.play(Write(cd), run_time=0.8)
        nv = T("Never ask a model whether the model was right.", 28, GOLD).to_edge(DOWN, buff=0.45)
        self.mid(s, 1, 0.55, FadeIn(nv), rt=0.5)
        self.close(s)

        # 7 · Action by cost of mistake
        s = "actions"; self.title(7, "Action by cost of mistake")
        tb = [("card number", "stop and log; never show, never retry", RED), ("bad JSON", "retry once: usually a one-off slip", BLUE),
              ("wrong total", "reprompt: the model fixes a named mistake", VIOLET), ("too long", "trim, in code: no second call", GREEN)]
        rw = VGroup(*[VGroup(T(a, 30, c), T("→", 30, DIM), T(b, 28, INK)) for a, b, c in tb])
        wmax = max(r[0].width for r in rw)
        for r in rw:
            r[1].next_to(r[0], RIGHT, buff=0.35 + wmax - r[0].width); r[2].next_to(r[1], RIGHT, buff=0.35)
        rw.arrange(DOWN, buff=0.45, aligned_edge=LEFT).move_to(ORIGIN)
        self.go(s, 0, FadeIn(rw[0], shift=RIGHT * 0.2), rt=0.5)
        self.go(s, 1, FadeIn(rw[1], shift=RIGHT * 0.2), rt=0.5)
        self.mid(s, 1, 0.5, FadeIn(rw[2], shift=RIGHT * 0.2), rt=0.5)
        self.go(s, 2, FadeIn(rw[3], shift=RIGHT * 0.2), rt=0.5)
        self.close(s)

        # 8 · Order by cost, then test
        s = "order"; self.title(8, "Order by cost, then test")
        b, a = pipe(["schema check", "card check", "total check", "reprompt"], [GREEN, GREEN, BLUE, VIOLET], w=2.7)
        VGroup(b, a).shift(UP * 1.4)
        nf = T("nearly free", 24, GREEN).next_to(VGroup(b[0], b[1]), DOWN, buff=0.3)
        self.go(s, 0, FadeIn(b[0]), FadeIn(b[1]), GrowArrow(a[0]), FadeIn(nf), rt=0.7)
        nj = T("needs the JSON", 24, BLUE).next_to(b[2], DOWN, buff=0.3)
        self.mid(s, 0, 0.65, GrowArrow(a[1]), FadeIn(b[2]), FadeIn(nj), rt=0.6)
        mc = T("a model call", 24, VIOLET).next_to(b[3], DOWN, buff=0.3)
        self.go(s, 1, GrowArrow(a[2]), FadeIn(b[3]), FadeIn(mc), rt=0.6)
        t1 = T("5 fair statements: count the refusals", 28, INK).shift(DOWN * 1.2)
        t2 = T("plant a card number in one: the run must stop", 28, RED).next_to(t1, DOWN, buff=0.3)
        self.mid(s, 1, 0.45, FadeIn(t1), rt=0.5)
        self.mid(s, 1, 0.75, FadeIn(t2), rt=0.5)
        self.close(s)

        # 9 · Cheapest first
        s = "moral"; self.title(9, "Cheapest first")
        b, a = pipe(["code", "small model", "output checks"], [GREEN, GOLD, VIOLET], w=2.8, size=28)
        VGroup(b, a).shift(UP * 1.4)
        self.go(s, 0, LaggedStart(*[FadeIn(x) for x in b], lag_ratio=0.4), Create(a), rt=1.2)
        m = T("Match each action to the cost of the mistake.", 34, GOLD).shift(DOWN * 0.4)
        self.mid(s, 0, 0.55, Write(m), rt=0.8)
        n = T("Next: false positives, and what guardrails cannot do", 28, VIOLET).to_edge(DOWN, buff=0.6)
        self.fin(s, 1, FadeIn(n), rt=0.5)
        self.close(s)
