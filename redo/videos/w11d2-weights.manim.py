"""3Blue1Brown-style twin of "Will it fit? Part one: the weights" (w11d2-weights), Manim CE with LaTeX.
Each scene waits for its narration lines by their start times in the timeline, and is padded to its exact length.
Numbers from the lesson: 8B weights; bf16 about 16 GB, 4-bit about 5 GB; 15 marks from -7 to 7, blocks of about 32 weights;
weights 0.12, -0.31, 0.05, 0.27: scale 0.31/7 about 0.044, marks 3, -7, 1, 6, and 3 x 0.044 about 0.13; 72 vs 29 tokens/s.
render: TIMELINE=.../w11d2-weights.timeline.json manim -r 2560,1440 --fps 30 w11d2-weights.manim.py WillItFitWeights"""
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
    g = VGroup(*[Square(cell, stroke_color=DIM, stroke_width=2, fill_color=BG, fill_opacity=1) for _ in range(16)]).arrange_in_grid(2, 8, buff=0.06)
    return g




class WillItFitWeights(Scene):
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
        self.until(SC[sid]["end"] - 1.9)  # a new movie part here: no forced keyframe in the last still seconds
        self.until(SC[sid]["end"] - 0.55)
        if self.mobjects:
            self.play(*[FadeOut(m) for m in self.mobjects], run_time=0.45)
        self.until(SC[sid]["end"])

    def title(self, n, text):
        self.add(T(f"<b>{n}</b>    {text}", 28, DIM).to_corner(UL, buff=0.45))

    def fill(self, g, a, b, color):
        return [g[i].animate.set_fill(color, opacity=0.75) for i in range(a, b)]

    def construct(self):
        # 1 · The question
        s = "ask"; self.title(1, "The question")
        q = T("Will an 8B model fit in 16 GB?", 44, INK).shift(UP * 1.8)
        g = mem16(0.6).shift(DOWN * 0.2)
        gl = T("the laptop: 16 GB, 1 GB a cell", 24, DIM).next_to(g, DOWN, buff=0.25)
        self.go(s, 0, Write(q), FadeIn(g), FadeIn(gl), rt=1.0)
        d = T("the download: about 5 GB", 32, GOLD).next_to(gl, DOWN, buff=0.45)
        self.go(s, 2, *self.fill(g, 0, 5, GOLD), FadeIn(d), rt=0.8)
        w = T("what sits behind that number?", 32, VIOLET).to_edge(DOWN, buff=0.4)
        self.go(s, 3, FadeIn(w), rt=0.5)
        self.close(s)

        # 2 · Files you know
        s = "familiar"; self.title(2, "Files you know")
        f = VGroup(node("a photo: a few MB", INK, w=3.4), node("a movie: a few GB", INK, w=3.4)).arrange(RIGHT, buff=0.6).shift(UP * 1.8)
        self.go(s, 0, LaggedStart(*[FadeIn(x) for x in f], lag_ratio=0.5), rt=1.0)
        mf = node("a model file", GOLD, w=3.0).shift(LEFT * 4.2 + DOWN * 0.2)
        nums = VGroup(*[T(x, 26, BLUE) for x in ["0.12", "-0.31", "0.05", "0.27", "-0.08", "0.19", "…"]]).arrange(RIGHT, buff=0.35).next_to(mf, RIGHT, buff=0.6)
        wl = T("the weights: 8 billion numbers", 28, BLUE).next_to(nums, DOWN, buff=0.3)
        self.go(s, 1, FadeIn(mf), LaggedStart(*[FadeIn(n) for n in nums], lag_ratio=0.2), FadeIn(wl), rt=1.2)
        b = T("bytes per number?", 32, RED).next_to(wl, DOWN, buff=0.4)
        n2 = T("the page shows a size, and no rule", 26, DIM).next_to(b, DOWN, buff=0.2)
        self.go(s, 2, FadeIn(b), FadeIn(n2), rt=0.6)
        r = T("We want a rule that you can do in your head.", 30, VIOLET).to_edge(DOWN, buff=0.45)
        self.go(s, 3, Write(r), rt=0.8)
        self.close(s)

        # 3 · One byte each?
        s = "break"; self.title(3, "One byte each?")
        h = T("The obvious rule: one byte per weight", 34, GOLD).shift(UP * 2.4)
        e = MathTex(r"8\times10^9 \times 1\ \text{byte} = 8\ \text{GB}", font_size=44, color=GOLD).next_to(h, DOWN, buff=0.4)
        self.go(s, 0, Write(h), rt=0.7)
        self.mid(s, 0, 0.4, Write(e), rt=0.8)
        bs, ls = bars([8, 16, 5], [GOLD, BLUE, GREEN], ["one byte each: 8 GB?", "bf16 file: about 16 GB", "4-bit file: about 5 GB"], unit=0.17, w=1.3, buff=1.6, size=26)
        VGroup(bs, ls).next_to(e, DOWN, buff=0.4)
        self.mid(s, 0, 0.75, GrowFromEdge(bs[0], DOWN), FadeIn(ls[0]), rt=0.6)
        self.go(s, 1, GrowFromEdge(bs[1], DOWN), FadeIn(ls[1]), rt=0.7)
        self.go(s, 2, GrowFromEdge(bs[2], DOWN), FadeIn(ls[2]), rt=0.7)
        x = Cross(bs[0], stroke_color=RED, stroke_width=5, scale_factor=0.6)
        self.go(s, 3, Create(x), rt=0.6)
        self.close(s)

        # 4 · A thermometer with 15 marks
        s = "analogy"; self.title(4, "A thermometer with 15 marks")
        nl = NumberLine(x_range=[-7, 7, 1], length=11, color=DIM, include_numbers=True, font_size=26).shift(UP * 1.4)
        t1 = T("a thermometer with 15 marks: -7 to 7", 28, INK).next_to(nl, UP, buff=0.35)
        self.go(s, 0, Create(nl), FadeIn(t1), rt=1.0)
        hot = Arrow(nl.n2p(7) + UP * 1.0, nl.n2p(7) + UP * 0.1, buff=0, color=RED, stroke_width=4)
        rd = Dot(nl.n2p(3), color=GOLD, radius=0.12)
        t2 = T("the gap between marks fits the hottest reading", 26, RED).next_to(nl, DOWN, buff=0.6)
        t3 = T("a reading of 16 degrees: mark 3", 26, GOLD).next_to(t2, DOWN, buff=0.2)
        self.go(s, 1, GrowArrow(hot), FadeIn(t2), rt=0.6)
        self.mid(s, 1, 0.6, FadeIn(rd), FadeIn(t3), rt=0.5)
        mp = rows([("the readings = the weights", BLUE), ("the gap = the scale", BLUE), ("the mark = the whole number you store", BLUE)], 26, 0.15).move_to(LEFT * 3.4 + DOWN * 1.3)
        self.go(s, 2, LaggedStart(*[FadeIn(m) for m in mp], lag_ratio=0.6), rt=1.6)
        br = rows([("one very hot day: a wide gap", RED), ("every mild day: mark 0", RED)], 26, 0.15).next_to(mp, RIGHT, buff=1.0, aligned_edge=UP)
        self.go(s, 3, FadeIn(br), rd.animate.move_to(nl.n2p(0)).set_color(RED), rt=0.7)
        sb = T("Small blocks: about 32 weights, each with its own scale", 28, GREEN).to_edge(DOWN, buff=0.45)
        self.go(s, 4, FadeIn(sb), rt=0.5)
        self.close(s)

        # 5 · Make a guess
        s = "predict"; self.title(5, "Make a guess")
        ws = [0.12, -0.31, 0.05, 0.27]; mk = [3, -7, 1, 6]
        top = VGroup(*[T(f"{w:.2f}", 34, BLUE) for w in ws]).arrange(RIGHT, buff=1.2).shift(UP * 1.8)
        tl = T("four 16-bit weights", 26, DIM).next_to(top, UP, buff=0.3)
        self.go(s, 0, FadeIn(tl), LaggedStart(*[FadeIn(t) for t in top], lag_ratio=0.4), rt=1.4)
        sc = MathTex(r"\text{scale} = 0.31 \div 7 \approx 0.044", font_size=40, color=GOLD).shift(DOWN * 1.2)
        self.go(s, 1, Indicate(top[1], color=RED), rt=0.8)
        self.play(Write(sc), run_time=0.8)
        bot = VGroup(*[T(str(m), 40, GREEN).next_to(t, DOWN, buff=2.0) for m, t in zip(mk, top)])
        arr = VGroup(*[Arrow(t.get_bottom(), b.get_top(), buff=0.2, color=DIM, stroke_width=2) for t, b in zip(top, bot)])
        self.go(s, 2, LaggedStart(*[AnimationGroup(GrowArrow(a), FadeIn(b)) for a, b in zip(arr, bot)], lag_ratio=0.3), rt=1.4)
        g = T("Pause and guess: how close to 0.12?", 30, VIOLET).to_edge(DOWN, buff=1.0)
        self.go(s, 3, Write(g), rt=0.7)
        ans = MathTex(r"3 \times 0.044 \approx 0.13", font_size=44, color=GREEN).to_edge(DOWN, buff=1.0)
        lost = T("the small error: lost for good", 28, RED).to_edge(DOWN, buff=0.4)
        self.go(s, 4, FadeOut(g), Write(ans), rt=0.8)
        self.mid(s, 4, 0.5, FadeIn(lost), rt=0.5)
        self.close(s)

        # 6 · Name it
        s = "name"; self.title(6, "Name it")
        q = T("Quantization: fewer bits per weight, plus one scale per block", 30, GOLD).shift(UP * 2.4)
        self.go(s, 0, Write(q), rt=1.0)
        f = MathTex(r"\text{memory} = \text{parameters} \times \text{bytes per weight}", font_size=44, color=INK).shift(UP * 1.3)
        self.go(s, 1, Write(f), rt=1.0)
        r = rows([("bf16: 2 bytes per weight", BLUE), ("4-bit: about half a byte", GREEN), ("the scales: a little more", DIM)], 28, 0.2).shift(LEFT * 3.0 + DOWN * 0.6)
        self.go(s, 2, LaggedStart(*[FadeIn(x) for x in r], lag_ratio=0.5), rt=1.4)
        bs, ls = bars([72, 29], [GREEN, BLUE], ["4-bit: about 72 tokens/s", "16-bit: about 29 tokens/s"], unit=0.03, w=1.2, buff=2.4, size=22)
        VGroup(bs, ls).shift(RIGHT * 3.2 + DOWN * 1.2)
        self.go(s, 3, GrowFromEdge(bs[0], DOWN), GrowFromEdge(bs[1], DOWN), FadeIn(ls), rt=0.9)
        sp = T("fewer bytes to read: more speed", 28, GREEN).to_edge(DOWN, buff=0.3).shift(RIGHT * 3.0)
        self.go(s, 4, FadeIn(sp), rt=0.5)
        self.close(s)

        # 7 · Its limits
        s = "guard"; self.title(7, "Its limits")
        h = T("Always the smallest file? Not always.", 34, GOLD).shift(UP * 2.4)
        self.go(s, 0, Write(h), rt=0.8)
        g = mem16(0.5).shift(RIGHT * 3.2 + UP * 0.2)
        gl = T("16 GB", 24, DIM).next_to(g, DOWN, buff=0.2)
        r = rows([("1. a study: 4-bit close to 8-bit; your own cases decide", INK), ("2. the GPU: only part of the memory", INK), ("3. part two: the cache", INK)], 26, 0.4).shift(LEFT * 2.8 + DOWN * 0.2)
        self.go(s, 1, FadeIn(r[0], shift=RIGHT * 0.2), FadeIn(g), FadeIn(gl), *self.fill(g, 0, 5, GREEN), rt=0.8)
        self.go(s, 2, FadeIn(r[1], shift=RIGHT * 0.2), *self.fill(g, 12, 16, DIM), rt=0.7)
        el = T("editor, browser", 22, DIM).next_to(g, UP, buff=0.2).shift(RIGHT * 1.0)
        self.play(FadeIn(el), run_time=0.4)
        self.go(s, 3, FadeIn(r[2], shift=RIGHT * 0.2), *[g[i].animate.set_stroke(VIOLET, 3) for i in range(5, 12)], rt=0.7)
        self.close(s)

        # 8 · The moral
        s = "moral"; self.title(8, "The moral")
        g = mem16(0.55).shift(LEFT * 3.4 + UP * 0.8)
        e = T("8 billion × half a byte: about 5 GB", 30, GOLD).shift(RIGHT * 2.6 + UP * 1.6)
        self.go(s, 0, FadeIn(g), Write(e), *self.fill(g, 0, 5, GREEN), rt=1.0)
        f = T("it fits, with room to spare for the cache", 28, GREEN).next_to(e, DOWN, buff=0.35)
        self.go(s, 1, FadeIn(f), *[g[i].animate.set_stroke(VIOLET, 3) for i in range(5, 16)], rt=0.7)
        m = MathTex(r"\text{memory} = \text{parameters} \times \text{bytes per weight}", font_size=40, color=INK).shift(DOWN * 1.0)
        self.go(s, 2, Write(m), rt=0.9)
        t = T("Fewer bytes: more speed, a little less detail. Test it.", 28, GOLD).next_to(m, DOWN, buff=0.4)
        self.go(s, 3, FadeIn(t), rt=0.5)
        n = T("Next: the KV cache, which grows with the context", 28, VIOLET).to_edge(DOWN, buff=0.4)
        self.go(s, 4, FadeIn(n), rt=0.5)
        self.close(s)
