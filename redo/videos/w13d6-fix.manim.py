"""3Blue1Brown-style twin of "One change against a baseline, then keep the task" (w13d6-fix), Manim CE with LaTeX.
Each scene waits for its narration lines by their start times in the timeline, and is padded to its exact length.
Facts: pass^3 80% to 87%; salt and lemon at once; Eugene Yan; compare.py lists flips; the repair turn (late fee 2/3 to
3/3, max payment and Bitcoin still fail); never paste eval messages; read 30 of about 100 traces, 8 new tasks, 9 PM.
render: TIMELINE=.../w13d6-fix.timeline.json manim -r 2560,1440 --fps 30 w13d6-fix.manim.py OneChange"""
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


class OneChange(Scene):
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
        # 1 · Does 87% prove it?
        s = "pickup"; self.title(1, "Does 87% prove it?")
        rp = node("repair: the cheapest fix", GREEN, w=4.0).shift(LEFT * 2.8 + UP * 2.0)
        pf = node("proof", BLUE, w=2.2).shift(RIGHT * 2.8 + UP * 2.0)
        self.go(s, 0, FadeIn(rp), FadeIn(pf), GrowArrow(link(rp, pf)), rt=0.6)
        b, ls, tp = bars([80, 87], ["before", "after"], [DIM, GREEN], unit=0.03, w=1.3, buff=2.0, tops=["80%", "87%"])
        g = VGroup(b, ls, tp).shift(LEFT * 2.2 + DOWN * 1.0)
        self.go(s, 1, LaggedStart(*[GrowFromEdge(x, DOWN) for x in b], lag_ratio=0.4), FadeIn(ls), FadeIn(tp), rt=0.8)
        q = T("Does that number prove the fix?", 28, VIOLET).shift(RIGHT * 3.6 + DOWN * 0.8)
        self.mid(s, 1, 0.6, FadeIn(q), rt=0.4)
        self.close(s)

        # 2 · Salt and lemon
        s = "soup"; self.title(2, "Salt and lemon")
        sp = node("soup", GOLD, w=2.0).shift(UP * 1.6)
        ig = VGroup(node("salt", DIM, w=1.8), node("lemon", GOLD, w=1.8)).arrange(RIGHT, buff=5.0).shift(UP * 1.6)
        self.go(s, 0, FadeIn(sp), rt=0.4)
        self.mid(s, 0, 0.3, FadeIn(ig), GrowArrow(Arrow(ig[0].get_right(), sp.get_left(), buff=0.15, color=DIM, stroke_width=3)), GrowArrow(Arrow(ig[1].get_left(), sp.get_right(), buff=0.15, color=DIM, stroke_width=3)), rt=0.6)
        wh = T("tastes better. Which one helps?", 28, VIOLET).shift(UP * 0.3)
        self.mid(s, 0, 0.75, FadeIn(wh), rt=0.4)
        mp = VGroup(T("soup = the helper;  ingredient = one change", 26, GOLD), T("taste test = the eval run;  the pot before = the baseline", 26, GOLD)).arrange(DOWN, buff=0.2).shift(DOWN * 1.4)
        self.go(s, 1, FadeIn(mp[0]), rt=0.4)
        self.mid(s, 1, 0.5, FadeIn(mp[1]), rt=0.4)
        self.close(s)

        # 3 · The scientific method
        s = "loop"; self.title(3, "The scientific method")
        ey = T("Eugene Yan: product evals are the scientific method in disguise", 26, DIM).shift(UP * 2.4)
        self.go(s, 0, FadeIn(ey), rt=0.5)
        st = VGroup(*[node(t, c, w=3.8) for t, c in [("look at the data", BLUE), ("guess the cause", VIOLET), ("one change vs baseline", GOLD), ("measure, read errors", GREEN)]])
        st.arrange_in_grid(2, 2, buff=(1.6, 0.9)).shift(DOWN * 0.3)
        self.go(s, 1, FadeIn(st[0]), rt=0.3)
        self.mid(s, 1, 0.2, GrowArrow(link(st[0], st[1])), FadeIn(st[1]), rt=0.4)
        self.mid(s, 1, 0.4, GrowArrow(Arrow(st[1].get_bottom(), st[3].get_top(), buff=0.12, color=DIM, stroke_width=3, tip_length=0.2)), FadeIn(st[3]), rt=0.4)
        self.mid(s, 1, 0.6, GrowArrow(Arrow(st[3].get_left(), st[2].get_right(), buff=0.12, color=DIM, stroke_width=3, tip_length=0.2)), FadeIn(st[2]), rt=0.4)
        self.mid(s, 1, 0.72, GrowArrow(Arrow(st[2].get_top(), st[0].get_bottom(), buff=0.12, color=DIM, stroke_width=3, tip_length=0.2)), rt=0.4)
        self.close(s)

        # 4 · Read the flips
        s = "flips"; self.title(4, "Read the flips")
        hd = T("80 to 87 can be one fix, or two fixes and one new break", 28, INK).shift(UP * 2.2)
        self.go(s, 0, FadeIn(hd), rt=0.5)
        fl = VGroup(*[VGroup(T(a, 26, INK), T(b, 26, c), T(d, 26, DIM)).arrange(RIGHT, buff=0.5) for a, b, c, d in [("task A", "fixed", GREEN, "3/3"), ("task B", "fixed", GREEN, "3/3"), ("task C", "broke", RED, "1/3")]]).arrange(DOWN, buff=0.25, aligned_edge=LEFT).shift(UP * 0.4)
        self.mid(s, 0, 0.45, LaggedStart(*[FadeIn(x) for x in fl], lag_ratio=0.3), rt=0.9)
        cp = VGroup(T("compare.py lists every task that flips, with its passes out of three", 26, GOLD), T("read the flips before the headline number", 28, GREEN)).arrange(DOWN, buff=0.25).shift(DOWN * 1.6)
        self.go(s, 1, FadeIn(cp[0]), rt=0.4)
        self.mid(s, 1, 0.5, FadeIn(cp[1]), rt=0.4)
        self.close(s)

        # 5 · The repair
        s = "repair"; self.title(5, "The repair")
        g2 = node("gate 2: unknown IDs", RED, w=3.6).shift(LEFT * 4.0 + UP * 2.1)
        ct = node("one correction turn: bad IDs + valid IDs", GOLD, w=5.8).shift(RIGHT * 2.0 + UP * 2.1)
        self.go(s, 0, FadeIn(g2), rt=0.4)
        self.mid(s, 0, 0.4, GrowArrow(link(g2, ct)), FadeIn(ct), rt=0.5)
        rf = T("second reply fails too: refuse as before (mock models)", 24, DIM).shift(UP * 1.1)
        self.go(s, 1, FadeIn(rf), rt=0.4)
        rs = VGroup(VGroup(T("late fee", 26, INK), T("2/3 to 3/3", 26, GREEN)).arrange(RIGHT, buff=0.4),
                    VGroup(T("max payment, Bitcoin", 26, INK), T("still fail: their own changes", 26, RED)).arrange(RIGHT, buff=0.4)).arrange(DOWN, buff=0.25, aligned_edge=LEFT).shift(DOWN * 0.1)
        self.go(s, 2, FadeIn(rs[0]), rt=0.4)
        self.mid(s, 2, 0.5, FadeIn(rs[1]), rt=0.4)
        cs = VGroup(node("answer", BLUE, w=2.0, h=0.7, size=24), node("answer", BLUE, w=2.0, h=0.7, size=24)).arrange(RIGHT, buff=0.3).shift(LEFT * 2.6 + DOWN * 1.8)
        cl = T("one extra local call, on about one late fee turn in three", 24, GOLD).next_to(cs, RIGHT, buff=0.4)
        self.go(s, 3, FadeIn(cs), rt=0.5)
        self.mid(s, 3, 0.4, FadeIn(cl), rt=0.4)
        self.close(s)

        # 6 · One trap
        s = "trap"; self.title(6, "One trap")
        tr = VGroup(node("eval messages", RED, w=3.0), node("the prompt", DIM, w=2.6)).arrange(RIGHT, buff=2.0).shift(UP * 1.6)
        x = Cross(Square(0.6).move_to(tr.get_center()), stroke_color=RED, stroke_width=5)
        self.go(s, 0, FadeIn(tr), GrowArrow(link(tr[0], tr[1])), rt=0.5)
        jm = T("the score jumps; the eval no longer measures anything", 26, RED).shift(UP * 0.3)
        self.mid(s, 0, 0.4, FadeIn(jm), Create(x), rt=0.6)
        ok = VGroup(T("use similar examples instead", 28, GREEN), T("keep a few test cases you never read while you tune", 28, GREEN)).arrange(DOWN, buff=0.25).shift(DOWN * 1.4)
        self.go(s, 1, FadeIn(ok[0]), rt=0.4)
        self.mid(s, 1, 0.4, FadeIn(ok[1]), rt=0.4)
        self.close(s)

        # 7 · Grow the suite
        s = "grow"; self.title(7, "Grow the suite")
        fd = T("fold the fix back into the suite", 28, GOLD).shift(UP * 2.4)
        pl = VGroup(*[Dot(radius=0.07, color=BLUE if i < 30 else DIM) for i in range(100)]).arrange_in_grid(5, 20, buff=0.14).shift(UP * 1.0)
        pt = T("read at least 30 of a pool of about 100 real traces", 24, DIM).next_to(pl, DOWN, buff=0.25)
        self.go(s, 0, FadeIn(fd), rt=0.4)
        self.mid(s, 0, 0.45, FadeIn(pl), FadeIn(pt), rt=0.6)
        nt = T("8 new tasks. What happens to the score? Make a guess.", 26, VIOLET).shift(DOWN * 0.6)
        self.go(s, 1, FadeIn(nt), rt=0.4)
        dp = VGroup(T("it dips: new tasks exist to find new failures", 26, RED), T("cutoff 9 PM fails: the model never compares 9 PM with the 8 PM cutoff", 24, INK)).arrange(DOWN, buff=0.2).shift(DOWN * 1.9)
        self.go(s, 2, FadeIn(dp[0]), rt=0.4)
        self.mid(s, 2, 0.4, FadeIn(dp[1]), rt=0.4)
        self.close(s)

        # 8 · Log it with its numbers
        s = "log"; self.title(8, "Log it with its numbers")
        fm = VGroup(*[node(t, c, w=2.6, h=0.75, size=24) for t, c in [("symptom", RED), ("cause + trace ID", GOLD), ("fix", GREEN), ("guard", BLUE)]]).arrange(RIGHT, buff=0.3).shift(UP * 1.4)
        lb = T("failures.md", 26, DIM).next_to(fm, UP, buff=0.3)
        self.go(s, 0, FadeIn(lb), LaggedStart(*[FadeIn(x) for x in fm], lag_ratio=0.3), rt=1.0)
        sz = T("pass^3 from 80% to 87%, on 15 tasks", 32, GOLD).shift(DOWN * 0.5)
        wh = T("into your README, and into your interviews", 26, INK).next_to(sz, DOWN, buff=0.3)
        self.go(s, 1, FadeIn(sz), rt=0.5)
        self.mid(s, 1, 0.55, FadeIn(wh), rt=0.4)
        self.close(s)

        # 9 · The moral
        s = "moral"; self.title(9, "The moral")
        a = T("Proof only with the flips: late fee 2/3 to 3/3, nothing breaks.", 28, GREEN).shift(UP * 2.0)
        self.go(s, 0, FadeIn(a), rt=0.5)
        r = VGroup(T("one change per run, against a baseline", 28, GOLD), T("read the flips before the score", 28, INK), T("keep every fixed failure in the suite", 28, INK)).arrange(DOWN, buff=0.25).shift(UP * 0.2)
        self.go(s, 1, FadeIn(r[0]), rt=0.4)
        self.mid(s, 1, 0.35, FadeIn(r[1]), rt=0.4)
        self.mid(s, 1, 0.7, FadeIn(r[2]), rt=0.4)
        nx = T("Next, in Ship it: a ship check, a tagged release, one honest number", 26, VIOLET).to_edge(DOWN, buff=0.5)
        self.fin(s, 2, FadeIn(nx), rt=0.5)
        self.close(s)
