"""3Blue1Brown-style twin of "Total and active parameters" (w02d8-moe), Manim CE with LaTeX.
Each scene waits for its narration lines by their start times in the timeline, and is padded to its exact length.
Facts: gpt-oss-120b (open weights, OpenAI): 4 of 128 experts per token, 117 billion total, 5.1 billion active, about 80 GB.
Granite 4 (IBM): 9 Mamba-2 layers per transformer block. Qwen 3.5: Gated Delta Networks in 3 of every 4 layers; larger
models also sparse MoE; the small model is dense.
render: TIMELINE=.../w02d8-moe.timeline.json manim -r 2560,1440 --fps 30 w02d8-moe.manim.py TotalActive"""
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

class TotalActive(Scene):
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
        # 1 · Two sizes
        s = "ask"; self.title(1, "Two sizes")
        b1 = Rectangle(width=1.4, height=117 / 30, stroke_width=0, fill_color=BLUE, fill_opacity=0.8)
        b2 = Rectangle(width=1.4, height=5 / 30, stroke_width=0, fill_color=GREEN, fill_opacity=0.8)
        bb = VGroup(b1, b2).arrange(RIGHT, buff=1.2, aligned_edge=DOWN).shift(LEFT * 3.0 + DOWN * 0.4)
        l1 = T("117 billion", 26, BLUE).next_to(b1, DOWN, buff=0.2); l2 = T("5 billion", 26, GREEN).next_to(b2, DOWN, buff=0.2)
        pl = T("parameters stored", 24, DIM).next_to(bb, UP, buff=0.25)
        self.go(s, 0, GrowFromEdge(b1, DOWN), GrowFromEdge(b2, DOWN), FadeIn(l1), FadeIn(l2), FadeIn(pl), rt=0.9)
        q = T("compute per token?", 32, INK).shift(RIGHT * 3.2 + UP * 0.6)
        g = T("Pause, and make a guess.", 28, VIOLET).next_to(q, DOWN, buff=0.3)
        self.go(s, 1, Write(q), rt=0.6)
        self.mid(s, 1, 0.5, FadeIn(g), rt=0.4)
        self.close(s)

        # 2 · The same transformer
        s = "plain"; self.title(2, "The same transformer")
        h = T("The transformer from the lesson on attention", 30, INK).shift(UP * 2.4)
        tk = toks(["Card", " declined", " because"], GOLD, size=26, h=0.6).shift(DOWN * 2.4 + LEFT * 2.2)
        tv = T("tokens become vectors", 22, DIM).next_to(tk, RIGHT, buff=0.3)
        self.go(s, 0, Write(h), FadeIn(tk), FadeIn(tv), rt=0.9)
        blocks = VGroup(*[VGroup(Rectangle(width=4.4, height=0.38, stroke_color=BLUE, fill_color=BLUE, fill_opacity=0.25),
                                 Rectangle(width=4.4, height=0.38, stroke_color=GOLD, fill_color=GOLD, fill_opacity=0.25)).arrange(UP, buff=0.03) for _ in range(3)]).arrange(UP, buff=0.14).shift(DOWN * 0.3 + LEFT * 2.2)
        bl = T("block: attention + feed-forward", 24, INK).next_to(blocks, RIGHT, buff=0.4)
        sc = T("scores for every next token", 24, GREEN).next_to(blocks, UP, buff=0.2)
        self.go(s, 1, LaggedStart(*[FadeIn(b, shift=UP * 0.2) for b in blocks], lag_ratio=0.3), FadeIn(bl), rt=1.0)
        self.mid(s, 1, 0.6, FadeIn(sc), rt=0.4)
        pw = T("parameters = weights: the learned numbers inside", 24, VIOLET).next_to(bl, DOWN, buff=0.3, aligned_edge=LEFT)
        self.go(s, 2, FadeIn(pw), rt=0.5)
        self.close(s)

        # 3 · Every parameter, every token
        s = "pain"; self.title(3, "Every parameter, every token")
        grid = VGroup(*[Square(0.42, stroke_color=BG, stroke_width=2, fill_color=BLUE, fill_opacity=0.25) for _ in range(64)]).arrange_in_grid(8, 8, buff=0.04).shift(LEFT * 2.6 + DOWN * 0.2)
        h = T("A bigger model can store more", 30, INK).shift(UP * 2.4)
        self.go(s, 0, Write(h), FadeIn(grid), rt=0.8)
        self.mid(s, 0, 0.55, *[c.animate.set_fill(GOLD, opacity=0.8) for c in grid], rt=0.6)
        sl = T("slower and costlier per token", 28, RED).shift(RIGHT * 3.4 + UP * 0.4)
        w = T("The wish: store a lot, run only a little", 28, GREEN).shift(RIGHT * 3.0 + DOWN * 0.6)
        self.go(s, 1, FadeIn(sl), rt=0.5)
        self.mid(s, 1, 0.5, FadeIn(w), rt=0.5)
        self.close(s)

        # 4 · A clinic with specialists
        s = "clinic"; self.title(4, "A clinic with specialists")
        h = T("A big clinic with many specialists", 30, INK).shift(UP * 2.4)
        pt = node("Patient", GOLD, w=2.2).shift(LEFT * 5.2 + DOWN * 0.1)
        fd = node("Front desk", VIOLET, w=2.4).shift(LEFT * 2.2 + DOWN * 0.1)
        sp = VGroup(*[node(f"S{i + 1}", DIM, w=1.0, h=0.6, size=22) for i in range(8)]).arrange_in_grid(2, 4, buff=0.2).shift(RIGHT * 2.8 + DOWN * 0.1)
        sl = T("Specialists", 22, DIM).next_to(sp, UP, buff=0.15)
        a1 = arr(pt, fd)
        to = VGroup(*[Arrow(fd.get_right(), sp[i].get_left(), buff=0.1, color=GREEN, stroke_width=3) for i in (0, 4)])
        self.go(s, 0, Write(h), FadeIn(pt), FadeIn(fd), FadeIn(sp), FadeIn(sl), Create(a1), rt=1.0)
        self.mid(s, 0, 0.5, Create(to), sp[0][0].animate.set_stroke(GREEN), sp[4][0].animate.set_stroke(GREEN), rt=0.7)
        pairs = [("patients", "tokens"), ("specialists", "experts"), ("the front desk", "the router")]
        rows = VGroup(*[VGroup(T(x, 24, GOLD), MathTex(r"\rightarrow", color=DIM), T(y, 24, BLUE)).arrange(RIGHT, buff=0.25) for x, y in pairs]).arrange(RIGHT, buff=0.6).shift(DOWN * 2.0)
        for i in range(3):
            self.mid(s, 1, 0.15 + 0.25 * i, FadeIn(rows[i], shift=UP * 0.15), rt=0.45)
        b = T("The building holds them all. A visit pays for two.", 26, GOLD).to_edge(DOWN, buff=0.35)
        self.go(s, 2, FadeIn(b), rt=0.5)
        self.close(s)

        # 5 · A mixture of experts
        s = "name"; self.title(5, "A mixture of experts")
        h = T("Mixture of experts (MoE)", 36, INK).shift(UP * 2.4)
        tok = node("token", GOLD, w=1.8).shift(LEFT * 5.0 + DOWN * 0.2)
        rt_ = node("Router", VIOLET, w=2.0).shift(LEFT * 2.4 + DOWN * 0.2)
        ex = VGroup(*[Rectangle(width=0.55, height=1.6, stroke_color=BLUE, fill_color=BLUE, fill_opacity=0.15) for _ in range(8)]).arrange(RIGHT, buff=0.12).shift(RIGHT * 2.4 + DOWN * 0.2)
        el = T("feed-forward split into experts", 24, BLUE).next_to(ex, UP, buff=0.2)
        self.go(s, 0, Write(h), FadeIn(tok), FadeIn(rt_), Create(arr(tok, rt_)), FadeIn(ex), FadeIn(el), rt=1.0)
        on1 = VGroup(*[Arrow(rt_.get_right(), ex[i].get_left() + UP * 0.2, buff=0.1, color=GREEN, stroke_width=3) for i in (2, 5)])
        self.go(s, 1, Create(on1), ex[2].animate.set_fill(GREEN, 0.7), ex[5].animate.set_fill(GREEN, 0.7), rt=0.7)
        nx = T("the next token may use different experts", 24, DIM).next_to(ex, DOWN, buff=0.3)
        self.mid(s, 1, 0.55, ex[2].animate.set_fill(BLUE, 0.15), ex[5].animate.set_fill(BLUE, 0.15), ex[0].animate.set_fill(VIOLET, 0.7), ex[6].animate.set_fill(VIOLET, 0.7), FadeOut(on1), FadeIn(nx), rt=0.7)
        self.close(s)

        # 6 · Total and active
        s = "two"; self.title(6, "Total and active")
        t = card("Total parameters", ["everything stored", "Memory: the total"], BLUE, w=5.0)
        a = card("Active parameters", ["what runs for one token", "Speed: the active"], GREEN, w=5.0)
        VGroup(t, a).arrange(RIGHT, buff=0.6).shift(UP * 0.2)
        self.go(s, 0, FadeIn(t, shift=UP * 0.2), rt=0.6)
        self.go(s, 1, FadeIn(a, shift=UP * 0.2), rt=0.6)
        self.close(s)

        # 7 · One open-weight model
        s = "oss"; self.title(7, "One open-weight model")
        h = T("gpt-oss-120b, open weights, from OpenAI", 30, INK).shift(UP * 2.4)
        ex = VGroup(*[Square(0.3, stroke_color=BG, stroke_width=1, fill_color=BLUE, fill_opacity=0.35) for _ in range(128)]).arrange_in_grid(8, 16, buff=0.03).shift(UP * 0.5)
        self.go(s, 0, Write(h), FadeIn(ex), rt=0.8)
        pk = [17, 50, 83, 110]
        e4 = T("each token: 4 of 128 experts", 26, GREEN).next_to(ex, DOWN, buff=0.25)
        self.mid(s, 0, 0.55, *[ex[i].animate.set_fill(GREEN, 0.9) for i in pk], FadeIn(e4), rt=0.6)
        n = MathTex(r"117\text{B total} \qquad 5.1\text{B active}", font_size=42, color=INK).shift(DOWN * 2.0)
        n[0][0:9].set_color(BLUE); n[0][9:].set_color(GREEN)
        self.go(s, 1, Write(n), rt=0.8)
        m = T("about 80 GB of memory, yet compute like a 5 billion model", 26, GOLD).to_edge(DOWN, buff=0.4)
        self.go(s, 2, FadeIn(m), rt=0.5)
        self.close(s)

        # 8 · Cheaper layer types
        s = "hybrid"; self.title(8, "Cheaper layer types")
        h = T("Some models mix in cheaper layer types", 30, INK).shift(UP * 2.4)
        self.go(s, 0, Write(h), rt=0.8)
        ax = Axes(x_range=[0, 10, 1], y_range=[0, 10, 1], x_length=4.2, y_length=2.4, tips=False, axis_config={"color": DIM, "include_ticks": False}).shift(LEFT * 3.8 + UP * 0.4)
        c1 = ax.plot(lambda x: 0.9 * x, color=RED, stroke_width=4); c2 = ax.plot(lambda x: 2.0, color=GREEN, stroke_width=4)
        cl = VGroup(T("attention: grows with the input", 20, RED), T("state-space: stays flat", 20, GREEN)).arrange(DOWN, buff=0.08, aligned_edge=LEFT).next_to(ax, DOWN, buff=0.2)
        ml = T("memory", 18, DIM).rotate(PI / 2).next_to(ax, LEFT, buff=0.1)
        self.go(s, 1, Create(ax), Create(c1), Create(c2), FadeIn(cl), FadeIn(ml), rt=1.0)
        stack = VGroup(*[Rectangle(width=2.6, height=0.18, stroke_width=0, fill_color=GREEN, fill_opacity=0.7) for _ in range(9)], Rectangle(width=2.6, height=0.18, stroke_width=0, fill_color=RED, fill_opacity=0.8)).arrange(UP, buff=0.04).shift(RIGHT * 1.2 + UP * 0.4)
        gl = VGroup(T("Granite 4 from IBM", 24, INK), T("9 Mamba-2 layers per transformer block", 22, GREEN), T("to save memory on long inputs", 22, DIM)).arrange(DOWN, buff=0.08).next_to(stack, DOWN, buff=0.2)
        self.go(s, 2, FadeIn(stack), FadeIn(gl), rt=0.7)
        q = VGroup(*[Rectangle(width=0.38, height=0.38, stroke_width=0, fill_color=(RED if i % 4 == 3 else VIOLET), fill_opacity=0.8) for i in range(8)]).arrange(RIGHT, buff=0.05).shift(RIGHT * 5.0 + UP * 0.6)
        ql = VGroup(T("Qwen 3.5: Gated Delta", 22, VIOLET), T("in 3 of every 4 layers", 22, VIOLET), T("larger models: also sparse MoE", 20, INK), T("the small model you run: dense", 20, GOLD)).arrange(DOWN, buff=0.08).next_to(q, DOWN, buff=0.2)
        self.go(s, 3, FadeIn(q), FadeIn(ql[:2]), rt=0.6)
        self.mid(s, 3, 0.5, FadeIn(ql[2:]), rt=0.5)
        self.close(s)

        # 9 · Where the picture breaks
        s = "guard"; self.title(9, "Where the picture breaks")
        h = T("A clinic sends idle specialists home. A model keeps every expert in memory.", 26, RED).shift(UP * 2.3)
        ex = VGroup(*[Rectangle(width=0.55, height=1.3, stroke_color=BLUE, fill_color=BLUE, fill_opacity=0.35) for _ in range(10)]).arrange(RIGHT, buff=0.1).shift(UP * 0.7)
        ml = T("Memory holds all of them", 24, BLUE).next_to(ex, DOWN, buff=0.2)
        self.go(s, 0, Write(h), FadeIn(ex), FadeIn(ml), rt=0.9)
        r = T("Do not rank models by parameter count", 30, GOLD).shift(DOWN * 1.0)
        r2 = T("read total and active: memory, speed and price", 26, INK).next_to(r, DOWN, buff=0.25)
        self.go(s, 1, FadeIn(r), rt=0.5)
        self.mid(s, 1, 0.5, FadeIn(r2), rt=0.4)
        self.close(s)

        # 10 · The moral
        s = "moral"; self.title(10, "The moral")
        q = T("More compute per token? About the same.", 34, INK).shift(UP * 2.3)
        self.go(s, 0, Write(q), rt=0.8)
        t = card("Total parameters", ["set the memory"], BLUE, w=4.4)
        a = card("Active parameters", ["set the speed"], GREEN, w=4.4)
        VGroup(t, a).arrange(RIGHT, buff=0.8).shift(UP * 0.2)
        self.go(s, 1, FadeIn(t), FadeIn(a), rt=0.6)
        n = T("Next: count the parameters, tokens and compute of a training run", 26, VIOLET).to_edge(DOWN, buff=0.5)
        self.go(s, 2, FadeIn(n), rt=0.4)
        self.close(s)
