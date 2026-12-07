"""3Blue1Brown-style twin of "Where a model comes from: the data mix" (w02d8-made), Manim CE with LaTeX.
Each scene waits for its narration lines by their start times in the timeline, and is padded to its exact length.
The bot replies and the raised bar after one training step are illustrative.
render: TIMELINE=.../w02d8-made.timeline.json manim -r 2560,1440 --fps 30 w02d8-made.manim.py MadeModel"""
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
           ("“", "``"), ("”", "''"), ("’", "'"), ("→", r"$\rightarrow$"), ("≥", r"$\geq$"), (">", r"$>$"), ("×", r"$\times$"),
           ("·", r"\textperiodcentered{}"), ("    ", r"\quad ")]


def tex(s):
    s = "".join(TEX_ESC.get(c, c) for c in s)
    for a, b in TEX_SUB:
        s = s.replace(a, b)
    return s


def T(s, size=36, color=INK):
    return Tex(tex(s), font_size=size, color=color)


def M(s, size=40, color=INK):
    return MathTex(s, font_size=size, color=color)


def node(label, color, w=2.3, h=0.9, size=30):
    box = RoundedRectangle(corner_radius=0.18, width=w, height=h, stroke_color=color, stroke_width=3, fill_color=color, fill_opacity=0.12)
    return VGroup(box, T(label, size)).arrange(ORIGIN)


def words(ws, colors=None, size=28, gap=0.14, h=0.62):
    """A sentence as a row of token boxes; colors maps an index to a colour."""
    colors = colors or {}
    g = VGroup(*[node(w, colors.get(k, VIOLET), w=max(0.7, 0.2 * len(w) + 0.45), h=h, size=size) for k, w in enumerate(ws)])
    return g.arrange(RIGHT, buff=gap)


def bars(vals, width, gap, color=VIOLET, base=DOWN * 1.2, scale=2.6, hi=None):
    g = VGroup()
    n = len(vals)
    for k, v in enumerate(vals):
        h = max(0.04, v * scale)
        c = GREEN if hi is not None and k in hi else color
        r = Rectangle(width=width, height=h, stroke_color=c, stroke_width=2, fill_color=c, fill_opacity=0.35)
        r.move_to(base + RIGHT * (k - (n - 1) / 2) * gap, aligned_edge=DOWN)
        g.add(r)
    return g


def over(bs, texts, size=26, color=INK):
    return VGroup(*[T(t, size, color).next_to(bs[k], UP, buff=0.12) for k, t in enumerate(texts)])


def under(bs, texts, size=26, color=INK, y=None):
    g = VGroup(*[T(t, size, color).next_to(bs[k], DOWN, buff=0.2) for k, t in enumerate(texts)])
    if y is not None:
        for m in g:
            m.set_y(y)
    return g




def arrow(a, b, color=DIM):
    return Arrow(a.get_right(), b.get_left(), buff=0.1, stroke_width=3, color=color, max_tip_length_to_length_ratio=0.4, max_stroke_width_to_length_ratio=12)


def chain(labels, color, w=2.6, h=0.8, size=28, buff=0.75):
    g = VGroup(*[node(l, color, w=w, h=h, size=size) for l in labels]).arrange(RIGHT, buff=buff)
    return g, VGroup(*[arrow(g[k], g[k + 1]) for k in range(len(g) - 1)])


