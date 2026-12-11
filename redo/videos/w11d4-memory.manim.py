"""3Blue1Brown-style twin of "Why full fine-tuning is heavy" (w11d4-memory), Manim CE with LaTeX.
Each scene waits for its narration lines by their start times in the timeline, and is padded to its exact length.
Numbers from the lesson: 2B weights x 2 bytes = 4 GB to serve; the GPU gets about 21 GB of 32 GB; full fine-tuning
4 + 4 + 8 = 16 bytes per weight, about 32 GB, 11 GB over; a 4B model at batch 16: about 85 GB (a public guide).
render: TIMELINE=.../w11d4-memory.timeline.json manim -r 2560,1440 --fps 30 w11d4-memory.manim.py HeavyTraining"""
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




class HeavyTraining(Scene):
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

    def tray(self, gb=21, unit=0.16):  # the GPU share of memory as a tray, 1 GB per step of height
        box = Rectangle(width=2.2, height=gb * unit, color=DIM, stroke_width=3)
        lab = T(f"GPU: about {gb} GB", 24, DIM).next_to(box, DOWN, buff=0.2)
        return VGroup(box, lab)

    def block(self, gb, color, label, unit=0.16, w=2.0):
        r = Rectangle(width=w, height=gb * unit, stroke_width=0, fill_color=color, fill_opacity=0.75)
        return VGroup(r, T(label, 20, BG if gb > 2.5 else INK).move_to(r))

    def construct(self):
        # 1 · The question
        s = "ask"; self.title(1, "The question")
        lap = node("a laptop: 32 GB", INK, w=3.2).shift(LEFT * 3.6 + UP * 1.2)
        m = node("2B model: about 4 GB", GREEN, w=3.6).shift(RIGHT * 2.4 + UP * 1.2)
        self.go(s, 0, FadeIn(lap), FadeIn(m), rt=0.7)
        p = T("It runs in 4 GB, so it trains too!", 32, GOLD).shift(DOWN * 0.1)
        self.go(s, 1, Write(p), rt=0.8)
        q = T("Will the training run fit on the same laptop?", 32, INK).shift(DOWN * 1.3)
        self.go(s, 2, FadeIn(q), rt=0.5)
        c = T("count where the memory goes", 30, VIOLET).to_edge(DOWN, buff=0.45)
        self.go(s, 3, FadeIn(c), rt=0.5)
        self.close(s)

        # 2 · Serving, as you know it
        s = "familiar"; self.title(2, "Serving, as you know it")
        tr = self.tray().shift(RIGHT * 3.6 + DOWN * 0.2)
        h = T("serving: hold the weights", 32, INK).shift(LEFT * 2.6 + UP * 2.0)
        self.go(s, 0, FadeIn(h), rt=0.5)
        b = T("bf16: 2 bytes per weight", 30, BLUE).next_to(h, DOWN, buff=0.4)
        self.go(s, 1, FadeIn(b), rt=0.5)
        e = MathTex(r"2\times10^9 \times 2\ \text{bytes} = 4\ \text{GB}", font_size=40, color=GREEN).next_to(b, DOWN, buff=0.5)
        e2 = T("plus a little cache", 26, GREEN).next_to(e, DOWN, buff=0.2)
        w = self.block(4, GREEN, "weights 4 GB")
        w.move_to(tr[0].get_bottom(), aligned_edge=DOWN)
        cc = self.block(1, GOLD, "")
        cc.next_to(w, UP, buff=0)
        self.go(s, 2, Write(e), FadeIn(e2), rt=0.8)
        self.play(FadeIn(tr), GrowFromEdge(w, DOWN), GrowFromEdge(cc, DOWN), run_time=0.7)
        pr = T("Plenty of room: 16 GB free", 30, GREEN).next_to(e2, DOWN, buff=0.5)
        self.go(s, 3, FadeIn(pr), rt=0.5)
        self.close(s)

        # 3 · The same 4 GB?
        s = "break"; self.title(3, "The same 4 GB?")
        g = T("the guess: the same 4 GB", 32, GOLD).shift(UP * 1.8)
        self.go(s, 0, FadeIn(g), rt=0.5)
        o = T("out of memory at step 1", 40, RED).shift(UP * 0.4)
        self.go(s, 1, FadeIn(o, scale=1.2), rt=0.5)
        n = T("Not the number we hoped for", 30, DIM).shift(DOWN * 0.7)
        self.go(s, 2, FadeIn(n), rt=0.4)
        q = T("What does training keep, and how much?", 34, VIOLET).shift(DOWN * 1.9)
        self.go(s, 3, Write(q), rt=0.8)
        self.close(s)

        # 4 · Two cooks
        s = "analogy"; self.title(4, "Two cooks")
        c1 = VGroup(person(BLUE, 0.3), T("follows a recipe card", 24, BLUE)).arrange(DOWN, buff=0.12).shift(LEFT * 4.8 + UP * 1.2)
        card1 = node("card", BLUE, w=1.6, h=0.7, size=24).next_to(c1, RIGHT, buff=0.4)
        self.go(s, 0, FadeIn(c1), FadeIn(card1), rt=0.6)
        c2 = VGroup(person(VIOLET, 0.3), T("improves the recipe", 24, VIOLET)).arrange(DOWN, buff=0.12).shift(RIGHT * 0.2 + UP * 1.2)
        items = VGroup(*[node(t, c, w=1.6, h=0.7, size=22) for t, c in [("card", BLUE), ("notes", GOLD), ("tallies", RED)]]).arrange(RIGHT, buff=0.15).next_to(c2, RIGHT, buff=0.4)
        self.go(s, 1, FadeIn(c2), LaggedStart(*[FadeIn(i) for i in items], lag_ratio=0.5), rt=1.4)
        cups = VGroup(*[Circle(radius=0.16, color=GREEN, fill_opacity=0.4) for _ in range(8)]).arrange(RIGHT, buff=0.12).next_to(items, DOWN, buff=0.35)
        cl = T("tasting cups", 22, GREEN).next_to(cups, DOWN, buff=0.12)
        self.go(s, 2, LaggedStart(*[FadeIn(c) for c in cups], lag_ratio=0.15), FadeIn(cl), rt=1.0)
        mp = rows([("the card = the weights", BLUE), ("the notes = the gradients", GOLD), ("the tallies = optimizer state", RED), ("the tasting cups = activations", GREEN)], 26, 0.15).shift(LEFT * 3.0 + DOWN * 1.5)
        self.go(s, 3, LaggedStart(*[FadeIn(x) for x in mp], lag_ratio=0.6), rt=2.4)
        br = VGroup(T("Where it breaks:", 26, RED), T("training changes every weight at every step", 26, RED)).arrange(DOWN, buff=0.1, aligned_edge=LEFT).shift(RIGHT * 3.4 + DOWN * 1.5)
        self.go(s, 4, FadeIn(br), rt=0.5)
        self.close(s)

        # 5 · Make a guess
        s = "predict"; self.title(5, "Make a guess")
        parts = [(4, BLUE, "weight: 4"), (4, GOLD, "gradient: 4"), (4, RED, "Adam avg 1: 4"), (4, RED, "Adam avg 2: 4")]
        bx = VGroup(*[VGroup(Rectangle(width=2.4, height=0.7, stroke_width=0, fill_color=c, fill_opacity=0.75), T(t, 22, BG)) for _, c, t in parts])
        for b in bx: b[1].move_to(b[0])
        bx.arrange(RIGHT, buff=0.1).shift(UP * 1.8)
        bl = T("bytes for one weight, in full precision", 24, DIM).next_to(bx, UP, buff=0.25)
        self.go(s, 0, FadeIn(bl), FadeIn(bx[0]), rt=0.6)
        self.go(s, 1, FadeIn(bx[1]), rt=0.4)
        self.mid(s, 1, 0.45, FadeIn(bx[2]), FadeIn(bx[3]), rt=0.6)
        g = T("pause: bytes per weight? GB for 2 billion?", 30, VIOLET).shift(UP * 0.4)
        self.go(s, 2, Write(g), rt=0.8)
        tr = self.tray()
        tr.to_edge(DOWN, buff=0.3).to_edge(RIGHT, buff=1.6)
        e = MathTex(r"4+4+8 = 16\ \text{bytes} \times 2\times10^9 \approx 32\ \text{GB}", font_size=40, color=GOLD).shift(LEFT * 2.4 + DOWN * 0.6)
        self.go(s, 3, FadeOut(g), Write(e), FadeIn(tr), rt=0.9)
        fill = Rectangle(width=2.0, height=21 * 0.16, stroke_width=0, fill_color=GOLD, fill_opacity=0.6).move_to(tr[0].get_bottom(), aligned_edge=DOWN)
        over = Rectangle(width=2.0, height=11 * 0.1, stroke_width=0, fill_color=RED, fill_opacity=0.8).next_to(fill, UP, buff=0)
        sp = T("11 GB spill over", 30, RED).next_to(over, LEFT, buff=0.4)
        self.go(s, 4, GrowFromEdge(fill, DOWN), rt=0.6)
        self.play(GrowFromEdge(over, DOWN), FadeIn(sp), run_time=0.6)
        self.close(s)

        # 6 · Name it
        s = "name"; self.title(6, "Name it")
        h = T("Full fine-tuning: about 16 bytes per parameter", 34, GOLD).shift(UP * 2.4)
        self.go(s, 0, Write(h), rt=0.9)
        bs, ls = bars([16, 2, 0.5], [GOLD, BLUE, GREEN], ["training: 16 bytes", "serving: 2 bytes (bf16)", "serving: about 0.5 (4-bit)"], unit=0.2, w=1.4, buff=2.0, size=24)
        VGroup(bs, ls).shift(DOWN * 0.9)
        self.mid(s, 0, 0.5, GrowFromEdge(bs[0], DOWN), FadeIn(ls[0]), rt=0.6)
        self.go(s, 1, GrowFromEdge(bs[1], DOWN), GrowFromEdge(bs[2], DOWN), FadeIn(ls[1]), FadeIn(ls[2]), rt=0.7)
        g = T("8 times or more: gradients and optimizer state", 28, VIOLET).to_edge(DOWN, buff=0.4)
        self.go(s, 2, FadeIn(g), rt=0.5)
        self.close(s)

        # 7 · Its limits
        s = "guard"; self.title(7, "Its limits")
        h = T("Is 16 bytes the whole bill? Not quite.", 34, GOLD).shift(UP * 2.4)
        self.go(s, 0, Write(h), rt=0.8)
        r = rows([("1. activations: they grow with the batch and the length", INK), ("a 4B model at batch 16: about 85 GB (a public guide)", RED),
                  ("2. mixed precision: a similar total", INK), ("3. a full new copy per fine-tune", INK)], 30, 0.4).shift(DOWN * 0.2)
        r[1].shift(RIGHT * 0.6)
        self.go(s, 1, FadeIn(r[0], shift=RIGHT * 0.2), rt=0.5)
        self.go(s, 2, FadeIn(r[1], shift=RIGHT * 0.2), rt=0.5)
        self.go(s, 3, FadeIn(r[2], shift=RIGHT * 0.2), rt=0.5)
        self.mid(s, 3, 0.55, FadeIn(r[3], shift=RIGHT * 0.2), rt=0.5)
        self.close(s)

        # 8 · The moral
        s = "moral"; self.title(8, "The moral")
        a = T("Serving: 4 GB. Full training: 32 GB, plus activations.", 32, INK).shift(UP * 2.3)
        self.go(s, 0, Write(a), rt=0.9)
        sv = VGroup(T("serving:", 26, BLUE), node("card", BLUE, w=1.4, h=0.6, size=22)).arrange(RIGHT, buff=0.3)
        tn = VGroup(T("training:", 26, GOLD), *[node(t, c, w=1.6, h=0.6, size=22) for t, c in [("card", BLUE), ("notes", GOLD), ("tallies", RED), ("cups", GREEN)]]).arrange(RIGHT, buff=0.3)
        VGroup(sv, tn).arrange(DOWN, buff=0.35, aligned_edge=LEFT).shift(UP * 0.7)
        self.go(s, 1, FadeIn(sv), FadeIn(tn), rt=0.7)
        fz = VGroup(node("frozen card", BLUE, w=2.6), node("a tiny patch", VIOLET, w=2.2, h=0.6, size=24)).arrange(RIGHT, buff=0.3).shift(DOWN * 1.2)
        self.go(s, 2, FadeIn(fz), rt=0.6)
        n = T("Its name: LoRA", 34, VIOLET).to_edge(DOWN, buff=0.5)
        self.go(s, 3, Write(n), rt=0.6)
        self.close(s)
