"""3Blue1Brown-style twin of "Add, normalize, then widen: where the numbers live" (w02d9-params), Manim CE with LaTeX.
Each scene waits for its narration lines by their start times in the timeline, and is padded to its exact length.
Llama 3 8B: RMS norm before each half (pre-norm); SwiGLU widens 4,096 to 14,336 (gate and up), down back to 4,096.
Per layer: feed-forward about 176M, attention about 42M, two norms 8,192, RoPE 0. 32 layers about 6.98B; embedding and
separate output head about 1.05B; total 8.03B. Tiny block: attention 256, feed-forward 384.
render: TIMELINE=.../w02d9-params.timeline.json manim -r 2560,1440 --fps 30 w02d9-params.manim.py WhereNumbersLive"""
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


def chain(labels, colors, w=2.6, buff=0.8):
    boxes = VGroup(*[node(t, c, w=w) for t, c in zip(labels, colors)]).arrange(RIGHT, buff=buff)
    arrows = VGroup(*[Arrow(boxes[i].get_right(), boxes[i + 1].get_left(), buff=0.06, stroke_width=3, color=DIM,
                            max_tip_length_to_length_ratio=0.3) for i in range(len(boxes) - 1)])
    return boxes, arrows

def arr(a, b, color=DIM, buff=0.1, sw=3):
    return Arrow(a.get_right(), b.get_left(), buff=buff, stroke_width=sw, color=color, max_tip_length_to_length_ratio=0.25)


def darr(a, b, color=DIM, buff=0.1, sw=3):
    return Arrow(a.get_bottom(), b.get_top(), buff=buff, stroke_width=sw, color=color, max_tip_length_to_length_ratio=0.25)


def card(head, lines, color, w=4.2, size=26, hsize=30):
    body = VGroup(T(f"<b>{head}</b>", hsize, color), *[T(l, size, INK) for l in lines]).arrange(DOWN, buff=0.16)
    box = RoundedRectangle(corner_radius=0.18, width=max(w, body.width + 0.5), height=body.height + 0.5, stroke_color=color,
                           stroke_width=3, fill_color=color, fill_opacity=0.10)
    return VGroup(box, body.move_to(box))


def numbered(items, size=30, buff=0.45, ncolor=GOLD):
    return VGroup(*[VGroup(T(f"<b>{n + 1}</b>", size + 2, ncolor), T(t, size, c)).arrange(RIGHT, buff=0.35)
                    for n, (t, c) in enumerate(items)]).arrange(DOWN, buff=buff, aligned_edge=LEFT)


def toks(pieces, color, size=26, h=0.6, pad=0.25, buff=0.08):
    out = VGroup()
    for p in pieces:
        t = Tex(p[1:], font_size=size, color=INK) if p.startswith("!") else (T(p, size) if p else T(" ", size))
        w = max(0.45, t.width + pad)
        box = Rectangle(width=w, height=h, stroke_color=color, stroke_width=2.5, fill_color=color, fill_opacity=0.18)
        out.add(VGroup(box, t.move_to(box)))
    return out.arrange(RIGHT, buff=buff)


def barchart(vals, labels, colors, unit=1.0, w=1.1, buff=0.9, size=26):
    bars = VGroup(*[Rectangle(width=w, height=max(0.02, v * unit), stroke_width=0, fill_color=c, fill_opacity=0.85)
                    for v, c in zip(vals, colors)]).arrange(RIGHT, buff=buff, aligned_edge=DOWN)
    labs = VGroup(*[T(l, size, INK).next_to(b, DOWN, buff=0.2) for l, b in zip(labels, bars)])
    return bars, labs


def strike(m, color=RED):
    return Line(m.get_left() + LEFT * 0.1, m.get_right() + RIGHT * 0.1, color=color, stroke_width=5)

