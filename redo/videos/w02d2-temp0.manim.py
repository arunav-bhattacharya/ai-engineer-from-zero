"""3Blue1Brown-style twin of "Temperature 0 is not a promise" (w02d2-temp0), Manim CE with LaTeX.
Each scene waits for its narration lines by their start times in the timeline, and is padded to its exact length.
Facts: Thinking Machines (2025), one prompt 1,000 times at temperature 0 on a large open Qwen model: 80 different completions,
the same for the first 102 tokens, split at token 103 (992 "Queens, New York", 8 "New York City"). Batch-invariant code: all
1,000 match, about 1.6x slower.
render: TIMELINE=.../w02d2-temp0.timeline.json manim -r 2560,1440 --fps 30 w02d2-temp0.manim.py TemperatureZero"""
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

class TemperatureZero(Scene):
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
        # 1 · The same prompt, twice
        s = "ask"; self.title(1, "The same prompt, twice")
        yc = node("Your code", BLUE, w=2.8).shift(LEFT * 4.0 + UP * 0.6)
        md = node("The model", VIOLET, w=2.8).shift(RIGHT * 1.0 + UP * 0.6)
        tz = T("temperature: 0", 28, GOLD).next_to(VGroup(yc, md), UP, buff=0.4)
        r1 = T("run 1: an answer", 28, INK).shift(RIGHT * 4.8 + UP * 1.1)
        r2 = T("run 2: the same answer?", 28, INK).shift(RIGHT * 4.6 + UP * 0.1)
        self.go(s, 0, FadeIn(yc), FadeIn(md), Create(arr(yc, md)), FadeIn(tz), rt=0.8)
        self.mid(s, 0, 0.5, FadeIn(r1), FadeIn(r2), rt=0.6)
        q = T("Same prompt, same model, twice: the same answer?", 32, INK).to_edge(DOWN, buff=1.1)
        g = T("Pause, and make a guess.", 30, VIOLET).next_to(q, DOWN, buff=0.25)
        self.go(s, 1, Write(q), rt=0.8)
        self.mid(s, 1, 0.55, FadeIn(g), rt=0.4)
        self.close(s)

        # 2 · A pure function?
        s = "promise"; self.title(2, "A pure function?")
        h = MathTex(r"\text{Temperature } 0 \;=\; f(\text{prompt})\ ?", font_size=46, color=INK).shift(UP * 2.3)
        self.go(s, 0, Write(h), rt=0.9)
        tm = T("Thinking Machines, 2025: one prompt, 1,000 runs, temperature 0", 28, GOLD).shift(UP * 1.4)
        qw = T("a large open Qwen model", 24, DIM).next_to(tm, DOWN, buff=0.15)
        self.go(s, 1, FadeIn(tm), FadeIn(qw), rt=0.7)
        eighty = MathTex(r"80", r"\text{ different completions}", font_size=44, color=RED).shift(UP * 0.1)
        self.go(s, 2, Write(eighty), rt=0.7)
        trunk = Line(LEFT * 5.0, RIGHT * 0.5, color=GREEN, stroke_width=8).shift(DOWN * 1.5)
        t102 = T("the same for the first 102 tokens", 24, GREEN).next_to(trunk, DOWN, buff=0.2)
        self.go(s, 3, Create(trunk), FadeIn(t102), rt=0.8)
        up = Line(trunk.get_right(), trunk.get_right() + RIGHT * 2.2 + UP * 0.7, color=BLUE, stroke_width=8)
        dn = Line(trunk.get_right(), trunk.get_right() + RIGHT * 2.2 + DOWN * 0.7, color=RED, stroke_width=1.5)
        t103 = T("token 103: they split", 24, GOLD).next_to(trunk.get_right(), UP, buff=0.35).shift(LEFT * 0.4)
        self.mid(s, 3, 0.6, Create(up), Create(dn), FadeIn(t103), rt=0.6)
        l1 = T("992 runs: ``Queens, New York''", 24, BLUE).next_to(up.get_end(), RIGHT, buff=0.2)
        l2 = T("8 runs: ``New York City''", 24, RED).next_to(dn.get_end(), RIGHT, buff=0.2)
        self.go(s, 4, FadeIn(l1), rt=0.4)
        self.mid(s, 4, 0.5, FadeIn(l2), rt=0.4)
        self.close(s)

        # 3 · Batching
        s = "batch"; self.title(3, "Batching")
        yr = node("Your request", BLUE, w=3.0, h=0.8)
        others = VGroup(*[node("other", DIM, w=1.4, h=0.8, size=22) for _ in range(3)]).arrange(RIGHT, buff=0.15)
        batch = VGroup(yr, others).arrange(RIGHT, buff=0.15)
        frame = SurroundingRectangle(batch, color=GOLD, buff=0.2, corner_radius=0.15)
        bl = T("One batch, with the requests of other people", 26, GOLD).next_to(frame, UP, buff=0.2)
        hm = node("Hosted model", VIOLET, w=3.0).shift(RIGHT * 4.6)
        VGroup(batch, frame, bl).shift(LEFT * 1.6 + UP * 1.6)
        hm.match_y(batch)
        self.go(s, 0, FadeIn(yr), FadeIn(others), Create(frame), FadeIn(bl), FadeIn(hm), Create(arr(frame, hm)), rt=1.0)
        e1 = MathTex(r"(a + b) + c", r"\;\neq\;", r"a + (b + c)", font_size=40, color=INK).shift(DOWN * 0.2)
        e2 = T("batch size changes the order of tiny math steps; rounding changes the last digit", 24, DIM).next_to(e1, DOWN, buff=0.2)
        self.go(s, 1, Write(e1), rt=0.9)
        self.mid(s, 1, 0.5, FadeIn(e2), rt=0.5)
        sc = MathTex(r"0.4999\ldots \;\text{vs}\; 0.5000\ldots", font_size=38, color=GOLD).shift(DOWN * 1.6)
        self.go(s, 2, FadeIn(sc), rt=0.5)
        nt = T("a near tie: a tiny shift flips the pick, and the rest of the text follows", 26, RED).to_edge(DOWN, buff=0.45)
        self.go(s, 3, Write(nt), rt=1.0)
        self.close(s)

        # 4 · The loaded die, again
        s = "die"; self.title(4, "The loaded die, again")
        h = T("Temperature 0: no roll, the biggest face", 32, INK).shift(UP * 2.4)
        self.go(s, 0, Write(h), rt=0.8)
        vals = [2.1, 2.0, 0.6, 0.4]
        bars, labs = barchart(vals, ["A", "B", "C", "D"], [BLUE, RED, DIM, DIM], unit=1.0, w=1.0, buff=0.6)
        VGroup(bars, labs).shift(DOWN * 0.4 + LEFT * 2.6)
        self.mid(s, 0, 0.4, LaggedStart(*[GrowFromEdge(b, DOWN) for b in bars], lag_ratio=0.2), FadeIn(labs), rt=1.0)
        tw = T("two faces, almost the same size", 26, GOLD).next_to(bars, UP, buff=0.3).shift(LEFT * 0.6)
        self.go(s, 1, FadeIn(tw), rt=0.5)
        pt = T("a hair more paint here, a hair less there", 26, VIOLET).shift(RIGHT * 3.4 + UP * 1.2)
        self.mid(s, 1, 0.4, FadeIn(pt), rt=0.5)
        self.mid(s, 1, 0.65, bars[0].animate.stretch_to_fit_height(1.95, about_edge=DOWN), bars[1].animate.stretch_to_fit_height(2.15, about_edge=DOWN), rt=0.8)
        ch = T("the biggest face can change", 28, RED).shift(RIGHT * 3.4 + UP * 0.5)
        self.go(s, 2, FadeIn(ch), Indicate(bars[1], color=RED), rt=0.8)
        pairs = [("the painter", "the math on the server"), ("a hair of paint", "one rounded digit"), ("two near faces", "the near tie")]
        rows = VGroup(*[VGroup(T(a, 24, GOLD), MathTex(r"\rightarrow", color=DIM), T(b, 24, BLUE)).arrange(RIGHT, buff=0.25) for a, b in pairs])
        rows.arrange(DOWN, buff=0.3, aligned_edge=LEFT).next_to(ch, DOWN, buff=0.6)
        for i in range(3):
            self.mid(s, 3, 0.15 + 0.25 * i, FadeIn(rows[i], shift=UP * 0.2), rt=0.5)
        self.close(s)

        # 5 · Can you remove the wobble?
        s = "fix"; self.title(5, "Can you remove the wobble?")
        h = T("Can you remove the wobble?", 36, INK).shift(UP * 2.3)
        bi = node("Batch-invariant code", GREEN, w=4.4).shift(LEFT * 2.6 + UP * 0.6)
        al = T("All 1,000 runs match", 30, GREEN).next_to(bi, RIGHT, buff=0.6)
        self.go(s, 0, Write(h), FadeIn(bi), rt=0.8)
        self.mid(s, 0, 0.6, FadeIn(al), rt=0.5)
        b1 = Rectangle(width=3.0, height=0.5, stroke_width=0, fill_color=BLUE, fill_opacity=0.85)
        b2 = Rectangle(width=4.8, height=0.5, stroke_width=0, fill_color=RED, fill_opacity=0.85)
        bb = VGroup(b1, b2).arrange(DOWN, buff=0.3, aligned_edge=LEFT).shift(DOWN * 1.0 + LEFT * 1.0)
        lb = VGroup(T("normal", 24, BLUE).next_to(b1, LEFT, buff=0.3), T("About 1.6 times slower", 24, RED).next_to(b2, RIGHT, buff=0.3))
        self.go(s, 1, GrowFromEdge(b1, LEFT), GrowFromEdge(b2, LEFT), FadeIn(lb), rt=0.8)
        hs = T("a hosted server: not your code", 28, GOLD).to_edge(DOWN, buff=0.5)
        self.mid(s, 1, 0.55, FadeIn(hs), rt=0.5)
        self.close(s)

        # 6 · Best effort
        s = "local"; self.title(6, "Best effort")
        c1 = card("Your laptop", ["Ollama: your request alone", "temperature 0: often repeats"], GREEN, w=4.2, size=24)
        c2 = card("A fixed seed", ["start number for the rolls", "best effort, on one machine"], BLUE, w=4.2, size=24)
        c3 = card("Stored answers", ["need it twice?", "Store it, reuse it."], GOLD, w=4.2, size=24)
        VGroup(c1, c2, c3).arrange(RIGHT, buff=0.25, aligned_edge=UP).shift(UP * 0.9)
        self.go(s, 0, FadeIn(c1, shift=UP * 0.2), rt=0.6)
        self.go(s, 1, FadeIn(c2, shift=UP * 0.2), rt=0.6)
        self.go(s, 2, FadeIn(c3, shift=UP * 0.2), rt=0.6)
        t1 = T("Tests: check the meaning, or the JSON against a schema", 28, VIOLET).shift(DOWN * 1.2)
        t2 = T("never compare exact strings", 28, RED).next_to(t1, DOWN, buff=0.25)
        self.go(s, 3, FadeIn(t1), rt=0.5)
        self.mid(s, 3, 0.45, FadeIn(t2), rt=0.5)
        self.close(s)

        # 7 · The moral
        s = "moral"; self.title(7, "The moral")
        q = T("The same prompt twice: the same answer? Often, not always.", 32, INK).shift(UP * 2.3)
        self.go(s, 0, Write(q), rt=1.0)
        a = T("Temperature 0: steadier, not identical", 36, GOLD).shift(UP * 1.0)
        b = T("a near tie + a tiny wobble: one token flips, the rest follows", 28, RED).next_to(a, DOWN, buff=0.35)
        self.go(s, 1, FadeIn(a), rt=0.5)
        self.mid(s, 1, 0.45, FadeIn(b), rt=0.5)
        c = numbered([("Store what must repeat", GREEN), ("test the meaning", GREEN)], size=30).shift(DOWN * 1.3)
        self.go(s, 2, FadeIn(c, shift=UP * 0.2), rt=0.6)
        n = T("Next: where temperature went on the newest hosted models", 26, BLUE).to_edge(DOWN, buff=0.4)
        self.go(s, 3, FadeIn(n), rt=0.5)
        self.close(s)