class MadeModel(Scene):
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

    def close(self, sid):
        self.until(SC[sid]["end"] - 0.55)
        if self.mobjects:
            self.play(*[FadeOut(m) for m in self.mobjects], run_time=0.45)
        self.until(SC[sid]["end"])

    def title(self, n, text):
        self.add(T(f"<b>{n}</b>    {text}", 28, DIM).to_corner(UL, buff=0.45))

    def chat(self, who, text, color, verdict=None):
        row = VGroup(T(f"<b>{who}</b>", 30, DIM), T(text, 32, color)).arrange(RIGHT, buff=0.3)
        if verdict:
            row.add(T("wrong", 26, RED).next_to(row, RIGHT, buff=0.3))
        return row

    def construct(self):
        # 1 · The question
        s = "ask"; self.title(1, "The question")
        c1 = self.chat("Customer:", "Is there a late fee?", GOLD).move_to(UP * 2.0 + LEFT * 1.5)
        b1 = self.chat("Bot:", "Yes: it doubles after 3 days.", BLUE, True).next_to(c1, DOWN, buff=0.35, aligned_edge=LEFT)
        self.go(s, 0, FadeIn(c1))
        self.play(FadeIn(b1), run_time=0.8)
        c2 = self.chat("Teammate:", "I think that is wrong.", GOLD).next_to(b1, DOWN, buff=0.6, aligned_edge=LEFT)
        b2 = self.chat("Bot:", "You are right. My mistake.", BLUE, True).next_to(c2, DOWN, buff=0.35, aligned_edge=LEFT)
        self.go(s, 1, FadeIn(c2))
        self.play(FadeIn(b2), run_time=0.8)
        q = T("Where do habits like these come from?", 40, VIOLET).to_edge(DOWN, buff=1.3)
        self.go(s, 2, Write(q), rt=1.2)
        a = T("Not from the code. From training.", 34, GREEN).next_to(q, DOWN, buff=0.3)
        self.go(s, 3, FadeIn(a))
        self.close(s)

        # 2 · A student and a library
        s = "student"; self.title(2, "A student and a library")
        ws = words(["Your", " payment", " is", " due"], size=30).move_to(UP * 1.6)
        card = RoundedRectangle(corner_radius=0.1, width=ws[3].width + 0.2, height=ws[3].height + 0.2, stroke_color=GOLD, stroke_width=3,
                                fill_color=BG, fill_opacity=1).move_to(ws[3])
        lab = T("a library, a student, a card", 30, DIM).next_to(ws, UP, buff=0.45)
        self.go(s, 0, FadeIn(lab), FadeIn(ws[:3]))
        self.go(s, 1, FadeIn(ws[3]), FadeIn(card))
        g = T("guess: “due”?", 30, GOLD).next_to(card, DOWN, buff=0.3)
        self.play(FadeIn(g), run_time=0.6)
        key = T("The book itself is the answer key.", 34, GREEN).move_to(UP * 0.2)
        self.go(s, 2, card.animate.shift(UP * 0.9).set_opacity(0), FadeOut(g), ws[3].animate.set_color(GREEN), FadeIn(key), rt=1.0)
        left = VGroup(*[T(t, 30, GOLD) for t in ["the library", "the guess", "the check", "what sticks"]]).arrange(DOWN, aligned_edge=RIGHT, buff=0.32)
        right = VGroup(*[T(t, 30, VIOLET) for t in ["the training text", "the next-token odds", "one training step", "the weights"]]).arrange(DOWN, aligned_edge=LEFT, buff=0.32)
        left.move_to(DOWN * 1.9 + LEFT * 2.4); right.move_to(DOWN * 1.9 + RIGHT * 2.4)
        for k in range(4):
            right[k].set_y(left[k].get_y())
        ar = VGroup(*[Arrow(left[k].get_right(), right[k].get_left(), buff=0.25, stroke_width=3, color=DIM, max_tip_length_to_length_ratio=0.12) for k in range(4)])
        self.go(s, 3, LaggedStart(*[FadeIn(VGroup(left[k], ar[k], right[k])) for k in range(2)], lag_ratio=0.8), rt=2.4)
        self.go(s, 4, LaggedStart(*[FadeIn(VGroup(left[k], ar[k], right[k])) for k in range(2, 4)], lag_ratio=0.8), rt=2.4)
        self.close(s)

        # 3 · One step, one token
        s = "step"; self.title(3, "One step, one token")
        line = T("“Your payment is due on the 5th”", 36, GOLD).move_to(UP * 2.6)
        self.go(s, 0, FadeIn(line))
        ws = words(["Your", " payment", " is", "?"], colors={3: GOLD}, size=30).move_to(UP * 1.3)
        self.go(s, 1, TransformFromCopy(line, ws[:3]), FadeIn(ws[3]), rt=1.0)
        axis = Line(LEFT * 1.2 + DOWN * 1.6, RIGHT * 1.2 + DOWN * 1.6, color=DIM)
        bar = Rectangle(width=0.9, height=0.1 * 12, stroke_color=VIOLET, stroke_width=2, fill_color=VIOLET, fill_opacity=0.35)
        bar.move_to(DOWN * 1.6, aligned_edge=DOWN)
        tag = T("“ due”: 10%", 30).next_to(bar, UP, buff=0.15)
        self.go(s, 2, Create(axis), GrowFromEdge(bar, DOWN), FadeIn(tag))
        ask = T("Who labeled the right answer?", 34, VIOLET).move_to(RIGHT * 3.6 + DOWN * 0.2)
        self.go(s, 3, FadeIn(ask))
        nob = T("Nobody: it is in the text.", 34, GREEN).move_to(ask)
        self.go(s, 4, ReplacementTransform(ask, nob))
        bar2 = Rectangle(width=0.9, height=0.16 * 12, stroke_color=GREEN, stroke_width=2, fill_color=GREEN, fill_opacity=0.35).move_to(DOWN * 1.6, aligned_edge=DOWN)
        tag2 = T("a bit higher", 30, GREEN).next_to(bar2, UP, buff=0.15)
        tw = T("a tiny change to every weight", 30, VIOLET).move_to(LEFT * 3.8 + DOWN * 0.2)
        self.go(s, 5, ReplacementTransform(bar, bar2), ReplacementTransform(tag, tag2), FadeIn(tw), rt=1.2)
        self.close(s)

        # 4 · Trillions of steps
        s = "scale"; self.title(4, "Trillions of steps")
        dots = VGroup(*[Square(0.16, stroke_width=0, fill_color=VIOLET, fill_opacity=0.7) for _ in range(30 * 8)]).arrange_in_grid(8, 30, buff=0.08).move_to(UP * 1.4)
        one = T("one step per position", 30, DIM).next_to(dots, UP, buff=0.3)
        self.go(s, 0, FadeIn(one), LaggedStart(*[FadeIn(d) for d in dots], lag_ratio=0.02), rt=3.0)
        fill = T("grammar, facts and habits", 34, GREEN).next_to(dots, DOWN, buff=0.35)
        self.go(s, 1, dots.animate.set_fill(GREEN, 0.7), FadeIn(fill), rt=1.0)
        pre = Rectangle(width=8.0, height=0.6, stroke_color=GOLD, stroke_width=3, fill_color=GOLD, fill_opacity=0.25)
        post = Rectangle(width=1.4, height=0.6, stroke_color=BLUE, stroke_width=3, fill_color=BLUE, fill_opacity=0.25)
        tline = VGroup(pre, post).arrange(RIGHT, buff=0.12).move_to(DOWN * 1.9)
        pl = T("pre-training: long and costly", 30, GOLD).next_to(pre, DOWN, buff=0.25)
        self.go(s, 2, GrowFromEdge(pre, LEFT), FadeIn(pl), rt=1.2)
        ql = T("post-training", 30, BLUE).next_to(post, DOWN, buff=0.25).shift(RIGHT * 0.4)
        asst = T("text predictor → assistant", 30, BLUE).next_to(post, UP, buff=0.25).shift(LEFT * 0.8)
        self.go(s, 3, GrowFromEdge(post, LEFT), FadeIn(ql), FadeIn(asst), rt=1.0)
        self.close(s)

        # 5 · The data mix
        s = "mix"; self.title(5, "The data mix")
        h = T("Pre-training learns only what is in the data.", 36, RED).move_to(UP * 2.5)
        self.go(s, 0, FadeIn(h))
        frame = Rectangle(width=11.0, height=0.9, stroke_color=DIM, stroke_width=2).move_to(UP * 0.2)
        fl = T("the data mix: which kinds of text, in what share", 30, DIM).next_to(frame, UP, buff=0.3)
        self.go(s, 1, Create(frame), FadeIn(fl))
        shares = [(0.50, VIOLET, "general knowledge", "50%"), (0.25, BLUE, "math and reasoning", "25%"), (0.17, GREEN, "code", "17%"), (0.08, GOLD, "other languages", "8%")]
        segs, labs, x = VGroup(), VGroup(), frame.get_left()[0]
        for k, (p, c, name, pct) in enumerate(shares):
            r = Rectangle(width=11.0 * p, height=0.9, stroke_color=c, stroke_width=2, fill_color=c, fill_opacity=0.4)
            r.move_to([x + 11.0 * p / 2, frame.get_y(), 0]); x += 11.0 * p
            segs.add(r)
            lb = VGroup(T(pct, 30, c), T(name, 26, c)).arrange(DOWN, buff=0.1).next_to(r, DOWN, buff=0.3)
            labs.add(lb)
        labs[3].shift(RIGHT * 0.5); labs[2].shift(LEFT * 0.1)
        src = T("Llama 3, as published by Meta", 26, DIM).to_edge(DOWN, buff=0.9)
        self.go(s, 2, GrowFromEdge(segs[0], LEFT), FadeIn(labs[0]), FadeIn(src))
        self.go(s, 3, GrowFromEdge(segs[1], LEFT), FadeIn(labs[1]))
        self.play(GrowFromEdge(segs[2], LEFT), FadeIn(labs[2]), run_time=0.8)
        self.go(s, 4, GrowFromEdge(segs[3], LEFT), FadeIn(labs[3]))
        self.close(s)

        # 6 · What the mix decides
        s = "follow"; self.title(6, "What the mix decides")
        h = T("Three things follow from the mix", 38).move_to(UP * 2.4)
        self.go(s, 0, FadeIn(h))
        items = [("1", "A language with little data: weaker answers, and more tokens (w02d1).", GOLD),
                 ("2", "A domain model, such as code or medical: far more text from its domain.", VIOLET),
                 ("3", "After the data cutoff, the date where its text ends: nothing.", RED)]
        rows = VGroup(*[VGroup(T(f"<b>{n}</b>", 34, c), T(t, 30)).arrange(RIGHT, buff=0.35) for n, t, c in items]).arrange(DOWN, aligned_edge=LEFT, buff=0.55).move_to(DOWN * 0.3)
        for r in rows:
            r.scale_to_fit_width(min(r.width, 12.6))
        for k in range(3):
            self.go(s, k + 1, FadeIn(rows[k], shift=RIGHT * 0.2))
        self.close(s)

        # 7 · Not in the library
        s = "cutoff"; self.title(7, "Not in the library")
        ax = Arrow(LEFT * 5.6, RIGHT * 5.6, buff=0, stroke_width=3, color=DIM, max_tip_length_to_length_ratio=0.03).move_to(UP * 1.4)
        known = Line([-5.6, 1.4, 0], [1.2, 1.4, 0], stroke_width=10, color=VIOLET)
        tick = Line(UP * 0.35, DOWN * 0.35, color=RED, stroke_width=4).move_to([1.2, 1.4, 0])
        kl = T("training text", 28, VIOLET).next_to(known, UP, buff=0.2)
        cl_ = T("cutoff", 28, RED).next_to(tick, UP, buff=0.2)
        rule = T("new fee rule", 28, GOLD).move_to([3.6, 2.0, 0]); dot = Dot([3.6, 1.4, 0], color=GOLD)
        self.go(s, 0, Create(ax), Create(known), Create(tick), FadeIn(kl), FadeIn(cl_), FadeIn(dot), FadeIn(rule), rt=1.2)
        big = T("Fix: a bigger model?", 34).move_to(LEFT * 3.2 + DOWN * 0.4)
        self.go(s, 1, FadeIn(big))
        priv = node("your private documents", GOLD, w=4.4, h=0.8, size=28).move_to(RIGHT * 3.2 + DOWN * 0.4)
        no = T("never in the library", 34, RED).move_to(LEFT * 3.2 + DOWN * 0.4)
        self.go(s, 2, ReplacementTransform(big, no), FadeIn(priv))
        fl = T("It still predicts the next token, so it still writes a fluent answer.", 30, RED).move_to(DOWN * 1.6)
        fl.scale_to_fit_width(min(fl.width, 12.6))
        self.go(s, 3, FadeIn(fl))
        rag = T("Retrieval adds the right page to the prompt (Week 5).", 32, GREEN).to_edge(DOWN, buff=0.8)
        rag.scale_to_fit_width(min(rag.width, 12.6))
        self.go(s, 4, FadeIn(rag), priv.animate.set_color(GREEN))
        self.close(s)

        # 8 · The moral
        s = "moral"; self.title(8, "The moral")
        m1 = T("A student, a library, one covered word.", 38).move_to(UP * 1.2)
        self.go(s, 0, FadeIn(m1))
        m2 = T("The data decides what a model knows.", 40, GREEN).next_to(m1, DOWN, buff=0.5)
        self.go(s, 1, Write(m2), rt=1.2)
        m3 = T("Next: the architecture, and what a model costs to run.", 32, VIOLET).to_edge(DOWN, buff=1.0)
        self.go(s, 2, FadeIn(m3))
        self.close(s)
