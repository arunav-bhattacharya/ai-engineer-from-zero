"""3Blue1Brown-style twin of "The thin patch: merge it or keep it separate" (w11d4-merge), Manim CE with LaTeX.
Each scene waits for its narration lines by their start times in the timeline, and is padded to its exact length.
Numbers from the lesson: W is 4,096 x 4,096 (16.8 million); rank 8: A and B hold 32,768 each, 65,536 together, about 0.4%;
a rank-1 example with B = (1, 2, 0, -1) and A = (0.1, 0, -0.1, 0.2); the adapter from Build: small fine-tune is about 67 MB.
render: TIMELINE=.../w11d4-merge.timeline.json manim -r 2560,1440 --fps 30 w11d4-merge.manim.py ThinPatch"""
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


def mat(w, h, color, label=None, size=30):
    r = Rectangle(width=w, height=h, color=color, fill_opacity=0.18, stroke_width=3)
    return VGroup(r, MathTex(label, font_size=size, color=color).move_to(r)) if label else VGroup(r)




class ThinPatch(Scene):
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

    def wab(self):
        W = mat(3.0, 3.0, BLUE, "W")
        B = mat(0.35, 3.0, GOLD, "B", 26)
        A = mat(3.0, 0.35, GREEN, "A", 26)
        return W, B, A

    def construct(self):
        # 1 · How tiny a patch?
        s = "pickup"; self.title(1, "How tiny a patch?")
        card = node("the recipe card: frozen", BLUE, w=4.4, h=1.2).shift(LEFT * 2.2 + UP * 0.6)
        patch = node("a tiny patch", VIOLET, w=2.2, h=0.6, size=24).next_to(card, RIGHT, buff=0.4)
        q = T("How tiny can the patch be, and still change a big model?", 30, GOLD).shift(DOWN * 1.4)
        self.go(s, 0, FadeIn(card), rt=0.6)
        self.mid(s, 0, 0.3, FadeIn(patch, shift=LEFT * 0.3), rt=0.6)
        self.mid(s, 0, 0.55, Write(q), rt=0.9)
        self.close(s)

        # 2 · Two thin matrices
        s = "idea"; self.title(2, "Two thin matrices")
        h = T("LoRA: low-rank adaptation", 32, VIOLET).shift(UP * 2.4)
        W, B, A = self.wab()
        W.shift(LEFT * 3.6 + DOWN * 0.2)
        wl = T("W: a weight matrix, frozen", 24, BLUE).next_to(W, DOWN, buff=0.25)
        self.go(s, 0, FadeIn(h), FadeIn(W), FadeIn(wl), rt=0.7)
        plus = MathTex("+", font_size=60, color=INK).next_to(W, RIGHT, buff=0.5)
        B.next_to(plus, RIGHT, buff=0.5); A.next_to(B, RIGHT, buff=0.3).align_to(B, UP)
        bl = T("thin", 22, GOLD).next_to(B, DOWN, buff=0.2); al = T("thin", 22, GREEN).next_to(A, DOWN, buff=0.2)
        ba = T("B × A: the same shape as W", 28, GOLD).to_edge(DOWN, buff=0.5)
        self.go(s, 1, FadeIn(plus), GrowFromEdge(B, UP), GrowFromEdge(A, LEFT), FadeIn(bl), FadeIn(al), rt=0.9)
        ghost = DashedVMobject(Square(3.0, color=GOLD), num_dashes=40).move_to(A.get_center() + DOWN * 1.32)
        self.mid(s, 1, 0.5, Create(ghost), FadeIn(ba), rt=0.8)
        self.close(s)

        # 3 · Make a guess
        s = "predict"; self.title(3, "Make a guess")
        W = mat(3.2, 3.2, BLUE).shift(LEFT * 4.0 + DOWN * 0.2)
        wl = T("4,096 × 4,096: 16.8 million numbers", 26, BLUE).next_to(W, UP, buff=0.3)
        self.go(s, 0, FadeIn(W), FadeIn(wl), rt=0.7)
        A = mat(3.2, 0.12, GREEN).shift(RIGHT * 1.0 + UP * 1.0)
        B = mat(0.12, 3.2, GOLD).shift(RIGHT * 4.6 + DOWN * 0.2)
        al = T("A: 8 × 4,096 = 32,768", 26, GREEN).next_to(A, DOWN, buff=0.25)
        bl = T("B: 4,096 × 8 = 32,768", 26, GOLD).next_to(B, LEFT, buff=0.3)
        self.go(s, 1, GrowFromEdge(A, LEFT), FadeIn(al), rt=0.6)
        self.mid(s, 1, 0.3, GrowFromEdge(B, UP), FadeIn(bl), rt=0.6)
        g = T("Pause and guess: what share of W?", 30, VIOLET).to_edge(DOWN, buff=0.6)
        self.mid(s, 1, 0.65, Write(g), rt=0.7)
        t = T("Together: 65,536 numbers, about 0.4% of W", 32, GREEN).to_edge(DOWN, buff=0.6)
        self.go(s, 2, FadeOut(g), FadeIn(t), rt=0.6)
        self.close(s)

        # 4 · Rank one, by hand
        s = "shrink"; self.title(4, "Rank one, by hand")
        h = T("A 4 × 4 change at rank 1", 30, INK).shift(UP * 2.5)
        b = [1, 2, 0, -1]; a = [0.1, 0, -0.1, 0.2]
        Bm = MathTex(r"\begin{bmatrix}1\\2\\0\\-1\end{bmatrix}", font_size=40, color=GOLD).shift(LEFT * 4.8 + DOWN * 0.2)
        Am = MathTex(r"\begin{bmatrix}0.1 & 0 & -0.1 & 0.2\end{bmatrix}", font_size=36, color=GREEN).next_to(Bm, RIGHT, buff=0.3)
        def f(x):
            x = round(x, 1)
            return "0" if x == 0 else f"{x:g}"
        P = MathTex(r"=\begin{bmatrix}" + r"\\".join(" & ".join(f(bi * aj) for aj in a) for bi in b) + r"\end{bmatrix}", font_size=40, color=INK).next_to(Bm, RIGHT, buff=0.4)
        VGroup(Bm, Am, P).arrange(RIGHT, buff=0.3).shift(LEFT * 1.2 + DOWN * 0.2)
        notes = rows([("row 1 = A", GREEN), ("row 2 = 2 × A", GREEN), ("row 3 = all zeros", DIM), ("row 4 = -1 × A", GREEN)], 26, 0.22).next_to(P, RIGHT, buff=0.5)
        self.go(s, 0, FadeIn(h), FadeIn(Bm), rt=0.6)
        self.mid(s, 0, 0.75, FadeIn(Am), rt=0.5)
        self.go(s, 1, Write(P), rt=1.0)
        self.mid(s, 1, 0.2, LaggedStart(*[FadeIn(n) for n in notes], lag_ratio=0.7), rt=2.6)
        e = T("8 stored numbers describe 16", 32, GOLD).to_edge(DOWN, buff=0.6)
        self.go(s, 2, Write(e), rt=0.7)
        self.close(s)

        # 5 · What rank means
        s = "rank"; self.title(5, "What rank means")
        h = T("rank = independent patterns in the change", 32, INK).shift(UP * 2.4)
        r8 = T("rank 8: eight patterns", 28, GOLD).shift(UP * 1.5 + LEFT * 3.0)
        lf = T("a label set or a format: often enough", 28, GREEN).next_to(r8, RIGHT, buff=0.8)
        self.go(s, 0, Write(h), rt=0.8)
        self.mid(s, 0, 0.45, FadeIn(r8), rt=0.4)
        self.mid(s, 0, 0.75, FadeIn(lf), rt=0.4)
        W, B, A = self.wab()
        grp = VGroup(W, B, A)
        W.shift(LEFT * 3.0 + DOWN * 1.1).scale(0.7); B.scale(0.7).next_to(W, RIGHT, buff=1.0); A.scale(0.7).next_to(B, RIGHT, buff=0.3).align_to(B, UP)
        wl = T("W: frozen", 22, BLUE).next_to(W, DOWN, buff=0.15)
        al = T("A: starts random", 22, GREEN).next_to(A, DOWN, buff=0.2)
        bl = T("B: starts as all zeros", 22, GOLD).next_to(B, DOWN, buff=0.15)
        self.go(s, 1, FadeIn(W), FadeIn(wl), FadeIn(B), FadeIn(A), rt=0.7)
        self.mid(s, 1, 0.3, FadeIn(al), FadeIn(bl), rt=0.5)
        z = T("B × A = 0: the patch starts as no change", 26, VIOLET).to_edge(RIGHT, buff=0.6).shift(DOWN * 2.6)
        self.mid(s, 1, 0.55, FadeIn(z), rt=0.5)
        self.close(s)

        # 6 · A note on the card
        s = "analogy"; self.title(6, "A note on the card")
        card = node("the card stays the same", BLUE, w=5.0, h=1.6).shift(LEFT * 1.6 + UP * 0.6)
        note = node("LoRA: a sticky note", VIOLET, w=3.0, h=0.9, size=24).move_to(card.get_corner(UR) + RIGHT * 0.9 + DOWN * 0.1).rotate(-0.08)
        self.go(s, 0, FadeIn(card), rt=0.5)
        self.mid(s, 0, 0.4, FadeIn(note, shift=DOWN * 0.3), rt=0.6)
        r = rows([("the adapter: a small file", VIOLET), ("its size: the rank and the layers", INK), ("Build: small fine-tune: about 67 MB", GOLD)], 28, 0.25).shift(DOWN * 1.6)
        self.go(s, 1, FadeIn(r[0]), rt=0.4)
        self.mid(s, 1, 0.4, FadeIn(r[1]), rt=0.4)
        self.mid(s, 1, 0.7, FadeIn(r[2]), rt=0.4)
        self.close(s)

        # 7 · Merge it, or keep it apart
        s = "ways"; self.title(7, "Merge it, or keep it apart")
        h1 = T("1. Merge it: copy the note into the card, one time", 26, GREEN).shift(LEFT * 3.4 + UP * 2.2)
        mc = node("merged: a normal model", GREEN, w=4.0, h=1.0).next_to(h1, DOWN, buff=0.5)
        nl = T("no extra latency", 24, GREEN).next_to(mc, DOWN, buff=0.2)
        self.go(s, 0, FadeIn(h1), FadeIn(mc), rt=0.6)
        self.mid(s, 0, 0.7, FadeIn(nl), rt=0.4)
        h2 = T("2. Keep it separate: the server picks a note per request", 26, GOLD).shift(RIGHT * 3.2 + UP * 2.2)
        h2.to_edge(RIGHT, buff=0.4)
        base = node("the base: one copy in memory", BLUE, w=4.4, h=1.0).next_to(h2, DOWN, buff=0.5)
        notes = VGroup(*[node(f"note {i}", VIOLET, w=1.2, h=0.5, size=20) for i in range(1, 5)]).arrange(RIGHT, buff=0.15).next_to(base, DOWN, buff=0.3)
        self.go(s, 1, FadeIn(h2), FadeIn(base), LaggedStart(*[FadeIn(n) for n in notes], lag_ratio=0.3), rt=1.2)
        e1 = T("a small extra multiply per token", 26, RED).shift(DOWN * 1.8)
        e2 = T("50 customers: 50 notes, 1 model", 30, GOLD).next_to(e1, DOWN, buff=0.3)
        self.go(s, 2, FadeIn(e1), rt=0.5)
        self.mid(s, 2, 0.55, FadeIn(e2), Indicate(notes, color=GOLD), rt=0.8)
        self.close(s)

        # 8 · A different base?
        s = "break"; self.title(8, "A different base?")
        b1 = node("base 1", BLUE, w=2.6).shift(LEFT * 4.0 + UP * 0.9)
        b2 = node("base 2: same shapes", RED, w=3.6).shift(RIGHT * 3.2 + UP * 0.9)
        n = node("note", VIOLET, w=1.4, h=0.6, size=22).next_to(b1, UP, buff=0.2)
        tl = T("trained on base 1", 22, VIOLET).next_to(b1, DOWN, buff=0.2)
        self.go(s, 0, FadeIn(b1), FadeIn(n), FadeIn(tl), FadeIn(b2), rt=0.6)
        self.mid(s, 0, 0.35, n.animate.next_to(b2, UP, buff=0.2), rt=1.0)
        lc = T("The loader checks only the shapes", 28, GOLD).shift(DOWN * 0.4)
        self.mid(s, 0, 0.75, FadeIn(lc), rt=0.5)
        r = rows([("loads with no error", GREEN), ("behavior: unpredictable", RED)], 28, 0.2).next_to(lc, DOWN, buff=0.35)
        cmp = VGroup(T("a note: exact and readable", 26, INK), T("an adapter: a learned blur of numbers", 26, RED), T("it works only on its exact base", 26, GOLD)).arrange(DOWN, buff=0.15)
        self.go(s, 1, FadeIn(r), rt=0.6)
        self.mid(s, 1, 0.45, FadeOut(r), FadeIn(cmp.next_to(lc, DOWN, buff=0.35)), rt=0.6)
        self.close(s)

        # 9 · The moral
        s = "moral"; self.title(9, "The moral")
        e = T("the exact same base", 32, GOLD).shift(UP * 2.3)
        m = VGroup(T("merge it: one model", 28, GREEN), T("keep it separate: many fine-tunes", 28, VIOLET)).arrange(RIGHT, buff=1.2).shift(UP * 1.2)
        self.go(s, 0, FadeIn(e), rt=0.5)
        self.mid(s, 0, 0.5, FadeIn(m), rt=0.6)
        t = T("Two thin matrices can change a big model", 34, INK).shift(DOWN * 0.4)
        n = T("Next: QLoRA shrinks the frozen card too", 28, VIOLET).to_edge(DOWN, buff=0.5)
        self.go(s, 1, Write(t), rt=0.9)
        self.mid(s, 1, 0.75, FadeIn(n), rt=0.5)
        self.close(s)
