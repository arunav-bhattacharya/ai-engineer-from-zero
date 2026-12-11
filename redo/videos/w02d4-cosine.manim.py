"""3Blue1Brown-style twin of "Cosine similarity, worked by hand" (w02d4-cosine), Manim CE with LaTeX.
Each scene waits for its narration lines by their start times in the timeline, and is padded to its exact length.
Made-up 3-number embeddings (payment, login, food): query [0.9, 0.1, 0.0], A [0.8, 0.2, 0.0], B [0.1, 0.9, 0.1], C [0.0, 0.1, 0.9].
dot(q, A) = 0.74, |q| = 0.906, |A| = 0.825, cos = 0.991; B 0.218; C 0.012. Distances (1 - cos): A 0.009, B 0.782, C 0.988.
render: TIMELINE=.../w02d4-cosine.timeline.json manim -r 2560,1440 --fps 30 w02d4-cosine.manim.py CosineByHand"""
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

E1, E2, E3 = RIGHT * 3.2, UP * 3.2, np.array([-1.7, -1.4, 0])  # payment, login, food (an oblique third axis)


def vec(v, o, color, sw=6):
    end = o + v[0] * E1 + v[1] * E2 + v[2] * E3
    return Arrow(o, end, buff=0, color=color, stroke_width=sw, max_tip_length_to_length_ratio=0.12)


