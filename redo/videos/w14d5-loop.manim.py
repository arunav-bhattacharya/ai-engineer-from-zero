"""3Blue1Brown-style twin of "The tool loop, and an agent that loops" (w14d5-loop), Manim CE with LaTeX.
Each scene waits for its narration lines by their start times in the timeline, and is padded to its exact length.
Facts: the same status call eight times, then the step cap; the tool loop shape; a None result with no error flag;
a bigger cap does not fix it; the barrier with no sign; an error with a next step ends it in two steps; three guards.
render: TIMELINE=.../w14d5-loop.timeline.json manim -r 2560,1440 --fps 30 w14d5-loop.manim.py ToolLoop"""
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


class ToolLoop(Scene):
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
        # 1 · Why again and again?
        s = "ask"; self.title(1, "Why again and again?")
        q = T("``Did my payment 42 go through?''", 30, INK).shift(UP * 2.2)
        self.go(s, 0, FadeIn(q), rt=0.5)
        cl = VGroup(*[node("status(42)", GOLD, w=1.4, h=0.6, size=18) for _ in range(8)]).arrange(RIGHT, buff=0.12).shift(UP * 0.7)
        cp = T("step cap: the run ends", 26, RED).next_to(cl, DOWN, buff=0.35)
        self.go(s, 1, LaggedStart(*[FadeIn(c) for c in cl], lag_ratio=0.15), rt=1.2)
        self.mid(s, 1, 0.4, FadeIn(cp), rt=0.4)
        wq = T("Why does the model ask again and again?", 28, VIOLET).shift(DOWN * 1.4)
        self.mid(s, 1, 0.6, FadeIn(wq), rt=0.4)
        self.close(s)

        # 2 · The tool loop
        s = "shape"; self.title(2, "The tool loop")
        hd = T("write it from memory in the round", 24, DIM).shift(UP * 2.5)
        self.go(s, 0, FadeIn(hd), rt=0.4)
        lp = VGroup(node("send messages + tools", BLUE, w=3.6), node("stop reason: tool use", GOLD, w=3.6), node("run each tool", VIOLET, w=3.0), node("a result per call, with its ID", GREEN, w=4.2))
        lp.arrange_in_grid(2, 2, buff=(1.2, 1.0)).shift(UP * 0.4)
        self.go(s, 1, FadeIn(lp[0]), rt=0.4)
        self.mid(s, 1, 0.3, GrowArrow(link(lp[0], lp[1])), FadeIn(lp[1]), rt=0.5)
        self.mid(s, 1, 0.65, GrowArrow(Arrow(lp[1].get_bottom(), lp[3].get_top(), buff=0.12, color=DIM, stroke_width=3, tip_length=0.2)), FadeIn(lp[3]), rt=0.5)
        self.go(s, 2, GrowArrow(Arrow(lp[3].get_left(), lp[2].get_right(), buff=0.12, color=DIM, stroke_width=3, tip_length=0.2)), FadeIn(lp[2]), rt=0.5)
        self.mid(s, 2, 0.3, GrowArrow(Arrow(lp[2].get_top(), lp[0].get_bottom(), buff=0.12, color=DIM, stroke_width=3, tip_length=0.2)), rt=0.4)
        et = T("repeat until another stop reason, such as end turn", 26, GOLD).shift(DOWN * 2.2)
        self.mid(s, 2, 0.6, FadeIn(et), rt=0.4)
        self.close(s)

        # 3 · Read the tool
        s = "silent"; self.title(3, "Read the tool")
        tl = node("status(42)", GOLD, w=2.6).shift(LEFT * 3.0 + UP * 1.2)
        rs = node("``None'', no error flag", DIM, w=4.0).shift(RIGHT * 2.6 + UP * 1.2)
        pn = T("payment 42 does not exist", 24, RED).next_to(tl, DOWN, buff=0.3)
        self.go(s, 0, FadeIn(tl), FadeIn(pn), rt=0.5)
        self.mid(s, 0, 0.5, GrowArrow(link(tl, rs)), FadeIn(rs), rt=0.5)
        ms = VGroup(T("to the model: a success that says nothing", 28, INK), T("so it asks again, with the same input", 28, RED)).arrange(DOWN, buff=0.25).shift(DOWN * 1.2)
        self.go(s, 1, FadeIn(ms[0]), rt=0.4)
        self.mid(s, 1, 0.5, FadeIn(ms[1]), rt=0.4)
        self.close(s)

        # 4 · A bigger cap
        s = "obvious"; self.title(4, "A bigger cap")
        fx = VGroup(T("step cap: 8 to 20", 30, GOLD), T("prompt: ``never repeat a call''", 30, GOLD)).arrange(DOWN, buff=0.3).shift(UP * 1.4)
        self.go(s, 0, FadeIn(fx[0]), rt=0.4)
        self.mid(s, 0, 0.5, FadeIn(fx[1]), rt=0.4)
        bd = VGroup(T("the run costs more; the loop comes back with the next odd result", 26, RED), T("the cause still sits in the tool", 28, RED)).arrange(DOWN, buff=0.25).shift(DOWN * 0.8)
        self.go(s, 1, FadeIn(bd[0]), rt=0.4)
        self.mid(s, 1, 0.5, FadeIn(bd[1]), rt=0.4)
        self.close(s)

        # 5 · A barrier with no sign
        s = "barrier"; self.title(5, "A barrier with no sign")
        rd = Circle(radius=1.3, color=DIM, stroke_width=3).shift(LEFT * 2.8 + DOWN * 0.1)
        br = Rectangle(width=0.9, height=0.25, color=RED, fill_opacity=0.8).move_to(rd.point_at_angle(PI / 2))
        car = Dot(radius=0.14, color=BLUE).move_to(rd.point_at_angle(-PI / 2))
        self.go(s, 0, Create(rd), FadeIn(br), FadeIn(car), rt=0.8)
        nv = T("navigator: ``turn left''", 26, GOLD).shift(RIGHT * 2.6 + UP * 1.2)
        self.go(s, 1, FadeIn(nv), MoveAlongPath(car, rd), rt=1.5)
        mp = VGroup(T("barrier = the tool", 26, GOLD), T("no sign = no error flag", 26, GOLD), T("each lap = one more model call", 26, GOLD)).arrange(DOWN, buff=0.2, aligned_edge=LEFT).shift(RIGHT * 2.8 + DOWN * 0.6)
        self.go(s, 2, FadeIn(mp), MoveAlongPath(car, rd), rt=1.5)
        self.close(s)

        # 6 · Put up a sign
        s = "sign"; self.title(6, "Put up a sign")
        er = node("error: no payment 42 for this user; call the list tool", RED, w=7.6).shift(UP * 1.9)
        self.go(s, 0, FadeIn(er), rt=0.5)
        g = T("How many steps does the run take now? Pause and guess.", 28, VIOLET).shift(UP * 0.6)
        self.go(s, 1, FadeIn(g), rt=0.4)
        st = VGroup(node("1 read the error, list payments", BLUE, w=4.8), node("2 answer", GREEN, w=2.4)).arrange(RIGHT, buff=0.6).shift(DOWN * 0.7)
        an = T("``Payment 7, to City Power, is settled.''", 28, GREEN).shift(DOWN * 1.9)
        self.go(s, 2, FadeIn(st[0]), rt=0.4)
        self.mid(s, 2, 0.35, GrowArrow(link(st[0], st[1])), FadeIn(st[1]), rt=0.4)
        self.mid(s, 2, 0.6, FadeIn(an), rt=0.4)
        self.close(s)

        # 7 · Guards in code
        s = "guards"; self.title(7, "Guards in code")
        hd = T("the fix handles this bug; guards in code handle the next one", 26, DIM).shift(UP * 2.4)
        self.go(s, 0, FadeIn(hd), rt=0.4)
        gd = VGroup(*[node(t, c, w=3.8, h=1.0, size=24) for t, c in [("step cap: 8 calls", GOLD), ("repeat check: stop the 3rd identical call", BLUE), ("token budget: checked before each call", VIOLET)]]).arrange(RIGHT, buff=0.3).shift(UP * 0.6)
        for x in gd: x[1].set_width(min(x[1].width, 3.5))
        self.go(s, 1, FadeIn(gd[0]), rt=0.4)
        self.mid(s, 1, 0.5, FadeIn(gd[1]), rt=0.4)
        self.go(s, 2, FadeIn(gd[2]), rt=0.4)
        hp = node("every stop hands the user to a person", GREEN, w=5.6).shift(DOWN * 1.3)
        self.mid(s, 2, 0.6, FadeIn(hp), *[GrowArrow(Arrow(x.get_bottom(), hp.get_top(), buff=0.1, color=DIM, stroke_width=2, tip_length=0.15)) for x in gd], rt=0.6)
        self.close(s)

        # 8 · Why three?
        s = "why"; self.title(8, "Why three?")
        tw = VGroup(VGroup(T("2 identical calls", 28, GREEN), T("can be a fair retry", 24, INK)).arrange(DOWN, buff=0.15), VGroup(T("3 identical calls", 28, RED), T("a loop", 24, INK)).arrange(DOWN, buff=0.15)).arrange(RIGHT, buff=2.0).shift(UP * 1.6)
        self.go(s, 0, FadeIn(tw[0]), rt=0.4)
        self.mid(s, 0, 0.5, FadeIn(tw[1]), rt=0.4)
        sa = T("strong answer: a cap, the other guards, and a way out to a person", 26, GOLD).shift(UP * 0.1)
        self.go(s, 1, FadeIn(sa), rt=0.5)
        rs = T("a looping agent is a retry storm with a model as the client", 28, BLUE).shift(DOWN * 1.3)
        self.go(s, 2, FadeIn(rs), rt=0.5)
        self.close(s)

        # 9 · The moral
        s = "moral"; self.title(9, "The moral")
        a = T("Put up the sign, and count the laps.", 32, GOLD).shift(UP * 1.8)
        self.go(s, 0, FadeIn(a), rt=0.5)
        r = VGroup(T("fix the tool first: a clear error and a next step", 28, GREEN), T("then guards in code, as a second layer", 28, INK)).arrange(DOWN, buff=0.3).shift(UP * 0.2)
        self.go(s, 1, FadeIn(r[0]), rt=0.4)
        self.mid(s, 1, 0.45, FadeIn(r[1]), rt=0.4)
        nx = T("Next, in Talking about your project: your two-minute story", 26, VIOLET).to_edge(DOWN, buff=0.5)
        self.fin(s, 2, FadeIn(nx), rt=0.5)
        self.close(s)