class WhereNumbersLive(Scene):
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

    def close(self, sid):
        self.until(SC[sid]["end"] - 0.55)
        if self.mobjects:
            self.play(*[FadeOut(m) for m in self.mobjects], run_time=0.45)
        self.until(SC[sid]["end"])

    def title(self, n, text):
        self.add(T(f"<b>{n}</b>    {text}", 28, DIM).to_corner(UL, buff=0.45))

    def construct(self):
        # 1 · Where do the numbers sit?
        s = "ask"; self.title(1, "Where do the numbers sit?")
        at = Rectangle(width=4.4, height=0.9, stroke_color=BLUE, fill_color=BLUE, fill_opacity=0.25)
        ff = Rectangle(width=4.4, height=0.9, stroke_color=GOLD, fill_color=GOLD, fill_opacity=0.25)
        blk = VGroup(at, ff).arrange(DOWN, buff=0.08).shift(LEFT * 2.6 + UP * 0.3)
        la = T("Attention", 28, BLUE).move_to(at); lf = T("Feed-forward network", 28, GOLD).move_to(ff)
        bl = T("one block: two halves", 22, DIM).next_to(blk, UP, buff=0.2)
        self.go(s, 0, FadeIn(blk), FadeIn(la), FadeIn(lf), FadeIn(bl), rt=0.8)
        fm = T("the famous name", 24, BLUE).next_to(at, RIGHT, buff=0.4)
        q = T("Where do the numbers sit? Tiny block, and Llama 3 8B", 28, VIOLET).shift(DOWN * 1.8)
        self.go(s, 1, FadeIn(fm), rt=0.4)
        self.mid(s, 1, 0.5, Write(q), rt=0.8)
        self.close(s)

        # 2 · Norm, work, add back
        s = "pattern"; self.title(2, "Norm, work, add back")
        x = node("x: the input", INK, w=2.6, size=24).shift(LEFT * 5.0 + DOWN * 0.6)
        nm = node("Norm", VIOLET, w=1.8, size=24).shift(LEFT * 1.8 + UP * 1.0)
        wk = node("The work", BLUE, w=2.2, size=24).shift(RIGHT * 1.2 + UP * 1.0)
        sm = node("x + the change", GREEN, w=3.0, size=24).shift(RIGHT * 4.4 + DOWN * 0.6)
        a1 = Arrow(x.get_top(), nm.get_left(), buff=0.1, color=DIM, stroke_width=3)
        a2 = arr(nm, wk); a3 = Arrow(wk.get_right(), sm.get_top(), buff=0.1, color=DIM, stroke_width=3)
        a4 = Arrow(x.get_right(), sm.get_left(), buff=0.1, color=GOLD, stroke_width=4)
        self.go(s, 0, FadeIn(x), rt=0.4)
        self.mid(s, 0, 0.2, FadeIn(nm), Create(a1), rt=0.5)
        self.mid(s, 0, 0.4, FadeIn(wk), Create(a2), rt=0.5)
        self.mid(s, 0, 0.6, FadeIn(sm), Create(a3), Create(a4), rt=0.6)
        ta = T("The add", 26, GOLD).next_to(a4, DOWN, buff=0.2)
        tn = T("The norm", 26, VIOLET).next_to(nm, UP, buff=0.2)
        self.go(s, 1, FadeIn(ta), FadeIn(tn), Indicate(a4, color=GOLD), Indicate(nm, color=VIOLET), rt=0.8)
        self.close(s)

        # 3 · One document, 32 reviewers
        s = "doc"; self.title(3, "One document, 32 reviewers")
        doc = VGroup(Rectangle(width=1.6, height=2.0, stroke_color=INK, fill_color=INK, fill_opacity=0.06),
                     VGroup(*[Line(LEFT * 0.55, RIGHT * 0.55, color=DIM, stroke_width=3) for _ in range(5)]).arrange(DOWN, buff=0.22)).arrange(ORIGIN).shift(LEFT * 5.4 + UP * 1.2)
        dl = T("The document", 22, INK).next_to(doc, DOWN, buff=0.15)
        names = ["Layer 1", "Layer 2", "...", "Layer 32"]
        rv = VGroup(*[node(n, BLUE, w=1.8, h=0.8, size=22) if n != "..." else T("...", 30, DIM) for n in names]).arrange(RIGHT, buff=0.55).shift(RIGHT * 1.0 + UP * 1.2)
        ch = VGroup(*[T("+ change", 20, GREEN).next_to(rv[i], UP, buff=0.15) for i in (0, 1, 3)])
        self.go(s, 0, FadeIn(doc), FadeIn(dl), LaggedStart(*[FadeIn(r) for r in rv], lag_ratio=0.2), rt=1.0)
        self.mid(s, 0, 0.55, LaggedStart(*[FadeIn(c, shift=DOWN * 0.15) for c in ch], lag_ratio=0.3), rt=0.8)
        pairs = [("a reviewer", "a layer"), ("an edit", "the change it adds"), ("the add", "the residual connection")]
        rows = VGroup(*[VGroup(T(x, 22, GOLD), MathTex(r"\rightarrow", color=DIM), T(y, 22, BLUE)).arrange(RIGHT, buff=0.2) for x, y in pairs]).arrange(RIGHT, buff=0.5).shift(DOWN * 0.55)
        for i in range(3):
            self.mid(s, 1, 0.15 + 0.25 * i, FadeIn(rows[i], shift=UP * 0.15), rt=0.45)
        sg = T("the signal passes through; the gradient flows back through the adds", 22, GREEN).shift(DOWN * 1.3)
        self.go(s, 2, FadeIn(sg), rt=0.5)
        mk = VGroup(*[Square(0.22, stroke_color=BG, stroke_width=1, fill_color=(RED if c <= r else INK), fill_opacity=(0.8 if c <= r else 0.08)) for r in range(5) for c in range(5)]).arrange_in_grid(5, 5, buff=0.02).shift(LEFT * 2.6 + DOWN * 2.6)
        br = T("Attention: earlier tokens only", 24, RED).next_to(mk, RIGHT, buff=0.3)
        self.go(s, 3, FadeIn(mk), FadeIn(br), rt=0.6)
        self.close(s)

        # 4 · RMS norm, before each half
        s = "norm"; self.title(4, "RMS norm, before each half")
        h = T("A norm keeps the numbers in a stable range", 30, INK).shift(UP * 2.4)
        vals = [2.4, -1.6, 3.0, -0.6, 1.8, -2.6]
        base = Line(LEFT * 1.6, RIGHT * 1.6, color=DIM).shift(LEFT * 4.0 + UP * 0.6)
        bars = VGroup(*[Rectangle(width=0.36, height=abs(v) * 0.45, stroke_width=0, fill_color=BLUE, fill_opacity=0.85) for v in vals]).arrange(RIGHT, buff=0.12)
        bars.move_to(base)
        for b, v in zip(bars, vals):
            b.shift(UP * np.sign(v) * b.height / 2)
        vl = T("One token vector", 22, DIM).next_to(base, DOWN, buff=1.4)
        self.go(s, 0, Write(h), Create(base), FadeIn(bars), FadeIn(vl), rt=0.9)
        f = MathTex(r"\frac{x}{\sqrt{\tfrac{1}{n}\sum_i x_i^2}}", r"\;\cdot\; g", font_size=46, color=INK).shift(RIGHT * 2.6 + UP * 0.8)
        f[1].set_color(GOLD)
        fl = VGroup(T("Divide by the RMS", 22, INK), T("A learned scale", 22, GOLD)).arrange(RIGHT, buff=0.5).next_to(f, DOWN, buff=0.25)
        small = bars.copy().stretch(0.5, 1).move_to(base)
        self.go(s, 1, Write(f), FadeIn(fl), rt=0.9)
        self.mid(s, 1, 0.55, Transform(bars, small), rt=0.7)
        o = VGroup(T("Original Transformer: work, add, then norm", 24, DIM), T("Most models now: norm before each half (pre-norm)", 24, GREEN),
                   T("trains more stably", 22, GREEN)).arrange(DOWN, buff=0.12, aligned_edge=LEFT).shift(DOWN * 1.9 + RIGHT * 1.0)
        self.go(s, 2, FadeIn(o[0]), rt=0.5)
        self.mid(s, 2, 0.45, FadeIn(o[1:]), rt=0.5)
        self.close(s)

        # 5 · Widen, gate, narrow
        s = "ffn"; self.title(5, "Widen, gate, narrow")
        h = T("Feed-forward: each token alone, SwiGLU in Llama", 30, INK).shift(UP * 2.4)
        def bar(hh, c, lab):
            r = Rectangle(width=0.5, height=hh, stroke_width=0, fill_color=c, fill_opacity=0.85)
            return VGroup(r, T(lab, 20, c).next_to(r, DOWN, buff=0.15))
        x = bar(0.9, BLUE, "One token: 4,096").shift(LEFT * 5.2)
        g = bar(2.8, VIOLET, "Gate: 14,336").shift(LEFT * 2.2 + DOWN * 0.3)
        u = bar(2.8, GOLD, "Up: 14,336").shift(LEFT * 0.6 + DOWN * 0.3)
        gu = bar(2.8, GREEN, "Gate times up").shift(RIGHT * 2.4)
        y = bar(0.9, BLUE, "Back to 4,096").shift(RIGHT * 5.2)
        for b in (x, gu, y):
            b.align_to(g, DOWN)
        self.go(s, 0, Write(h), FadeIn(x), rt=0.8)
        a1 = Arrow(x[0].get_right(), g[0].get_left(), buff=0.15, color=DIM, stroke_width=3)
        self.go(s, 1, FadeIn(g), FadeIn(u), Create(a1), rt=0.8)
        sw = T("smooth on and off", 20, VIOLET).next_to(g[0], UP, buff=0.15)
        a2 = Arrow(u[0].get_right(), gu[0].get_left(), buff=0.15, color=DIM, stroke_width=3)
        a3 = Arrow(gu[0].get_right(), y[0].get_left(), buff=0.15, color=DIM, stroke_width=3)
        dl = T("Down", 22, DIM).next_to(a3, UP, buff=0.1)
        self.go(s, 2, FadeIn(sw), FadeIn(gu), Create(a2), rt=0.7)
        self.mid(s, 2, 0.6, FadeIn(y), Create(a3), FadeIn(dl), rt=0.6)
        self.close(s)

        # 6 · Count the numbers
        s = "count"; self.title(6, "Count the numbers")
        h = T("Parameters in one layer", 30, INK).shift(UP * 2.4)
        bars, labs = barchart([176, 42], ["Feed-forward: about 176M", "Attention: about 42M"], [GOLD, BLUE], unit=0.02, w=1.4, buff=2.4, size=24)
        VGroup(bars, labs).shift(LEFT * 2.4 + DOWN * 0.3)
        self.go(s, 0, Write(h), *[GrowFromEdge(b, DOWN) for b in bars], FadeIn(labs), rt=1.0)
        fi = T("the famous name: about a fifth", 26, BLUE).shift(RIGHT * 3.6 + UP * 0.8)
        self.go(s, 1, FadeIn(fi), rt=0.5)
        nr = VGroup(T("two norms: 8,192", 24, VIOLET), T("RoPE: no parameters", 24, DIM)).arrange(DOWN, buff=0.15, aligned_edge=LEFT).next_to(fi, DOWN, buff=0.5)
        self.go(s, 2, FadeIn(nr), rt=0.5)
        self.close(s)

        # 7 · The tiny block
        s = "tiny"; self.title(7, "The tiny block")
        bars, labs = barchart([384, 256], ["FFN: 384", "Attention: 256"], [GOLD, BLUE], unit=0.008, w=1.4, buff=2.4, size=26)
        VGroup(bars, labs).shift(DOWN * 0.3)
        tl = T("The tiny block of the teammate", 30, INK).shift(UP * 2.4)
        self.go(s, 0, Write(tl), *[GrowFromEdge(b, DOWN) for b in bars], FadeIn(labs), rt=1.0)
        a = T("as in Llama: the feed-forward network is larger", 26, GOLD).to_edge(DOWN, buff=0.6)
        self.go(s, 1, FadeIn(a), rt=0.4)
        self.close(s)

        # 8 · Add up the model
        s = "total"; self.title(8, "Add up the model")
        r1 = Rectangle(width=6.98 * 1.3, height=0.8, stroke_width=0, fill_color=GOLD, fill_opacity=0.8)
        r2 = Rectangle(width=1.05 * 1.3, height=0.8, stroke_width=0, fill_color=VIOLET, fill_opacity=0.8)
        st = VGroup(r1, r2).arrange(RIGHT, buff=0).shift(UP * 0.4)
        l1 = T("32 layers: 6.98B", 26, GOLD).next_to(r1, UP, buff=0.2)
        self.go(s, 0, GrowFromEdge(r1, LEFT), FadeIn(l1), rt=0.9)
        l2 = T("Embedding table + output head: 1.05B", 24, VIOLET).next_to(r2, DOWN, buff=0.25).align_to(r2, RIGHT)
        tt = T("Total: 8.03B, the 8B in the name", 32, GREEN).shift(DOWN * 1.8)
        self.go(s, 1, GrowFromEdge(r2, LEFT), FadeIn(l2), rt=0.7)
        self.mid(s, 1, 0.6, FadeIn(tt), rt=0.4)
        self.close(s)

        # 9 · The moral
        s = "moral"; self.title(9, "The moral")
        a = card("Attention", ["mixes the tokens"], BLUE, w=4.4)
        b = card("Feed-forward network", ["holds most of the numbers"], GOLD, w=4.4)
        VGroup(a, b).arrange(RIGHT, buff=0.8).shift(UP * 1.0)
        self.go(s, 0, FadeIn(a), FadeIn(b), rt=0.7)
        m = T("Each layer adds a small change, and the input stays", 28, GREEN).shift(DOWN * 0.8)
        n = T("Next: Two softmaxes, and order by rotation", 26, VIOLET).to_edge(DOWN, buff=0.5)
        self.go(s, 1, FadeIn(m), rt=0.5)
        self.mid(s, 1, 0.55, FadeIn(n), rt=0.4)
        self.close(s)
