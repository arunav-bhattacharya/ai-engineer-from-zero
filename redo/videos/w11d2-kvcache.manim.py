"""3Blue1Brown-style twin of "Will it fit? Part two: the KV cache" (w11d2-kvcache), Manim CE with LaTeX.
Each scene waits for its narration lines by their start times in the timeline, and is padded to its exact length.
Numbers from the lesson: 2 x tokens x layers x heads x head size x 2 bytes; example 8B shape (32 layers, 8 KV heads, head size 128):
about 131 KB per token, 0.5 GB at 4K tokens, 4.3 GB at 33K, about 17 GB at 131K; Ollama default window about 4,000 tokens.
render: TIMELINE=.../w11d2-kvcache.timeline.json manim -r 2560,1440 --fps 30 w11d2-kvcache.manim.py WillItFitCache"""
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
           ("≈", r"$\approx$"), ("…", r"\dots{}"), ("    ", r"\quad "), ("≤", r"$\leq$"), ("≥", r"$\geq$")]


def tex(s):
    s = "".join(TEX_ESC.get(c, c) for c in s)
    for a, b in TEX_SUB:
        s = s.replace(a, b)
    return s


def T(s, size=36, color=INK):
    m = Tex(tex(s), font_size=size, color=color)
    if m.width > 13.0:  # never wider than the frame
        m.scale_to_fit_width(13.0)
    return m


def node(label, color, w=2.3, h=0.9, size=28):
    box = RoundedRectangle(corner_radius=0.18, width=w, height=h, stroke_color=color, stroke_width=3, fill_color=color, fill_opacity=0.12)
    t = T(label, size)
    if t.width > w - 0.25:
        t.scale_to_fit_width(w - 0.25)
    return VGroup(box, t).arrange(ORIGIN)


def arrow(a, b, color=DIM, buff=0.1):
    return Arrow(a, b, buff=buff, stroke_width=3, color=color, max_tip_length_to_length_ratio=0.15)


def chain(labels, colors, w=2.6, buff=0.8, h=0.9, size=28):
    boxes = VGroup(*[node(t, c, w=w, h=h, size=size) for t, c in zip(labels, colors)]).arrange(RIGHT, buff=buff)
    arrows = VGroup(*[Arrow(boxes[i].get_right(), boxes[i + 1].get_left(), buff=0.06, stroke_width=3, color=DIM,
                            max_tip_length_to_length_ratio=0.3) for i in range(len(boxes) - 1)])
    return boxes, arrows


def rows(items, size=30, buff=0.3):  # items: (text, color)
    return VGroup(*[T(t, size, c) for t, c in items]).arrange(DOWN, buff=buff, aligned_edge=LEFT)


def code(lines, size=24, color=INK):
    return VGroup(*[T("<tt>" + l + "</tt>", size, color) for l in lines]).arrange(DOWN, buff=0.14, aligned_edge=LEFT)


def bars(vals, colors, labels, unit=1.0, w=1.1, buff=0.9, size=26):  # bars standing on one base line
    bs = VGroup(*[Rectangle(width=w, height=max(0.02, v * unit), stroke_width=0, fill_color=c, fill_opacity=0.85) for v, c in zip(vals, colors)])
    bs.arrange(RIGHT, buff=buff, aligned_edge=DOWN)
    ls = VGroup(*[T(l, size, c).next_to(b, DOWN, buff=0.2) for l, c, b in zip(labels, colors, bs)])
    return bs, ls


def person(color, r=0.28):
    h = Circle(radius=r, color=color, fill_opacity=0.3, stroke_width=3)
    b = Arc(radius=r * 1.6, start_angle=PI * 0.1, angle=PI * 0.8, color=color, stroke_width=3).next_to(h, DOWN, buff=0.08)
    return VGroup(h, b)


def mem16(cell=0.42):  # the laptop: 16 GB, 1 GB a cell
    return VGroup(*[Square(cell, stroke_color=DIM, stroke_width=2, fill_color=BG, fill_opacity=1) for _ in range(16)]).arrange_in_grid(2, 8, buff=0.06)




