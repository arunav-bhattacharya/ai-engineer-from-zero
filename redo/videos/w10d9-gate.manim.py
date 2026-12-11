"""3Blue1Brown-style twin of "The eval gate: compare with main" (w10d9-gate), Manim CE with LaTeX.
Each scene waits for its narration lines by their start times in the timeline, and is padded to its exact length.
Facts: a fixed 80% bar misses a drop from 95% to 85%; main saves smoke results as an artifact; the gate blocks two or
more fewer passes than main; 21 cases give about 17 points of error; a 0.5 to 0.6 search score makes 7 of 10 vs 9.
render: TIMELINE=.../w10d9-gate.timeline.json manim -r 2560,1440 --fps 30 w10d9-gate.manim.py EvalGate"""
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


class EvalGate(Scene):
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
        # 1 · Is a fixed bar enough?
        s = "ask"; self.title(1, "Is a fixed bar enough?")
        ax = Line(LEFT * 4, RIGHT * 4, color=DIM).shift(DOWN * 1.4)
        bar = DashedLine(LEFT * 4, RIGHT * 4, color=RED).shift(UP * 0.2)
        bl = T("80%: the runner blocks below", 26, RED).next_to(bar, UP, buff=0.15).align_to(bar, LEFT)
        self.go(s, 0, Create(ax), Create(bar), FadeIn(bl), rt=0.8)
        q = T("Is that bar enough?", 32, GOLD).shift(DOWN * 2.4)
        self.mid(s, 0, 0.6, FadeIn(q), rt=0.4)
        self.close(s)

        # 2 · A drop above the bar
        s = "fixedbar"; self.title(2, "A drop above the bar")
        b, ls, tp = bars([95, 85], ["main", "your change"], [GREEN, GOLD], unit=0.042, w=1.4, buff=2.4, tops=["95%", "85%"])
        g = VGroup(b, ls, tp).shift(DOWN * 0.6)
        base = b[0].get_bottom()[1]
        bar = DashedLine(LEFT * 4.5, RIGHT * 4.5, color=RED).set_y(base + 80 * 0.042)
        bl = T("80%", 24, RED).next_to(bar, RIGHT, buff=0.15)
        self.go(s, 0, GrowFromEdge(b[0], DOWN), FadeIn(ls[0]), FadeIn(tp[0]), Create(bar), FadeIn(bl), rt=0.8)
        self.mid(s, 0, 0.2, GrowFromEdge(b[1], DOWN), FadeIn(ls[1]), FadeIn(tp[1]), rt=0.6)
        op = T("the gate stays open: the bar never moves", 28, RED).to_edge(DOWN, buff=0.4)
        self.mid(s, 0, 0.55, FadeIn(op), rt=0.4)
        self.close(s)

        # 3 · Compare with the last reading
        s = "car"; self.title(3, "Compare with the last reading")
        lr = node("last reading", GOLD, w=2.8).shift(LEFT * 3.4 + UP * 1.4)
        nr = node("new reading", BLUE, w=2.8).shift(RIGHT * 3.4 + UP * 1.4)
        self.go(s, 0, FadeIn(lr), FadeIn(nr), GrowArrow(link(lr, nr)), rt=0.6)
        wb = VGroup(T("a tiny wobble: normal", 28, GREEN), T("a big change: trouble", 28, RED)).arrange(DOWN, buff=0.25).shift(UP * 0.0)
        self.mid(s, 0, 0.5, FadeIn(wb[0]), rt=0.4)
        self.mid(s, 0, 0.75, FadeIn(wb[1]), rt=0.4)
        mp = VGroup(T("last reading = main", 28, GOLD), T("new reading = your pull request", 28, BLUE), T("wobble = noise from run to run", 28, DIM)).arrange(DOWN, buff=0.22).shift(DOWN * 1.9)
        self.go(s, 1, FadeIn(mp[0]), rt=0.4)
        self.mid(s, 1, 0.35, FadeIn(mp[1]), rt=0.4)
        self.mid(s, 1, 0.7, FadeIn(mp[2]), rt=0.4)
        self.close(s)

        # 4 · Compare with main
        s = "steps"; self.title(4, "Compare with main")
        m = node("push to main", GOLD, w=2.8).shift(LEFT * 4.0 + UP * 1.6)
        sm = node("smoke set", GREEN, w=2.4).shift(UP * 1.6)
        ar = node("results artifact", VIOLET, w=3.2).shift(RIGHT * 4.0 + UP * 1.6)
        self.go(s, 0, FadeIn(m), FadeIn(sm), GrowArrow(link(m, sm)), rt=0.6)
        self.mid(s, 0, 0.5, FadeIn(ar), GrowArrow(link(sm, ar)), rt=0.5)
        pr = node("pull request", BLUE, w=2.8).shift(LEFT * 4.0 + DOWN * 0.4)
        s2 = node("same smoke set", GREEN, w=3.0).shift(DOWN * 0.4)
        fl = node("flip lines", RED, w=2.4).shift(RIGHT * 4.0 + DOWN * 0.4)
        self.go(s, 1, FadeIn(pr), FadeIn(s2), GrowArrow(link(pr, s2)), rt=0.6)
        dl = Arrow(ar.get_bottom(), s2.get_top() + RIGHT * 1.0, buff=0.15, color=VIOLET, stroke_width=3)
        self.mid(s, 1, 0.3, GrowArrow(dl), rt=0.5)
        self.mid(s, 1, 0.6, FadeIn(fl), GrowArrow(link(s2, fl)), rt=0.5)
        bk = T("gate: block the merge at two or more fewer passes than main", 28, GOLD).shift(DOWN * 2.2)
        self.go(s, 2, FadeIn(bk), rt=0.5)
        self.close(s)

        # 5 · Why allow one case?
        s = "why"; self.title(5, "Why allow one case?")
        g = T("Why allow one case? Make a guess.", 32, VIOLET).shift(UP * 2.3)
        self.go(s, 0, FadeIn(g), rt=0.5)
        r = VGroup(T("10 cases: each one is worth 10 points", 28, INK), T("a local model wobbles from run to run", 28, INK),
                   T("21 cases: a margin of error of about 17 points", 28, GOLD)).arrange(DOWN, buff=0.25).shift(UP * 0.6)
        self.go(s, 1, FadeIn(r[0]), rt=0.4)
        self.mid(s, 1, 0.35, FadeIn(r[1]), rt=0.4)
        self.mid(s, 1, 0.65, FadeIn(r[2]), rt=0.4)
        f = VGroup(T("one flip: often noise", 28, GREEN), T("two flips the same way: take a look", 28, GOLD), T("must-pass cases (PII, attacks): strict", 28, RED)).arrange(DOWN, buff=0.22).shift(DOWN * 1.5)
        self.go(s, 2, FadeIn(f[0]), rt=0.4)
        self.mid(s, 2, 0.3, FadeIn(f[1]), rt=0.4)
        self.mid(s, 2, 0.6, FadeIn(f[2]), rt=0.4)
        self.close(s)

        # 6 · The smoke set
        s = "smoke"; self.title(6, "The smoke set")
        parts = VGroup(node("golden cases", GOLD, w=2.8), T("+", 36, DIM), node("PII cases", RED, w=2.4), T("+", 36, DIM), node("adversarial cases", VIOLET, w=3.2)).arrange(RIGHT, buff=0.3).shift(UP * 1.2)
        tl = T("ten lines, from your test set, with one search", 28, INK).next_to(parts, DOWN, buff=0.4)
        self.go(s, 0, FadeIn(parts), rt=0.6)
        self.mid(s, 0, 0.5, FadeIn(tl), rt=0.4)
        lk = T("like with like: the same set, the same model, one trial on both sides", 28, GREEN).shift(DOWN * 1.4)
        self.go(s, 1, FadeIn(lk), rt=0.5)
        self.close(s)

        # 7 · Follow one pull request
        s = "walk"; self.title(7, "Follow one pull request")
        ch = T("minimum search score: 0.5 to 0.6", 32, GOLD).shift(UP * 2.3)
        ut = T("unit tests: pass in under a minute (search and model are fakes)", 26, GREEN).shift(UP * 1.4)
        self.go(s, 0, FadeIn(ch), rt=0.5)
        self.mid(s, 0, 0.55, FadeIn(ut), rt=0.4)
        b, ls, tp = bars([9, 7], ["main", "pull request"], [GREEN, RED], unit=0.22, w=1.2, buff=2.0, tops=["9 of 10", "7 of 10"])
        g = VGroup(b, ls, tp).shift(DOWN * 1.1)
        self.go(s, 1, LaggedStart(*[GrowFromEdge(x, DOWN) for x in b], lag_ratio=0.3), FadeIn(ls), FadeIn(tp), rt=0.8)
        bk = VGroup(T("two flips: the gate allows one", 26, RED), T("under 80% too", 26, RED), T("two checks block the merge", 28, GOLD)).arrange(DOWN, buff=0.2).next_to(g, RIGHT, buff=0.8)
        self.mid(s, 1, 0.45, FadeIn(bk[0]), rt=0.4)
        self.mid(s, 1, 0.65, FadeIn(bk[1]), rt=0.4)
        self.mid(s, 1, 0.82, FadeIn(bk[2]), rt=0.4)
        self.close(s)

        # 8 · Read why
        s = "read"; self.title(8, "Read why")
        r = VGroup(T("both questions are real; the docs cover them", 28, INK), T("their best match now falls under 0.6", 28, GOLD), T("so the first gate refuses them", 28, RED)).arrange(DOWN, buff=0.28).shift(UP * 1.2)
        self.go(s, 0, FadeIn(r[0]), rt=0.4)
        self.mid(s, 0, 0.4, FadeIn(r[1]), rt=0.4)
        self.mid(s, 0, 0.7, FadeIn(r[2]), rt=0.4)
        tr = VGroup(T("a higher bar blocks more off-topic questions, and more real ones too", 26, DIM), T("put the threshold back, and push again", 30, GREEN)).arrange(DOWN, buff=0.3).shift(DOWN * 1.3)
        self.go(s, 1, FadeIn(tr[0]), rt=0.4)
        self.mid(s, 1, 0.55, FadeIn(tr[1]), rt=0.4)
        self.close(s)

        # 9 · Compare with main
        s = "moral"; self.title(9, "Compare with main")
        r = VGroup(T("Compare each pull request with main, on the same set.", 30, GOLD), T("Allow one flip. Keep the must-pass cases strict.", 30, GREEN)).arrange(DOWN, buff=0.4).shift(UP * 0.8)
        self.go(s, 0, FadeIn(r[0]), rt=0.5)
        self.mid(s, 0, 0.5, FadeIn(r[1]), rt=0.5)
        nx = T("Next: cost limits and secrets", 28, VIOLET).to_edge(DOWN, buff=0.5)
        self.fin(s, 1, FadeIn(nx), rt=0.5)
        self.close(s)
