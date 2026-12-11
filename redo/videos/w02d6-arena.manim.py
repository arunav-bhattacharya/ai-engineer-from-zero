"""3Blue1Brown-style twin of "Arena votes, then your own test" (w02d6-arena), Manim CE with LaTeX.
Each scene waits for its narration lines by their start times in the timeline, and is padded to its exact length.
Facts: Arena (LMArena until January 2026), over 5 million text votes, Bradley-Terry ratings; a 100-point gap: about 64%;
4 points: a coin flip. October 2026 check: top three 1504, 1500, 1500, each plus or minus 7 to 9. 27 private Meta variants before Llama 4.
render: TIMELINE=.../w02d6-arena.timeline.json manim -r 2560,1440 --fps 30 w02d6-arena.manim.py ArenaVotes"""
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

class ArenaVotes(Scene):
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
        # 1 · A ranking by votes
        s = "ask"; self.title(1, "A ranking by votes")
        h = T("A ranking that changes every day", 34, INK).shift(UP * 2.3)
        rk = VGroup(*[node(f"model {c}", BLUE, w=2.6, h=0.6, size=24) for c in "PQRS"]).arrange(DOWN, buff=0.15).shift(LEFT * 3.0 + DOWN * 0.1)
        self.go(s, 0, Write(h), LaggedStart(*[FadeIn(r) for r in rk], lag_ratio=0.2), rt=1.0)
        self.mid(s, 0, 0.6, rk[0].animate.move_to(rk[1]), rk[1].animate.move_to(rk[0]), rt=0.7)
        bot = node("Your ticket bot", GOLD, w=3.2).shift(RIGHT * 3.2)
        q = T("the right model for you?", 28, GOLD).next_to(bot, DOWN, buff=0.3)
        g = T("Pause, and make a guess.", 30, VIOLET).to_edge(DOWN, buff=0.6)
        self.go(s, 1, FadeIn(bot), FadeIn(q), rt=0.6)
        self.mid(s, 1, 0.55, FadeIn(g), rt=0.4)
        self.close(s)

        # 2 · Two anonymous answers
        s = "vote"; self.title(2, "Two anonymous answers")
        p = node("You send a prompt", INK, w=3.4).shift(UP * 1.6)
        a = node("Answer A", BLUE, w=2.8).shift(LEFT * 2.4 + DOWN * 0.2)
        b = node("Answer B", VIOLET, w=2.8).shift(RIGHT * 2.4 + DOWN * 0.2)
        ar = VGroup(Arrow(p.get_bottom(), a.get_top(), buff=0.1, color=DIM, stroke_width=3), Arrow(p.get_bottom(), b.get_top(), buff=0.1, color=DIM, stroke_width=3))
        nm = T("Arena: called LMArena until January 2026", 24, DIM).to_edge(DOWN, buff=1.2)
        self.go(s, 0, FadeIn(p), Create(ar), FadeIn(a), FadeIn(b), FadeIn(nm), rt=0.9)
        ck = Tex(r"\checkmark", font_size=60, color=GREEN).next_to(b, RIGHT, buff=0.25)
        self.mid(s, 0, 0.7, FadeIn(ck), b[0].animate.set_stroke(GREEN), rt=0.5)
        v = T("text board: over 5 million votes", 28, GOLD).to_edge(DOWN, buff=0.5)
        self.go(s, 1, FadeIn(v), rt=0.5)
        self.close(s)

        # 3 · A blind taste test
        s = "taste"; self.title(3, "A blind taste test")
        def cup(c):
            return VGroup(Polygon([-0.5, 0.6, 0], [0.5, 0.6, 0], [0.35, -0.6, 0], [-0.35, -0.6, 0], color=c, fill_opacity=0.25, stroke_width=3), T("?", 30, c))
        c1, c2 = cup(BLUE).shift(LEFT * 2.0 + UP * 0.6), cup(VIOLET).shift(RIGHT * 2.0 + UP * 0.6)
        lab = T("no label", 22, DIM).next_to(VGroup(c1, c2), UP, buff=0.3)
        self.go(s, 0, FadeIn(c1), FadeIn(c2), FadeIn(lab), rt=0.6)
        pk = T("pick the one you like", 26, GREEN).next_to(VGroup(c1, c2), DOWN, buff=0.35)
        self.mid(s, 0, 0.6, FadeIn(pk), Indicate(c2, color=GREEN), rt=0.6)
        pairs = [("the cups", "the two answers"), ("the hidden labels", "the model names"), ("your pick", "one vote")]
        rows = VGroup(*[VGroup(T(x, 24, GOLD), MathTex(r"\rightarrow", color=DIM), T(y, 24, BLUE)).arrange(RIGHT, buff=0.25) for x, y in pairs]).arrange(RIGHT, buff=0.6).shift(DOWN * 1.3)
        for i in range(3):
            self.mid(s, 1, 0.12 + 0.25 * i, FadeIn(rows[i], shift=UP * 0.15), rt=0.45)
        pl = T("people like it", 28, GREEN); su = T("suits your recipe?", 28, RED)
        VGroup(pl, su).arrange(RIGHT, buff=1.5).to_edge(DOWN, buff=0.45)
        self.go(s, 2, FadeIn(pl), rt=0.5)
        self.mid(s, 2, 0.55, FadeIn(su), rt=0.5)
        self.close(s)

        # 4 · Ratings from head-to-head results
        s = "rating"; self.title(4, "Ratings from head-to-head results")
        h = T("Bradley-Terry ratings: a cousin of chess Elo", 30, INK).shift(UP * 2.4)
        f = MathTex(r"P(\text{A beats B}) = \frac{1}{1 + 10^{-(R_A - R_B)/400}}", font_size=40, color=INK).shift(UP * 1.3)
        self.go(s, 0, Write(h), rt=0.8)
        self.mid(s, 0, 0.5, Write(f), rt=0.9)
        ax = Axes(x_range=[-400, 400, 100], y_range=[0, 1, 0.5], x_length=7, y_length=2.4, tips=False, axis_config={"color": DIM, "include_ticks": False}).shift(DOWN * 1.2)
        cv = ax.plot(lambda d: 1 / (1 + 10 ** (-d / 400)), color=BLUE, stroke_width=4)
        xl = T("rating gap", 20, DIM).next_to(ax, DOWN, buff=0.1)
        d100 = Dot(ax.c2p(100, 1 / (1 + 10 ** (-0.25))), color=GOLD)
        t100 = T("100 points: about 64%", 24, GOLD).next_to(d100, DR, buff=0.15)
        self.go(s, 1, Create(ax), Create(cv), FadeIn(xl), rt=0.8)
        self.mid(s, 1, 0.6, FadeIn(d100), FadeIn(t100), rt=0.5)
        d4 = Dot(ax.c2p(4, 0.506), color=RED)
        t4 = T("4 points: a coin flip", 24, RED).next_to(d4, LEFT, buff=0.3).shift(UP * 0.3)
        self.go(s, 2, FadeIn(d4), FadeIn(t4), rt=0.5)
        self.close(s)

        # 5 · Know the limits
        s = "limits"; self.title(5, "Know the limits")
        h = T("Arena, October 2026: the top three", 30, INK).shift(UP * 2.4)
        nl = NumberLine(x_range=[1485, 1520, 5], length=8, include_numbers=True, font_size=22, color=DIM, decimal_number_config={"group_with_commas": False, "num_decimal_places": 0}).shift(UP * 0.6)
        sc = [(1504, 8, GOLD), (1500, 9, BLUE), (1500, 7, VIOLET)]
        ers = VGroup(*[VGroup(Line(nl.n2p(v - e), nl.n2p(v + e), color=c, stroke_width=6), Dot(nl.n2p(v), color=c)).shift(UP * (0.6 + 0.35 * i)) for i, (v, e, c) in enumerate(sc)])
        self.go(s, 0, Write(h), Create(nl), LaggedStart(*[FadeIn(d[1]) for d in ers], lag_ratio=0.3), rt=1.0)
        ov = T("each plus or minus 7 to 9 points: the ranges overlap", 24, GOLD).next_to(nl, DOWN, buff=0.5)
        self.go(s, 1, *[Create(d[0]) for d in ers], FadeIn(ov), rt=0.7)
        st = T("Votes reward style: the long one tends to win (style-controlled view)", 24, RED).shift(DOWN * 1.4)
        self.go(s, 2, FadeIn(st), rt=0.5)
        pv = T("27 private Meta variants, before Llama 4", 24, RED).next_to(st, DOWN, buff=0.25)
        self.go(s, 3, FadeIn(pv), rt=0.5)
        self.close(s)

        # 6 · Strong in general
        s = "gap"; self.title(6, "Strong in general")
        a = card("Arena", ["strong in general"], BLUE, w=4.2)
        b = card("Your ticket format", ["no answer here"], RED, w=4.2)
        VGroup(a, b).arrange(RIGHT, buff=1.0).shift(UP * 0.6)
        self.go(s, 0, FadeIn(a), FadeIn(b), rt=0.6)
        t = T("Only a test set that you write yourself tells you", 30, GREEN).shift(DOWN * 1.3)
        self.go(s, 1, Write(t), rt=0.8)
        self.close(s)

        # 7 · Your own test set
        s = "test"; self.title(7, "Your own test set")
        items = [("20 to 30 realistic examples, each with the expected answer. Fake data.", INK),
                 ("Every shortlisted model, the same examples, the same prompt", INK),
                 ("Mark right, wrong or unclear. Count the right ones.", INK),
                 ("Read the wrong ones: they teach you more than the score", GOLD)]
        rows = numbered(items, size=28, buff=0.45).shift(DOWN * 0.1)
        for k in range(4):
            self.go(s, k, FadeIn(rows[k], shift=RIGHT * 0.2), rt=0.5)
        self.close(s)

        # 8 · A common pattern
        s = "pattern"; self.title(8, "A common pattern")
        cats = ["classify", "extract", "multi-step", "tools"]
        sm = [0.85, 0.82, 0.45, 0.40]; lg = [0.88, 0.86, 0.80, 0.78]
        bars = VGroup()
        for i in range(4):
            g = VGroup(Rectangle(width=0.55, height=sm[i] * 3, stroke_width=0, fill_color=BLUE, fill_opacity=0.85),
                       Rectangle(width=0.55, height=lg[i] * 3, stroke_width=0, fill_color=VIOLET, fill_opacity=0.85)).arrange(RIGHT, buff=0.05, aligned_edge=DOWN)
            bars.add(g)
        bars.arrange(RIGHT, buff=0.8, aligned_edge=DOWN).shift(DOWN * 0.6 + LEFT * 1.5)
        cl = VGroup(*[T(c, 22, INK).next_to(b, DOWN, buff=0.15) for c, b in zip(cats, bars)])
        lg_ = VGroup(T("Small model", 24, BLUE), T("Larger model", 24, VIOLET), T("illustrative", 20, DIM)).arrange(DOWN, buff=0.15, aligned_edge=LEFT).next_to(bars, RIGHT, buff=0.8)
        self.go(s, 0, *[GrowFromEdge(b[0], DOWN) for b in bars[:2]], *[GrowFromEdge(b[1], DOWN) for b in bars[:2]], FadeIn(cl[:2]), FadeIn(lg_), rt=0.8)
        self.go(s, 1, *[GrowFromEdge(b[0], DOWN) for b in bars[2:]], *[GrowFromEdge(b[1], DOWN) for b in bars[2:]], FadeIn(cl[2:]), rt=0.8)
        lt = T("Later: the lesson Build: eval suite for your bot", 26, GOLD).to_edge(DOWN, buff=0.35)
        self.go(s, 2, FadeIn(lt), rt=0.5)
        self.close(s)

        # 9 · The moral
        s = "moral"; self.title(9, "The moral")
        a = card("Millions of votes", ["who is strong in general"], BLUE, w=4.6)
        b = card("Your own small test set", ["who fits your task"], GREEN, w=4.6)
        VGroup(a, b).arrange(RIGHT, buff=0.8).shift(UP * 0.5)
        self.go(s, 0, FadeIn(a), rt=0.5)
        self.go(s, 1, FadeIn(b), rt=0.5)
        n = T("Next: price each model, then decide", 26, VIOLET).to_edge(DOWN, buff=0.5)
        self.go(s, 2, FadeIn(n), rt=0.4)
        self.close(s)