class CosineByHand(Scene):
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
        Q, A, B, C = [0.9, 0.1, 0.0], [0.8, 0.2, 0.0], [0.1, 0.9, 0.1], [0.0, 0.1, 0.9]
        # 1 · How close is close?
        s = "ask"; self.title(1, "How close is close?")
        o = LEFT * 3.0 + DOWN * 1.4
        qa = vec(Q, o, GOLD); aa = vec(A, o, BLUE); ba = vec(B, o, BLUE); ca = vec(C, o, BLUE)
        ql = T("card payment failed", 24, GOLD).next_to(qa.get_end(), RIGHT, buff=0.15)
        al = T("payment declined", 22, BLUE).next_to(aa.get_end(), UP, buff=0.12).shift(RIGHT * 0.3)
        bl = T("reset your password", 22, BLUE).next_to(ba.get_end(), UP, buff=0.12)
        cl = T("banana bread", 22, BLUE).next_to(ca.get_end(), LEFT, buff=0.12)
        self.go(s, 0, GrowArrow(qa), FadeIn(ql), rt=0.7)
        self.mid(s, 0, 0.5, GrowArrow(aa), GrowArrow(ba), GrowArrow(ca), FadeIn(al), FadeIn(bl), FadeIn(cl), rt=0.9)
        q = T("Close belongs together. But how close?", 30, INK).shift(RIGHT * 3.6 + UP * 1.6)
        g = T("Which comes back first, and by how much?", 26, VIOLET).next_to(q, DOWN, buff=0.25)
        g2 = T("Pause, and make a guess.", 26, VIOLET).next_to(g, DOWN, buff=0.15)
        self.go(s, 1, Write(q), rt=0.8)
        self.mid(s, 1, 0.45, FadeIn(g), FadeIn(g2), rt=0.5)
        self.close(s)

        # 2 · Three numbers each
        s = "tiny"; self.title(2, "Three numbers each")
        h = T("Shrink it: three made-up numbers each", 32, INK).shift(UP * 2.4)
        self.go(s, 0, Write(h), rt=0.8)
        hd = VGroup(T("payment", 26, GOLD), T("login", 26, BLUE), T("food", 26, GREEN)).arrange(RIGHT, buff=0.9).shift(UP * 1.4 + RIGHT * 1.6)
        nl = T("real dimensions: no labels", 22, DIM).next_to(hd, UP, buff=0.3)
        self.go(s, 1, FadeIn(hd), FadeIn(nl), rt=0.6)
        names = [("query", Q, GOLD), ("A  payment declined", A, BLUE), ("B  reset your password", B, BLUE), ("C  banana bread", C, BLUE)]
        rows = VGroup()
        for i, (n, v, c) in enumerate(names):
            lab = T(n, 26, c).move_to(LEFT * 4.2 + UP * (0.5 - 0.75 * i), aligned_edge=LEFT).shift(LEFT * 0.6)
            nums = VGroup(*[MathTex(f"{x:.1f}", font_size=36, color=INK).move_to([hd[j].get_x(), lab.get_y(), 0]) for j, x in enumerate(v)])
            rows.add(VGroup(lab, nums))
        self.go(s, 2, FadeIn(rows[0]), rt=0.5)
        self.mid(s, 2, 0.55, FadeIn(rows[1]), rt=0.5)
        self.go(s, 3, FadeIn(rows[2]), rt=0.5)
        self.mid(s, 3, 0.5, FadeIn(rows[3]), rt=0.5)
        self.close(s)

        # 3 · Two people point
        s = "point"; self.title(3, "Two people point")
        spot = Dot(LEFT * 4.5 + DOWN * 1.8, color=INK, radius=0.1)
        tower = VGroup(Rectangle(width=0.6, height=2.6, stroke_color=GOLD, fill_color=GOLD, fill_opacity=0.25),
                       Triangle(color=GOLD, fill_opacity=0.25).scale(0.4)).arrange(UP, buff=0).shift(RIGHT * 4.5 + UP * 0.4)
        tl = T("The tower", 22, GOLD).next_to(tower, DOWN, buff=0.15)
        d = normalize(tower.get_center() - spot.get_center())
        long_ = Arrow(spot.get_center(), spot.get_center() + d * 5.0, buff=0, color=BLUE, stroke_width=7)
        short = Arrow(spot.get_center(), spot.get_center() + d * 2.4, buff=0, color=GREEN, stroke_width=7).shift(DOWN * 0.12)
        ll = T("a long arm", 22, BLUE).next_to(long_.get_end(), UP, buff=0.15)
        sl = T("a short arm", 22, GREEN).next_to(short.get_end(), DOWN, buff=0.5).shift(RIGHT * 0.3)
        self.go(s, 0, FadeIn(spot), FadeIn(tower), FadeIn(tl), rt=0.6)
        self.mid(s, 0, 0.5, GrowArrow(long_), GrowArrow(short), FadeIn(ll), FadeIn(sl), rt=0.8)
        ag = T("Same way, same answer. Arm length changes nothing.", 28, INK).to_edge(UP, buff=1.2)
        self.go(s, 1, Write(ag), rt=0.8)
        pairs = [("the spot", "zero"), ("an arm", "a vector"), ("the way it points", "the meaning"), ("arm length", "vector length: ignored")]
        rows = VGroup(*[VGroup(T(a, 24, GOLD), MathTex(r"\rightarrow", color=DIM), T(b, 24, BLUE)).arrange(RIGHT, buff=0.25) for a, b in pairs]).arrange(DOWN, buff=0.2, aligned_edge=LEFT).shift(LEFT * 0.6 + DOWN * 1.6)
        for i in range(4):
            self.mid(s, 2, 0.1 + 0.2 * i, FadeIn(rows[i], shift=RIGHT * 0.2), rt=0.45)
        br = T("people: 3 directions at most. The local model: 768. The same math.", 26, RED).to_edge(DOWN, buff=0.3)
        self.go(s, 3, FadeOut(rows), FadeIn(br), rt=0.6)
        self.wait(3)  # splits the static stretch so no keyframe lands in the last 1.6 s
        self.close(s)

        # 4 · The dot product
        s = "dot"; self.title(4, "The dot product")
        h = T("Multiply matching numbers, then add them", 32, INK).shift(UP * 2.3)
        qv = MathTex(r"q = [0.9,\ 0.1,\ 0.0]", font_size=40, color=GOLD).shift(UP * 1.2 + LEFT * 3)
        av = MathTex(r"A = [0.8,\ 0.2,\ 0.0]", font_size=40, color=BLUE).shift(UP * 1.2 + RIGHT * 3)
        self.go(s, 0, Write(h), FadeIn(qv), FadeIn(av), rt=0.8)
        e = MathTex(r"0.9 \times 0.8", r"\;+\;", r"0.1 \times 0.2", r"\;+\;", r"0.0 \times 0.0", font_size=44, color=INK).shift(DOWN * 0.1)
        e2 = MathTex(r"= 0.72 + 0.02 + 0", font_size=44, color=INK).next_to(e, DOWN, buff=0.35)
        e3 = MathTex(r"\text{dot}(q, A) = 0.74", font_size=50, color=GREEN).next_to(e2, DOWN, buff=0.45)
        self.go(s, 1, Write(e[0]), rt=0.6)
        self.mid(s, 1, 0.25, Write(e[1:3]), rt=0.6)
        self.mid(s, 1, 0.45, Write(e[3:]), rt=0.6)
        self.mid(s, 1, 0.65, Write(e2), rt=0.6)
        self.mid(s, 1, 0.76, Write(e3), rt=0.5)
        self.close(s)

        # 5 · Lengths, then divide
        s = "lengths"; self.title(5, "Lengths, then divide")
        h = T("Length: the square root of a vector dotted with itself", 30, INK).shift(UP * 2.4)
        self.go(s, 0, Write(h), rt=0.9)
        lq = MathTex(r"|q| = \sqrt{0.81 + 0.01} = 0.906", font_size=42, color=GOLD).shift(UP * 1.1)
        la = MathTex(r"|A| = \sqrt{0.64 + 0.04} = 0.825", font_size=42, color=BLUE).next_to(lq, DOWN, buff=0.35)
        self.go(s, 1, Write(lq), rt=0.7)
        self.mid(s, 1, 0.5, Write(la), rt=0.7)
        dv = MathTex(r"\frac{0.74}{0.906 \times 0.825}", r"= 0.991", font_size=50, color=INK).shift(DOWN * 1.3)
        dv[1].set_color(GREEN)
        al = T("almost the same direction", 28, GREEN).next_to(dv, DOWN, buff=0.3)
        self.go(s, 2, Write(dv[0]), rt=0.8)
        self.mid(s, 2, 0.45, Write(dv[1]), rt=0.6)
        self.mid(s, 2, 0.7, FadeIn(al), rt=0.4)
        self.close(s)

        # 6 · Make a guess
        s = "rank"; self.title(6, "Make a guess")
        o = LEFT * 3.4 + DOWN * 1.0
        qa = vec(Q, o, GOLD); aa = vec(A, o, BLUE); ba = vec(B, o, VIOLET); ca = vec(C, o, RED)
        self.add(qa)
        h = T("Which one scores near zero? Pause, and make a guess.", 30, VIOLET).shift(UP * 2.4)
        self.go(s, 0, Write(h), GrowArrow(aa), GrowArrow(ba), GrowArrow(ca), rt=0.9)
        ra = RightAngle(Line(o, qa.get_end()), Line(o, ca.get_end()), length=0.4, color=RED)
        s1 = T("A: 0.991", 30, BLUE); s2 = T("C: 0.012, a right angle: unrelated", 28, RED); s3 = T("B: 0.218, a little payment", 28, VIOLET)
        VGroup(s1, s3, s2).arrange(DOWN, buff=0.35, aligned_edge=LEFT).shift(RIGHT * 3.4 + UP * 0.5)
        self.add(s1)
        self.go(s, 1, FadeOut(h), FadeIn(s2), Indicate(ca, color=RED), rt=0.7)
        self.go(s, 2, FadeIn(s3), rt=0.5)
        rk = T("ranking: A, then B, then C", 32, GREEN).to_edge(DOWN, buff=0.5).shift(RIGHT * 2.8)
        self.go(s, 3, Write(rk), rt=0.7)
        self.close(s)

        # 7 · Cosine similarity
        s = "name"; self.title(7, "Cosine similarity")
        f = MathTex(r"\cos\theta = \frac{q \cdot A}{|q|\,|A|}", font_size=64, color=INK).shift(UP * 1.6)
        self.go(s, 0, Write(f), rt=1.0)
        o = LEFT * 1.0 + DOWN * 1.9
        r1 = VGroup(T("1: the same direction", 28, GREEN), T("near 0: unrelated", 28, RED)).arrange(RIGHT, buff=1.2).shift(UP * 0.0)
        self.go(s, 1, FadeIn(r1), rt=0.6)
        a1 = Arrow(o, o + RIGHT * 2.0 + UP * 0.5, buff=0, color=GOLD, stroke_width=6)
        a2 = Arrow(o, o + RIGHT * 3.6 + UP * 0.9, buff=0, color=BLUE, stroke_width=4).shift(DOWN * 0.15)
        m = T("meaning lives in the direction; a longer arrow: the same score", 26, INK).to_edge(DOWN, buff=0.35)
        self.go(s, 2, GrowArrow(a1), GrowArrow(a2), rt=0.7)
        self.mid(s, 2, 0.4, FadeIn(m), rt=0.5)
        self.close(s)

        # 8 · Normalize first
        s = "normal"; self.title(8, "Normalize first")
        h = T("Normalize: divide each vector by its length", 32, INK).shift(UP * 2.4)
        n1 = MathTex(r"q / 0.906 = [0.994,\ 0.110,\ 0.000]", font_size=38, color=GOLD).shift(UP * 1.3)
        n2 = MathTex(r"A / 0.825 = [0.970,\ 0.243,\ 0.000]", font_size=38, color=BLUE).next_to(n1, DOWN, buff=0.25)
        self.go(s, 0, Write(h), rt=0.8)
        self.mid(s, 0, 0.5, FadeIn(n1), FadeIn(n2), rt=0.6)
        dd = MathTex(r"\text{dot} = 0.964 + 0.027 = 0.991", font_size=44, color=GREEN).shift(DOWN * 0.4)
        self.go(s, 1, Write(dd), rt=0.8)
        m1 = T("many models: already length 1. Plain dot product: less work.", 26, INK).shift(DOWN * 1.5)
        self.go(s, 2, FadeIn(m1), rt=0.5)
        m2 = T("shortened vectors? normalize again", 28, RED).next_to(m1, DOWN, buff=0.3)
        self.go(s, 3, FadeIn(m2), rt=0.5)
        self.close(s)

        # 9 · Let the database do it
        s = "db"; self.title(9, "Let the database do it")
        h = T("Postgres + pgvector, or Oracle 26ai: the database does the math", 28, INK).shift(UP * 2.4)
        dm = T("default metric: cosine", 24, DIM).next_to(h, DOWN, buff=0.15)
        self.go(s, 0, Write(h), rt=1.0)
        self.mid(s, 0, 0.6, FadeIn(dm), rt=0.4)
        df = MathTex(r"\text{distance} = 1 - \text{similarity}", font_size=44, color=GOLD).shift(UP * 0.8)
        sm = T("Smaller is closer: sort the smallest first", 26, GOLD).next_to(df, DOWN, buff=0.2)
        self.go(s, 1, Write(df), rt=0.8)
        self.mid(s, 1, 0.5, FadeIn(sm), rt=0.4)
        bars, labs = barchart([0.009, 0.782, 0.988], ["A: 0.009", "B: 0.782", "C: 0.988"], [GREEN, VIOLET, RED], unit=1.6, w=1.0, buff=1.2, size=24)
        VGroup(bars, labs).shift(DOWN * 2.0 + LEFT * 2.6)
        self.go(s, 2, *[GrowFromEdge(b, DOWN) for b in bars], FadeIn(labs), rt=0.8)
        r = VGroup(T("scores: only within one model", 26, RED), T("rank first, then test any cut-off", 26, GREEN)).arrange(DOWN, buff=0.2, aligned_edge=LEFT).shift(RIGHT * 3.6 + DOWN * 1.6)
        self.go(s, 3, FadeIn(r), rt=0.6)
        self.close(s)

        # 10 · The moral
        s = "moral"; self.title(10, "The moral")
        q = T("Card payment failed: payment declined comes back first", 30, INK).shift(UP * 2.3)
        v = T("payment declined: 0.991", 36, GREEN).shift(UP * 1.2)
        self.go(s, 0, Write(q), rt=0.9)
        self.mid(s, 0, 0.55, FadeIn(v), rt=0.5)
        f = MathTex(r"\cos\theta = \frac{q \cdot A}{|q|\,|A|}", font_size=54, color=INK).shift(DOWN * 0.4)
        a = T("Cosine: the angle, not the size", 32, GOLD).next_to(f, DOWN, buff=0.4)
        self.go(s, 1, Write(f), rt=0.7)
        self.mid(s, 1, 0.45, FadeIn(a), rt=0.4)
        n = T("Next: what embeddings are for, and where they fool you", 26, VIOLET).to_edge(DOWN, buff=0.4)
        self.go(s, 2, FadeIn(n), rt=0.4)
        self.close(s)
