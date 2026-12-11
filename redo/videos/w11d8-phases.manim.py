"""3Blue1Brown-style twin of "Prefill and decode: why memory decides" (w11d8-phases), Manim CE with LaTeX.
Each scene waits for its narration lines by their start times in the timeline, and is padded to its exact length.
Numbers from the lesson (rough, one H100): 2,000 prompt tokens about 0.05 s, 200 reply tokens over 1 s; 8B in bf16 is
16 GB; about 1,000 trillion ops/s; about 2 ops per weight, 16 billion per token; on paper 60,000 tokens/s, real about
125; 3.35 TB/s / 16 GB is about 210 tokens/s, real servers about 60% of it; the chip does about 300 ops per byte,
decode about 1; on-chip memory tens of MB; 4-bit is a quarter of the bytes of bf16.
render: TIMELINE=.../w11d8-phases.timeline.json manim -r 2560,1440 --fps 30 w11d8-phases.manim.py PrefillDecode"""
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


def kitchen():
    pan = node("the pantry", BLUE, w=2.6, h=1.6).shift(LEFT * 5.2 + UP * 0.9)
    hall = Line(pan.get_right(), RIGHT * 2.0 + UP * 0.9, color=DIM, stroke_width=10)
    cnt = Rectangle(width=1.0, height=0.3, color=GOLD, fill_opacity=0.3).shift(RIGHT * 2.9 + UP * 0.35)
    ck = person(GOLD, 0.3).shift(RIGHT * 2.9 + UP * 1.2)
    return pan, hall, cnt, ck




