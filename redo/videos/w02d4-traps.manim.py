"""3Blue1Brown-style twin of "What embeddings are for, and where they fool you" (w02d4-traps), Manim CE with LaTeX.
Each scene waits for its narration lines by their start times in the timeline, and is padded to its exact length.
Facts: negation, opposites, exact values ($50 vs $5,000 refund) and long texts blur in one vector. A 2024 paper: cosine on some
learned embeddings can be arbitrary. Nomic: search_query / search_document prefixes; Voyage: an input type for each.
The threshold scores are illustrative.
render: TIMELINE=.../w02d4-traps.timeline.json manim -r 2560,1440 --fps 30 w02d4-traps.manim.py EmbeddingTraps"""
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

class EmbeddingTraps(Scene):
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
        # 1 · Opposite facts, close vectors?
        s = "ask"; self.title(1, "Opposite facts, close vectors?")
        n1 = node("payment went through", GREEN, w=4.6).shift(LEFT * 3.4 + UP * 1.2)
        n2 = node("payment did not go through", RED, w=4.6).shift(RIGHT * 3.4 + UP * 1.2)
        self.go(s, 0, FadeIn(n1), rt=0.5)
        self.mid(s, 0, 0.5, FadeIn(n2), rt=0.5)
        q = T("Opposite facts. Far apart on the map?", 32, INK).shift(DOWN * 0.6)
        g = T("Pause, and make a guess.", 30, VIOLET).next_to(q, DOWN, buff=0.3)
        self.go(s, 1, Write(q), rt=0.8)
        self.mid(s, 1, 0.55, FadeIn(g), rt=0.4)
        self.close(s)

        # 2 · The good news
        s = "uses"; self.title(2, "The good news")
        h = T("Fuzzy questions about meaning become plain math, at scale", 30, INK).shift(UP * 2.4)
        self.go(s, 0, Write(h), rt=1.0)
        import random
        random.seed(7)
        pts = VGroup(*[Dot([random.uniform(-4.5, 4.5), random.uniform(-2.2, 0.8), 0], radius=0.07, color=BLUE) for _ in range(40)])
        self.mid(s, 0, 0.5, LaggedStart(*[FadeIn(p) for p in pts], lag_ratio=0.02), rt=0.8)
        qd = Dot([0.6, -0.6, 0], radius=0.12, color=GOLD)
        near = sorted(pts, key=lambda p: np.linalg.norm(p.get_center() - qd.get_center()))[:4]
        ls = VGroup(*[Line(qd.get_center(), p.get_center(), color=GOLD, stroke_width=3) for p in near])
        qq = T("Which stored vectors are closest to this one?", 28, GOLD).to_edge(DOWN, buff=0.4)
        self.go(s, 1, FadeIn(qd), Create(ls), *[p.animate.set_color(GOLD) for p in near], Write(qq), rt=0.9)
        self.close(s)

        # 3 · Five uses, one question
        s = "five"; self.title(3, "Five uses, one question")
        items = [("Search by meaning: the heart of RAG", BLUE), ("Duplicate tickets: the same problem, other words", BLUE),
                 ("Topics: group feedback, no hand-written rules", BLUE), ("Labels: the nearest labeled examples", BLUE),
                 ("The odd one out: a new kind of problem", BLUE)]
        rows = numbered(items, size=30, buff=0.4).shift(DOWN * 0.1)
        for k in range(5):
            self.go(s, k, FadeIn(rows[k], shift=RIGHT * 0.2), rt=0.6)
        self.close(s)

        # 4 · Where the score fools you
        s = "traps"; self.title(4, "Where the score fools you")
        h = T("They can score very close: negation is the classic trap", 30, RED).shift(UP * 2.4)
        o = LEFT * 4.0 + DOWN * 0.4
        a1 = Arrow(o, o + RIGHT * 3.0 + UP * 1.0, buff=0, color=GREEN, stroke_width=6)
        a2 = Arrow(o, o + RIGHT * 2.9 + UP * 1.25, buff=0, color=RED, stroke_width=6)
        l1 = T("went through", 22, GREEN).next_to(a1.get_end(), RIGHT, buff=0.1).shift(DOWN * 0.1)
        l2 = T("did not go through", 22, RED).next_to(a2.get_end(), UP, buff=0.1)
        self.go(s, 0, Write(h), GrowArrow(a1), GrowArrow(a2), FadeIn(l1), FadeIn(l2), rt=1.0)
        tt = VGroup(T("topic and tone: strong", 28, GREEN), T("logic and exact details: weak", 28, RED)).arrange(DOWN, buff=0.15, aligned_edge=LEFT).shift(RIGHT * 2.6 + UP * 1.2)
        self.go(s, 1, FadeIn(tt), rt=0.6)
        rest = VGroup(T("opposites: good and bad sit close", 26, INK), T("exact values blur: $50 vs $5,000 refund", 26, INK),
                      T("a long text: one vector, one detail: little weight", 26, INK)).arrange(DOWN, buff=0.3, aligned_edge=LEFT).shift(RIGHT * 2.0 + DOWN * 1.0)
        for k in range(3):
            self.go(s, k + 2, FadeIn(rest[k], shift=RIGHT * 0.2), rt=0.5)
        self.close(s)

        # 5 · A library shelf
        s = "shelf"; self.title(5, "A library shelf")
        shelf = Line(LEFT * 3.5, RIGHT * 3.5, color=GOLD, stroke_width=8).shift(UP * 0.3)
        sl = T("Shelf: exams", 26, GOLD).next_to(shelf, DOWN, buff=0.2)
        b1 = VGroup(Rectangle(width=1.0, height=2.0, stroke_color=GREEN, fill_color=GREEN, fill_opacity=0.3), T("pass", 22, GREEN)).arrange(ORIGIN)
        b2 = VGroup(Rectangle(width=1.0, height=2.0, stroke_color=RED, fill_color=RED, fill_opacity=0.3), T("fail", 22, RED)).arrange(ORIGIN)
        bk = VGroup(b1, b2).arrange(RIGHT, buff=0.15).next_to(shelf, UP, buff=0.0)
        bt = VGroup(T("How to pass an exam", 22, GREEN), T("Why people fail exams", 22, RED)).arrange(RIGHT, buff=2.4).next_to(bk, UP, buff=0.2)
        self.go(s, 0, Create(shelf), FadeIn(sl), FadeIn(bk, shift=DOWN * 0.3), FadeIn(bt), rt=0.9)
        kn = T("The shelf knows the topic, not the answer", 28, INK).next_to(sl, DOWN, buff=0.35)
        self.go(s, 1, FadeIn(kn), rt=0.5)
        pairs = [("a book", "a text"), ("the shelf", "the neighborhood of its vector"), ("the topic", "what the embedding captures"), ("pass or fail", "the logic it misses")]
        rows = VGroup(*[VGroup(T(a, 24, GOLD), MathTex(r"\rightarrow", color=DIM), T(b, 24, BLUE)).arrange(RIGHT, buff=0.25) for a, b in pairs])
        rows.arrange_in_grid(rows=2, cols=2, buff=(0.7, 0.2), col_alignments="ll").to_edge(DOWN, buff=0.35)
        for i in range(4):
            self.mid(s, 2, 0.12 + 0.2 * i, FadeIn(rows[i], shift=UP * 0.15), rt=0.45)
        br = VGroup(T("a librarian wrote the labels. Nobody labels these.", 24, RED), T("close = used in similar ways", 26, VIOLET)).arrange(DOWN, buff=0.12).shift(RIGHT * 4.4 + UP * 1.7)
        self.go(s, 3, FadeOut(rows), rt=0.4)
        br.next_to(kn, DOWN, buff=0.35)
        self.play(FadeIn(br), run_time=0.5)
        self.close(s)

        # 6 · A hint, not proof
        s = "hint"; self.title(6, "A hint, not proof")
        c1 = card("A ranking hint", ["a high score says: look here first"], GREEN, w=5.0)
        c2 = card("Not proof", ["it does not say: this is true"], RED, w=5.0)
        VGroup(c1, c2).arrange(RIGHT, buff=0.6).shift(UP * 1.0)
        self.go(s, 0, FadeIn(c1, shift=UP * 0.2), FadeIn(c2, shift=UP * 0.2), rt=0.7)
        p = VGroup(T("a paper from 2024: cosine on some learned embeddings can be arbitrary", 26, GOLD),
                   T("not a blind default", 28, RED)).arrange(DOWN, buff=0.25).shift(DOWN * 1.2)
        self.go(s, 1, FadeIn(p[0]), rt=0.6)
        self.mid(s, 1, 0.6, FadeIn(p[1]), rt=0.4)
        self.close(s)

        # 7 · Three habits
        s = "habits"; self.title(7, "Three habits")
        h1 = card("1  Embed the way the model expects", ["Nomic: search_query: and search_document:", "Voyage: an input type for each"], BLUE, w=11.0, size=24)
        h2 = card("2  One model and one version for all vectors", ["new model: embed everything again, like a data migration"], GOLD, w=11.0, size=24)
        h3 = card("3  Store the model name next to each vector", ["then you know which space it came from"], GREEN, w=11.0, size=24)
        VGroup(h1, h2, h3).arrange(DOWN, buff=0.3).shift(DOWN * 0.3)
        self.go(s, 0, FadeIn(h1[0]), FadeIn(h1[1][0]), rt=0.6)
        self.go(s, 1, FadeIn(h1[1][1]), FadeIn(h1[1][2]), rt=0.6)
        self.go(s, 2, FadeIn(h2, shift=UP * 0.2), rt=0.6)
        self.go(s, 3, FadeIn(h3, shift=UP * 0.2), rt=0.6)
        self.close(s)

        # 8 · The common mistake
        s = "threshold"; self.title(8, "The common mistake")
        h = T("A fixed threshold of 0.8, from a blog post", 32, RED).shift(UP * 2.4)
        self.go(s, 0, Write(h), rt=0.8)
        nl1 = NumberLine(x_range=[0, 1, 0.2], length=8, include_numbers=True, font_size=24, color=DIM).shift(UP * 0.8)
        nl2 = NumberLine(x_range=[0, 1, 0.2], length=8, include_numbers=True, font_size=24, color=DIM).shift(DOWN * 0.9)
        m1 = T("model 1", 24, BLUE).next_to(nl1, LEFT, buff=0.3); m2 = T("model 2", 24, VIOLET).next_to(nl2, LEFT, buff=0.3)
        d1 = VGroup(*[Dot(nl1.n2p(v), color=BLUE, radius=0.09) for v in [0.82, 0.86, 0.88, 0.9, 0.93, 0.95]])
        d2 = VGroup(*[Dot(nl2.n2p(v), color=VIOLET, radius=0.09) for v in [0.3, 0.38, 0.45, 0.52, 0.6, 0.7]])
        cut = DashedLine(nl1.n2p(0.8) + UP * 0.6, nl2.n2p(0.8) + DOWN * 0.6, color=GOLD)
        ct = T("cut-off 0.8", 22, GOLD).next_to(cut, UP, buff=0.1)
        il = T("illustrative scores", 20, DIM).next_to(nl2, DOWN, buff=0.6)
        self.go(s, 1, FadeIn(nl1), FadeIn(nl2), FadeIn(m1), FadeIn(m2), FadeIn(d1), FadeIn(d2), Create(cut), FadeIn(ct), FadeIn(il), rt=0.9)
        a1 = T("all above: matches everything", 22, BLUE).next_to(nl1, RIGHT, buff=0.2)
        a2 = T("all below: matches nothing", 22, VIOLET).next_to(nl2, RIGHT, buff=0.2)
        a1.shift(LEFT * 0).scale(0.9); a2.scale(0.9)
        VGroup(nl1, nl2, m1, m2, d1, d2, cut, ct, il).shift(LEFT * 1.5)
        a1.next_to(nl1, RIGHT, buff=0.2); a2.next_to(nl2, RIGHT, buff=0.2)
        self.mid(s, 1, 0.5, FadeIn(a1), FadeIn(a2), rt=0.5)
        r = T("Rank by score. Test any cut-off on 20 or 30 labeled pairs of your own.", 26, GREEN).to_edge(DOWN, buff=0.35)
        self.go(s, 2, Write(r), rt=0.9)
        self.close(s)

        # 9 · The moral
        s = "moral"; self.title(9, "The moral")
        q = T("Opposite facts, very close scores", 34, INK).shift(UP * 2.3)
        self.go(s, 0, Write(q), rt=0.8)
        rows = numbered([("close means used in similar ways", GREEN), ("a high score: a hint", GREEN), ("test your own cut-off", GREEN)], size=30).shift(UP * 0.1)
        self.go(s, 1, LaggedStart(*[FadeIn(x, shift=RIGHT * 0.2) for x in rows], lag_ratio=0.5), rt=1.4)
        n = T("Next: Attention", 28, VIOLET).to_edge(DOWN, buff=0.5)
        self.go(s, 2, FadeIn(n), rt=0.4)
        self.close(s)
