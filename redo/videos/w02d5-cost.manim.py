"""3Blue1Brown-style twin of "Order, layers, and why long prompts cost more" (w02d5-cost), Manim CE with LaTeX.
Each scene waits for its narration lines by their start times in the timeline, and is padded to its exact length.
Facts: GPT-3 has 96 heads per layer and about 58 billion parameters in attention (roughly a third). 1,000 tokens: about
500,000 comparisons; 2,000: about 2 million. 10 guests: 45 handshakes; 20 guests: 190. The attention weights drawn are illustrative.
render: TIMELINE=.../w02d5-cost.timeline.json manim -r 2560,1440 --fps 30 w02d5-cost.manim.py LongPromptCost"""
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

def tri(n, size, color=BLUE, full=False):
    """n x n grid of cells; the lower triangle (row >= col) filled: who compares with whom."""
    g = VGroup()
    for r in range(n):
        for c in range(n):
            on = full or c <= r
            g.add(Square(side_length=size, stroke_color=DIM, stroke_width=1, fill_color=color if on else BG, fill_opacity=0.7 if on else 0))
    return g.arrange_in_grid(rows=n, cols=n, buff=0)


class LongPromptCost(Scene):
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
        # 1 · Twice the tokens
        s = "ask"; self.title(1, "Twice the tokens")
        b1 = Rectangle(width=2.5, height=0.7, fill_color=BLUE, fill_opacity=0.7, stroke_width=0)
        b2 = Rectangle(width=5.0, height=0.7, fill_color=BLUE, fill_opacity=0.7, stroke_width=0)
        VGroup(b1, b2).arrange(DOWN, buff=0.5, aligned_edge=LEFT).shift(UP * 0.8 + LEFT * 1.0)
        l1 = T("1,000 tokens", 26, INK).next_to(b1, LEFT, buff=0.3); l2 = T("2,000 tokens", 26, INK).next_to(b2, LEFT, buff=0.3)
        self.go(s, 0, GrowFromEdge(b1, LEFT), FadeIn(l1), rt=0.6)
        self.mid(s, 0, 0.5, GrowFromEdge(b2, LEFT), FadeIn(l2), rt=0.7)
        q = T("Twice the attention work?", 34, INK).shift(DOWN * 1.2)
        g = T("Pause, and make a guess.", 30, VIOLET).next_to(q, DOWN, buff=0.3)
        self.go(s, 1, Write(q), rt=0.7)
        self.mid(s, 1, 0.55, FadeIn(g), rt=0.4)
        self.close(s)

        # 2 · A bag of tokens
        s = "bag"; self.title(2, "A bag of tokens")
        h = T("Attention alone: a bag of tokens, no order", 32, INK).shift(UP * 2.4)
        self.go(s, 0, Write(h), rt=0.8)
        r1 = toks(["card", "declined", "payment"], GOLD, size=30, h=0.7).shift(UP * 1.1 + LEFT * 3.0)
        r2 = toks(["payment", "declined", "card"], GOLD, size=30, h=0.7).shift(UP * 1.1 + RIGHT * 3.0)
        eq = MathTex(r"=", font_size=56, color=RED).shift(UP * 1.1)
        self.go(s, 1, FadeIn(r1), FadeIn(r2), rt=0.6)
        self.mid(s, 1, 0.4, Write(eq), rt=0.4)
        ps = VGroup(*[MathTex(f"+p_{i + 1}", font_size=32, color=VIOLET).next_to(r1[i], DOWN, buff=0.2) for i in range(3)])
        ps2 = VGroup(*[MathTex(f"+p_{i + 1}", font_size=32, color=VIOLET).next_to(r2[i], DOWN, buff=0.2) for i in range(3)])
        pl = T("Position information: where each token sits", 28, VIOLET).shift(DOWN * 0.6)
        self.go(s, 2, FadeIn(ps), FadeIn(ps2), Transform(eq, MathTex(r"\neq", font_size=56, color=GREEN).shift(UP * 1.1)), FadeIn(pl), rt=0.8)
        nw = T("A new order can change the answer", 30, GOLD).shift(DOWN * 1.8)
        self.go(s, 3, FadeIn(nw), rt=0.5)
        self.close(s)

        # 3 · The causal mask
        s = "mask"; self.title(3, "The causal mask")
        g1 = tri(6, 0.5, BLUE).shift(LEFT * 3.2 + DOWN * 0.3)
        g2 = tri(6, 0.5, GREEN, full=True).shift(RIGHT * 3.2 + DOWN * 0.3)
        t1 = T("Chat model: the causal mask", 26, BLUE).next_to(g1, UP, buff=0.3)
        t2 = T("Embedding model: both ways", 26, GREEN).next_to(g2, UP, buff=0.3)
        c1 = T("each token sees only itself and earlier tokens", 22, DIM).next_to(g1, DOWN, buff=0.25)
        self.go(s, 0, FadeIn(t1), LaggedStart(*[FadeIn(c) for c in g1], lag_ratio=0.02), FadeIn(c1), rt=1.2)
        c2 = T("reads a whole text at once, writes nothing", 22, DIM).next_to(g2, DOWN, buff=0.25)
        self.go(s, 1, FadeIn(t2), FadeIn(g2), FadeIn(c2), rt=0.7)
        self.close(s)

        # 4 · Heads and layers
        s = "stack"; self.title(4, "Heads and layers")
        heads = VGroup(*[Rectangle(width=0.35, height=0.9, stroke_color=BLUE, fill_color=BLUE, fill_opacity=0.4) for _ in range(12)]).arrange(RIGHT, buff=0.08)
        hl = T("heads, side by side (GPT-3: 96 in each layer)", 24, BLUE).next_to(heads, UP, buff=0.2)
        VGroup(heads, hl).shift(UP * 1.6)
        self.go(s, 0, LaggedStart(*[FadeIn(h) for h in heads], lag_ratio=0.05), FadeIn(hl), rt=0.9)
        layers = VGroup(*[VGroup(Rectangle(width=4.2, height=0.42, stroke_color=BLUE, fill_color=BLUE, fill_opacity=0.25),
                                 Rectangle(width=4.2, height=0.42, stroke_color=GOLD, fill_color=GOLD, fill_opacity=0.25)).arrange(UP, buff=0.04) for _ in range(3)]).arrange(UP, buff=0.18)
        layers.shift(DOWN * 1.2 + LEFT * 2.5)
        ll = T("layer: attention + feed-forward", 24, INK).next_to(layers, RIGHT, buff=0.4).shift(UP * 0.6)
        inp = T("tokens + position", 22, DIM).next_to(layers, DOWN, buff=0.15)
        self.go(s, 1, heads.animate.scale(0.6).next_to(hl, DOWN, buff=0.1), FadeIn(layers, shift=UP * 0.2), FadeIn(ll), FadeIn(inp), rt=0.9)
        out = T("next-token scores", 24, GREEN).next_to(layers, UP, buff=0.15)
        tf = T("This whole stack: the Transformer", 26, VIOLET).next_to(ll, DOWN, buff=0.3, aligned_edge=LEFT)
        self.go(s, 2, FadeIn(out), FadeIn(tf), rt=0.6)
        pie = VGroup(Sector(radius=0.6, angle=TAU / 3, color=BLUE, fill_opacity=0.8), Sector(radius=0.6, start_angle=TAU / 3, angle=2 * TAU / 3, color=DIM, fill_opacity=0.5))
        pt = VGroup(T("GPT-3: about 58 billion", 22, BLUE), T("in attention, roughly a third", 22, BLUE)).arrange(DOWN, buff=0.08, aligned_edge=LEFT).next_to(tf, DOWN, buff=0.4, aligned_edge=LEFT)
        pie.next_to(pt, RIGHT, buff=0.4).shift(DOWN * 0.3)
        self.go(s, 3, FadeIn(pie), FadeIn(pt), rt=0.7)
        self.close(s)

        # 5 · The square
        s = "square"; self.title(5, "The square")
        h = T("Every token compares itself with every earlier one", 30, INK).shift(UP * 2.4)
        self.go(s, 0, Write(h), rt=0.8)
        g1 = tri(8, 0.24, BLUE).shift(LEFT * 3.4 + DOWN * 0.2)
        g2 = tri(16, 0.24, RED).shift(RIGHT * 2.6 + DOWN * 0.6)
        a1 = T("1,000 tokens: about 500,000 comparisons", 24, BLUE).next_to(g1, DOWN, buff=0.25)
        a2 = T("2,000 tokens: about 2 million", 24, RED).next_to(g2, DOWN, buff=0.25)
        self.mid(s, 0, 0.45, FadeIn(g1), rt=0.5)
        self.go(s, 1, FadeIn(a1), rt=0.4)
        self.mid(s, 1, 0.45, FadeIn(g2), FadeIn(a2), rt=0.7)
        f = MathTex(r"\tfrac{n^2}{2}", r"\qquad 2n \rightarrow 4 \times", font_size=44, color=GOLD).next_to(g1, UP, buff=0.4)
        self.go(s, 2, Write(f), rt=0.7)
        lim = T("Double the prompt: about 4 times the comparisons", 24, GOLD).next_to(a1, DOWN, buff=0.35)
        self.mid(s, 2, 0.4, FadeIn(lim), rt=0.4)
        cl = T("a big reason for the context limit", 24, RED).to_edge(DOWN, buff=0.25)
        self.go(s, 3, FadeIn(cl), rt=0.5)
        self.close(s)

        # 6 · A party with handshakes
        s = "party"; self.title(6, "A party with handshakes")
        def ring(n, r, c):
            pts = [c + r * np.array([np.cos(TAU * i / n + PI / 2), np.sin(TAU * i / n + PI / 2), 0]) for i in range(n)]
            dots = VGroup(*[Dot(p, color=GOLD, radius=0.07) for p in pts])
            lines = VGroup(*[Line(pts[i], pts[j], stroke_width=1, color=BLUE, stroke_opacity=0.6) for i in range(n) for j in range(i)])
            return dots, lines
        d1, l1 = ring(10, 1.3, LEFT * 3.0 + UP * 0.3)
        d2, l2 = ring(20, 1.3, RIGHT * 3.0 + UP * 0.3)
        h = T("Every new guest shakes hands with every guest who came earlier", 28, INK).shift(UP * 2.4)
        self.go(s, 0, Write(h), FadeIn(d1), rt=0.9)
        n1 = T("10 guests: 45 handshakes", 24, BLUE).next_to(d1, DOWN, buff=0.3)
        n2 = T("20 guests: 190", 24, RED).next_to(d2, DOWN, buff=0.3)
        self.go(s, 1, Create(l1), FadeIn(n1), rt=0.8)
        self.mid(s, 1, 0.45, FadeIn(d2), Create(l2), FadeIn(n2), rt=0.9)
        tw = T("Twice the guests, about 4 times the handshakes", 24, GOLD).shift(RIGHT * 2.0 + UP * 1.8)
        tw.next_to(VGroup(d1, d2), DOWN, buff=1.0)
        pairs = [("a guest", "a token"), ("a handshake", "a comparison"), ("order of arrival", "the causal mask")]
        rows = VGroup(*[VGroup(T(a, 22, GOLD), MathTex(r"\rightarrow", color=DIM), T(b, 22, BLUE)).arrange(RIGHT, buff=0.2) for a, b in pairs]).arrange(RIGHT, buff=0.6).shift(DOWN * 2.3)
        for i in range(3):
            self.mid(s, 2, 0.12 + 0.25 * i, FadeIn(rows[i], shift=LEFT * 0.2), rt=0.45)
        br = VGroup(T("The picture breaks at memory:", 24, RED), T("a model keeps something from every earlier token", 24, RED)).arrange(RIGHT, buff=0.15).to_edge(DOWN, buff=0.3)
        self.go(s, 3, FadeIn(br), rt=0.5)
        self.close(s)

        # 7 · The KV cache
        s = "cache"; self.title(7, "The KV cache")
        md = node("The model, writing", VIOLET, w=3.6).shift(UP * 1.6 + RIGHT * 3.4)
        kv = VGroup(*[VGroup(Square(0.45, stroke_color=GOLD, fill_color=GOLD, fill_opacity=0.35), Square(0.45, stroke_color=GREEN, fill_color=GREEN, fill_opacity=0.35)).arrange(DOWN, buff=0.05) for _ in range(7)]).arrange(RIGHT, buff=0.08).shift(LEFT * 2.6 + UP * 1.6)
        kl = T("KV cache: earlier keys and values", 24, GOLD).next_to(kv, UP, buff=0.2)
        self.go(s, 0, FadeIn(md), FadeIn(kv[:6]), FadeIn(kl), rt=0.7)
        self.mid(s, 0, 0.6, FadeIn(kv[6], shift=LEFT * 0.4), rt=0.5)
        sf = T("the causal mask: a new token never changes earlier keys and values", 26, INK).shift(UP * 0.0)
        self.go(s, 1, FadeIn(sf), rt=0.5)
        ch = VGroup(T("each step: cheaper", 26, GREEN), T("memory: grows with every token", 26, RED)).arrange(RIGHT, buff=1.0).shift(DOWN * 1.0)
        self.go(s, 2, FadeIn(ch), rt=0.5)
        pc = T("Prompt caching on hosted APIs: the same saved-work idea", 26, VIOLET).shift(DOWN * 2.2)
        self.go(s, 3, FadeIn(pc), rt=0.5)
        self.close(s)

        # 8 · Attention spreads thin
        s = "thin"; self.title(8, "Attention spreads thin")
        h = T("Weight spreads thin over a long prompt", 30, INK).shift(UP * 2.4)
        vals = [0.9, 0.5, 0.7, 0.4, 0.6, 0.5, 0.8, 0.3, 0.6, 0.15, 0.5, 0.7, 0.4, 0.6, 0.9, 0.5, 0.7, 0.4, 0.8, 0.6]
        bars = VGroup(*[Rectangle(width=0.32, height=v * 1.8, stroke_width=0, fill_color=RED if i == 9 else BLUE, fill_opacity=0.8) for i, v in enumerate(vals)]).arrange(RIGHT, buff=0.08, aligned_edge=DOWN).shift(UP * 0.4)
        rl = T("the key rule", 22, RED).next_to(bars[9], DOWN, buff=0.15)
        il = T("illustrative weights", 20, DIM).next_to(bars, RIGHT, buff=0.3)
        self.go(s, 0, Write(h), LaggedStart(*[GrowFromEdge(b, DOWN) for b in bars], lag_ratio=0.03), FadeIn(rl), FadeIn(il), rt=1.1)
        m = T("The mistake: assume the model uses everything in the prompt", 26, RED).shift(DOWN * 1.0)
        self.go(s, 1, FadeIn(m), rt=0.5)
        f1 = T("Keep prompts focused: critical rules near the start, or right before the question", 24, GREEN).shift(DOWN * 1.8)
        self.go(s, 2, FadeIn(f1), rt=0.5)
        f2 = T("then remove a rule, and test whether the answer changes", 24, GREEN).next_to(f1, DOWN, buff=0.2)
        self.go(s, 3, FadeIn(f2), rt=0.5)
        self.close(s)

        # 9 · One warning
        s = "weights"; self.title(9, "One warning")
        hm = VGroup(*[Square(0.42, stroke_color=DIM, stroke_width=1, fill_color=VIOLET, fill_opacity=o) for o in
                      [0.1, 0.7, 0.2, 0.3, 0.5, 0.1, 0.9, 0.2, 0.4, 0.2, 0.3, 0.6, 0.1, 0.8, 0.3, 0.2]]).arrange_in_grid(4, 4, buff=0).shift(LEFT * 3.4)
        hl = T("Attention weights of one head", 22, VIOLET).next_to(hm, UP, buff=0.2)
        q = T("What did it focus on?", 28, INK).shift(RIGHT * 2.2 + UP * 0.9)
        self.go(s, 0, FadeIn(hm), FadeIn(hl), FadeIn(q), rt=0.6)
        no = VGroup(T("learned weighted averages", 26, GOLD), T("most heads: hard to interpret", 26, GOLD), T("not an explanation of an answer", 28, RED)).arrange(DOWN, buff=0.2, aligned_edge=LEFT).next_to(q, DOWN, buff=0.4, aligned_edge=LEFT)
        self.go(s, 1, LaggedStart(*[FadeIn(x) for x in no], lag_ratio=0.5), rt=1.2)
        self.close(s)

        # 10 · The moral
        s = "moral"; self.title(10, "The moral")
        a = T("Twice the tokens...", 34, BLUE).shift(UP * 1.8 + LEFT * 2.5)
        b = T("...about 4 times the work", 34, RED).shift(UP * 1.8 + RIGHT * 2.8)
        self.go(s, 0, FadeIn(a), rt=0.5)
        self.mid(s, 0, 0.55, FadeIn(b), rt=0.5)
        g = tri(10, 0.22, BLUE).shift(DOWN * 0.6)
        m = T("Every token looks back at every earlier token", 28, GOLD).next_to(g, DOWN, buff=0.3)
        self.go(s, 1, FadeIn(g), FadeIn(m), rt=0.7)
        n = T("Next: Picking a model", 26, VIOLET).to_edge(DOWN, buff=0.35)
        self.go(s, 2, FadeIn(n), rt=0.4)
        self.close(s)