class WillItFitCache(Scene):
    def until(self, t):
        dt = t - self.renderer.time
        if dt > 1e-3:
            self.wait(dt)

    def line(self, sid, k):
        return SC[sid]["lines"][k]["start"]

    def go(self, sid, k, *anims, rt=0.8):
        t = min(self.line(sid, k), SC[sid]["end"] - 1.75 - rt)  # every line fully drawn by the scene end minus 1.6 s
        self.until(t)
        if anims:
            self.play(*anims, run_time=rt)

    def mid(self, sid, k, frac, *anims, rt=0.5):  # an animation part way through line k
        ln = SC[sid]["lines"][k]
        self.until(min(ln["start"] + frac * (ln["end"] - ln["start"]), SC[sid]["end"] - 1.75 - rt))
        self.play(*anims, run_time=rt)

    def close(self, sid):
        self.until(SC[sid]["end"] - 0.55)
        if self.mobjects:
            self.play(*[FadeOut(m) for m in self.mobjects], run_time=0.45)
        self.until(SC[sid]["end"])

    def title(self, n, text):
        self.add(T(f"<b>{n}</b>    {text}", 28, DIM).to_corner(UL, buff=0.45))

    def fill(self, g, a, b, color, op=0.75):
        return [g[i].animate.set_fill(color, opacity=op) for i in range(a, b)]

    def construct(self):
        # 1 · What grew?
        s = "pickup"; self.title(1, "What grew?")
        g = mem16(0.6).shift(UP * 0.8)
        gl = T("the laptop: 16 GB, 1 GB a cell", 24, DIM).next_to(g, DOWN, buff=0.25)
        w = T("5 GB model", 28, GREEN).next_to(g, UP, buff=0.3).align_to(g, LEFT)
        self.go(s, 0, FadeIn(g), FadeIn(gl), rt=0.6)
        self.mid(s, 0, 0.55, *self.fill(g, 0, 5, GREEN), FadeIn(w), rt=0.8)
        c = T("a long contract", 28, GOLD).next_to(gl, DOWN, buff=0.4)
        sl = T("slows to a crawl", 30, RED).next_to(c, DOWN, buff=0.2)
        self.go(s, 1, FadeIn(c), *self.fill(g, 5, 16, RED, 0.45), rt=1.0)
        self.play(FadeIn(sl), run_time=0.4)
        q = T("The weights did not grow. So what grew?", 32, VIOLET).to_edge(DOWN, buff=0.4)
        self.mid(s, 1, 0.65, Write(q), rt=0.8)
        self.close(s)

        # 2 · Data files and connections
        s = "familiar"; self.title(2, "Data files and connections")
        disk = node("data files on disk", BLUE, w=3.6).shift(LEFT * 3.8 + UP * 1.2)
        mem = Rectangle(width=5.6, height=2.0, color=DIM).shift(RIGHT * 2.8 + UP * 1.2)
        ml = T("memory of the database server", 24, DIM).next_to(mem, UP, buff=0.15)
        cons = VGroup(*[Rectangle(width=0.6, height=1.4, stroke_width=0, fill_color=GOLD, fill_opacity=0.7) for _ in range(8)]).arrange(RIGHT, buff=0.08).move_to(mem)
        n1 = T("each open connection holds some memory", 26, GOLD).next_to(mem, DOWN, buff=0.25)
        self.go(s, 0, FadeIn(disk), Create(mem), FadeIn(ml), rt=0.7)
        self.mid(s, 0, 0.55, LaggedStart(*[FadeIn(c) for c in cons[:3]], lag_ratio=0.3), FadeIn(n1), rt=0.9)
        self.go(s, 1, LaggedStart(*[FadeIn(c) for c in cons[3:]], lag_ratio=0.2), mem.animate.set_color(RED), rt=1.0)
        oom = T("too many busy connections: out of memory", 26, RED).next_to(n1, DOWN, buff=0.2)
        self.play(FadeIn(oom), run_time=0.4)
        mp = rows([("the weights = the data files", BLUE), ("the KV cache = the memory of a connection", GOLD)], 30, 0.25).to_edge(DOWN, buff=0.5)
        self.mid(s, 1, 0.55, LaggedStart(*[FadeIn(m) for m in mp], lag_ratio=0.6), rt=1.2)
        self.close(s)

        # 3 · Keys and values
        s = "what"; self.title(3, "Keys and values")
        layers = VGroup(*[Rectangle(width=6.0, height=0.6, color=BLUE, fill_opacity=0.12) for _ in range(3)]).arrange(UP, buff=0.18).shift(LEFT * 3.0 + UP * 0.6)
        ll = VGroup(*[T(f"layer {i + 1}", 22, BLUE).next_to(l, LEFT, buff=0.2) for i, l in enumerate(layers)])
        toks = VGroup(*[Square(0.4, color=INK, fill_opacity=0.15) for _ in range(6)]).arrange(RIGHT, buff=0.2).next_to(layers, DOWN, buff=0.4)
        self.go(s, 0, FadeIn(layers), FadeIn(ll), FadeIn(toks), rt=0.7)
        att = VGroup(*[CurvedArrow(toks[5].get_top(), toks[i].get_top(), angle=-PI / 3, color=GOLD, stroke_width=2, tip_length=0.12) for i in range(5)])
        at = T("each token looks back: attention", 26, GOLD).next_to(toks, DOWN, buff=0.25)
        self.mid(s, 0, 0.55, Create(att), FadeIn(at), rt=0.9)
        cache = VGroup(*[VGroup(Rectangle(width=0.36, height=0.36, stroke_width=0, fill_color=VIOLET, fill_opacity=0.8),
                                Rectangle(width=0.36, height=0.36, stroke_width=0, fill_color=GREEN, fill_opacity=0.8)).arrange(DOWN, buff=0.05) for _ in range(6)]).arrange(RIGHT, buff=0.12)
        box = SurroundingRectangle(cache, color=GOLD, buff=0.2)
        cg = VGroup(cache, box).shift(RIGHT * 3.6 + UP * 1.0)
        cl = T("the KV cache", 30, GOLD).next_to(box, UP, buff=0.2)
        kv = T("a key and a value per token, per layer", 24, INK).next_to(box, DOWN, buff=0.2)
        self.go(s, 1, FadeOut(att), LaggedStart(*[FadeIn(c) for c in cache], lag_ratio=0.2), Create(box), FadeIn(kv), rt=1.2)
        self.mid(s, 1, 0.75, FadeIn(cl), rt=0.5)
        w1 = T("without it: token 1,001 redoes 1,000 tokens", 24, RED).shift(RIGHT * 2.8 + DOWN * 1.2)
        w2 = T("with it: one new key and value, a lookup for the rest", 24, GREEN).next_to(w1, DOWN, buff=0.3).align_to(w1, LEFT)
        VGroup(w1, w2).to_edge(RIGHT, buff=0.6)
        self.go(s, 2, FadeIn(w1), rt=0.5)
        self.mid(s, 2, 0.5, FadeIn(w2), rt=0.5)
        self.close(s)

        # 4 · A small cache?
        s = "break"; self.title(4, "A small cache?")
        h = T("The obvious guess: a few numbers per token, a small cache", 30, GOLD).shift(UP * 2.4)
        self.go(s, 0, Write(h), rt=0.9)
        f = MathTex(r"2 \times \text{tokens} \times \text{layers} \times \text{heads} \times \text{head size}", font_size=42, color=INK).shift(UP * 0.9)
        hf = T("Hugging Face", 24, DIM).next_to(f, DOWN, buff=0.2)
        self.go(s, 1, Write(f), FadeIn(hf), rt=1.0)
        two = T("2 = one key plus one value", 26, VIOLET).next_to(hf, DOWN, buff=0.3)
        self.mid(s, 1, 0.6, FadeIn(two), rt=0.5)
        ex = T("an example 8B shape, 16 bits", 28, BLUE).shift(DOWN * 1.4)
        sh = VGroup(*[node(t, BLUE, w=3.2, h=0.7, size=24) for t in ["layers: 32", "KV heads: 8", "head size: 128"]]).arrange(RIGHT, buff=0.35).next_to(ex, DOWN, buff=0.3)
        self.go(s, 2, FadeIn(ex), LaggedStart(*[FadeIn(x) for x in sh], lag_ratio=0.4), rt=1.2)
        self.close(s)

        # 5 · Make a guess
        s = "predict"; self.title(5, "Make a guess")
        pt = T("per token: about 131 KB", 30, GOLD).to_edge(UP, buff=1.0)
        bs, ls = bars([5, 0.5, 4.3, 17], [GREEN, VIOLET, VIOLET, RED], ["4-bit weights: 5 GB", "4K tokens: 0.5 GB", "33K tokens: 4.3 GB", "131K tokens: ?"], unit=0.27, w=1.2, buff=1.9, size=22)
        VGroup(bs, ls).shift(DOWN * 0.5)
        ax = T("memory in GB: the 4-bit weights and the cache", 22, DIM).to_edge(DOWN, buff=0.35)
        self.go(s, 0, FadeIn(pt), GrowFromEdge(bs[0], DOWN), FadeIn(ls[0]), FadeIn(ax), rt=0.7)
        self.mid(s, 0, 0.5, GrowFromEdge(bs[1], DOWN), FadeIn(ls[1]), rt=0.6)
        self.mid(s, 0, 0.8, GrowFromEdge(bs[2], DOWN), FadeIn(ls[2]), rt=0.6)
        g = T("Pause and guess: 131K tokens?", 30, VIOLET).next_to(pt, DOWN, buff=0.3)
        self.go(s, 1, FadeIn(ls[3]), Write(g), rt=0.7)
        l17 = T("131K tokens: about 17 GB", 24, RED).move_to(ls[3])
        far = T("far more than the weights", 28, RED).next_to(bs[3], LEFT, buff=0.3).shift(UP * 1.2)
        self.go(s, 2, FadeOut(g), GrowFromEdge(bs[3], DOWN), Transform(ls[3], l17), rt=0.8)
        self.play(FadeIn(far), run_time=0.4)
        self.close(s)

        # 6 · It keeps growing
        s = "grows"; self.title(6, "It keeps growing")
        ax = Axes(x_range=[0, 5, 1], y_range=[0, 5, 1], x_length=5.4, y_length=3.4, tips=False, axis_config={"color": DIM, "include_ticks": False}).shift(LEFT * 3.4 + UP * 0.2)
        xl = T("tokens read", 22, DIM).next_to(ax.x_axis, DOWN, buff=0.15)
        flat = ax.plot(lambda x: 1.0, x_range=[0, 5], color=BLUE, stroke_width=4)
        grow = ax.plot(lambda x: 0.9 * x, x_range=[0, 5], color=GOLD, stroke_width=4)
        lab = rows([("a connection: fairly flat", BLUE), ("a KV cache: grows with every token", GOLD)], 24, 0.15).next_to(ax, DOWN, buff=0.6)
        self.go(s, 0, Create(ax), FadeIn(xl), Create(flat), rt=0.7)
        self.mid(s, 0, 0.6, Create(grow), FadeIn(lab), rt=0.9)
        g = mem16(0.42).shift(RIGHT * 3.4 + UP * 1.2)
        g.set_fill(BG, 1)
        reqs = VGroup(*[T(f"request {i}", 22, c) for i, c in [(1, GOLD), (2, VIOLET), (3, RED)]]).arrange(DOWN, buff=0.12).next_to(g, DOWN, buff=0.3)
        self.go(s, 1, FadeIn(g), *self.fill(g, 0, 5, GREEN), rt=0.6)
        self.play(*self.fill(g, 5, 8, GOLD), FadeIn(reqs[0]), run_time=0.5)
        self.play(*self.fill(g, 8, 11, VIOLET), FadeIn(reqs[1]), run_time=0.5)
        self.play(*self.fill(g, 11, 14, RED), FadeIn(reqs[2]), run_time=0.5)
        oq = T("Ollama FAQ: parallel requests × context length", 26, INK).to_edge(DOWN, buff=0.4).shift(RIGHT * 2.6)
        self.mid(s, 1, 0.55, FadeIn(oq), rt=0.5)
        self.close(s)

        # 7 · The small default
        s = "name"; self.title(7, "The small default")
        h = T("Under 24 GB of GPU memory: a window of about 4,000 tokens", 30, GOLD).shift(UP * 2.4)
        self.go(s, 0, Write(h), rt=1.0)
        doc = VGroup(*[Rectangle(width=0.5, height=0.7, color=INK, fill_opacity=0.12) for _ in range(12)]).arrange(RIGHT, buff=0.08).shift(UP * 0.4)
        dl = T("a long document", 26, INK).next_to(doc, UP, buff=0.35)
        win = SurroundingRectangle(doc[:6], color=GREEN, buff=0.1)
        wl = T("the default context window", 24, GREEN).next_to(win, DOWN, buff=0.2)
        self.mid(s, 0, 0.6, FadeIn(doc), FadeIn(dl), Create(win), FadeIn(wl), rt=0.8)
        sm = T("so the cache stays small", 28, GREEN).shift(DOWN * 1.1)
        self.go(s, 1, FadeIn(sm), rt=0.5)
        cut = T("cut, no error", 26, RED).next_to(doc[9], DOWN, buff=0.3)
        hf = T("half the document is ignored, and nothing tells you", 28, RED).to_edge(DOWN, buff=0.5)
        self.mid(s, 1, 0.3, doc[6:].animate.set_opacity(0.15), FadeIn(cut), rt=0.6)
        self.mid(s, 1, 0.6, FadeIn(hf), rt=0.5)
        self.close(s)

        # 8 · Raise it on purpose
        s = "guard"; self.title(8, "Raise it on purpose")
        h = T("Need more context? Raise it on purpose", 34, GOLD).shift(UP * 2.3)
        r = rows([("the context slider in the Ollama settings", INK), ("or the options of one request", INK)], 28, 0.25).shift(LEFT * 2.6 + UP * 0.6)
        self.go(s, 0, Write(h), FadeIn(r), rt=0.9)
        g = mem16(0.42).shift(RIGHT * 3.6 + UP * 0.6)
        e = MathTex(r"\text{weights} + \text{cache} \leq \text{memory}", font_size=40, color=GREEN).shift(DOWN * 1.4)
        self.go(s, 1, FadeIn(g), *self.fill(g, 0, 5, GREEN), *self.fill(g, 5, 8, GOLD), Write(e), rt=0.9)
        self.close(s)

        # 9 · The moral
        s = "moral"; self.title(9, "The moral")
        q = T("So, what grew? The KV cache.", 36, INK).shift(UP * 2.3)
        r = rows([("one key and one value, per token, per layer", GOLD), ("grows with the context, and with each request", GOLD)], 28, 0.2).next_to(q, DOWN, buff=0.4)
        self.go(s, 0, Write(q), rt=0.7)
        self.mid(s, 0, 0.4, LaggedStart(*[FadeIn(x) for x in r], lag_ratio=0.6), rt=1.2)
        m = T("Weights plus cache must fit.", 36, GREEN).shift(DOWN * 0.6)
        n = T("Next: how Ollama loads it, and who else can reach it", 28, VIOLET).to_edge(DOWN, buff=0.5)
        self.go(s, 1, Write(m), rt=0.7)
        self.mid(s, 1, 0.5, FadeIn(n), rt=0.5)
        self.close(s)
