"""3Blue1Brown-style twin of "Reading one trace: the wrong late fee" (w10d1-latefee), Manim CE with LaTeX.
Each scene waits for its narration lines by their start times in the timeline, and is padded to its exact length.
The worked example of Tracing: four spans, all ok; the retrieval span holds a stale copy of the fee page ($25, the docs say $30).
render: TIMELINE=.../w10d1-latefee.timeline.json manim -r 2560,1440 --fps 30 w10d1-latefee.manim.py LateFee"""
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


def tree(kids=("rewrite", "search", "answer"), colors=None, top="agent"):
    """One parent span over its child spans, joined by lines."""
    colors = colors or [BLUE] * len(kids)
    p = node(top, VIOLET, w=2.4, h=0.8).shift(UP * 1.2)
    cs = VGroup(*[node(k, c, w=2.4, h=0.8) for k, c in zip(kids, colors)]).arrange(RIGHT, buff=0.7).shift(DOWN * 0.6)
    ls = VGroup(*[Line(p.get_bottom(), c.get_top(), stroke_width=3, color=DIM, buff=0.08) for c in cs])
    return p, cs, ls


def oks(boxes, color=GREEN, text="ok"):
    return VGroup(*[T(text, 26, color).next_to(b, DOWN, buff=0.15) for b in boxes])


