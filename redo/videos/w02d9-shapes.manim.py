"""3Blue1Brown-style twin of "Every shape right, every head wrong" (w02d9-shapes), Manim CE with LaTeX.
Each scene waits for its narration lines by their start times in the timeline, and is padded to its exact length.
Tiny model: 3 tokens, vectors of 8, 2 heads of 4, vocabulary 10. The bug: q.reshape(2, 3, 4) with no swap, so each head
holds numbers from two tokens. The fix: reshape to (3, 2, 4), then swap the first two axes. Llama 3 8B: 32 blocks,
vectors of 4,096, 32 query heads and 8 key and value heads (KV cache 4 times smaller).
render: TIMELINE=.../w02d9-shapes.timeline.json manim -r 2560,1440 --fps 30 w02d9-shapes.manim.py ShapesHeads"""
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

TOKC = [GREEN, GOLD, VIOLET]


def grid(colors, cols, s=0.36):
    """one row of cells per entry of colors; a row is a list of colors or one color"""
    rows = VGroup()
    for c in colors:
        cs = c if isinstance(c, list) else [c] * cols
        rows.add(VGroup(*[Square(s, stroke_color=BG, stroke_width=2, fill_color=x, fill_opacity=0.85) for x in cs]).arrange(RIGHT, buff=0.03))
    return rows.arrange(DOWN, buff=0.03)


