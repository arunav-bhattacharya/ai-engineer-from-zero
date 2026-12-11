"""3Blue1Brown-style twin of "Two internals answers, one minute each" (w14d4-inside), Manim CE with LaTeX.
Each scene waits for its narration lines by their start times in the timeline, and is padded to its exact length.
Facts: the four moves; Llama 3 8B has no encoder, 32 blocks, a 4096 wide vector; the notes file; KV bytes per token
2 x layers x KV heads x head size x bytes = 128 KiB; 128k tokens = 16 GiB; PagedAttention, sliding window, FlashAttention.
render: TIMELINE=.../w14d4-inside.timeline.json manim -r 2560,1440 --fps 30 w14d4-inside.manim.py InternalsAnswers"""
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


class InternalsAnswers(Scene):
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
        q1 = T("``Walk me through a transformer.''", 32, GOLD).shift(UP * 1.8)
        self.go(s, 0, FadeIn(q1), rt=0.5)
        q2 = T("``How big is the KV cache, and how does serving manage it?''", 28, BLUE).shift(UP * 0.6)
        self.go(s, 1, FadeIn(q2), rt=0.5)
        q3 = T("Can the same four moves carry an internals answer?", 28, VIOLET).shift(DOWN * 0.8)
        self.go(s, 2, FadeIn(q3), rt=0.5)
        self.close(s)

        # 2 · What you know
        s = "familiar"; self.title(2, "What you know")
        hd = T("explain a service to a new engineer", 26, DIM).shift(UP * 2.4)
        self.go(s, 0, FadeIn(hd), rt=0.4)
        pt = VGroup(*[node(t, BLUE, w=2.4) for t in ["edge", "service", "database"]]).arrange(RIGHT, buff=0.9).shift(UP * 0.9)
        self.go(s, 1, FadeIn(pt[0]), rt=0.3)
        self.mid(s, 1, 0.2, GrowArrow(link(pt[0], pt[1])), FadeIn(pt[1]), rt=0.4)
        self.mid(s, 1, 0.45, GrowArrow(link(pt[1], pt[2])), FadeIn(pt[2]), rt=0.4)
        op = T("one path, in order", 26, INK).next_to(pt, DOWN, buff=0.3)
        self.mid(s, 1, 0.7, FadeIn(op), rt=0.4)
        nb = VGroup(T("one number from production", 28, GOLD), T("the part that hurts at scale", 28, RED)).arrange(RIGHT, buff=1.0).shift(DOWN * 1.3)
        self.go(s, 2, FadeIn(nb[0]), rt=0.4)
        self.mid(s, 2, 0.4, FadeIn(nb[1]), rt=0.4)
        self.close(s)

        # 3 · The paper answer
        s = "break"; self.title(3, "The paper answer")
        en = node("encoder", DIM, w=2.6).shift(LEFT * 2.0 + UP * 1.4)
        de = node("decoder", DIM, w=2.6).shift(RIGHT * 2.0 + UP * 1.4)
        self.go(s, 0, FadeIn(en), FadeIn(de), GrowArrow(link(en, de)), rt=0.6)
        tn = T("two minutes: ten boxes, not one number", 26, RED).shift(DOWN * 0.1)
        self.go(s, 1, FadeIn(tn), rt=0.4)
        x = Cross(en, stroke_color=RED, stroke_width=4)
        ll = T("Llama 3 8B, the model in this lesson, has no encoder at all", 26, GOLD).shift(DOWN * 1.1)
        self.go(s, 2, Create(x), FadeIn(ll), rt=0.6)
        wn = T("they wanted the model that you actually run", 26, INK).shift(DOWN * 2.1)
        self.go(s, 3, FadeIn(wn), rt=0.5)
        self.close(s)

        # 4 · The notes file
        s = "analogy"; self.title(4, "The notes file")
        nf = VGroup(*[Rectangle(width=4.0, height=0.32, stroke_width=0, fill_color=BLUE, fill_opacity=0.35 + 0.1 * i) for i in range(5)]).arrange(DOWN, buff=0.1).shift(LEFT * 3.2 + UP * 0.8)
        hd = T("a long meeting with a notes file", 26, DIM).shift(UP * 2.5)
        self.go(s, 0, FadeIn(hd), rt=0.4)
        self.go(s, 1, LaggedStart(*[FadeIn(r) for r in nf[:3]], lag_ratio=0.3), rt=0.8)
        rd = T("read all earlier notes, then add one line", 24, INK).shift(RIGHT * 2.8 + UP * 1.2)
        self.mid(s, 1, 0.4, FadeIn(rd), rt=0.4)
        self.go(s, 2, FadeIn(nf[3]), rt=0.4)
        gr = T("never rewritten, but grows with every speaker", 24, INK).shift(RIGHT * 2.8 + UP * 0.5)
        self.mid(s, 2, 0.4, FadeIn(nf[4]), FadeIn(gr), rt=0.5)
        mp = T("speaker = token;  reading earlier notes = attention;  notes file = KV cache", 24, GOLD).shift(DOWN * 1.2)
        self.go(s, 3, FadeIn(mp), rt=0.5)
        br = T("breaks: a model keeps one file for every layer, so the cache grows fast", 24, RED).shift(DOWN * 2.2)
        self.go(s, 4, FadeIn(br), rt=0.5)
        self.close(s)

        # 5 · The transformer
        s = "name"; self.title(5, "The transformer")
        mv = VGroup(*[node(t, c, w=2.6, h=0.7, size=24) for t, c in [("define it", BLUE), ("the parts", VIOLET), ("one number", GOLD), ("the cost", RED)]]).arrange(RIGHT, buff=0.3).shift(UP * 2.4)
        self.go(s, 0, LaggedStart(*[FadeIn(m) for m in mv], lag_ratio=0.2), rt=0.8)
        df = T("token to vector; a stack of the same block; the last vector picks the next token", 22, INK).shift(UP * 1.3)
        self.go(s, 1, FadeIn(df), Indicate(mv[0], color=BLUE), rt=0.6)
        bl = VGroup(*[node(t, VIOLET, w=2.2, h=0.65, size=22) for t in ["RMSNorm", "attention", "RMSNorm", "MLP"]]).arrange(RIGHT, buff=0.3).shift(UP * 0.2)
        self.go(s, 2, FadeIn(bl[1]), FadeIn(bl[3]), Indicate(mv[1], color=VIOLET), rt=0.6)
        rp = T("residual adds each result to its input; RoPE turns queries and keys by an angle", 22, INK).shift(DOWN * 0.7)
        self.go(s, 3, FadeIn(bl[0]), FadeIn(bl[2]), FadeIn(rp), rt=0.6)
        n1 = T("Llama 3 8B: 32 blocks, a vector of 4096 numbers", 28, GOLD).shift(DOWN * 1.6)
        self.go(s, 4, FadeIn(n1), Indicate(mv[2], color=GOLD), rt=0.6)
        c1 = T("attention work grows with the square of the context", 26, RED).shift(DOWN * 2.5)
        self.go(s, 5, FadeIn(c1), Indicate(mv[3], color=RED), rt=0.6)
        self.close(s)

        # 6 · Make a guess
        s = "predict"; self.title(6, "Make a guess")
        hd = T("that cost is why the KV cache exists", 26, DIM).shift(UP * 2.5)
        self.go(s, 0, FadeIn(hd), rt=0.4)
        fm = T("bytes per token = 2 x layers x KV heads x head size x bytes", 30, GOLD).shift(UP * 1.5)
        self.go(s, 1, FadeIn(fm), rt=0.5)
        r1 = T("Llama 3 8B: 128 KiB per token", 30, BLUE).shift(UP * 0.4)
        self.go(s, 2, FadeIn(r1), rt=0.5)
        g = VGroup(T("Llama 3.1 8B, the same shape, up to 128,000 tokens:", 24, VIOLET), T("memory for one full request? Make a guess.", 24, VIOLET)).arrange(DOWN, buff=0.12).shift(DOWN * 0.7)
        self.go(s, 3, FadeIn(g), rt=0.5)
        a = T("16 GiB for one request: the cache sets how many fit next to the weights", 26, RED).shift(DOWN * 1.9)
        self.go(s, 4, FadeIn(a), rt=0.5)
        self.close(s)

        # 7 · Three fixes
        s = "guard"; self.title(7, "Three fixes")
        hd = T("serving cuts that cost in three ways", 26, DIM).shift(UP * 2.5)
        self.go(s, 0, FadeIn(hd), rt=0.4)
        fx = VGroup(*[VGroup(node(a, c, w=3.6), T(b, 24, INK)).arrange(RIGHT, buff=0.4) for a, b, c in [
            ("PagedAttention", "small blocks: a request wastes at most one block", BLUE),
            ("sliding window", "only the last tokens in most layers: the size stays flat", VIOLET),
            ("FlashAttention", "tiles: the big score matrix never goes to GPU memory", GREEN)]]).arrange(DOWN, buff=0.35, aligned_edge=LEFT).shift(UP * 0.2)
        self.go(s, 1, FadeIn(fx[0]), rt=0.5)
        self.go(s, 2, FadeIn(fx[1]), rt=0.5)
        self.go(s, 3, FadeIn(fx[2]), rt=0.5)
        tr = T("trap: FlashAttention cuts memory traffic, not the size of the cache", 26, RED).shift(DOWN * 2.1)
        self.go(s, 4, FadeIn(tr), rt=0.5)
        self.close(s)

        # 8 · The moral
        s = "moral"; self.title(8, "The moral")
        q = T("Can the four moves carry an internals answer?", 28, VIOLET).shift(UP * 2.0)
        self.go(s, 0, FadeIn(q), rt=0.5)
        a = T("Yes: define it, walk one path through the parts, one number, end on the cost", 24, INK).shift(UP * 0.9)
        self.go(s, 1, FadeIn(a), rt=0.5)
        m = T("One path, one number, one cost.", 32, GOLD).shift(DOWN * 0.3)
        self.go(s, 2, FadeIn(m), rt=0.5)
        nx = T("Next, in Coding drill: the coding rounds", 26, VIOLET).to_edge(DOWN, buff=0.5)
        self.fin(s, 3, FadeIn(nx), rt=0.5)
        self.close(s)
