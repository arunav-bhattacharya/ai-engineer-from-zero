"""3Blue1Brown-style twin of "Parameters, tokens and compute" (w02d8-scale), Manim CE with LaTeX.
Each scene waits for its narration lines by their start times in the timeline, and is padded to its exact length.
Facts: C about 6 N D (Kaplan et al.). Llama 3 405B, 15.6T tokens: about 3.8e25 flops. Chinchilla: about 20 tokens per parameter;
70B on 1.4T beat 280B Gopher at the same compute. Llama 3 8B: 15T tokens (Chinchilla amount about 200B), about 75x, 1,875
tokens per parameter, about 7.2e23 flops. Serving: about 2N per token (16 GFLOPs for 8B); weights 16 / 8 / 4 GB at 16 / 8 / 4 bit.
render: TIMELINE=.../w02d8-scale.timeline.json manim -r 2560,1440 --fps 30 w02d8-scale.manim.py ScaleCompute"""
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

class ScaleCompute(Scene):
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
        # 1 · Fifteen trillion tokens
        s = "ask"; self.title(1, "Fifteen trillion tokens")
        h = T("A small model, 15 trillion tokens", 32, INK).shift(UP * 2.4)
        b1 = Rectangle(width=0.2 * 11 / 15, height=0.7, stroke_width=0, fill_color=GREEN, fill_opacity=0.9)
        b2 = Rectangle(width=11.0, height=0.7, stroke_width=0, fill_color=BLUE, fill_opacity=0.8)
        VGroup(b1, b2).arrange(DOWN, buff=0.7, aligned_edge=LEFT).shift(UP * 0.4)
        l1 = T("a famous rule: about 200 billion", 24, GREEN).next_to(b1, UP, buff=0.15, aligned_edge=LEFT)
        l2 = T("Llama 3 8B: 15 trillion tokens", 24, BLUE).next_to(b2, UP, buff=0.15, aligned_edge=LEFT)
        self.go(s, 0, Write(h), GrowFromEdge(b2, LEFT), FadeIn(l2), rt=1.0)
        self.mid(s, 0, 0.6, GrowFromEdge(b1, LEFT), FadeIn(l1), rt=0.6)
        g = T("A waste? Pause, and make a guess.", 30, VIOLET).shift(DOWN * 1.8)
        self.go(s, 1, Write(g), rt=0.8)
        self.close(s)

        # 2 · Three numbers
        s = "three"; self.title(2, "Three numbers")
        h = T("Three numbers size a training run", 32, INK).shift(UP * 2.4)
        n = VGroup(MathTex("N", font_size=72, color=BLUE), T("parameters", 26, BLUE)).arrange(DOWN, buff=0.2)
        d = VGroup(MathTex("D", font_size=72, color=GOLD), T("training tokens", 26, GOLD)).arrange(DOWN, buff=0.2)
        c = VGroup(MathTex("C", font_size=72, color=RED), T("compute, in flops", 26, RED)).arrange(DOWN, buff=0.2)
        VGroup(n, d, c).arrange(RIGHT, buff=2.0).shift(DOWN * 0.1)
        self.go(s, 0, Write(h), FadeIn(n), rt=0.7)
        self.mid(s, 0, 0.6, FadeIn(d), rt=0.5)
        self.go(s, 1, FadeIn(c), rt=0.5)
        self.close(s)

        # 3 · Six times N times D
        s = "rule"; self.title(3, "Six times N times D")
        f = MathTex(r"C", r"\approx", r"6", r"\,N\,D", font_size=96, color=INK).shift(UP * 1.0)
        f[2].set_color(GOLD)
        kp = T("Kaplan and colleagues", 24, DIM).next_to(f, DOWN, buff=0.3)
        self.go(s, 0, Write(f), FadeIn(kp), rt=1.0)
        b = MathTex(r"6 = \underbrace{2}_{\text{forward}} + \underbrace{4}_{\text{backward, to learn}}", font_size=48, color=GOLD).shift(DOWN * 1.4)
        self.go(s, 1, Write(b), rt=1.0)
        self.close(s)

        # 4 · Check it on Llama 3
        s = "check"; self.title(4, "Check it on Llama 3")
        h = T("Check it on Llama 3, its largest model", 30, INK).shift(UP * 2.4)
        v = MathTex(r"N = 405\text{B}, \quad D = 15.6\text{T}", font_size=48, color=BLUE).shift(UP * 1.0)
        self.go(s, 0, Write(h), Write(v), rt=1.0)
        e = MathTex(r"6 \times 405\times10^{9} \times 15.6\times10^{12} \approx 3.8\times10^{25}", font_size=44, color=INK).shift(DOWN * 0.4)
        ok = T("the number that the paper reports", 28, GREEN).next_to(e, DOWN, buff=0.4)
        self.go(s, 1, Write(e), rt=1.0)
        self.mid(s, 1, 0.6, FadeIn(ok), rt=0.4)
        self.close(s)

        # 5 · Chinchilla
        s = "chin"; self.title(5, "Chinchilla")
        h = T("Scaling laws: how the error falls as they grow", 30, INK).shift(UP * 2.4)
        ax = Axes(x_range=[0, 10, 1], y_range=[0, 4, 1], x_length=5.0, y_length=2.6, tips=False, axis_config={"color": DIM, "include_ticks": False}).shift(LEFT * 3.4 + DOWN * 0.1)
        cv = ax.plot(lambda x: 0.6 + 3.0 / (1 + x), color=BLUE, stroke_width=4)
        el = T("error: how wrong the next-token guesses are", 20, DIM).next_to(ax, DOWN, buff=0.2)
        self.go(s, 0, Write(h), Create(ax), Create(cv), FadeIn(el), rt=1.0)
        r = MathTex(r"\approx 20 \;\frac{\text{tokens}}{\text{parameter}}", font_size=48, color=GOLD).shift(RIGHT * 3.2 + UP * 1.0)
        rl = T("fixed budget: grow parameters and tokens together", 22, GOLD).next_to(r, DOWN, buff=0.2)
        self.go(s, 1, Write(r), FadeIn(rl), rt=0.8)
        ch = VGroup(T("Chinchilla: 70B, 1.4T tokens", 24, GREEN), T("beat Gopher: 280B", 24, RED), T("same compute", 22, DIM)).arrange(DOWN, buff=0.12, aligned_edge=LEFT).next_to(rl, DOWN, buff=0.5)
        self.go(s, 2, FadeIn(ch), rt=0.6)
        self.close(s)

        # 6 · Far past twenty
        s = "past"; self.title(6, "Far past twenty")
        h = T("Today's models go far past 20", 32, INK).shift(UP * 2.4)
        b1 = Rectangle(width=11 * 0.2 / 15, height=0.6, stroke_width=0, fill_color=GREEN, fill_opacity=0.9)
        b2 = Rectangle(width=11.0, height=0.6, stroke_width=0, fill_color=BLUE, fill_opacity=0.8)
        VGroup(b1, b2).arrange(DOWN, buff=0.7, aligned_edge=LEFT).shift(UP * 0.3)
        l1 = T("Chinchilla amount for 8B: about 200 billion (Meta)", 22, GREEN).next_to(b1, UP, buff=0.12, aligned_edge=LEFT)
        l2 = T("Llama 3 8B: 15 trillion, about 75 times longer, still better", 22, BLUE).next_to(b2, UP, buff=0.12, aligned_edge=LEFT)
        self.go(s, 0, Write(h), GrowFromEdge(b1, LEFT), FadeIn(l1), rt=0.8)
        self.go(s, 1, GrowFromEdge(b2, LEFT), FadeIn(l2), rt=0.8)
        e = MathTex(r"\frac{15\text{T}}{8\text{B}} = 1875 \;\tfrac{\text{tokens}}{\text{parameter}}", r"\qquad C \approx 7.2\times10^{23}", font_size=40, color=GOLD).shift(DOWN * 1.6)
        self.go(s, 2, Write(e[0]), rt=0.7)
        self.mid(s, 2, 0.6, Write(e[1]), rt=0.6)
        self.close(s)

        # 7 · A delivery van
        s = "car"; self.title(7, "A delivery van")
        h = T("Why spend extra compute on a small model?", 30, INK).shift(UP * 2.4)
        van = VGroup(RoundedRectangle(corner_radius=0.15, width=2.2, height=1.1, stroke_color=GOLD, fill_color=GOLD, fill_opacity=0.25),
                     Circle(radius=0.22, color=INK).shift(LEFT * 0.6 + DOWN * 0.6), Circle(radius=0.22, color=INK).shift(RIGHT * 0.6 + DOWN * 0.6)).shift(LEFT * 4.2 + UP * 0.6)
        bl = T("build it once", 24, GOLD).next_to(van, DOWN, buff=0.45)
        road = Line(LEFT * 2.6, RIGHT * 5.6, color=DIM).shift(UP * 0.0)
        trips = VGroup(*[Dot(road.point_from_proportion(i / 11), color=BLUE, radius=0.08) for i in range(12)])
        tl = T("every trip: fuel", 24, BLUE).next_to(road, UP, buff=0.25)
        self.go(s, 0, Write(h), FadeIn(van), FadeIn(bl), rt=0.8)
        self.mid(s, 0, 0.55, Create(road), LaggedStart(*[FadeIn(t) for t in trips], lag_ratio=0.08), FadeIn(tl), rt=1.0)
        pairs = [("building the van", "training"), ("a trip", "one request"), ("the fuel", "serving cost")]
        rows = VGroup(*[VGroup(T(x, 24, GOLD), MathTex(r"\rightarrow", color=DIM), T(y, 24, BLUE)).arrange(RIGHT, buff=0.25) for x, y in pairs]).arrange(RIGHT, buff=0.6).shift(DOWN * 1.4)
        for i in range(3):
            self.mid(s, 1, 0.15 + 0.25 * i, FadeIn(rows[i], shift=UP * 0.15), rt=0.45)
        m = T("millions of trips: a smaller model, trained longer, is cheaper to run", 26, GREEN).to_edge(DOWN, buff=0.4)
        self.go(s, 2, FadeIn(m), rt=0.5)
        self.close(s)

        # 8 · The serving numbers
        s = "serve"; self.title(8, "The serving numbers")
        e1 = MathTex(r"\text{each token} \approx 2N = 16 \text{ GFLOPs} \;\;(N = 8\text{B})", font_size=42, color=BLUE).shift(UP * 1.8)
        self.go(s, 0, Write(e1), rt=0.9)
        bars, labs = barchart([16, 8, 4], ["16 bit: 16 GB", "8 bit: 8 GB", "4 bit: 4 GB"], [VIOLET, VIOLET, VIOLET], unit=0.15, w=1.2, buff=1.2, size=24)
        VGroup(bars, labs).shift(DOWN * 1.2 + LEFT * 2.0)
        wl = T("weights: 2 bytes per parameter at 16 bit", 22, DIM).next_to(bars, UP, buff=0.3).shift(LEFT * 0.2)
        self.go(s, 1, *[GrowFromEdge(b, DOWN) for b in bars], FadeIn(labs), FadeIn(wl), rt=0.8)
        kv = T("+ KV cache: grows with the context length", 26, GOLD).next_to(bars, RIGHT, buff=0.8)
        self.go(s, 2, FadeIn(kv), rt=0.5)
        self.close(s)

        # 9 · What the count tells you
        s = "guard"; self.title(9, "What the count tells you")
        a = card("By parameter count", ["ranks very little"], RED, w=4.6)
        b = card("Your own test", ["the lesson Picking a model"], GREEN, w=4.6)
        VGroup(a, b).arrange(RIGHT, buff=0.8).shift(UP * 0.6)
        sm = T("a small model trained long can beat a big older one", 26, GOLD).shift(DOWN * 1.2)
        self.go(s, 0, FadeIn(a), FadeIn(sm), rt=0.6)
        self.go(s, 1, FadeIn(b), rt=0.5)
        self.wait(3)
        self.close(s)

        # 10 · The moral
        s = "moral"; self.title(10, "The moral")
        q = T("A waste? No. Train once, serve on every request.", 32, INK).shift(UP * 2.3)
        self.go(s, 0, Write(q), rt=0.8)
        f = MathTex(r"C \approx 6ND \qquad \approx 20 \;\tfrac{\text{tokens}}{\text{parameter}}", font_size=44, color=GOLD).shift(UP * 0.8)
        m = T("small models now train far longer: serving cost matters more", 26, GREEN).next_to(f, DOWN, buff=0.4)
        self.go(s, 1, Write(f), rt=0.8)
        self.mid(s, 1, 0.6, FadeIn(m), rt=0.4)
        n = T("Next: how post-training turns a text predictor into an assistant", 24, VIOLET).to_edge(DOWN, buff=0.5)
        self.go(s, 2, FadeIn(n), rt=0.4)
        self.close(s)