class ShapesHeads(Scene):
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
        # 1 · A block that learns nothing
        s = "ask"; self.title(1, "A block that learns nothing")
        tm = node("Your teammate", GOLD, w=3.0).shift(LEFT * 4.0 + UP * 1.0)
        at = node("Attention, from scratch", BLUE, w=4.2).shift(RIGHT * 1.6 + UP * 1.0)
        ok = T("every shape looks right", 24, GREEN).next_to(at, DOWN, buff=0.25)
        self.go(s, 0, FadeIn(tm), FadeIn(at), Create(arr(tm, at)), rt=0.8)
        self.mid(s, 0, 0.6, FadeIn(ok), rt=0.4)
        ax = Axes(x_range=[0, 10, 1], y_range=[0, 4, 1], x_length=4.6, y_length=1.8, tips=False, axis_config={"color": DIM, "include_ticks": False}).shift(DOWN * 1.6 + LEFT * 2.0)
        cv = ax.plot(lambda x: 3.2 + 0.08 * np.sin(2.3 * x), color=RED, stroke_width=4)
        ll = T("The loss never falls", 26, RED).next_to(ax, RIGHT, buff=0.5)
        self.go(s, 1, Create(ax), Create(cv), FadeIn(ll), rt=1.0)
        g = T("Right shapes, no learning? Pause, and make a guess.", 28, VIOLET).to_edge(DOWN, buff=0.4)
        self.go(s, 2, Write(g), rt=0.8)
        self.close(s)

        # 2 · Follow the shapes
        s = "path"; self.title(2, "Follow the shapes")
        h = T("3 tokens, vectors of 8, 2 heads, vocabulary of 10", 30, INK).shift(UP * 2.4)
        self.go(s, 0, Write(h), rt=0.9)
        ids = node("Token IDs (3,)", DIM, w=2.8, size=24)
        emb = node("Embeddings (3, 8)", BLUE, w=3.2, size=24)
        blk = node("Block: (3, 8) in and out", GOLD, w=4.0, size=24)
        sc = node("Scores (3, 10)", GREEN, w=2.8, size=24)
        row = VGroup(ids, emb).arrange(RIGHT, buff=0.9).shift(UP * 0.8 + LEFT * 2.8)
        row2 = VGroup(blk, sc).arrange(RIGHT, buff=0.9).shift(DOWN * 0.9 + RIGHT * 1.6)
        sh = T("a shape: the size of each axis of an array", 24, DIM).next_to(row, RIGHT, buff=0.5)
        self.go(s, 1, FadeIn(ids), FadeIn(emb), Create(arr(ids, emb)), FadeIn(sh), rt=0.8)
        a2 = Arrow(emb.get_bottom(), blk.get_left(), buff=0.1, color=DIM, stroke_width=3, max_tip_length_to_length_ratio=0.15)
        self.go(s, 2, FadeIn(blk), Create(a2), rt=0.7)
        nh = T("a norm and the output head", 22, DIM).next_to(row2, DOWN, buff=0.25).shift(RIGHT * 1.6)
        sm = T("softmax on the last row: the next-token odds", 24, GREEN).to_edge(DOWN, buff=0.5)
        self.go(s, 3, FadeIn(sc), Create(arr(blk, sc)), FadeIn(nh), rt=0.7)
        self.mid(s, 3, 0.6, FadeIn(sm), rt=0.4)
        self.close(s)

        # 3 · Train cars with one coupler
        s = "train"; self.title(3, "Train cars with one coupler")
        cars = VGroup()
        for i in range(4):
            body = RoundedRectangle(corner_radius=0.1, width=2.0, height=0.9, stroke_color=BLUE, fill_color=BLUE, fill_opacity=0.18)
            cars.add(VGroup(body, Circle(0.13, color=INK).move_to(body.get_bottom() + LEFT * 0.55 + DOWN * 0.15),
                            Circle(0.13, color=INK).move_to(body.get_bottom() + RIGHT * 0.55 + DOWN * 0.15)))
        cars.arrange(RIGHT, buff=0.45).shift(UP * 1.0)
        cps = VGroup(*[Rectangle(width=0.45, height=0.14, stroke_width=0, fill_color=GOLD, fill_opacity=0.9).move_to((cars[i].get_right() + cars[i + 1].get_left()) / 2) for i in range(3)])
        self.go(s, 0, LaggedStart(*[FadeIn(c, shift=RIGHT * 0.3) for c in cars], lag_ratio=0.25), FadeIn(cps), rt=1.2)
        pairs = [("a car", "a block"), ("the coupler", "the shape (3, 8)")]
        rows = VGroup(*[VGroup(T(x, 26, BLUE), MathTex(r"\rightarrow", color=DIM), T(y, 26, GOLD)).arrange(RIGHT, buff=0.25) for x, y in pairs]).arrange(RIGHT, buff=1.0).shift(DOWN * 0.6)
        for i in range(2):
            self.mid(s, 1, 0.2 + 0.35 * i, FadeIn(rows[i], shift=UP * 0.15), rt=0.45)
        ll = T("Llama 3 8B: 32 blocks, vectors of 4,096", 28, INK).shift(DOWN * 1.5)
        self.go(s, 2, FadeIn(ll), rt=0.5)
        br = T("A car carries its freight unchanged; a block adds a small change", 26, RED).to_edge(DOWN, buff=0.4)
        self.go(s, 3, FadeIn(br), rt=0.5)
        self.close(s)

        # 4 · Attention in five steps
        s = "five"; self.title(4, "Attention in five steps")
        h = T("The attention half of one block", 32, INK).shift(UP * 2.5)
        self.go(s, 0, Write(h), rt=0.8)
        steps = numbered([("q, k, v: three learned matrices, (3, 8) each", BLUE),
                          ("split into heads: reshape (3, 2, 4), swap: (2, 3, 4)", RED),
                          ("q times k transposed, divided by the square root of 4: (2, 3, 3)", GOLD),
                          ("mask later tokens, softmax: rows of weights add to 1", VIOLET),
                          ("times v, join the heads: back to (3, 8)", GREEN)], size=26, buff=0.35).shift(DOWN * 0.3)
        self.go(s, 1, FadeIn(steps[0], shift=RIGHT * 0.2), rt=0.5)
        self.go(s, 2, FadeIn(steps[1], shift=RIGHT * 0.2), rt=0.5)
        bug = T("the bug lives here", 22, RED).next_to(steps[1], RIGHT, buff=0.3)
        self.mid(s, 2, 0.6, FadeIn(bug), rt=0.4)
        self.go(s, 3, FadeIn(steps[2], shift=RIGHT * 0.2), rt=0.5)
        self.go(s, 4, FadeIn(steps[3], shift=RIGHT * 0.2), rt=0.5)
        self.mid(s, 4, 0.5, FadeIn(steps[4], shift=RIGHT * 0.2), rt=0.5)
        self.close(s)

        # 5 · Reshape, no swap
        s = "predict"; self.title(5, "Reshape, no swap")
        q = grid(TOKC, 8).shift(LEFT * 4.2 + UP * 0.6)
        ql = T("q: (3, 8)", 26, INK).next_to(q, UP, buff=0.25)
        tl = VGroup(*[T(f"token {i}", 20, TOKC[i]).next_to(q[i], LEFT, buff=0.2) for i in range(3)])
        code = T("q.reshape(2, 3, 4)", 30, RED).shift(RIGHT * 2.4 + UP * 2.0)
        self.go(s, 0, FadeIn(q), FadeIn(ql), FadeIn(tl), Write(code), rt=0.9)
        gs = T("Is it the same array? Pause, and make a guess.", 26, VIOLET).to_edge(DOWN, buff=0.4)
        self.mid(s, 0, 0.6, FadeIn(gs), rt=0.4)
        flat = [TOKC[i // 8] for i in range(24)]
        h0 = grid([flat[0:4], flat[4:8], flat[8:12]], 4); h1 = grid([flat[12:16], flat[16:20], flat[20:24]], 4)
        hh = VGroup(h0, h1).arrange(RIGHT, buff=0.9).shift(RIGHT * 2.4 + UP * 0.2)
        hl = VGroup(T("Head 0: (3, 4)", 22, INK).next_to(h0, UP, buff=0.2), T("Head 1: (3, 4)", 22, INK).next_to(h1, UP, buff=0.2))
        nc = T("same shape, no crash: it reads the stored order", 24, DIM).next_to(hh, DOWN, buff=0.35)
        self.go(s, 1, FadeOut(gs), TransformFromCopy(q, VGroup(h0, h1)), FadeIn(hl), FadeIn(nc), rt=1.0)
        mx = T("each head holds numbers from two tokens", 28, RED).to_edge(DOWN, buff=0.4)
        self.go(s, 2, FadeIn(mx), Indicate(h0[2], color=RED), Indicate(h1[0], color=RED), rt=0.8)
        self.close(s)

        # 6 · Reshape, then swap
        s = "fix"; self.title(6, "Reshape, then swap")
        q = grid(TOKC, 8).shift(LEFT * 4.6 + UP * 0.8)
        ql = T("reshape (3, 2, 4): each token stays together", 22, INK).next_to(q, UP, buff=0.25)
        self.go(s, 0, FadeIn(q), FadeIn(ql), rt=0.6)
        h0 = grid(TOKC, 4); h1 = grid(TOKC, 4)
        hh = VGroup(h0, h1).arrange(RIGHT, buff=0.9).shift(RIGHT * 2.6 + UP * 0.8)
        hl = VGroup(T("Head 0: (3, 4)", 22, INK).next_to(h0, UP, buff=0.2), T("Head 1: (3, 4)", 22, INK).next_to(h1, UP, buff=0.2))
        sw = T("then swap: (2, 3, 4)", 26, GREEN).next_to(hh, DOWN, buff=0.3)
        left = VGroup(*[VGroup(*q[i][:4]) for i in range(3)]); right = VGroup(*[VGroup(*q[i][4:]) for i in range(3)])
        self.mid(s, 0, 0.35, TransformFromCopy(left, h0), TransformFromCopy(right, h1), FadeIn(hl), FadeIn(sw), rt=1.0)
        t1 = T("A right shape does not prove right data: test the values", 28, GOLD).shift(DOWN * 1.2)
        self.go(s, 1, FadeIn(t1), rt=0.5)
        t2 = T("check one row of one head against the token that it comes from", 24, GREEN).to_edge(DOWN, buff=0.45)
        self.go(s, 2, FadeIn(t2), Indicate(h1[1], color=GOLD), Indicate(q[1], color=GOLD), rt=0.8)
        self.close(s)

        # 7 · Shared key and value heads
        s = "gqa"; self.title(7, "Shared key and value heads")
        h = T("Llama 3 8B: 32 query heads, 8 key and value heads", 30, INK).shift(UP * 2.4)
        qh = VGroup(*[Rectangle(width=0.28, height=0.8, stroke_width=0, fill_color=BLUE, fill_opacity=0.75) for _ in range(32)]).arrange(RIGHT, buff=0.06).shift(UP * 0.9)
        kv = VGroup(*[Rectangle(width=1.36, height=0.8, stroke_width=0, fill_color=GOLD, fill_opacity=0.75) for _ in range(8)]).arrange(RIGHT, buff=0.06).shift(DOWN * 0.6)
        kv.align_to(qh, LEFT)
        lq = T("query heads", 22, BLUE).next_to(qh, UP, buff=0.15); lk = T("key and value heads", 22, GOLD).next_to(kv, DOWN, buff=0.15)
        self.go(s, 0, Write(h), FadeIn(qh), FadeIn(kv), FadeIn(lq), FadeIn(lk), rt=1.0)
        br = VGroup(*[Line(qh[4 * g].get_bottom(), qh[4 * g + 3].get_bottom(), color=INK).shift(DOWN * 0.12) for g in range(8)])
        gl = T("four query heads share one key head and one value head", 24, INK).shift(DOWN * 1.9)
        kc = T("KV cache: 4 times smaller", 30, GREEN).to_edge(DOWN, buff=0.4)
        self.go(s, 1, Create(br), FadeIn(gl), rt=0.6)
        self.mid(s, 1, 0.55, FadeIn(kc), rt=0.4)
        self.close(s)

        # 8 · The moral
        s = "moral"; self.title(8, "The moral")
        q = T("Every shape was right; the data in each head was wrong.", 30, INK).shift(UP * 2.3)
        self.go(s, 0, Write(q), rt=0.9)
        c = card("In the next attention code", ["find the split into heads", "check the order: reshape, then swap"], GOLD, w=6.0)
        self.go(s, 1, FadeIn(c), rt=0.6)
        n = T("Next: Add, normalize, then widen", 26, VIOLET).to_edge(DOWN, buff=0.5)
        self.go(s, 2, FadeIn(n), rt=0.4)
        self.close(s)
