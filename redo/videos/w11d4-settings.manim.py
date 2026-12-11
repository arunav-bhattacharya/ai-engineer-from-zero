"""3Blue1Brown-style twin of "LoRA settings that matter" (w11d4-settings), Manim CE with LaTeX.
Each scene waits for its narration lines by their start times in the timeline, and is padded to its exact length.
From the lesson: LoRA Without Regret (Thinking Machines, with John Schulman); Biderman and colleagues on large code and math sets;
TRL rank 8 to 64, alpha about 2 x rank; a fair start: rank 16, alpha 32, all linear layers, 2e-4, 1 to 3 passes, batch 4 to 8;
MLX defaults rank 8, scale 20, 1e-5, last 16 layers; Build: small fine-tune uses rank 16, scale 2.0, 2e-4, every layer.
The bar heights are a picture of the claims, not measured values.
render: TIMELINE=.../w11d4-settings.timeline.json manim -r 2560,1440 --fps 30 w11d4-settings.manim.py LoraSettings"""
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




class LoraSettings(Scene):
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

    def construct(self):
        # 1 · Which knobs matter?
        s = "pickup"; self.title(1, "Which knobs matter?")
        knobs = VGroup(*[VGroup(Circle(radius=0.45, color=c, stroke_width=4), Line(ORIGIN, UP * 0.4, color=c, stroke_width=4).rotate(a, about_point=ORIGIN), T(t, 24, c))
                         for t, c, a in [("rank", GOLD, 0.6), ("alpha", GREEN, -0.4), ("learning rate", BLUE, 1.1), ("layers", VIOLET, -0.9)]])
        for k in knobs:
            k[1].move_to(k[0].get_center() + 0.2 * (k[1].get_end() - k[1].get_start()) / max(1e-6, np.linalg.norm(k[1].get_end() - k[1].get_start())))
            k[2].next_to(k[0], DOWN, buff=0.2)
        knobs.arrange(RIGHT, buff=1.0).shift(UP * 0.8)
        q = T("Which settings matter? Which defaults can you trust?", 32, GOLD).shift(DOWN * 1.4)
        self.go(s, 0, LaggedStart(*[FadeIn(k) for k in knobs], lag_ratio=0.3), rt=1.4)
        self.mid(s, 0, 0.55, Write(q), rt=0.9)
        self.close(s)

        # 2 · LoRA Without Regret
        s = "study"; self.title(2, "LoRA Without Regret")
        h = T("Thinking Machines, with John Schulman: LoRA Without Regret", 30, INK).shift(UP * 2.4)
        self.go(s, 0, Write(h), rt=1.0)
        ax = Axes(x_range=[0, 6, 1], y_range=[0, 5, 1], x_length=7.5, y_length=3.4, tips=False, axis_config={"color": DIM, "include_ticks": False}).shift(DOWN * 0.5 + LEFT * 1.4)
        xl = T("data size", 24, DIM).next_to(ax.x_axis, DOWN, buff=0.15)
        yl = T("quality", 24, DIM).next_to(ax.y_axis, LEFT, buff=0.15)
        full = ax.plot(lambda x: 4.6 * (1 - np.exp(-x / 2.2)), x_range=[0, 6], color=BLUE, stroke_width=4)
        lora = ax.plot(lambda x: 4.6 * (1 - np.exp(-x / 2.2)) if x < 3.0 else 4.6 * (1 - np.exp(-3.0 / 2.2)) + 0.05 * (x - 3.0), x_range=[0, 6], color=VIOLET, stroke_width=4)
        lf = T("full", 24, BLUE).next_to(ax.c2p(6, 4.3), RIGHT, buff=0.15); ll = T("LoRA", 24, VIOLET).next_to(ax.c2p(6, 3.57), RIGHT, buff=0.15)
        self.go(s, 1, Create(ax), FadeIn(xl), FadeIn(yl), Create(full), Create(lora), FadeIn(lf), FadeIn(ll), rt=1.4)
        n = T("behind only when the data outgrew the adapter", 26, GOLD).to_edge(DOWN, buff=0.35)
        self.mid(s, 1, 0.6, FadeIn(n), rt=0.5)
        self.close(s)

        # 3 · Layers and learning rate
        s = "layers"; self.title(3, "Layers and learning rate")
        blk = VGroup(node("attention", BLUE, w=3.0, h=0.7, size=24), node("MLP: the feed-forward part", GREEN, w=4.4, h=0.7, size=24)).arrange(DOWN, buff=0.2).shift(LEFT * 3.4 + UP * 1.0)
        bl = T("LoRA on all layers, especially the MLP", 26, GREEN).next_to(blk, UP, buff=0.3)
        ao = T("attention only: worse, at the same size", 26, RED).next_to(blk, DOWN, buff=0.3)
        self.go(s, 0, FadeIn(blk), FadeIn(bl), rt=0.7)
        self.mid(s, 0, 0.6, FadeIn(ao), rt=0.5)
        r = rows([("learning rate: about 10 × full fine-tuning", GOLD), ("the best rate: about the same at any rank", INK), ("very large batches: less well", RED)], 26, 0.35).shift(RIGHT * 3.0 + DOWN * 0.4)
        r.to_edge(RIGHT, buff=0.4)
        self.go(s, 1, FadeIn(r[0]), rt=0.5)
        self.mid(s, 1, 0.4, FadeIn(r[1]), rt=0.5)
        self.mid(s, 1, 0.75, FadeIn(r[2]), rt=0.5)
        self.close(s)

        # 4 · More rank, more quality?
        s = "break"; self.title(4, "More rank, more quality?")
        h = T("The obvious move: more rank, more quality", 32, GOLD).shift(UP * 2.4)
        sl = T("a small label set", 26, DIM).next_to(h, DOWN, buff=0.25)
        bs = VGroup(Rectangle(width=1.4, height=3.0, stroke_width=0, fill_color=BLUE, fill_opacity=0.8), Rectangle(width=1.4, height=3.08, stroke_width=0, fill_color=VIOLET, fill_opacity=0.8)).arrange(RIGHT, buff=1.2, aligned_edge=DOWN).shift(LEFT * 2.6 + DOWN * 1.2)
        ls = VGroup(T("rank 16", 26, BLUE).next_to(bs[0], DOWN, buff=0.2), T("rank 64", 26, VIOLET).next_to(bs[1], DOWN, buff=0.2))
        qm = T("?", 60, VIOLET).move_to(bs[1].get_bottom() + UP * 1.0)
        g = T("Pause and guess: does rank 64 win?", 28, VIOLET).shift(RIGHT * 3.4 + UP * 0.4)
        self.go(s, 0, Write(h), FadeIn(sl), GrowFromEdge(bs[0], DOWN), FadeIn(ls), rt=1.0)
        self.mid(s, 0, 0.6, FadeIn(qm), Write(g), rt=0.7)
        a = rows([("Usually not by much.", GREEN), ("Rank is a capacity limit:", GOLD), ("past what your data needs,", INK), ("more rank buys little", INK)], 28, 0.2).shift(RIGHT * 3.4 + DOWN * 0.2)
        self.go(s, 1, FadeOut(qm), FadeOut(g), GrowFromEdge(bs[1], DOWN), FadeIn(a[0]), rt=0.7)
        self.mid(s, 1, 0.4, FadeIn(a[1:]), rt=0.6)
        self.close(s)

        # 5 · The size of the note
        s = "analogy"; self.title(5, "The size of the note")
        card = node("the recipe card", BLUE, w=4.4, h=1.6).shift(LEFT * 3.0 + UP * 0.8)
        note = node("a fixed size note", VIOLET, w=2.6, h=1.0, size=24).next_to(card, RIGHT, buff=0.3)
        ok = T("a short list of changes: fits", 26, GREEN).shift(RIGHT * 3.0 + UP * 2.0)
        ok.next_to(note, RIGHT, buff=0.3).shift(UP * 0.3)
        no = T("a whole new cuisine: does not fit", 26, RED).next_to(ok, DOWN, buff=0.3).align_to(ok, LEFT)
        grp = VGroup(card, note, ok, no); grp.scale_to_fit_width(min(grp.width, 13.0)).move_to(UP * 0.8)
        self.go(s, 0, FadeIn(card), FadeIn(note), rt=0.6)
        self.mid(s, 0, 0.55, FadeIn(ok), rt=0.4)
        self.mid(s, 0, 0.8, FadeIn(no), rt=0.4)
        mp = rows([("the size of the note = the rank", VIOLET), ("a small label set = the short list", GREEN)], 30, 0.25).shift(DOWN * 1.5)
        self.go(s, 1, LaggedStart(*[FadeIn(x) for x in mp], lag_ratio=0.6), rt=1.2)
        self.close(s)

        # 6 · When data outgrows it
        s = "counter"; self.title(6, "When data outgrows it")
        h = T("code and math: 100,000 pairs or billions of tokens", 30, INK).shift(UP * 2.4)
        b = T("Biderman and colleagues", 24, DIM).next_to(h, DOWN, buff=0.2)
        self.go(s, 0, Write(h), FadeIn(b), rt=0.9)
        bs = VGroup(Rectangle(width=1.4, height=3.0, stroke_width=0, fill_color=BLUE, fill_opacity=0.8), Rectangle(width=1.4, height=2.0, stroke_width=0, fill_color=VIOLET, fill_opacity=0.8)).arrange(RIGHT, buff=1.2, aligned_edge=DOWN).shift(LEFT * 2.8 + DOWN * 1.4)
        ls = VGroup(T("full fine-tune", 24, BLUE).next_to(bs[0], DOWN, buff=0.2), T("LoRA", 24, VIOLET).next_to(bs[1], DOWN, buff=0.2))
        bh = T("quality on the new task", 24, DIM).next_to(bs, UP, buff=0.3)
        self.go(s, 1, FadeIn(bh), GrowFromEdge(bs[0], DOWN), GrowFromEdge(bs[1], DOWN), FadeIn(ls), rt=0.9)
        f = T("LoRA forgot less of what it knew", 28, GREEN).shift(RIGHT * 3.4 + UP * 0.2)
        w = T("LoRA works well until the data outgrows it", 28, GOLD).shift(RIGHT * 2.8 + DOWN * 1.0)
        VGroup(f, w).to_edge(RIGHT, buff=0.5)
        self.mid(s, 1, 0.4, FadeIn(f), rt=0.5)
        self.mid(s, 1, 0.72, FadeIn(w), rt=0.5)
        self.close(s)

        # 7 · Defaults differ
        s = "defaults"; self.title(7, "Defaults differ")
        h = T("Defaults differ across docs, and that is normal", 32, INK).shift(UP * 2.4)
        r = VGroup(*[VGroup(T(a, 28, c), T(b, 28, INK)).arrange(RIGHT, buff=0.4) for a, b, c in
                     [("TRL docs:", "rank 8 to 64, alpha about 2 × rank", GOLD), ("Thinking Machines:", "alpha fixed at 32", GREEN), ("Hugging Face course:", "rank 4 to 32, dropout, all linear layers", BLUE)]]).arrange(DOWN, buff=0.5, aligned_edge=LEFT).shift(DOWN * 0.2)
        self.go(s, 0, Write(h), rt=0.8)
        self.mid(s, 0, 0.45, FadeIn(r[0]), rt=0.5)
        self.go(s, 1, FadeIn(r[1]), rt=0.5)
        self.mid(s, 1, 0.45, FadeIn(r[2]), rt=0.5)
        self.close(s)

        # 8 · A fair start
        s = "start"; self.title(8, "A fair start")
        c = VGroup(node("rank 16, alpha 32", GOLD, w=3.6, h=0.7, size=26), node("all linear layers", GREEN, w=3.6, h=0.7, size=26), node("learning rate near 2e-4", BLUE, w=3.6, h=0.7, size=26)).arrange(RIGHT, buff=0.3).shift(UP * 2.0)
        self.go(s, 0, LaggedStart(*[FadeIn(x) for x in c], lag_ratio=0.5), rt=1.6)
        ax = Axes(x_range=[0, 3.2, 1], y_range=[0, 1, 0.5], x_length=5.4, y_length=2.4, tips=False, axis_config={"color": DIM, "include_ticks": False}).shift(LEFT * 3.0 + DOWN * 1.0)
        vl = ax.plot(lambda x: 0.85 - 0.5 * x + 0.17 * x * x, x_range=[0.1, 3.0], color=GOLD, stroke_width=4)
        xl = VGroup(*[T(f"pass {i}", 22, DIM).next_to(ax.c2p(i, 0), DOWN, buff=0.15) for i in (1, 2, 3)])
        yl = T("validation loss", 22, GOLD).next_to(ax, UP, buff=0.1)
        st = T("stop when it starts to rise", 24, RED).next_to(ax.c2p(1.47, 0.48), DOWN, buff=0.3)
        self.go(s, 1, Create(ax), FadeIn(xl), FadeIn(yl), Create(vl), rt=1.0)
        self.mid(s, 1, 0.55, FadeIn(st), FadeIn(Dot(ax.c2p(1.47, 0.48), color=RED)), rt=0.5)
        bt = VGroup(*[Rectangle(width=0.5, height=0.5, color=VIOLET, fill_opacity=0.5) for _ in range(4)]).arrange(RIGHT, buff=0.1)
        bg = SurroundingRectangle(bt, color=GREEN, buff=0.12)
        bgrp = VGroup(bt, bg, T("effective batch 4 to 8: small batches, added up", 24, GREEN).next_to(bg, DOWN, buff=0.2)).shift(RIGHT * 3.4 + DOWN * 1.0)
        self.go(s, 2, LaggedStart(*[FadeIn(b) for b in bt], lag_ratio=0.3), rt=0.9)
        self.play(Create(bg), FadeIn(bgrp[2]), run_time=0.5)
        self.close(s)

        # 9 · One trap in MLX
        s = "mlx"; self.title(9, "One trap in MLX")
        h = T("MLX calls alpha / rank the scale", 32, GOLD).shift(UP * 2.4)
        md = VGroup(T("MLX defaults", 26, RED), node("rank 8, scale 20, 1e-5, last 16 layers", RED, w=6.0, h=0.8, size=26)).arrange(DOWN, buff=0.2).shift(UP * 0.5)
        self.go(s, 0, Write(h), rt=0.7)
        self.mid(s, 0, 0.5, FadeIn(md), rt=0.6)
        bd = VGroup(T("Build: small fine-tune", 26, GREEN), node("rank 16, scale 2.0, 2e-4, every layer", GREEN, w=6.0, h=0.8, size=26)).arrange(DOWN, buff=0.2).shift(DOWN * 1.5)
        self.go(s, 1, FadeIn(bd), rt=0.6)
        self.close(s)

        # 10 · The moral
        s = "moral"; self.title(10, "The moral")
        a = T("rank 16, alpha 32, all layers, 2e-4", 36, GOLD).shift(UP * 1.4)
        b = T("then your eval decides", 32, GREEN).next_to(a, DOWN, buff=0.4)
        self.go(s, 0, Write(a), rt=0.9)
        self.mid(s, 0, 0.6, FadeIn(b), rt=0.5)
        n = T("Next: Dataset engineering for fine-tuning", 30, VIOLET).to_edge(DOWN, buff=0.7)
        self.go(s, 1, FadeIn(n), rt=0.5)
        self.close(s)