class PrefillDecode(Scene):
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
        # 1 · The question
        s = "ask"; self.title(1, "The question")
        bot = node("a support bot", BLUE, w=3.0).shift(LEFT * 4.2 + UP * 1.4)
        st = VGroup(*[Rectangle(width=0.35, height=0.35, color=GREEN, fill_opacity=0.5) for _ in range(10)]).arrange(RIGHT, buff=0.1).shift(RIGHT * 1.6 + UP * 1.4)
        self.go(s, 0, FadeIn(bot), rt=0.4)
        self.play(FadeIn(st[0]), run_time=0.2)
        self.play(LaggedStart(*[FadeIn(x) for x in st[1:]], lag_ratio=0.6), run_time=2.2)
        p = T("prompt: about 0.05 s", 30, GREEN).shift(LEFT * 3.0 + DOWN * 0.2)
        r = T("reply: over 1 s", 30, RED).shift(RIGHT * 3.0 + DOWN * 0.2)
        rt_ = T("rough timings, one H100", 22, DIM).shift(DOWN * 1.0)
        self.go(s, 1, FadeIn(p), FadeIn(rt_), rt=0.5)
        self.go(s, 2, FadeIn(r), rt=0.5)
        q = T("Why does writing cost more than reading?", 32, GOLD).to_edge(DOWN, buff=0.7)
        self.go(s, 3, Write(q), rt=0.8)
        self.close(s)

        # 2 · What you know
        s = "familiar"; self.title(2, "What you know")
        h = T("From the lesson: Running models locally", 26, DIM).shift(UP * 2.4)
        self.go(s, 0, FadeIn(h), rt=0.4)
        ly = VGroup(*[Rectangle(width=0.5, height=2.0, color=BLUE, fill_opacity=0.25) for _ in range(6)]).arrange(RIGHT, buff=0.2).shift(LEFT * 1.6 + UP * 0.4)
        tok = Dot(color=GOLD, radius=0.12).next_to(ly, LEFT, buff=0.4)
        lt = T("one pass, one token", 24, GOLD).next_to(ly, DOWN, buff=0.25)
        self.go(s, 1, FadeIn(ly), FadeIn(tok), rt=0.5)
        self.play(tok.animate.next_to(ly, RIGHT, buff=0.4), FadeIn(lt), run_time=1.2)
        w = T("8B in bf16: 16 GB", 30, BLUE).shift(RIGHT * 4.2 + UP * 0.4)
        self.go(s, 2, FadeIn(w), rt=0.5)
        c = T("a bigger model: slower words", 28, VIOLET).shift(DOWN * 1.8)
        self.go(s, 3, FadeIn(c), rt=0.5)
        self.close(s)

        # 3 · More math?
        s = "break"; self.title(3, "More math?")
        h = T("The obvious fix: a chip with more math", 30, GOLD).shift(UP * 2.4)
        self.go(s, 0, Write(h), rt=0.8)
        a = T("H100: 1,000 trillion ops/s", 28, INK).shift(UP * 1.3)
        self.go(s, 1, FadeIn(a), rt=0.5)
        b = MathTex(r"2 \times 8\text{B weights} = 16 \text{ billion ops per token}", font_size=36, color=INK).shift(UP * 0.4)
        self.go(s, 2, Write(b), rt=0.8)
        b1 = Rectangle(width=9.0, height=0.45, stroke_width=0, fill_color=GREEN, fill_opacity=0.7).move_to([-5.0, -0.9, 0], aligned_edge=LEFT)
        b2 = Rectangle(width=0.04, height=0.45, stroke_width=0, fill_color=RED, fill_opacity=0.9).move_to([-5.0, -2.0, 0], aligned_edge=LEFT)
        l1 = T("on paper: 60,000 tokens/s", 26, GREEN).next_to(b1, UP, buff=0.12).align_to(b1, LEFT)
        l2 = T("real: about 125 tokens/s", 26, RED).next_to(b2, RIGHT, buff=0.25)
        self.go(s, 3, FadeIn(l1), GrowFromEdge(b1, LEFT), rt=0.6)
        self.mid(s, 3, 0.6, FadeIn(l2), FadeIn(b2), rt=0.5)
        n = T("Well, something else sets the pace", 28, RED).to_edge(DOWN, buff=0.4)
        self.go(s, 4, FadeIn(n), rt=0.5)
        self.close(s)

        # 4 · A cook and a pantry
        s = "analogy"; self.title(4, "A cook and a pantry")
        pan, hall, cnt, ck = kitchen()
        self.go(s, 0, FadeIn(pan), Create(hall), FadeIn(ck), FadeIn(cnt), rt=0.8)
        tr = Square(0.35, color=INK, fill_opacity=0.5).move_to(hall.get_start() + RIGHT * 0.3)
        self.go(s, 1, FadeIn(tr), rt=0.3)
        self.play(tr.animate.move_to(hall.get_end() + LEFT * 0.3), run_time=1.6)
        wt = T("chops in a blink, then waits", 22, GOLD).next_to(ck, RIGHT, buff=0.3)
        self.go(s, 2, FadeIn(wt), rt=0.4)
        party = VGroup(*[Circle(radius=0.09, color=GREEN, fill_opacity=0.5) for _ in range(60)]).arrange_in_grid(rows=3, cols=20, buff=0.06).shift(RIGHT * 0.6 + DOWN * 0.5)
        pl = T("2,000 plates, one trip", 22, GREEN).next_to(party, DOWN, buff=0.15)
        self.go(s, 3, FadeIn(party), FadeIn(pl), rt=0.6)
        mp = rows([("cook = the math units", INK), ("pantry = GPU memory; hall = the bandwidth", INK), ("counter = on-chip memory: tens of MB", INK), ("party = prefill; one plate per trip = decode", INK)], 22, 0.12).shift(LEFT * 3.6 + DOWN * 2.2)
        self.go(s, 4, FadeIn(mp[0]), FadeIn(mp[1]), rt=0.5)
        self.go(s, 5, FadeIn(mp[2]), rt=0.4)
        self.go(s, 6, FadeIn(mp[3]), rt=0.4)
        wb = T("Where it breaks: the chip streams layer by layer", 22, DIM).shift(RIGHT * 3.6 + DOWN * 2.6)
        self.go(s, 7, FadeIn(wb), rt=0.4)
        self.close(s)

        # 5 · Make a guess
        s = "predict"; self.title(5, "Make a guess")
        a = T("the hall: 3.35 TB/s", 30, BLUE).shift(LEFT * 3.4 + UP * 1.6)
        self.go(s, 0, FadeIn(a), rt=0.5)
        b = T("16 GB per token", 30, GOLD).shift(RIGHT * 3.4 + UP * 1.6)
        g = T("Pause and guess: tokens per second, at most?", 28, VIOLET).shift(UP * 0.4)
        self.go(s, 1, FadeIn(b), rt=0.5)
        self.mid(s, 1, 0.55, Write(g), rt=0.7)
        e = MathTex(r"\frac{3.35 \text{ TB/s}}{16 \text{ GB}} \approx 210 \text{ tokens/s}", font_size=44, color=GREEN).shift(DOWN * 0.9)
        self.go(s, 2, Write(e), rt=0.9)
        r = T("real servers: about 60% of it; one user: about 125 tokens/s", 26, INK).to_edge(DOWN, buff=0.6)
        self.go(s, 3, FadeIn(r), rt=0.5)
        self.close(s)

        # 6 · Name it
        s = "name"; self.title(6, "Name it")
        h = T("The name: memory bound", 34, GOLD).shift(UP * 2.4)
        self.go(s, 0, Write(h), rt=0.7)
        d = T("decode: waits on bytes; the math units sit idle", 26, RED).shift(UP * 1.4)
        self.mid(s, 0, 0.5, FadeIn(d), rt=0.5)
        bs, ls = bars([3.0, 0.15], [BLUE, RED], ["the chip: about 300 ops per byte", "decode: about 1 op per byte"], unit=1.0, w=1.2, buff=4.0, size=22)
        VGroup(bs, ls).shift(DOWN * 1.2)
        self.go(s, 1, FadeIn(ls), GrowFromEdge(bs[0], DOWN), GrowFromEdge(bs[1], DOWN), rt=0.8)
        p = T("prefill: compute bound; thousands of tokens share each read", 24, GREEN).to_edge(DOWN, buff=0.3)
        self.go(s, 2, FadeIn(p), rt=0.5)
        self.close(s)

        # 7 · Three points
        s = "guard"; self.title(7, "Three points")
        h = T("A faster chip: a waste of money? Not quite.", 30, GOLD).shift(UP * 2.4)
        self.go(s, 0, Write(h), rt=0.8)
        r = rows([("1. prefill: more math, first token sooner", INK), ("2. decode: fewer bytes per step", INK), ("3. a batch: one read, many users", INK)], 28, 0.35).shift(LEFT * 1.8 + UP * 0.4)
        self.go(s, 1, FadeIn(r[0]), rt=0.5)
        b16 = Rectangle(width=3.2, height=0.4, color=BLUE, fill_opacity=0.4); b4 = Rectangle(width=0.8, height=0.4, color=GREEN, fill_opacity=0.6)
        bb = VGroup(b16, b4).arrange(DOWN, buff=0.15, aligned_edge=LEFT).shift(RIGHT * 3.6 + DOWN * 1.6)
        bl = VGroup(T("bf16 weights", 20, BLUE).next_to(b16, LEFT, buff=0.2), T("4-bit: a quarter", 20, GREEN).next_to(b4, RIGHT, buff=0.2))
        self.go(s, 2, FadeIn(r[1]), FadeIn(bb), FadeIn(bl), rt=0.6)
        us = VGroup(*[person(c, 0.16) for c in [BLUE, GREEN, GOLD, VIOLET]]).arrange(RIGHT, buff=0.3).shift(LEFT * 3.6 + DOWN * 1.8)
        ul = T("the batch: 4 users, one read", 20, INK).next_to(us, DOWN, buff=0.15)
        self.go(s, 3, FadeIn(r[2]), FadeIn(us), FadeIn(ul), rt=0.6)
        self.close(s)

        # 8 · The moral
        s = "moral"; self.title(8, "The moral")
        a = T("prompt: one trip, all 2,000", 28, GREEN).shift(LEFT * 3.2 + UP * 1.8)
        b = T("reply: one trip per token", 28, RED).shift(RIGHT * 3.2 + UP * 1.8)
        self.go(s, 1, FadeIn(a), rt=0.4)
        self.mid(s, 1, 0.5, FadeIn(b), rt=0.4)
        c = T("Decode waits on memory", 34, GOLD).shift(UP * 0.4)
        d = T("Move fewer bytes, or share each trip", 28, INK).next_to(c, DOWN, buff=0.3)
        self.go(s, 2, Write(c), rt=0.7)
        self.mid(s, 2, 0.6, FadeIn(d), rt=0.4)
        e = T("Before you buy more math, count the bytes.", 28, BLUE).shift(DOWN * 1.4)
        self.go(s, 3, FadeIn(e), rt=0.5)
        n = T("Next: measure speed, and price a token", 26, VIOLET).to_edge(DOWN, buff=0.6)
        self.go(s, 4, FadeIn(n), rt=0.5)
        self.close(s)
