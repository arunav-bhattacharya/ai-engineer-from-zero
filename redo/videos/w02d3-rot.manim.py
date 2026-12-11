"""3Blue1Brown-style twin of "Fitting is not the same as using" (w02d3-rot), Manim CE with LaTeX.
Each scene waits for its narration lines by their start times in the timeline, and is padded to its exact length.
Facts: Anthropic docs call it context rot. Chroma (2025), 18 models: accuracy dropped as input grew; 1 distractor hurt,
4 hurt more; focused about 300 tokens beat full about 113,000 tokens for every model. Lost in the Middle (2023). Vendor
long-context scores at 1 million tokens: about 84% to about 27%. Haiku 5.5: 5x per token above 100,000 tokens.
The accuracy curve shows a shape only (illustrative), not measured values.
render: TIMELINE=.../w02d3-rot.timeline.json manim -r 2560,1440 --fps 30 w02d3-rot.manim.py ContextRot"""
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

class ContextRot(Scene):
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
        # 1 · Everything fits
        s = "ask"; self.title(1, "Everything fits")
        h = T("A bigger window: all 12 notes fit. Nothing is cut.", 32, INK).shift(UP * 2.4)
        frame = Rectangle(width=11.0, height=0.8, stroke_color=GREEN, stroke_width=3).shift(UP * 0.9)
        fl = T("Context window: 16,384 tokens", 24, GREEN).next_to(frame, UP, buff=0.15)
        nts = VGroup(*[Rectangle(width=11.0 * 450 / 16384, height=0.8, stroke_color=BG, stroke_width=2, fill_color=GOLD, fill_opacity=0.75) for _ in range(12)]).arrange(RIGHT, buff=0).next_to(frame.get_left(), RIGHT, buff=0)
        nl = T("12 notes x 450: 5,400 tokens. It all fits.", 26, GOLD).next_to(frame, DOWN, buff=0.3)
        self.go(s, 0, Write(h), Create(frame), FadeIn(fl), rt=0.9)
        self.mid(s, 0, 0.45, LaggedStart(*[FadeIn(n) for n in nts], lag_ratio=0.1), FadeIn(nl), rt=1.0)
        q = T("Does the answer get better? Pause, and make a guess.", 32, VIOLET).to_edge(DOWN, buff=0.9)
        self.go(s, 1, Write(q), rt=0.8)
        self.close(s)

        # 2 · Context rot
        s = "rot"; self.title(2, "Context rot")
        h = T("More context can make answers worse", 34, RED).shift(UP * 2.5)
        ax = Axes(x_range=[0, 10, 1], y_range=[0, 1, 0.25], x_length=5.6, y_length=3.0, tips=False,
                  axis_config={"color": DIM, "include_ticks": False}).shift(LEFT * 3.3 + DOWN * 0.4)
        xl = T("input grows", 22, DIM).next_to(ax.x_axis, DOWN, buff=0.15)
        yl = T("accuracy", 22, DIM).rotate(PI / 2).next_to(ax.y_axis, LEFT, buff=0.15)
        curve = ax.plot(lambda x: 0.92 - 0.06 * x ** 1.15, x_range=[0, 10], color=RED, stroke_width=5)
        sh = T("shape only: an illustration", 20, DIM).next_to(ax, DOWN, buff=0.55)
        an = T("Anthropic docs: context rot", 26, GOLD).shift(RIGHT * 3.4 + UP * 1.5)
        self.go(s, 0, Write(h), Create(ax), FadeIn(xl), FadeIn(yl), rt=0.9)
        self.mid(s, 0, 0.5, FadeIn(an), rt=0.5)
        c1 = T("Chroma, 2025: 18 models", 26, BLUE).next_to(an, DOWN, buff=0.35)
        c2 = T("accuracy dropped as input grew", 24, INK).next_to(c1, DOWN, buff=0.12)
        self.go(s, 1, FadeIn(c1), Create(curve), FadeIn(sh), rt=1.0)
        self.mid(s, 1, 0.5, FadeIn(c2), rt=0.4)
        d1 = T("1 distractor: worse answers", 24, GOLD).next_to(c2, DOWN, buff=0.35)
        d2 = T("4 distractors: worse still", 24, RED).next_to(d1, DOWN, buff=0.12)
        self.go(s, 2, FadeIn(d1), rt=0.4)
        self.mid(s, 2, 0.5, FadeIn(d2), rt=0.4)
        f = T("focused: about 300 tokens", 24, GREEN).next_to(d2, DOWN, buff=0.35)
        g = T("full: about 113,000 tokens", 24, RED).next_to(f, DOWN, buff=0.12)
        w = T("focused won, for every model", 26, GREEN).next_to(g, DOWN, buff=0.2)
        self.go(s, 3, FadeIn(f), FadeIn(g), rt=0.5)
        self.mid(s, 3, 0.55, FadeIn(w), rt=0.5)
        self.close(s)

        # 3 · Why more can be worse
        s = "why"; self.title(3, "Why more can be worse")
        h = T("Each new token: the model weighs every token in the window", 30, INK).shift(UP * 2.4)
        new = Circle(radius=0.35, color=VIOLET, fill_opacity=0.3).shift(DOWN * 1.8)
        nl = T("new token", 22, VIOLET).next_to(new, DOWN, buff=0.12)
        pos = [LEFT * 5 + UP * 0.6, LEFT * 3 + UP * 0.8, LEFT * 1 + UP * 0.6, RIGHT * 1 + UP * 0.8, RIGHT * 3 + UP * 0.6, RIGHT * 5 + UP * 0.8]
        papers = VGroup(*[Rectangle(width=1.3, height=0.8, stroke_color=GOLD if i == 2 else DIM, stroke_width=3, fill_color=GOLD if i == 2 else DIM, fill_opacity=0.25).move_to(p) for i, p in enumerate(pos)])
        lines = VGroup(*[Line(new.get_top(), p.get_bottom(), color=GOLD if i == 2 else DIM, stroke_width=4 if i == 2 else 2) for i, p in enumerate(papers)])
        tl = T("the note that matters", 22, GOLD).next_to(papers[2], UP, buff=0.15)
        ll = T("look-alike notes", 22, DIM).next_to(papers[5], UP, buff=0.15)
        self.go(s, 0, Write(h), FadeIn(new), FadeIn(nl), FadeIn(papers), Create(lines), FadeIn(tl), rt=1.0)
        self.go(s, 1, FadeIn(ll), *[lines[i].animate.set_color(RED).set_stroke(width=4) for i in (0, 4, 5)], rt=0.7)
        mc = T("more chances to lean on the wrong part", 26, RED).to_edge(DOWN, buff=0.35).shift(RIGHT * 3.2)
        self.mid(s, 1, 0.4, FadeIn(mc), rt=0.4)
        self.close(s)

        # 4 · A desk
        s = "desk"; self.title(4, "A desk")
        big = Rectangle(width=6.0, height=3.0, stroke_color=GOLD, stroke_width=4).shift(LEFT * 3.2 + DOWN * 0.1)
        bl = T("A bigger desk", 24, GOLD).next_to(big, UP, buff=0.15)
        pg = Rectangle(width=1.0, height=1.3, stroke_color=INK, fill_color=INK, fill_opacity=0.25).move_to(big.get_center() + DOWN * 0.6)
        pgl = T("the page that you write on: on the desk too", 22, INK).next_to(big, DOWN, buff=0.2)
        self.go(s, 0, Create(big), FadeIn(bl), FadeIn(pg), FadeIn(pgl), rt=0.9)
        import random
        random.seed(3)
        clutter = VGroup(*[Rectangle(width=0.8, height=1.0, stroke_color=DIM, fill_color=DIM, fill_opacity=0.35).rotate(random.uniform(-0.4, 0.4)).move_to(big.get_center() + RIGHT * random.uniform(-2.5, 2.5) + UP * random.uniform(-1.1, 1.1)) for _ in range(14)])
        small = Rectangle(width=3.4, height=2.2, stroke_color=GREEN, stroke_width=4).shift(RIGHT * 3.6 + DOWN * 0.1)
        sp = VGroup(Rectangle(width=0.8, height=1.0, stroke_color=GOLD, fill_color=GOLD, fill_opacity=0.35), Rectangle(width=0.8, height=1.0, stroke_color=INK, fill_color=INK, fill_opacity=0.25)).arrange(RIGHT, buff=0.3).move_to(small)
        cl1 = T("papers that look relevant, and are not", 22, RED).next_to(big, UP, buff=0.15)
        cl2 = T("a small, clean desk does better", 22, GREEN).next_to(small, UP, buff=0.15)
        self.go(s, 1, LaggedStart(*[FadeIn(c) for c in clutter], lag_ratio=0.05), FadeOut(bl), FadeIn(cl1), rt=1.0)
        self.mid(s, 1, 0.5, Create(small), FadeIn(sp), FadeIn(cl2), rt=0.7)
        self.go(s, 2, *[FadeOut(m) for m in [big, pg, pgl, clutter, small, sp, cl1, cl2]], rt=0.5)
        pairs = [("the desk", "the context window"), ("the papers", "the tokens that you send"), ("papers that only look relevant", "the distractors")]
        rows = VGroup(*[VGroup(T(a, 28, GOLD), MathTex(r"\rightarrow", color=DIM), T(b, 28, BLUE)).arrange(RIGHT, buff=0.3) for a, b in pairs]).arrange(DOWN, buff=0.35, aligned_edge=LEFT).shift(UP * 0.8)
        for i in range(3):
            self.mid(s, 2, 0.15 + 0.25 * i, FadeIn(rows[i], shift=RIGHT * 0.2), rt=0.5)
        br = T("The picture breaks at the filing cabinet", 28, RED).shift(DOWN * 1.2)
        br2 = T("the model: nothing beyond the desk, unless your code puts it there", 26, INK).next_to(br, DOWN, buff=0.2)
        self.go(s, 3, FadeIn(br), rt=0.5)
        self.mid(s, 3, 0.45, FadeIn(br2), rt=0.5)
        self.close(s)

        # 5 · Does position matter?
        s = "middle"; self.title(5, "Does position matter?")
        h = T("Does the position of a fact matter?", 32, INK).shift(UP * 2.4)
        pr = VGroup(*[Rectangle(width=3.0, height=0.8, stroke_color=c, stroke_width=3, fill_color=c, fill_opacity=0.35) for c in (GREEN, DIM, GREEN)]).arrange(RIGHT, buff=0).shift(UP * 1.2 + LEFT * 2.0)
        pl = VGroup(*[T(t, 22, INK).move_to(r) for t, r in zip(["start", "middle", "end"], pr)])
        lm = T("Lost in the Middle, 2023: start and end used best", 24, GREEN).next_to(pr, DOWN, buff=0.2)
        self.go(s, 0, Write(h), FadeIn(pr), FadeIn(pl), rt=0.9)
        self.mid(s, 0, 0.5, FadeIn(lm), rt=0.5)
        ch = T("Chroma: little effect from position", 24, BLUE).next_to(lm, DOWN, buff=0.15)
        dis = T("The studies disagree. Treat long context as unreliable.", 26, GOLD).next_to(ch, DOWN, buff=0.3)
        self.go(s, 1, FadeIn(ch), rt=0.4)
        self.mid(s, 1, 0.5, FadeIn(dis), rt=0.5)
        bars, labs = barchart([0.84, 0.27], ["about 84%", "about 27%"], [GREEN, RED], unit=2.6, w=0.9, buff=0.6, size=22)
        VGroup(bars, labs).shift(RIGHT * 5.0 + DOWN * 1.0)
        bt = T("vendor scores, one test, at 1 million tokens", 20, DIM).next_to(VGroup(bars, labs), UP, buff=0.2).shift(LEFT * 0.4)
        bars.align_to(labs, DOWN).shift(UP * 0.45)
        self.go(s, 2, GrowFromEdge(bars[0], DOWN), GrowFromEdge(bars[1], DOWN), FadeIn(labs), FadeIn(bt), rt=0.8)
        np_ = T("A 1 million token window: no promise of careful reading", 28, RED).to_edge(DOWN, buff=0.35)
        self.go(s, 3, Write(np_), rt=0.9)
        self.close(s)

        # 6 · Cost and speed
        s = "cost"; self.title(6, "Cost and speed")
        b1 = card("The bill", ["input tokens: paid on every call"], GOLD, w=5.2)
        b2 = card("The first token", ["later: the model reads everything first"], BLUE, w=5.2)
        VGroup(b1, b2).arrange(RIGHT, buff=0.5).shift(UP * 1.2)
        self.go(s, 0, FadeIn(b1, shift=UP * 0.2), rt=0.6)
        self.go(s, 1, FadeIn(b2, shift=UP * 0.2), rt=0.6)
        c1 = T("from Claude 4.6: no extra for long prompts", 28, GREEN).shift(DOWN * 0.6)
        c2 = T("one exception: Haiku 5.5, over 100,000 tokens: 5 times per token", 28, RED).next_to(c1, DOWN, buff=0.3)
        self.go(s, 2, FadeIn(c1), rt=0.5)
        self.mid(s, 2, 0.45, FadeIn(c2), rt=0.5)
        self.close(s)

        # 7 · The moral
        s = "moral"; self.title(7, "The moral")
        q = T("Everything fits. A better answer? Not by itself.", 32, INK).shift(UP * 2.3)
        m = T("Fitting is not the same as using", 42, GOLD).shift(UP * 1.0)
        self.go(s, 0, Write(q), rt=0.8)
        self.mid(s, 0, 0.55, Write(m), rt=0.8)
        rows = numbered([("keep the desk small and clean", GREEN), ("send what matters, not everything that fits", GREEN)], size=30).shift(DOWN * 0.6)
        self.go(s, 1, LaggedStart(*[FadeIn(r, shift=RIGHT * 0.2) for r in rows], lag_ratio=0.5), rt=1.0)
        n = T("Next: plan a context budget by hand", 28, VIOLET).to_edge(DOWN, buff=0.5)
        self.go(s, 2, FadeIn(n), rt=0.4)
        self.close(s)
