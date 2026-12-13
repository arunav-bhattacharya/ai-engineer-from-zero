"""3Blue1Brown-style twin of "Numbers that hold up, honest limits, a clean clone" (w13d4-numbers), Manim CE with LaTeX.
Each scene waits for its narration lines by their start times in the timeline, and is padded to its exact length.
Facts: pass^3 96% on 23 tasks (recorded replies), must pass 8 of 8, policy 8 of 9; a car ad names its scratch; model card
fields; name a limit by an input; the Air Canada tribunal case; a fresh clone needs the example envrc and direnv allow.
render: TIMELINE=.../w13d4-numbers.timeline.json manim -r 2560,1440 --fps 30 w13d4-numbers.manim.py HonestNumbers"""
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


class HonestNumbers(Scene):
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
        # 1 · A list of weak spots
        s = "pickup"; self.title(1, "A list of weak spots")
        sc = node("the script owns the numbers", GREEN, w=4.4).shift(LEFT * 2.8 + UP * 2.0)
        wd = node("the words around them", BLUE, w=3.8).shift(RIGHT * 2.8 + UP * 2.0)
        self.go(s, 0, FadeIn(sc), FadeIn(wd), GrowArrow(link(sc, wd)), rt=0.6)
        q = T("Does a list of weak spots in the README cost you the reviewer?", 28, VIOLET).shift(DOWN * 0.3)
        self.go(s, 1, FadeIn(q), rt=0.5)
        self.close(s)

        # 2 · Read the block
        s = "read"; self.title(2, "Read the block")
        hd = T("start from a run, never from memory (recorded replies)", 26, DIM).shift(UP * 2.5)
        p3 = VGroup(T("pass^3", 30, INK), T("96% on 23 tasks", 36, GOLD)).arrange(RIGHT, buff=0.4).shift(UP * 1.5)
        th = T("one task fails at least one trial", 26, RED).next_to(p3, DOWN, buff=0.25)
        self.go(s, 0, FadeIn(hd), FadeIn(p3), rt=0.5)
        self.mid(s, 0, 0.7, FadeIn(th), rt=0.4)
        b, ls, tp = bars([100, 89], ["must pass", "policy"], [GREEN, RED], unit=0.018, w=1.2, buff=2.0, tops=["8 of 8", "8 of 9"])
        g = VGroup(b, ls, tp).shift(LEFT * 3.2 + DOWN * 1.6)
        self.go(s, 1, LaggedStart(*[GrowFromEdge(x, DOWN) for x in b], lag_ratio=0.3), FadeIn(ls), FadeIn(tp), rt=0.8)
        ld = T("lead with the safe part, then name the gap", 26, GOLD).shift(RIGHT * 2.8 + DOWN * 0.6)
        self.mid(s, 1, 0.6, FadeIn(ld), rt=0.4)
        ln = VGroup(T("every money task passes all three trials;", 24, GREEN), T("the policy gaps have known causes", 24, GREEN)).arrange(DOWN, buff=0.15).shift(RIGHT * 2.8 + DOWN * 1.7)
        self.go(s, 2, FadeIn(ln), rt=0.5)
        self.close(s)

        # 3 · Which setup?
        s = "setup"; self.title(3, "Which setup?")
        su = VGroup(node("a local Qwen run", VIOLET, w=3.4), T("can differ from", 26, DIM), node("live: GPT-6 Luna", BLUE, w=3.4)).arrange(RIGHT, buff=0.5).shift(UP * 1.0)
        self.go(s, 0, FadeIn(su), rt=0.6)
        cm = VGroup(node("README", GOLD, w=2.4), T("+", 32, DIM), node("scorecard file", GREEN, w=3.0)).arrange(RIGHT, buff=0.4).shift(DOWN * 0.8)
        cl = T("one commit: the claim and its evidence travel together", 26, INK).next_to(cm, DOWN, buff=0.3)
        self.go(s, 1, FadeIn(cm), rt=0.5)
        self.mid(s, 1, 0.5, FadeIn(cl), rt=0.4)
        self.close(s)

        # 4 · A car ad
        s = "car"; self.title(4, "A car ad")
        ad = node("secondhand car ad", GOLD, w=3.6).shift(UP * 1.8)
        sr = T("``a scratch on the rear door''", 28, RED).next_to(ad, DOWN, buff=0.35)
        tr = T("you trust the rest more: the seller names the flaw first", 26, GREEN).next_to(sr, DOWN, buff=0.3)
        self.go(s, 0, FadeIn(ad), rt=0.4)
        self.mid(s, 0, 0.3, FadeIn(sr), rt=0.4)
        self.mid(s, 0, 0.6, FadeIn(tr), rt=0.4)
        mp = T("ad = README;  scratch = a limitation;  buyer = reviewer", 28, GOLD).shift(DOWN * 1.8)
        self.go(s, 1, FadeIn(mp), rt=0.5)
        self.close(s)

        # 5 · The model card
        s = "card"; self.title(5, "The model card")
        cf = VGroup(*[node(t, c, w=3.6) for t, c in [("intended uses", BLUE), ("limitations", RED), ("evaluation results", GREEN)]]).arrange(RIGHT, buff=0.4).shift(UP * 1.6)
        hf = T("the Hugging Face docs ask for these; they suit any AI project", 24, DIM).next_to(cf, UP, buff=0.3)
        self.go(s, 0, FadeIn(hf), LaggedStart(*[FadeIn(x) for x in cf], lag_ratio=0.3), rt=0.9)
        ex = VGroup(T("intended use: a demo on fake data, not for real payments", 26, BLUE), T("evaluation results: the block the script writes, with its case count", 26, GREEN)).arrange(DOWN, buff=0.3).shift(DOWN * 0.6)
        self.go(s, 1, FadeIn(ex[0]), rt=0.4)
        self.mid(s, 1, 0.5, FadeIn(ex[1]), rt=0.4)
        self.close(s)

        # 6 · Name the input
        s = "limits"; self.title(6, "Name the input")
        bd = T("``may fail on some inputs''", 30, RED).shift(UP * 2.2)
        nt = T("tells a reviewer nothing: name the input that breaks it", 26, DIM).next_to(bd, DOWN, buff=0.25)
        self.go(s, 0, FadeIn(bd), rt=0.4)
        self.mid(s, 0, 0.5, FadeIn(nt), rt=0.4)
        gd = VGroup(T("the router picks one label:", 26, GREEN), T("a message that asks and acts at once takes one path", 26, GREEN)).arrange(DOWN, buff=0.15).shift(DOWN * 0.1)
        self.go(s, 1, FadeIn(gd), rt=0.5)
        ac = VGroup(T("Air Canada: a tribunal makes the airline honor", 26, GOLD), T("a refund policy that its chatbot invented", 26, GOLD)).arrange(DOWN, buff=0.15).shift(DOWN * 1.8)
        self.go(s, 2, FadeIn(ac), rt=0.5)
        self.close(s)

        # 7 · A clean clone
        s = "clone"; self.title(7, "A clean clone")
        st = T("setup steps go stale without a sound", 28, DIM).shift(UP * 2.5)
        self.go(s, 0, FadeIn(st), rt=0.4)
        cl = VGroup(node("new folder", BLUE, w=2.6), node("follow the README exactly", GOLD, w=4.2), node("does it start?", VIOLET, w=2.8)).arrange(RIGHT, buff=0.5).shift(UP * 1.2)
        self.go(s, 1, FadeIn(cl[0]), rt=0.4)
        self.mid(s, 1, 0.3, GrowArrow(link(cl[0], cl[1])), FadeIn(cl[1]), rt=0.5)
        self.mid(s, 1, 0.6, GrowArrow(link(cl[1], cl[2])), FadeIn(cl[2]), rt=0.5)
        ny = VGroup(T("not yet: a fresh clone has no keys", 28, RED), T("copy the example envrc, then run direnv allow", 26, GREEN)).arrange(DOWN, buff=0.2).shift(DOWN * 0.4)
        self.go(s, 2, FadeIn(ny[0]), rt=0.4)
        self.mid(s, 2, 0.4, FadeIn(ny[1]), rt=0.4)
        fx = VGroup(T("fix every failing step, and the README line behind it", 26, INK), T("last check: a fresh AI chat explains the project in three sentences", 24, DIM)).arrange(DOWN, buff=0.2).shift(DOWN * 2.1)
        self.go(s, 3, FadeIn(fx[0]), rt=0.4)
        self.mid(s, 3, 0.45, FadeIn(fx[1]), rt=0.4)
        self.close(s)

        # 8 · The moral
        s = "moral"; self.title(8, "The moral")
        a = T("Limits with inputs show that you know the edges.", 30, GREEN).shift(UP * 2.0)
        self.go(s, 0, FadeIn(a), rt=0.5)
        r = VGroup(T("every number from the eval file", 28, GOLD), T("each limit named by an input that breaks it", 28, INK), T("test the page from a clean clone", 28, INK)).arrange(DOWN, buff=0.25).shift(UP * 0.2)
        self.go(s, 1, FadeIn(r[0]), rt=0.4)
        self.mid(s, 1, 0.35, FadeIn(r[1]), rt=0.4)
        self.mid(s, 1, 0.7, FadeIn(r[2]), rt=0.4)
        nx = T("Next, in Demo notes: one happy path, one handled failure, and the numbers", 26, VIOLET).to_edge(DOWN, buff=0.5)
        self.fin(s, 2, FadeIn(nx), rt=0.5)
        self.close(s)
