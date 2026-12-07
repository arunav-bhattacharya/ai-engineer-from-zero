"""3Blue1Brown-style twin of "Query, key and value: the soft lookup" (w02d5-qkv), Manim CE with LaTeX.
Each scene waits for its narration lines by their start times in the timeline, and is padded to its exact length.
The walk uses the worked example of the lesson: query(creature) = [2.0, 0.0]; keys a [0.0, 0.5], fluffy and blue [1.5, 0.0],
creature [0.0, 1.0]; weights 5.4%, 44.6%, 44.6%, 5.4%; blend [0.45, 0.45]. The card row uses toy_attention.py
(card 47.6%, it 20.0%). The hash map weights, the hands in the room and the unscaled bars are illustrative.
render: TIMELINE=.../w02d5-qkv.timeline.json manim -r 2560,1440 --fps 30 w02d5-qkv.manim.py SoftLookup"""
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


CARD = ["card", "was", "declined", "because", "it", "expired"]
WT = [47.6, 8.6, 15.0, 8.8, 20.0]
PAY = ["the", "payment", "that", "the", "customer", "scheduled", "last", "week", "failed"]
FB = ["a", "fluffy", "blue", "creature"]
KEYS = ["[0.0, 0.5]", "[1.5, 0.0]", "[1.5, 0.0]", "[0.0, 1.0]"]
FW = [5.4, 44.6, 44.6, 5.4]
VALS = ["[0, 0]", "[1, 0]", "[0, 1]", "[0.1, 0.1]"]


