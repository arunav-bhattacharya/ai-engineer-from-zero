"""3Blue1Brown-style twin of "Two softmaxes, and order by rotation" (w02d9-rope), Manim CE with LaTeX.
Each scene waits for its narration lines by their start times in the timeline, and is padded to its exact length.
Softmax 1: inside attention, over the keys. Softmax 2: over the vocabulary; temperature changes softmax 2 only.
Llama 3 8B output head: 128,256 scores per token. RoPE rotates q and k in pairs by position times frequency; the score
depends on the distance only (check script: 2.8867 for 105/103 and 5/3). Base: 10,000 in the RoPE paper, 500,000 in Llama 3.
render: TIMELINE=.../w02d9-rope.timeline.json manim -r 2560,1440 --fps 30 w02d9-rope.manim.py SoftmaxRope"""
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

def mask(n=4, s=0.4, color=BLUE):
    return VGroup(*[Square(s, stroke_color=BG, stroke_width=1, fill_color=(color if c <= r else INK), fill_opacity=(0.75 if c <= r else 0.06))
                    for r in range(n) for c in range(n)]).arrange_in_grid(n, n, buff=0.03)


def vbars(vals, color, w=0.32, unit=1.0):
    return VGroup(*[Rectangle(width=w, height=max(0.03, v * unit), stroke_width=0, fill_color=color, fill_opacity=0.85) for v in vals]).arrange(RIGHT, buff=0.08, aligned_edge=DOWN)