class LateFee(Scene):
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
        # 1 · A wrong late fee
        s = "complaint"; self.title(1, "A wrong late fee")
        bot = node("bot: late fee $25", RED, w=4.0, h=1.0, size=32).shift(LEFT * 3 + UP * 1.2)
        doc = node("docs: $30", GREEN, w=3.2, h=1.0, size=32).shift(RIGHT * 3 + UP * 1.2)
        self.go(s, 0, FadeIn(bot, shift=RIGHT * 0.3), rt=0.7)
        self.play(FadeIn(doc, shift=LEFT * 0.3), run_time=0.6)
        http = node("HTTP log: 200 OK", GREEN, w=4.0, h=0.8).shift(LEFT * 3 + DOWN * 1.0)
        dash = node("dashboard of averages", GOLD, w=4.4, h=0.8).shift(RIGHT * 3 + DOWN * 1.0)
        why = T("Neither can say why one answer was wrong.", 32, VIOLET).to_edge(DOWN, buff=0.7)
        self.go(s, 1, FadeIn(http), rt=0.5)
        self.play(FadeIn(dash), run_time=0.5)
        self.play(Write(why), run_time=0.8)
        self.close(s)

        # 2 · Print the trace as a tree
        s = "tree"; self.title(2, "Print the trace as a tree")
        p, cs, ls = tree()
        self.go(s, 0, FadeIn(p), rt=0.5)
        self.play(Create(ls), LaggedStart(*[FadeIn(c) for c in cs], lag_ratio=0.4), run_time=1.2)
        ok = oks(cs); okp = T("ok", 26, GREEN).next_to(p, RIGHT, buff=0.2)
        self.go(s, 1, FadeIn(okp), LaggedStart(*[FadeIn(o) for o in ok], lag_ratio=0.3), rt=0.9)
        n = T("For LLM bugs, an all-ok trace is normal.", 34, GOLD).to_edge(DOWN, buff=0.8)
        self.play(Write(n), run_time=0.8)
        self.close(s)

        # 3 · The first wrong scan
        s = "parcel"; self.title(3, "The first wrong scan")
        dots = VGroup(*[Circle(radius=0.32, stroke_color=c, stroke_width=4, fill_color=c, fill_opacity=0.2) for c in [GREEN, GREEN, RED, GOLD, GOLD]]).arrange(RIGHT, buff=0.9).shift(UP * 1.0)
        arr = VGroup(*[Arrow(dots[i].get_right(), dots[i + 1].get_left(), buff=0.08, stroke_width=3, color=DIM, max_tip_length_to_length_ratio=0.3) for i in range(4)])
        lab = VGroup(*[T(f"scan {i + 1}", 24, DIM).next_to(d, UP, buff=0.18) for i, d in enumerate(dots)])
        self.go(s, 0, LaggedStart(*[FadeIn(d) for d in dots], lag_ratio=0.25), Create(arr), FadeIn(lab), rt=1.4)
        first = T("the first wrong scan", 28, RED).next_to(dots[2], DOWN, buff=0.3)
        self.play(FadeIn(first), run_time=0.5)
        m = VGroup(T("each scan = a span", 30, VIOLET), T("later scans carry the mistake along", 30, GOLD)).arrange(DOWN, buff=0.2).shift(DOWN * 1.0)
        self.go(s, 1, FadeIn(m[0]), rt=0.5)
        self.play(FadeIn(m[1]), run_time=0.5)
        brk = T("Where it breaks: a trace is a tree, and one request can branch.", 30, RED).to_edge(DOWN, buff=0.5)
        self.go(s, 2, FadeIn(brk), rt=0.6)
        side = Circle(radius=0.26, stroke_color=RED, stroke_width=4, fill_color=RED, fill_opacity=0.2).move_to(dots[3].get_center() + DOWN * 1.0 + LEFT * 0.4)
        br = Line(dots[2].get_center(), side.get_center(), stroke_width=3, color=RED, buff=0.3)
        self.play(FadeOut(m), run_time=0.3)
        self.play(Create(br), FadeIn(side), run_time=0.6)
        self.close(s)

        # 4 · Three questions
        s = "three"; self.title(4, "Three questions")
        h = T("Read the trace from the top down", 36, INK).shift(UP * 2.3)
        qs = VGroup(*[VGroup(T(f"<b>{i + 1}</b>", 34, GOLD), T(q, 32)).arrange(RIGHT, buff=0.4) for i, q in enumerate(
            ["Which span went wrong first?", "What did that span receive?", "Where did the time and the tokens go?"])]).arrange(DOWN, buff=0.5, aligned_edge=LEFT)
        self.go(s, 0, Write(h), rt=0.7)
        self.play(FadeIn(qs[0], shift=RIGHT * 0.2), run_time=0.5)
        inh = T("later spans often inherit the mistake", 28, DIM).next_to(qs, DOWN, buff=0.6)
        self.mid(s, 0, 0.6, FadeIn(inh), rt=0.5)
        self.go(s, 1, FadeIn(qs[1], shift=RIGHT * 0.2), rt=0.5)
        self.mid(s, 1, 0.45, FadeIn(qs[2], shift=RIGHT * 0.2), rt=0.5)
        self.close(s)

        # 5 · Which span first?
        s = "guess"; self.title(5, "Which span first?")
        p, cs, ls = tree()
        VGroup(p, cs, ls).shift(UP * 0.4)
        g = T("Make a guess: which span do you open first?", 34, VIOLET).to_edge(DOWN, buff=0.8)
        self.go(s, 0, FadeIn(p), FadeIn(cs), Create(ls), rt=0.8)
        self.play(Write(g), run_time=0.8)
        box = SurroundingRectangle(cs[1], color=GOLD, buff=0.12, stroke_width=5)
        r = T("Retrieval: an answer is only as good as its chunks", 32, GOLD).to_edge(DOWN, buff=0.8)
        self.go(s, 1, Create(box), ReplacementTransform(g, r), rt=0.8)
        ch = node("top chunk: an old fee page, $25", RED, w=6.0, h=0.8).next_to(cs, DOWN, buff=0.5)
        self.go(s, 2, FadeIn(ch, shift=UP * 0.2), FadeOut(r), rt=0.7)
        self.close(s)

        # 6 · Chunks or prompt?
        s = "cause"; self.title(6, "Chunks or prompt?")
        a = VGroup(T("good chunks, bad answer", 30, INK), T("→", 30, DIM), T("the prompt", 30, BLUE)).arrange(RIGHT, buff=0.35)
        b = VGroup(T("bad chunks", 30, INK), T("→", 30, DIM), T("search, or the data", 30, GOLD)).arrange(RIGHT, buff=0.35)
        VGroup(a, b).arrange(DOWN, buff=0.5, aligned_edge=LEFT).shift(UP * 1.4)
        self.go(s, 0, FadeIn(a), rt=0.5)
        self.mid(s, 0, 0.55, FadeIn(b), rt=0.5)
        here = VGroup(node("chunk: $25", RED, w=2.8), node("model quotes it", BLUE, w=3.2), node("answer: $25", RED, w=2.8)).arrange(RIGHT, buff=0.8).shift(DOWN * 0.7)
        ar = VGroup(link(here[0], here[1]), link(here[1], here[2]))
        self.go(s, 1, FadeIn(here), Create(ar), rt=0.9)
        bug = T("The bug is in the data. A prompt change cannot fix it.", 32, GOLD).to_edge(DOWN, buff=0.6)
        self.play(Write(bug), run_time=0.9)
        self.close(s)

        # 7 · Fix the cause, lock it in
        s = "fix"; self.title(7, "Fix the cause, lock it in")
        f1 = VGroup(node("archive the stale file", GREEN, w=4.4), node("run ingest again", GREEN, w=3.6)).arrange(RIGHT, buff=0.8).shift(UP * 1.2)
        self.go(s, 0, FadeIn(f1[0]), rt=0.5)
        a1 = link(f1[0], f1[1])
        self.play(GrowArrow(a1), FadeIn(f1[1]), run_time=0.6)
        t = node("test set: the late fee question", VIOLET, w=6.2).shift(DOWN * 0.4)
        self.go(s, 1, FadeIn(t, shift=UP * 0.2), rt=0.6)
        n = T("The next stale doc fails a test, before a customer sees it.", 30, GOLD).to_edge(DOWN, buff=0.7)
        self.mid(s, 1, 0.45, Write(n), rt=0.9)
        self.close(s)

        # 8 · The new trace
        s = "after"; self.title(8, "The new trace")
        p, cs, ls = tree(colors=[BLUE, GREEN, GREEN])
        VGroup(p, cs, ls).shift(UP * 0.5)
        self.go(s, 0, FadeIn(p), FadeIn(cs), Create(ls), rt=0.8)
        r1 = T("current fee page", 26, GREEN).next_to(cs[1], DOWN, buff=0.2)
        r2 = T("$30", 30, GREEN).next_to(cs[2], DOWN, buff=0.2)
        self.play(FadeIn(r1), FadeIn(r2), run_time=0.6)
        k = T("The trace kept the chunks: the cause took a minute to find.", 30, VIOLET).to_edge(DOWN, buff=0.7)
        self.go(s, 1, Write(k), rt=0.9)
        self.close(s)

        # 9 · One span hides the cause
        s = "mistake"; self.title(9, "One span hides the cause")
        one = node("model call", BLUE, w=2.8).shift(LEFT * 4 + UP * 0.6)
        sym = T("the symptom only", 28, RED).next_to(one, DOWN, buff=0.3)
        self.go(s, 0, FadeIn(one), FadeIn(sym), rt=0.6)
        early = T("most wrong answers start earlier: a stale chunk", 28, GOLD).to_edge(DOWN, buff=1.4)
        self.mid(s, 0, 0.55, FadeIn(early), rt=0.5)
        p, cs, ls = tree(colors=[BLUE, RED, BLUE])
        g = VGroup(p, cs, ls).scale(0.8).shift(RIGHT * 2.4 + UP * 0.9)
        self.go(s, 1, FadeIn(g), rt=0.8)
        m = T("each step gets its own span, under one parent", 30, VIOLET).to_edge(DOWN, buff=0.6)
        self.play(FadeIn(m), run_time=0.5)
        self.close(s)

        # 10 · Find the first wrong step
        s = "moral"; self.title(10, "Find the first wrong step")
        a = T("Every span said ok. The answer was still wrong.", 34, INK).shift(UP * 1.8)
        self.go(s, 0, Write(a), rt=0.9)
        m = T("Read from the top down. Find the first step that went wrong.", 36, GREEN).shift(UP * 0.2)
        self.play(Write(m), run_time=1.0)
        n = T("Next: a few numbers to watch across all your traces", 28, GOLD).to_edge(DOWN, buff=0.6)
        self.fin(s, 1, FadeIn(n), rt=0.5)
        self.close(s)