class SoftLookup(Scene):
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

    def construct(self):
        # 1 · The question
        s = "ask"; self.title(1, "The question")
        row = words(CARD, {4: GOLD}).move_to(UP * 0.6)
        self.go(s, 0, LaggedStart(*[FadeIn(b, shift=UP * 0.2) for b in row], lag_ratio=0.15), rt=1.4)
        person = T("a person sees: it → the card", 32, GREEN).next_to(row, DOWN, buff=0.7)
        self.play(FadeIn(person), run_time=0.5)
        q = T("it = ?", 34, RED).next_to(row[4], UP, buff=0.3)
        fixed = T("one fixed vector for it, the same in every sentence", 32, VIOLET).next_to(person, DOWN, buff=0.4)
        vec = M(r"\text{it} \rightarrow \begin{bmatrix} 0.31 \\ -0.12 \\ \vdots \end{bmatrix}", 36, VIOLET).move_to(RIGHT * 4.9 + UP * 2.2)
        self.go(s, 1, FadeIn(q), FadeIn(fixed), FadeIn(vec), rt=0.8)
        big = T("So how does it find the card?", 42).to_edge(DOWN, buff=0.7)
        self.go(s, 2, Write(big))
        self.close(s)

        # 2 · A lookup you already know
        s = "lookup"; self.title(2, "A lookup you already know")
        keys = VGroup(*[node(f"key {k + 1}", VIOLET, w=1.6, h=0.62, size=28) for k in range(4)]).arrange(RIGHT, buff=0.9).move_to(LEFT * 1.6 + DOWN * 1.6)
        head = T("hash map: you pass a key, you get back one value", 32).to_edge(UP, buff=1.1)
        self.go(s, 0, FadeIn(keys), FadeIn(head))
        hard = bars([1, 0, 0, 0], 0.7, 2.5, base=keys.get_top() + UP * 0.15 + LEFT * 0.0, scale=2.2, hi=[0])
        hard.set_x(keys.get_x())
        for k in range(4):
            hard[k].set_x(keys[k].get_x())
        hl = over(hard, ["1", "0", "0", "0"], 28)
        hardt = T("hard: weight 1 or 0", 32, RED).next_to(head, DOWN, buff=0.3)
        self.go(s, 1, FadeIn(hard), FadeIn(hl), FadeIn(hardt))
        soft = bars([.5, .25, .15, .1], 0.7, 2.5, base=hard[0].get_bottom(), scale=2.2)
        for k in range(4):
            soft[k].set_x(keys[k].get_x())
        sl = VGroup(*[T(t, 28).next_to(soft[k], UP, buff=0.12) for k, t in enumerate(["50%", "25%", "15%", "10%"])])
        softt = T("soft: every key gets a weight, and the weights add up to 1", 32, VIOLET).move_to(hardt)
        self.go(s, 2, ReplacementTransform(hard, soft), ReplacementTransform(hl, sl), ReplacementTransform(hardt, softt), rt=1.2)
        segs = VGroup(*[Rectangle(width=3.2 * w, height=0.5, stroke_width=2, stroke_color=c, fill_color=c, fill_opacity=0.4)
                        for w, c in zip([.5, .25, .15, .1], [BLUE, GREEN, GOLD, VIOLET])]).arrange(RIGHT, buff=0).move_to(RIGHT * 4.6 + DOWN * 0.3)
        bl = T("a blend of all the values", 30, GOLD).next_to(segs, DOWN, buff=0.3)
        self.go(s, 3, FadeIn(segs, shift=RIGHT * 0.3), FadeIn(bl))
        ddl = T("“a database query that is fuzzy and trainable”    (Dive into Deep Learning)", 28, DIM).to_edge(DOWN, buff=0.45)
        self.go(s, 4, FadeIn(ddl))
        self.close(s)

        # 3 · Why not a fixed rule?
        s = "rule"; self.title(3, "Why not a fixed rule?")
        rule = T("a fixed rule: <i>it</i> means the nearest noun before it", 34).to_edge(UP, buff=1.1)
        row = words(CARD, {4: GOLD, 0: GREEN}).move_to(UP * 0.4)
        self.go(s, 0, FadeIn(rule), FadeIn(row))
        a1 = CurvedArrow(row[4].get_top() + UP * 0.05, row[0].get_top() + UP * 0.05, angle=PI / 3, color=GREEN)
        ok = T("works: the card", 30, GREEN).next_to(a1, UP, buff=0.1)
        self.go(s, 1, Create(a1), FadeIn(ok))
        row2 = words(PAY, {8: GOLD}, size=24, gap=0.1).scale_to_fit_width(12.4).move_to(DOWN * 0.6)
        self.go(s, 2, FadeOut(row), FadeOut(a1), FadeOut(ok), FadeIn(row2))
        a2 = CurvedArrow(row2[8].get_top() + UP * 0.05, row2[7].get_top() + UP * 0.05, angle=PI / 2, color=RED)
        wk = T("nearest noun: week", 30, RED).next_to(a2, UP, buff=0.15)
        self.go(s, 3, Create(a2), FadeIn(wk))
        a3 = CurvedArrow(row2[8].get_bottom() + DOWN * 0.05, row2[1].get_bottom() + DOWN * 0.05, angle=-PI / 4, color=GREEN)
        py = T("the right word: payment, many words back", 30, GREEN).next_to(a3, DOWN, buff=0.15)
        self.go(s, 4, Create(a3), FadeIn(py), rt=1.0)
        brk = T("Hand-written rules break. We need a lookup that the model can learn.", 32, VIOLET).to_edge(DOWN, buff=0.45)
        self.go(s, 5, FadeIn(brk))
        self.close(s)

        # 4 · A question for the room
        s = "room"; self.title(4, "A question for the room")
        you = VGroup(Dot(radius=0.2, color=GOLD), T("you", 28, GOLD)).arrange(DOWN, buff=0.15).move_to(LEFT * 5.2 + UP * 0.2)
        ask = T("“Who knows this one?”", 30, GOLD).next_to(you, UP, buff=0.3)
        mates = VGroup(*[Dot(radius=0.2, color=INK) for _ in range(4)]).arrange(RIGHT, buff=1.3).move_to(RIGHT * 0.6 + DOWN * 1.4)
        self.go(s, 0, FadeIn(you), FadeIn(ask), FadeIn(mates))
        badges = VGroup(*[T(f"badge: {b}", 24, GOLD).next_to(mates[k], DOWN, buff=0.25) for k, b in enumerate(["billing", "cards", "design", "travel"])])
        hands = bars([.3, .55, .1, .05], 0.36, 1.5, base=mates.get_top() + UP * 0.15, scale=3.2, hi=[1])
        for k in range(4):
            hands[k].set_x(mates[k].get_x())
        self.go(s, 1, FadeIn(badges))
        self.play(GrowFromEdge(hands, DOWN), run_time=1.0)
        segs = VGroup(*[Rectangle(width=3.0 * w, height=0.45, stroke_width=2, stroke_color=c, fill_color=c, fill_opacity=0.4)
                        for w, c in zip([.3, .55, .1, .05], [BLUE, GREEN, GOLD, VIOLET])]).arrange(RIGHT, buff=0).next_to(you, DOWN, buff=0.9).set_x(-4.6)
        ans = T("your answer: a blend", 26, GOLD).next_to(segs, DOWN, buff=0.2)
        self.go(s, 2, FadeIn(segs, shift=LEFT * 0.3), FadeIn(ans))
        mp = VGroup(T("question → query", 32), T("badge → key", 32, VIOLET), T("answer → value", 32, GREEN),
                    T("hand height → weight", 32, GOLD)).arrange(DOWN, aligned_edge=LEFT, buff=0.32).move_to(RIGHT * 4.6 + UP * 1.0)
        self.go(s, 3, LaggedStart(*[FadeIn(m) for m in mp], lag_ratio=0.6), rt=4.0)
        br = T("It breaks: badges stay fixed. The model makes fresh queries and keys.", 30, RED).to_edge(DOWN, buff=0.45)
        self.go(s, 4, FadeIn(br))
        self.close(s)

        # 5 · Score, scale, softmax
        s = "score"; self.title(5, "Score, scale, softmax")
        row = words(FB, {3: GOLD}, size=30, gap=0.9).move_to(LEFT * 2.2 + DOWN * 2.2)
        self.go(s, 0, FadeIn(row))
        qv = M(r"q_{\text{creature}} = [2.0,\ 0.0]", 36, GOLD).to_edge(UP, buff=1.1).set_x(-2.2)
        asks = T("does anything describe me?", 28, GOLD).next_to(qv, DOWN, buff=0.15)
        ks = VGroup(*[T("key " + k, 24, VIOLET).next_to(row[i], UP, buff=0.35) for i, k in enumerate(KEYS)])
        self.go(s, 1, FadeIn(qv), FadeIn(asks))
        self.play(LaggedStart(*[FadeIn(k) for k in ks], lag_ratio=0.3), run_time=1.2)
        steps = VGroup(T("1  score: query · key", 30), M(r"2\ \ \text{scale: } \div \sqrt{2}", 32, VIOLET),
                       T("3  softmax: weights add up to 1", 30, GOLD)).arrange(DOWN, aligned_edge=LEFT, buff=0.35).move_to(RIGHT * 4.3 + UP * 0.8)
        sc = VGroup(*[T(f"score {v}", 26, GREEN if v == "3" else INK).next_to(row[i], UP, buff=0.35) for i, v in enumerate(["0", "3", "3", "0"])])
        self.go(s, 2, FadeIn(steps[0]), ReplacementTransform(ks, sc), rt=0.8)
        sc2 = VGroup(*[T(v, 26, GREEN if v != "0" else INK).next_to(row[i], UP, buff=0.35) for i, v in enumerate(["0", "2.12", "2.12", "0"])])
        self.go(s, 3, FadeIn(steps[1]), ReplacementTransform(sc, sc2), rt=0.8)
        guess = VGroup(T("Pause and guess:", 32), T("fluffy and blue together?", 32)).arrange(DOWN, aligned_edge=LEFT, buff=0.15)
        guess.next_to(steps, DOWN, buff=0.6).align_to(steps, LEFT)
        self.go(s, 4, FadeIn(steps[2]), FadeIn(guess))
        wb = bars([w / 100 for w in FW], 0.8, 1.0, base=row.get_top() + UP * 0.1, scale=4.2, hi=[1, 2])
        for k in range(4):
            wb[k].set_x(row[k].get_x())
        wl = VGroup(*[T(f"{w}%", 26).next_to(wb[k], UP, buff=0.1) for k, w in enumerate(FW)])
        ninety = T("almost 90% between them", 32, GREEN).move_to(guess, aligned_edge=LEFT)
        self.go(s, 5, FadeOut(sc2), GrowFromEdge(wb, DOWN), FadeIn(wl), ReplacementTransform(guess, ninety), rt=1.0)
        self.close(s)

        # 6 · Mix the values
        s = "mix"; self.title(6, "Mix the values")
        row = words(FB, {3: GOLD}, size=30, gap=0.9).move_to(LEFT * 2.2 + DOWN * 2.2)
        wb = bars([w / 100 for w in FW], 0.8, 1.0, base=row.get_top() + UP * 0.1, scale=4.2, hi=[1, 2])
        for k in range(4):
            wb[k].set_x(row[k].get_x())
        vl = VGroup(*[T(v, 24, GREEN if k in (1, 2) else INK).next_to(wb[k], UP, buff=0.12) for k, v in enumerate(VALS)])
        cap = T("values (texture, color): two made-up numbers", 30, VIOLET).to_edge(UP, buff=1.1)
        self.go(s, 0, FadeIn(row), FadeIn(wb), FadeIn(cap))
        self.play(LaggedStart(*[FadeIn(v) for v in vl], lag_ratio=0.3), run_time=1.2)
        eq = M(r"0.446\,[1,0] + 0.446\,[0,1] + 0.054\,[0.1,0.1] \approx [0.45,\ 0.45]", 36, GOLD).next_to(cap, DOWN, buff=0.5)
        self.go(s, 1, Write(eq), rt=1.4)
        some = T("some fluffiness, some blueness", 32, GREEN).next_to(eq, DOWN, buff=0.35)
        add = M(r"\text{creature} + [0.45,\ 0.45]", 36).move_to(RIGHT * 3.6 + UP * 0.5)
        self.go(s, 2, FadeIn(some), FadeIn(add))
        now = T("the next layer sees: a fluffy, blue creature", 32, GREEN).next_to(add, DOWN, buff=0.35)
        self.go(s, 3, FadeIn(now), row[3][0].animate.set_fill(BLUE, opacity=0.35).set_stroke(BLUE), rt=0.8)
        self.close(s)

        # 7 · Query, key and value
        s = "name"; self.title(7, "Query, key and value")
        x = M(r"x_{\text{creature}}", 44, GOLD).move_to(LEFT * 5.0)
        rows = VGroup()
        for k, (nm, c, w) in enumerate([("query", GOLD, "W_Q"), ("key", BLUE, "W_K"), ("value", GREEN, "W_V")]):
            mat = M(w, 40, INK)
            box = SurroundingRectangle(mat, color=DIM, buff=0.18, corner_radius=0.1)
            out = node(nm, c, w=1.8, h=0.62, size=28)
            r = VGroup(VGroup(box, mat), out).arrange(RIGHT, buff=1.3)
            rows.add(r)
        rows.arrange(DOWN, buff=0.55).move_to(LEFT * 1.4)
        arrs = VGroup(*[VGroup(Arrow(x.get_right(), r[0].get_left(), buff=0.15, stroke_width=4, color=DIM, max_tip_length_to_length_ratio=0.08),
                               Arrow(r[0].get_right(), r[1].get_left(), buff=0.12, stroke_width=4, color=DIM, max_tip_length_to_length_ratio=0.15)) for r in rows])
        defs = VGroup(T("query: what this token looks for", 30, GOLD), T("key: what a token offers to others", 30, BLUE),
                      T("value: what a token passes on", 30, GREEN)).arrange(DOWN, aligned_edge=LEFT, buff=0.35).move_to(RIGHT * 4.3 + UP * 0.6)
        self.add(x)
        for k in range(3):
            self.go(s, k, FadeIn(rows[k][1]), FadeIn(defs[k]))
        grids = T("three grids of learned numbers", 30).next_to(defs, DOWN, buff=0.5).align_to(defs, LEFT)
        self.go(s, 3, *[FadeIn(r[0]) for r in rows], *[GrowArrow(a[0]) for a in arrs], *[GrowArrow(a[1]) for a in arrs], FadeIn(grids), rt=1.2)
        train = T("Training sets the grids. Nobody writes them.", 32).to_edge(DOWN, buff=0.9)
        unread = T("real queries and keys: numbers with no readable meaning", 30, RED).next_to(train, DOWN, buff=0.2)
        self.go(s, 4, FadeIn(train))
        self.wait(2.4)
        self.play(FadeIn(unread), run_time=0.5)
        self.close(s)

        # 8 · Where the picture stops
        s = "limits"; self.title(8, "Where the picture stops")
        f = M(r"\text{softmax}\left(\frac{q \cdot k}{\sqrt{d}}\right)", 46).to_edge(UP, buff=1.0)
        self.go(s, 0, Write(f), rt=1.0)
        row = words(CARD[:5], {4: GOLD}, size=26, gap=0.3).scale_to_fit_width(6.2).move_to(LEFT * 3.4 + DOWN * 2.4)
        good = bars([w / 100 for w in WT], 0.6, 1.0, base=row.get_top() + UP * 0.1, scale=3.6, hi=[0])
        spike = bars([.97, .006, .014, .005, .005], 0.6, 1.0, base=row.get_top() + UP * 0.1, scale=3.6, color=RED)
        for k in range(5):
            good[k].set_x(row[k].get_x()); spike[k].set_x(row[k].get_x())
        nos = T("no scaling: one token takes all (illustrative)", 30, RED).move_to(RIGHT * 3.6 + UP * 0.9)
        self.go(s, 1, FadeIn(row), FadeIn(spike), FadeIn(nos), rt=0.8)
        d64 = M(r"d = 64:\ \text{divide by } \sqrt{64} = 8", 36, GOLD).next_to(nos, DOWN, buff=0.45)
        self.go(s, 2, ReplacementTransform(spike, good), FadeIn(d64), rt=1.2)
        real = VGroup(T("real: thousands of numbers, many heads", 30), T("the links are rarely this tidy", 30)).arrange(DOWN, aligned_edge=LEFT, buff=0.25).next_to(d64, DOWN, buff=0.45)
        self.go(s, 3, FadeIn(real[0]))
        self.wait(2.4)
        self.play(FadeIn(real[1]), run_time=0.5)
        warn = T("Do not use attention weights to explain an answer.", 32, RED).to_edge(DOWN, buff=0.4)
        self.go(s, 4, FadeIn(warn))
        self.close(s)

        # 9 · The moral
        s = "moral"; self.title(9, "The moral")
        row = words(CARD, {4: GOLD, 0: GREEN}, size=28, gap=0.5).move_to(DOWN * 2.2)
        wb = bars([w / 100 for w in WT], 0.7, 1.0, base=row.get_top() + UP * 0.1, scale=3.6, hi=[0])
        for k in range(5):
            wb[k].set_x(row[k].get_x())
        wl = VGroup(*[T(f"{w}%", 26).next_to(wb[k], UP, buff=0.1) for k, w in enumerate(WT)])
        self.go(s, 0, FadeIn(row), GrowFromEdge(wb, DOWN), FadeIn(wl), rt=1.0)
        big = T("Score, scale, softmax, mix.", 44).to_edge(UP, buff=1.1)
        sub = T("Attention is a soft lookup that every token runs at once.", 34, VIOLET).next_to(big, DOWN, buff=0.35)
        self.go(s, 1, Write(big), rt=1.0)
        self.play(FadeIn(sub), run_time=0.6)
        self.close(s)
