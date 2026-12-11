"""3Blue1Brown-style twin of "Models, evals and shipping, mixed together: the recap" (w13d7-review), Manim CE with LaTeX.
Each scene waits for its narration lines by their start times in the timeline, and is padded to its exact length.
Facts: pin up to six repos; the Laszlo Bock formula; a five part post; mixed review answers (spec gap over fine-tuning,
4B at 4 bit about 2 GB plus KV cache, code holds money rules, pass^3 leads, refusal = harmful, localhost in a container).
render: TIMELINE=.../w13d7-review.timeline.json manim -r 2560,1440 --fps 30 w13d7-review.manim.py RecapMixed"""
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


class RecapMixed(Scene):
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
        # 1 · Who sees it?
        s = "pickup"; self.title(1, "Who sees it?")
        tg = node("the tag carries its evidence", GREEN, w=4.4).shift(LEFT * 2.8 + UP * 2.0)
        pp = node("people find it", BLUE, w=2.8).shift(RIGHT * 2.8 + UP * 2.0)
        self.go(s, 0, FadeIn(tg), FadeIn(pp), GrowArrow(link(tg, pp)), rt=0.6)
        q = T("Which small steps finish the project?", 30, VIOLET).shift(DOWN * 0.3)
        self.go(s, 1, FadeIn(q), rt=0.5)
        self.close(s)

        # 2 · Pin it, one line
        s = "pin"; self.title(2, "Pin it, one line")
        rp = VGroup(*[RoundedRectangle(corner_radius=0.12, width=2.0, height=0.9, color=GOLD if i == 0 else DIM, stroke_width=2) for i in range(6)]).arrange_in_grid(2, 3, buff=0.25).shift(LEFT * 3.6 + UP * 1.2)
        cl = T("capstone", 24, GOLD).move_to(rp[0])
        pl = T("pin up to six; capstone first", 24, DIM).next_to(rp, DOWN, buff=0.25)
        self.go(s, 0, FadeIn(rp), FadeIn(cl), FadeIn(pl), rt=0.6)
        fm = VGroup(T("Laszlo Bock:", 26, DIM), T("what you achieve, how you measure it, what you do", 26, GOLD)).arrange(DOWN, buff=0.15).shift(RIGHT * 3.0 + UP * 1.2)
        self.go(s, 1, FadeIn(fm), rt=0.5)
        ex = VGroup(T("pass^3 on a 15 task eval, from 80% to 93%,", 28, INK), T("through a router rule and a citation repair", 28, INK), T("only numbers from your own runs", 24, GREEN)).arrange(DOWN, buff=0.2).shift(DOWN * 1.6)
        self.go(s, 2, FadeIn(ex[:2]), rt=0.5)
        self.mid(s, 2, 0.65, FadeIn(ex[2]), rt=0.4)
        self.close(s)

        # 3 · Post it
        s = "post"; self.title(3, "Post it")
        pt = VGroup(*[node(t, c, w=2.5, h=0.8, size=22) for t, c in [("the problem", BLUE), ("approval GIF", BLUE), ("one number", GOLD), ("failure + fix", RED), ("README link", GREEN)]]).arrange(RIGHT, buff=0.2).shift(UP * 1.4)
        self.go(s, 0, FadeIn(pt[0]), rt=0.3)
        self.mid(s, 0, 0.4, FadeIn(pt[1]), rt=0.3)
        self.go(s, 1, FadeIn(pt[2]), rt=0.3)
        self.mid(s, 1, 0.3, FadeIn(pt[3]), rt=0.3)
        self.mid(s, 1, 0.6, FadeIn(pt[4]), rt=0.3)
        lw = VGroup(T("lead with what broke", 30, RED), T("``Walk me through a production AI system that broke.''", 26, INK), T("your post answers before anyone asks", 26, GREEN)).arrange(DOWN, buff=0.25).shift(DOWN * 1.0)
        self.go(s, 2, FadeIn(lw[0]), rt=0.4)
        self.mid(s, 2, 0.3, FadeIn(lw[1]), rt=0.4)
        self.mid(s, 2, 0.65, FadeIn(lw[2]), rt=0.4)
        self.close(s)

        # 4 · Review: models
        s = "tune"; self.title(4, "Review: models")
        q1 = T("Why not fine-tune the router, instead of a rule in its prompt?", 26, VIOLET).shift(UP * 2.4)
        self.go(s, 0, FadeIn(q1), rt=0.5)
        a1 = VGroup(T("a spec gap: one sentence and a few examples fix it", 24, GREEN), T("fine-tuning needs real pairs and evals first", 24, GREEN)).arrange(DOWN, buff=0.12).next_to(q1, DOWN, buff=0.25)
        self.go(s, 1, FadeIn(a1), rt=0.5)
        q2 = T("Weights of a 4B model at 4 bit?", 26, VIOLET).shift(UP * 0.2)
        self.go(s, 2, FadeIn(q2), rt=0.5)
        b, ls, tp = bars([2], ["weights"], [GREEN], unit=0.6, w=1.4, buff=1.0, tops=["about 2 GB"])
        g = VGroup(b, ls, tp).shift(LEFT * 2.6 + DOWN * 1.9)
        kv = VGroup(T("half a byte per parameter", 24, INK), T("+ the KV cache: grows with context and parallel requests", 24, GOLD)).arrange(DOWN, buff=0.2, aligned_edge=LEFT).shift(RIGHT * 1.8 + DOWN * 1.7)
        self.go(s, 3, GrowFromEdge(b[0], DOWN), FadeIn(ls), FadeIn(tp), rt=0.6)
        self.mid(s, 3, 0.35, FadeIn(kv), rt=0.4)
        self.close(s)

        # 5 · Review: payments and evals
        s = "pay"; self.title(5, "Review: payments and evals")
        q1 = T("Why does the model only propose payments?", 28, VIOLET).shift(UP * 2.4)
        self.go(s, 0, FadeIn(q1), rt=0.5)
        ch = VGroup(node("code: money rules", GOLD, w=3.2), node("a person approves", BLUE, w=3.2), node("executor pays once", GREEN, w=3.4)).arrange(RIGHT, buff=0.5).shift(UP * 1.1)
        ik = T("no prompt can prevent a wrong payment; an idempotency key", 24, DIM).next_to(ch, DOWN, buff=0.25)
        self.go(s, 1, FadeIn(ch[0]), rt=0.4)
        self.mid(s, 1, 0.3, GrowArrow(link(ch[0], ch[1])), FadeIn(ch[1]), rt=0.4)
        self.mid(s, 1, 0.55, GrowArrow(link(ch[1], ch[2])), FadeIn(ch[2]), FadeIn(ik), rt=0.5)
        q2 = T("pass^3 or pass@3: which one leads in the README?", 28, VIOLET).shift(DOWN * 0.9)
        self.go(s, 2, FadeIn(q2), rt=0.5)
        a2 = T("pass^3: every trial must pass; each customer gets one try", 28, GREEN).shift(DOWN * 2.0)
        self.go(s, 3, FadeIn(a2), rt=0.5)
        self.close(s)

        # 6 · Review: screen and deploy
        s = "ship"; self.title(6, "Review: screen and deploy")
        q1 = T("The Haiku screen returns a refusal. What does the helper do?", 26, VIOLET).shift(UP * 2.4)
        self.go(s, 0, FadeIn(q1), rt=0.5)
        a1 = T("it blocks the message: the Claude docs treat a refusal as a harmful verdict", 24, GREEN).next_to(q1, DOWN, buff=0.3)
        self.go(s, 1, FadeIn(a1), rt=0.5)
        q2 = T("Why does the live service call models over the network, not Ollama?", 26, VIOLET).shift(DOWN * 0.1)
        self.go(s, 2, FadeIn(q2), rt=0.5)
        ct = RoundedRectangle(corner_radius=0.2, width=3.6, height=1.3, color=BLUE, stroke_width=2).shift(LEFT * 3.0 + DOWN * 1.6)
        lh = T("localhost = the container", 24, BLUE).move_to(ct)
        ol = node("Ollama on your Mac", DIM, w=3.4).shift(RIGHT * 3.0 + DOWN * 1.6)
        x = Cross(Square(0.6).move_to((ct.get_right() + ol.get_left()) / 2), stroke_color=RED, stroke_width=5)
        self.go(s, 3, FadeIn(ct), FadeIn(lh), FadeIn(ol), rt=0.5)
        self.mid(s, 3, 0.3, Create(x), rt=0.4)
        self.close(s)

        # 7 · The moral
        s = "moral"; self.title(7, "The moral")
        a = T("An answer takes more than a minute? Read that recap again tonight.", 28, GOLD).shift(UP * 2.0)
        self.go(s, 0, FadeIn(a), rt=0.5)
        hp = VGroup(*[node(t, c, w=2.0, h=0.75, size=22) for t, c in [("right model", BLUE), ("honest numbers", GOLD), ("traces", VIOLET), ("guardrails", RED), ("a deploy", GREEN), ("a release", GREEN)]]).arrange(RIGHT, buff=0.15).shift(UP * 0.3)
        self.go(s, 1, LaggedStart(*[FadeIn(x) for x in hp], lag_ratio=0.2), rt=1.0)
        nx = T("Next, in How AI interviews run: these answers become your stories", 26, VIOLET).to_edge(DOWN, buff=0.5)
        self.fin(s, 2, FadeIn(nx), rt=0.5)
        self.close(s)
