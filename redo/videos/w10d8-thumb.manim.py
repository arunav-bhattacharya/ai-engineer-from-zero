"""3Blue1Brown-style twin of "From a thumbs down to a test case" (w10d8-thumb), Manim CE with LaTeX.
Each scene waits for its narration lines by their start times in the timeline, and is padded to its exact length.
Facts: one trace ID in three files (trace, feedback, events); a late-fee vote: the chunk says $30, the answer $25,
so fix the prompt or model and leave search alone; the vote becomes a regression case that fails first, then passes.
render: TIMELINE=.../w10d8-thumb.timeline.json manim -r 2560,1440 --fps 30 w10d8-thumb.manim.py ThumbToTest"""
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


class ThumbToTest(Scene):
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
        # 1 · One thumbs down
        s = "ask"; self.title(1, "One thumbs down")
        a = node("an answer", BLUE, w=3.0).shift(UP * 0.8)
        th = T("thumbs down", 34, RED).next_to(a, RIGHT, buff=0.6)
        self.go(s, 0, FadeIn(a), rt=0.4)
        self.mid(s, 0, 0.3, FadeIn(th, scale=1.3), rt=0.4)
        q = T("What can you do with one vote?", 32, GOLD).shift(DOWN * 1.2)
        self.mid(s, 0, 0.6, FadeIn(q), rt=0.4)
        self.close(s)

        # 2 · Start with the number
        s = "parcel"; self.title(2, "Start with the number")
        c = node("complaint: a missing parcel", RED, w=4.6).shift(LEFT * 3.0 + UP * 1.4)
        n = node("tracking number", GOLD, w=3.2).shift(RIGHT * 3.4 + UP * 1.4)
        self.go(s, 0, FadeIn(c), rt=0.4)
        self.mid(s, 0, 0.3, FadeIn(n), GrowArrow(link(c, n)), rt=0.5)
        wo = T("without it, the courier searches every truck", 26, DIM).shift(UP * 0.2)
        self.mid(s, 0, 0.6, FadeIn(wo), rt=0.4)
        mp = VGroup(T("complaint = thumbs down", 28, RED), T("tracking number = trace ID, from the start event", 28, GOLD)).arrange(DOWN, buff=0.25).shift(DOWN * 1.6)
        self.go(s, 1, FadeIn(mp[0]), rt=0.4)
        self.mid(s, 1, 0.4, FadeIn(mp[1]), rt=0.4)
        self.close(s)

        # 3 · One ID, three files
        s = "files"; self.title(3, "One ID, three files")
        idn = node("trace ID", GOLD, w=2.4).shift(UP * 2.0)
        fs = VGroup(VGroup(node("trace file", BLUE, w=2.8), T("a root span per turn,", 22, DIM), T("chunks, a status", 22, DIM)).arrange(DOWN, buff=0.15),
                    VGroup(node("feedback file", GREEN, w=2.8), T("one line per vote,", 22, DIM), T("score 0 or 1", 22, DIM)).arrange(DOWN, buff=0.15),
                    VGroup(node("events file", VIOLET, w=2.8), T("quiet signals:", 22, DIM), T("stop, regenerate", 22, DIM)).arrange(DOWN, buff=0.15)).arrange(RIGHT, buff=0.8, aligned_edge=UP).shift(DOWN * 0.5)
        self.go(s, 0, FadeIn(idn), FadeIn(fs[0]), GrowArrow(Arrow(idn.get_bottom(), fs[0][0].get_top(), buff=0.12, color=DIM, stroke_width=3, tip_length=0.2, max_tip_length_to_length_ratio=0.5)), rt=0.6)
        self.go(s, 1, FadeIn(fs[1]), GrowArrow(Arrow(idn.get_bottom(), fs[1][0].get_top(), buff=0.12, color=DIM, stroke_width=3, tip_length=0.2, max_tip_length_to_length_ratio=0.5)), rt=0.5)
        self.mid(s, 1, 0.5, FadeIn(fs[2]), GrowArrow(Arrow(idn.get_bottom(), fs[2][0].get_top(), buff=0.12, color=DIM, stroke_width=3, tip_length=0.2, max_tip_length_to_length_ratio=0.5)), rt=0.5)
        mk = T("before any write: card numbers in the question get a mask", 26, GOLD).to_edge(DOWN, buff=0.5)
        self.go(s, 2, FadeIn(mk), rt=0.5)
        self.close(s)

        # 4 · Follow one vote
        s = "vote"; self.title(4, "Follow one vote")
        q = T("``How much is the late fee?''", 30, INK).shift(UP * 2.2)
        a = T("The late fee is $25. [1]", 30, BLUE).shift(UP * 1.2)
        th = T("thumbs down", 28, RED).next_to(a, RIGHT, buff=0.6)
        self.go(s, 0, FadeIn(q), rt=0.4)
        self.mid(s, 0, 0.35, FadeIn(a), rt=0.5)
        self.mid(s, 0, 0.75, FadeIn(th), rt=0.4)
        sr = node("search the trace file for the trace ID", GOLD, w=6.2).shift(DOWN * 0.4)
        rs = T("the root span: what search returned, and what the bot said", 26, INK).shift(DOWN * 1.6)
        self.go(s, 1, FadeIn(sr), rt=0.5)
        self.mid(s, 1, 0.45, FadeIn(rs), rt=0.4)
        self.close(s)

        # 5 · Which step went wrong?
        s = "read"; self.title(5, "Which step went wrong?")
        g = T("Which step goes wrong first? Make a guess.", 32, VIOLET).shift(UP * 2.3)
        self.go(s, 0, FadeIn(g), rt=0.5)
        sr = VGroup(node("search", GREEN, w=2.2), T("right chunk: fee amount, $30", 26, GREEN)).arrange(DOWN, buff=0.25).shift(LEFT * 3.0 + UP * 0.5)
        an = VGroup(node("answer", RED, w=2.2), T("says $25: contradicts a good chunk", 26, RED)).arrange(DOWN, buff=0.25).shift(RIGHT * 3.0 + UP * 0.5)
        self.go(s, 1, FadeIn(sr), rt=0.5)
        self.mid(s, 1, 0.45, FadeIn(an), GrowArrow(Arrow(sr[0].get_right(), an[0].get_left(), buff=0.2, color=DIM, stroke_width=3)), rt=0.6)
        fx = T("fix the prompt or the model; leave search alone", 30, GOLD).shift(DOWN * 1.8)
        self.go(s, 2, FadeIn(fx), rt=0.5)
        self.close(s)

        # 6 · A new eval case
        s = "case"; self.title(6, "A new eval case")
        cs = node("regression case: the question, word for word, tagged with its source", BLUE, w=9.4).shift(UP * 1.8)
        self.go(s, 0, FadeIn(cs), rt=0.5)
        st = VGroup(VGroup(T("run", 28, INK), T("FAIL", 32, RED)).arrange(DOWN, buff=0.2), VGroup(T("fix the prompt", 28, INK), T("", 32, INK)).arrange(DOWN, buff=0.2),
                    VGroup(T("run again", 28, INK), T("PASS", 32, GREEN)).arrange(DOWN, buff=0.2)).arrange(RIGHT, buff=1.6).shift(DOWN * 0.4)
        self.go(s, 1, FadeIn(st[0]), rt=0.4)
        self.mid(s, 1, 0.45, FadeIn(st[1]), rt=0.4)
        self.mid(s, 1, 0.75, FadeIn(st[2]), rt=0.4)
        self.close(s)

        # 7 · Close the loop
        s = "tell"; self.title(7, "Close the loop")
        a = T("Google guidebook: tell people what their feedback changes", 28, GREEN).shift(UP * 1.8)
        b = VGroup(node("copy button", GOLD, w=2.8), T("the one event Streamlit cannot see: copying happens in the browser", 24, DIM)).arrange(DOWN, buff=0.3).shift(DOWN * 0.1)
        self.go(s, 0, FadeIn(a), rt=0.5)
        self.mid(s, 0, 0.5, FadeIn(b), rt=0.5)
        uf = T("more in User feedback: which signals to trust", 28, VIOLET).shift(DOWN * 2.0)
        self.go(s, 1, FadeIn(uf), rt=0.5)
        self.close(s)

        # 8 · Vote, trace, test
        s = "moral"; self.title(8, "Vote, trace, test")
        ch = VGroup(node("vote", RED, w=2.0), node("trace", GOLD, w=2.0), node("test", GREEN, w=2.0)).arrange(RIGHT, buff=1.2).shift(UP * 0.4)
        ky = T("thumbs to the feedback file, stops to the events file: the trace ID is the key", 26, INK).shift(UP * 2.0)
        self.go(s, 0, FadeIn(ky), rt=0.5)
        self.mid(s, 0, 0.5, FadeIn(ch[0]), rt=0.3)
        self.mid(s, 0, 0.65, GrowArrow(link(ch[0], ch[1])), FadeIn(ch[1]), rt=0.4)
        self.mid(s, 0, 0.82, GrowArrow(link(ch[1], ch[2])), FadeIn(ch[2]), rt=0.4)
        nx = T("Next: Streamlit, plain HTML, Gradio or Chainlit", 28, VIOLET).to_edge(DOWN, buff=0.5)
        self.fin(s, 1, FadeIn(nx), rt=0.5)
        self.close(s)