class SoftmaxRope(Scene):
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
        # 1 · Two softmaxes, one dial
        s = "ask"; self.title(1, "Two softmaxes, one dial")
        dial = VGroup(Circle(0.6, color=GOLD, stroke_width=4), Line(ORIGIN, UP * 0.5, color=GOLD, stroke_width=5).rotate(-0.7, about_point=ORIGIN)).shift(UP * 1.4)
        dl = T("Temperature", 24, GOLD).next_to(dial, UP, buff=0.2)
        s1 = VGroup(mask(), T("Softmax 1: attention", 24, BLUE)).arrange(DOWN, buff=0.25).shift(LEFT * 3.6 + DOWN * 1.0)
        s2 = VGroup(vbars([0.3, 1.4, 0.5, 0.2, 0.8, 0.1], GREEN), T("Softmax 2: next token", 24, GREEN)).arrange(DOWN, buff=0.25).shift(RIGHT * 3.6 + DOWN * 1.0)
        l1 = DashedLine(dial.get_left(), s1[0].get_top(), color=DIM); l2 = DashedLine(dial.get_right(), s2[0].get_top(), color=DIM)
        self.go(s, 0, FadeIn(dial), FadeIn(dl), FadeIn(s1), FadeIn(s2), Create(l1), Create(l2), rt=1.0)
        q = T("Which one does temperature change?", 28, VIOLET).to_edge(DOWN, buff=0.4)
        self.go(s, 1, Write(q), rt=0.8)
        self.close(s)

        # 2 · Which softmax, which job
        s = "two"; self.title(2, "Which softmax, which job")
        m = mask(5, 0.42).shift(LEFT * 4.0 + UP * 0.4)
        a = card("Softmax 1: attention", ["over the keys", "each head, each query", "how much each earlier token counts"], BLUE, w=5.0, size=22, hsize=26).shift(LEFT * 0.6 + UP * 0.4)
        a.next_to(m, RIGHT, buff=0.4)
        self.go(s, 0, FadeIn(m), FadeIn(a), rt=0.8)
        vb = vbars([0.2, 1.2, 0.4, 0.15, 0.7, 0.1, 0.3], GREEN, unit=1.1).shift(LEFT * 4.0 + DOWN * 2.1)
        b = card("Softmax 2: the end", ["over the vocabulary, each position: next-token odds"], GREEN, w=5.0, size=22, hsize=26).next_to(vb, RIGHT, buff=0.4)
        self.go(s, 1, FadeIn(vb), FadeIn(b), rt=0.7)
        tp = VGroup(T("Temperature:", 26, GOLD), T("softmax 2 only", 26, GOLD), T("attention stays the same", 22, DIM)).arrange(DOWN, buff=0.12).shift(RIGHT * 5.2 + UP * 0.4)
        self.go(s, 2, FadeIn(tp), Indicate(b[0], color=GOLD), rt=0.8)
        self.close(s)

        # 3 · The output head
        s = "head"; self.title(3, "The output head")
        tv = VGroup(*[Rectangle(width=2.0, height=0.42, stroke_color=BLUE, fill_color=BLUE, fill_opacity=0.25) for _ in range(4)]).arrange(DOWN, buff=0.08).shift(LEFT * 4.6 + UP * 0.2)
        tl = T("Token vectors", 22, BLUE).next_to(tv, UP, buff=0.2)
        oh = node("Output head", GOLD, w=2.6).shift(LEFT * 0.8 + UP * 0.2)
        sc = VGroup(*[Rectangle(width=4.2, height=0.42, stroke_color=GREEN, fill_color=GREEN, fill_opacity=0.25) for _ in range(4)]).arrange(DOWN, buff=0.08).shift(RIGHT * 4.0 + UP * 0.2)
        sl = T("Scores: 128,256 each", 22, GREEN).next_to(sc, UP, buff=0.2)
        ll = T("Llama 3 8B", 22, DIM).next_to(oh, UP, buff=0.2)
        self.go(s, 0, FadeIn(tv), FadeIn(tl), FadeIn(oh), FadeIn(ll), Create(arr(tv, oh)), rt=0.8)
        self.mid(s, 0, 0.5, FadeIn(sc), FadeIn(sl), Create(arr(oh, sc)), rt=0.7)
        tr = T("training: every row counts", 24, GOLD).shift(DOWN * 1.6 + LEFT * 2.6)
        gn = T("generation: only the last row", 24, VIOLET).shift(DOWN * 1.6 + RIGHT * 3.0)
        self.go(s, 1, FadeIn(tr), *[r.animate.set_fill(GOLD, 0.5) for r in sc], rt=0.6)
        self.mid(s, 1, 0.55, FadeIn(gn), *[r.animate.set_fill(GREEN, 0.08) for r in sc[:3]], sc[3].animate.set_fill(VIOLET, 0.7), rt=0.6)
        self.close(s)

        # 4 · No sense of order
        s = "order"; self.title(4, "No sense of order")
        a = toks(["Dog", " bites", " man"], GREEN, size=28).shift(LEFT * 3.4 + UP * 1.3)
        b = toks(["Man", " bites", " dog"], VIOLET, size=28).shift(LEFT * 3.4 + DOWN * 0.1)
        ss = T("The same set of scores", 28, RED).shift(RIGHT * 3.0 + UP * 0.6)
        br = Brace(VGroup(a, b), RIGHT, color=DIM)
        self.go(s, 0, FadeIn(a), FadeIn(b), rt=0.6)
        self.mid(s, 0, 0.45, Create(br), FadeIn(ss), rt=0.6)
        o1 = T("Original Transformer: add a fixed position vector", 24, DIM)
        o2 = T("Most open models now: a rotation", 26, GOLD)
        VGroup(o1, o2).arrange(DOWN, buff=0.2).shift(DOWN * 1.9)
        self.go(s, 1, FadeIn(o1), rt=0.5)
        self.mid(s, 1, 0.55, FadeIn(o2), rt=0.4)
        self.close(s)

        # 5 · Rotate in pairs
        s = "rope"; self.title(5, "Rotate in pairs")
        h = T("RoPE: rotary position embedding, on q and k", 30, INK).shift(UP * 2.4)
        nums = toks(["!0.3", "!0.8", "!-0.5", "!0.2", "!0.9", "!-0.1"], BLUE, size=24, h=0.55)
        nums.shift(LEFT * 3.2 + UP * 1.0)
        pb = VGroup(*[SurroundingRectangle(VGroup(nums[2 * i], nums[2 * i + 1]), color=GOLD, buff=0.06) for i in range(3)])
        pl = T("taken in pairs", 22, GOLD).next_to(nums, DOWN, buff=0.25)
        self.go(s, 0, Write(h), FadeIn(nums), rt=0.8)
        self.mid(s, 0, 0.6, Create(pb), FadeIn(pl), rt=0.5)
        cs = VGroup()
        for i, w in enumerate([1.0, 0.45, 0.15]):
            c = Circle(0.75, color=DIM, stroke_width=2).shift(RIGHT * (1.6 + 1.9 * i) + DOWN * 0.6)
            v0 = Arrow(c.get_center(), c.get_center() + RIGHT * 0.72, buff=0, color=BLUE, stroke_width=4)
            cs.add(VGroup(c, v0))
        f = MathTex(r"\text{angle} = \text{position} \times \text{frequency}_i", font_size=36, color=GOLD).shift(DOWN * 2.3)
        self.go(s, 1, FadeIn(cs), Write(f), rt=0.8)
        self.mid(s, 1, 0.45, *[Rotate(cs[i][1], angle=a, about_point=cs[i][0].get_center()) for i, a in enumerate([2.4, 1.1, 0.35])], rt=1.0)
        self.close(s)

        # 6 · Distance, not places
        s = "distance"; self.title(6, "Distance, not places")
        f = MathTex(r"\langle R_m q,\; R_n k \rangle \;\text{depends only on}\; m - n", font_size=44, color=INK).shift(UP * 1.8)
        self.go(s, 0, Write(f), rt=1.0)
        p1 = VGroup(T("q at 105, k at 103", 26, BLUE), MathTex(r"\rightarrow", color=DIM), T("2.8867", 28, GREEN)).arrange(RIGHT, buff=0.3)
        p2 = VGroup(T("q at 5, k at 3", 26, BLUE), MathTex(r"\rightarrow", color=DIM), T("2.8867", 28, GREEN)).arrange(RIGHT, buff=0.3)
        VGroup(p1, p2).arrange(DOWN, buff=0.35, aligned_edge=RIGHT).shift(DOWN * 0.1)
        self.go(s, 1, FadeIn(p1[0]), FadeIn(p2[0]), FadeIn(p1[1]), FadeIn(p2[1]), rt=0.6)
        ck = T("Check script: the same score", 22, DIM).next_to(VGroup(p1, p2), RIGHT, buff=0.4)
        m = T("Attention sees the distance between two tokens, not their places", 26, GOLD).to_edge(DOWN, buff=0.5)
        self.go(s, 2, FadeIn(p1[2]), FadeIn(p2[2]), FadeIn(ck), rt=0.6)
        self.mid(s, 2, 0.55, FadeIn(m), rt=0.4)
        self.close(s)

        # 7 · Hands of a clock
        s = "clock"; self.title(7, "Hands of a clock")
        def clock(pos, color):
            c = Circle(1.1, color=DIM, stroke_width=3).move_to(pos)
            hd = Line(c.get_center(), c.get_center() + UP * 0.95, color=color, stroke_width=6)
            return VGroup(c, hd)
        fc = clock(LEFT * 3.6 + UP * 0.5, BLUE); sc = clock(RIGHT * 3.6 + UP * 0.5, GOLD)
        fl = VGroup(T("Fast pair: second hand", 24, BLUE), T("turns every few tokens: near order", 20, DIM)).arrange(DOWN, buff=0.1).next_to(fc, DOWN, buff=0.25)
        sl = VGroup(T("Slow pair: hour hand", 24, GOLD), T("tens of thousands of tokens or more: far order", 20, DIM)).arrange(DOWN, buff=0.1).next_to(sc, DOWN, buff=0.25)
        self.go(s, 0, FadeIn(fc), FadeIn(fl), rt=0.6)
        self.mid(s, 0, 0.35, Rotate(fc[1], angle=-4 * PI, about_point=fc[0].get_center()), rt=2.0)
        self.go(s, 1, FadeIn(sc), FadeIn(sl), rt=0.6)
        self.mid(s, 1, 0.35, Rotate(sc[1], angle=-0.4, about_point=sc[0].get_center()), rt=2.0)
        bs = VGroup(T("Base: 10,000 in the RoPE paper", 24, INK), T("Base: 500,000 in Llama 3", 24, GREEN),
                    T("a larger base: slower slow pairs, help for long context", 22, GREEN)).arrange(DOWN, buff=0.1).to_edge(DOWN, buff=0.3)
        self.go(s, 2, FadeIn(bs[0]), rt=0.5)
        self.mid(s, 2, 0.3, FadeIn(bs[1]), rt=0.5)
        self.mid(s, 2, 0.6, FadeIn(bs[2]), rt=0.5)
        self.close(s)

        # 8 · Far means faint
        s = "decay"; self.title(8, "Far means faint")
        ax = Axes(x_range=[0, 10, 1], y_range=[0, 4, 1], x_length=7.0, y_length=3.0, tips=False, axis_config={"color": DIM, "include_ticks": False}).shift(DOWN * 0.1 + LEFT * 1.0)
        cv = ax.plot(lambda x: 0.5 + 3.0 * np.exp(-0.35 * x) + 0.15 * np.cos(2.2 * x) * np.exp(-0.15 * x), color=BLUE, stroke_width=4)
        xl = T("distance between two tokens", 20, DIM).next_to(ax, DOWN, buff=0.2)
        nl = T("Near: higher scores", 24, GREEN).move_to(ax.c2p(2.0, 3.6)); fl = T("Far: lower scores", 24, RED).move_to(ax.c2p(8.5, 1.6))
        self.go(s, 0, Create(ax), Create(cv), FadeIn(xl), rt=1.0)
        self.mid(s, 0, 0.5, FadeIn(nl), FadeIn(fl), rt=0.5)
        r = T("a model can miss facts far from the question", 26, GOLD).shift(UP * 2.4)
        lt = T("Later: the lesson on long context without quadratic cost", 22, VIOLET).to_edge(DOWN, buff=0.35)
        self.go(s, 1, FadeIn(r), rt=0.5)
        self.mid(s, 1, 0.55, FadeIn(lt), rt=0.4)
        self.close(s)

        # 9 · The moral
        s = "moral"; self.title(9, "The moral")
        a = card("Temperature", ["changes softmax 2 only"], GOLD, w=4.6)
        b = card("RoPE", ["puts order into attention by rotation"], BLUE, w=4.6)
        VGroup(a, b).arrange(RIGHT, buff=0.7).shift(UP * 1.2)
        self.go(s, 0, FadeIn(a), FadeIn(b), rt=0.7)
        f = T("In the next attention code: find where RoPE touches q and k", 26, GREEN).shift(DOWN * 0.6)
        self.go(s, 1, FadeIn(f), rt=0.5)
        n = T("Next: the review of this section", 26, VIOLET).to_edge(DOWN, buff=0.5)
        self.go(s, 2, FadeIn(n), rt=0.4)
        self.close(s)
