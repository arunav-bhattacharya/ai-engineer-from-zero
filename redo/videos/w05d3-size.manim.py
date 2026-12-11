"""3Blue1Brown-style twin of "Sizing an index: price, storage, limits" (w05d3-size), Manim CE with LaTeX.
Each scene waits for its narration lines by their start times in the timeline, and is padded to its exact length.
render: TIMELINE=.../w05d3-size.timeline.json manim -r 2560,1440 --fps 30 w05d3-size.manim.py SizeAnIndex"""
import json, os
from manim import *

TL = json.load(open(os.environ["TIMELINE"]))
SC = {s["id"]: s for s in TL["scenes"]}
BG, INK, DIM = "#0f1013", "#ece6da", "#6b6f7a"
BLUE, GREEN, RED, GOLD, VIOLET = "#58c4dd", "#83c167", "#fc6255", "#f0c674", "#b294f0"
config.background_color = BG

# Scripts write plain text with a little markup; tex() turns it into LaTeX, so "$142.50" stays a price, not math.
TEX_ESC = {"\\": r"\textbackslash{}", "&": r"\&", "%": r"\%", "$": r"\$", "#": r"\#", "_": r"\_",
           "{": r"\{", "}": r"\}", "~": r"\textasciitilde{}", "^": r"\textasciicircum{}"}
TEX_SUB = [("<b>", r"\textbf{"), ("</b>", "}"), ("<i>", r"\emph{"), ("</i>", "}"), ("<tt>", r"\texttt{"), ("</tt>", "}"),
           ("“", "``"), ("”", "''"), ("’", "'"), ("→", r"$\rightarrow$"), ("←", r"$\leftarrow$"), ("⇒", r"$\Rightarrow$"),
           ("×", r"$\times$"), ("·", r"$\cdot$"), ("≈", r"$\approx$"), ("≠", r"$\neq$"), ("≤", r"$\leq$"), ("≥", r"$\geq$"), ("…", r"\dots{}"),
           ("✓", r"$\checkmark$"), ("✗", r"$\times$"), ("    ", r"\quad "), ("\x01", r"\textless{}"), ("\x02", r"\textgreater{}")]
MAXW = 13.0  # the frame is 14.2 wide: a long line shrinks to fit


def tex(s):
    s = s.replace("&lt;", "\x01").replace("&gt;", "\x02")  # angle brackets as text, after the escapes
    s = "".join(TEX_ESC.get(c, c) for c in s)
    for a, b in TEX_SUB:
        s = s.replace(a, b)
    return s


def T(s, size=36, color=INK):
    m = Tex(r"\mbox{" + tex(s) + "}", font_size=size, color=color)  # one line: LaTeX never wraps it
    if m.width > MAXW:
        m.scale_to_fit_width(MAXW)
    return m


def node(label, color, w=2.3, h=0.9, size=28):
    t = T(label, size)
    w = max(w, t.width + 0.4)
    box = RoundedRectangle(corner_radius=0.18, width=w, height=h, stroke_color=color, stroke_width=3, fill_color=color, fill_opacity=0.12)
    return VGroup(box, t).arrange(ORIGIN)


def arrow(a, b, color=DIM, buff=0.12, sw=3):
    if abs(a.get_x() - b.get_x()) >= abs(a.get_y() - b.get_y()):
        p, q = (a.get_right(), b.get_left()) if a.get_x() < b.get_x() else (a.get_left(), b.get_right())
    else:
        p, q = (a.get_bottom(), b.get_top()) if a.get_y() > b.get_y() else (a.get_top(), b.get_bottom())
    return Arrow(p, q, buff=buff, stroke_width=sw, color=color, max_tip_length_to_length_ratio=0.15)


def chain(labels, colors, w=2.4, buff=0.9, size=28):
    boxes = VGroup(*[node(t, c, w=w, size=size) for t, c in zip(labels, colors)]).arrange(RIGHT, buff=buff)
    arrows = VGroup(*[arrow(boxes[i], boxes[i + 1]) for i in range(len(boxes) - 1)])
    return boxes, arrows


def person(color, r=0.3):
    return VGroup(Circle(r, color=color, fill_opacity=0.3), RoundedRectangle(corner_radius=0.2, width=r * 2.8, height=r * 2.6, color=color, fill_opacity=0.15)).arrange(DOWN, buff=0.08)


def card(lines, color=DIM, size=26, buff=0.25, tcolor=INK):  # a framed block of text lines
    body = VGroup(*[T(l, size, tcolor) if isinstance(l, str) else l for l in lines]).arrange(DOWN, aligned_edge=LEFT, buff=0.16)
    return VGroup(SurroundingRectangle(body, color=color, buff=buff, corner_radius=0.12, stroke_width=2.5), body)


def rows(items, size=30, buff=0.4):  # [(text, color)] as a left-aligned list
    return VGroup(*[T(t, size, c) for t, c in items]).arrange(DOWN, aligned_edge=LEFT, buff=buff)


def bars(vals, colors, labels, maxh=3.0, w=1.0, buff=0.8, size=26):  # a bar chart on a base line, labels below
    top = max(vals)
    bs = VGroup(*[Rectangle(width=w, height=max(0.04, maxh * v / top), stroke_width=0, fill_color=c, fill_opacity=0.85) for v, c in zip(vals, colors)])
    bs.arrange(RIGHT, buff=buff, aligned_edge=DOWN)
    ls = VGroup(*[T(l, size).next_to(b, DOWN, buff=0.2) for l, b in zip(labels, bs)])
    return bs, ls


class SizeAnIndex(Scene):
    def until(self, t):
        dt = t - self.renderer.time
        if dt > 1e-3:
            self.wait(dt)

    def line(self, sid, k):
        return SC[sid]["lines"][k]["start"]

    def go(self, sid, k, *anims, rt=0.8, tail=0.0):  # at the start of line k; this play and `tail` seconds of plays after it end by the scene end minus 2 s
        self.until(min(self.line(sid, k), SC[sid]["end"] - 2.0 - (rt if anims else 0) - tail))
        if anims:
            self.play(*anims, run_time=rt)

    def mid(self, sid, k, frac, *anims, rt=0.5):  # an animation part way through line k
        ln = SC[sid]["lines"][k]
        self.until(min(ln["start"] + frac * (ln["end"] - ln["start"]), SC[sid]["end"] - 2.0 - rt))
        self.play(*anims, run_time=rt)

    def close(self, sid):
        # Split the last wait at end - 2 s: x264 puts a keyframe every 250 frames inside one long still wait,
        # and a keyframe inside the last 1.6 s reads as a late change to latelines.py. The split moves it earlier.
        self.until(SC[sid]["end"] - 2.0)
        self.until(SC[sid]["end"] - 0.55)
        if self.mobjects:
            self.play(*[FadeOut(m) for m in self.mobjects], run_time=0.45)
        self.until(SC[sid]["end"])

    def title(self, n, text):
        self.add(T(f"<b>{n}</b>    {text}", 28, DIM).to_corner(UL, buff=0.45))

    def travel(self, a, color=GOLD, rt=0.9):  # a dot along an arrow
        d = Dot(color=color, radius=0.1).move_to(a.get_start())
        self.add(d)
        self.play(MoveAlongPath(d, Line(a.get_start(), a.get_end())), run_time=rt)
        self.remove(d)

    def construct(self):
        # 1 · The help center
        s = "ask"; self.title(1, "The help center")
        c = card(["<b>help center</b>", "50,000 chunks, about 300 tokens each"], BLUE, 30).shift(UP * 1.0)
        one = T("one model on both sides: the vectors line up", 24, DIM).next_to(c, DOWN, buff=0.35)
        self.go(s, 0, FadeIn(c), FadeIn(one))
        q = T("A hosted model: what really decides?", 34, VIOLET).shift(DOWN * 1.6)
        self.go(s, 1, Write(q))
        self.close(s)

        # 2 · The price
        s = "price"; self.title(2, "The price")
        f = T("50,000 × 300 = 15 million tokens, embedded once", 32, GOLD).shift(UP * 2.4)
        self.go(s, 0, Write(f))
        hd = VGroup(T("model", 26, DIM), T("per million", 26, DIM), T("× 15", 26, DIM))
        r1 = VGroup(T("OpenAI small", 28), T("$0.02", 28), T("$0.30", 28, GREEN))
        r2 = VGroup(T("Voyage 4", 28), T("$0.06", 28), T("$0.90", 28, GREEN))
        r3 = VGroup(T("OpenAI large", 28), T("$0.13", 28), T("$1.95", 28, GREEN))
        tb = VGroup(hd, r1, r2, r3)
        for j, x in enumerate([-3.2, 0.4, 3.2]):
            for i, r in enumerate(tb):
                r[j].move_to([x, 1.2 - 0.6 * i, 0])
        self.go(s, 1, FadeIn(hd), FadeIn(VGroup(r1[0], r1[1], r2[0], r2[1], r3[0], r3[1])))
        self.go(s, 2, FadeIn(VGroup(hd[2], r1[2], r2[2], r3[2])))
        mx = T("the most expensive in the list, $0.20: about $3. The price does not decide.", 28, GOLD).shift(DOWN * 1.5)
        self.go(s, 3, FadeIn(mx))
        dd = T("What decides: a new model means embed every chunk again, and rebuild the index.", 28, RED).to_edge(DOWN, buff=0.5)
        self.go(s, 4, FadeIn(dd))
        self.close(s)

        # 3 · The paint shop
        s = "paint"; self.title(3, "The paint shop")
        sw = VGroup(*[Square(0.6, stroke_width=0, fill_color=c, fill_opacity=0.9) for c in ["#3a6ea5", "#4f8fc0", "#5aa0d0", "#7cb8e0", "#2c5a88", "#6fa8dc"]]).arrange(RIGHT, buff=0.15).shift(UP * 2.0)
        self.go(s, 0, FadeIn(sw))
        sh = card(["<tt>B12</tt>", "a few hundred colors"], BLUE, 26).shift(LEFT * 3.4 + UP * 0.2)
        lg = card(["<tt>B12-7F-3A-9C-E4</tt>", "millions of fine shades"], VIOLET, 26).shift(RIGHT * 2.6 + UP * 0.2)
        self.go(s, 1, FadeIn(sh), FadeIn(lg))
        cost = T("more room on each label, more time to compare", 24, RED).next_to(lg, DOWN, buff=0.25)
        bl = T("“Just blue, please.”", 24, BLUE).next_to(sh, DOWN, buff=0.25)
        self.go(s, 2, FadeIn(cost), FadeIn(bl))
        m1 = T("code = the vector    code length = dimensions", 26, VIOLET).shift(DOWN * 1.7)
        self.go(s, 3, FadeIn(m1))
        m2 = T("room on each label = storage    time to compare = search time", 26, VIOLET).next_to(m1, DOWN, buff=0.25)
        self.go(s, 4, FadeIn(m2))
        br = T("It breaks: a paint digit means something; nobody can read 768 numbers.", 26, RED).to_edge(DOWN, buff=0.35)
        self.go(s, 5, FadeIn(br))
        self.close(s)

        # 4 · Storage follows dimensions
        s = "storage"; self.title(4, "Storage follows dimensions")
        a = T("more dimensions: finer meaning, more to store and compare, not always better", 26, INK).shift(UP * 2.4)
        self.go(s, 0, FadeIn(a))
        fm = T("pgvector: 4 bytes per number (float32); a row = 4 × dimensions + 8 bytes", 26, GOLD).next_to(a, DOWN, buff=0.35)
        self.go(s, 1, FadeIn(fm))
        sc = 9.0 / 615
        def hbar(mb, color, y):
            b = Rectangle(width=mb * sc, height=0.5, stroke_width=0, fill_color=color, fill_opacity=0.85)
            return b.move_to([-5.0, y, 0], aligned_edge=LEFT)
        dl = VGroup(*[T(t, 24, DIM).move_to([-5.9, y, 0]) for t, y in [("768", 0.2), ("1,536", -0.6), ("3,072", -1.4)]])
        b1 = hbar(154, BLUE, 0.2); b2 = hbar(308, BLUE, -0.6); b3 = hbar(615, RED, -1.4)
        l1 = T("154 MB", 24, BLUE).next_to(b1, RIGHT, buff=0.2); l2 = T("308 MB", 24, BLUE).next_to(b2, RIGHT, buff=0.2)
        self.go(s, 2, FadeIn(dl[0]), FadeIn(dl[1]), GrowFromEdge(b1, LEFT), GrowFromEdge(b2, LEFT), FadeIn(l1), FadeIn(l2), rt=0.9)
        l3 = T("615 MB", 24, RED).next_to(b3, UP, buff=0.12).align_to(b3, RIGHT)
        pp = T("the table grows in direct proportion", 24, DIM).next_to(b2, RIGHT, buff=1.8)
        self.go(s, 3, FadeIn(dl[2]), GrowFromEdge(b3, LEFT), FadeIn(l3), FadeIn(pp), rt=0.9)
        hv = T("halfvec: 2 bytes per number, half the storage", 28, GREEN).to_edge(DOWN, buff=0.45)
        self.go(s, 4, FadeIn(hv))
        self.close(s)

        # 5 · The index limit
        s = "limit"; self.title(5, "The index limit")
        ax = NumberLine(x_range=[0, 4000, 500], length=11.0, color=DIM, include_numbers=False).shift(DOWN * 0.6)
        def ln(x, color, txt):
            d = DashedLine(ax.n2p(x) + UP * 2.0, ax.n2p(x) + DOWN * 0.3, color=color)
            return d, T(txt, 24, color).next_to(d.get_top(), UP, buff=0.1)
        d2, t2 = ln(2000, RED, "pgvector index: up to 2,000 (vector)")
        self.go(s, 0, Create(ax), Create(d2), FadeIn(t2))
        def mk(x, color, txt, y):
            p = Dot(ax.n2p(x), color=color, radius=0.1)
            return p, T(txt, 22, color).next_to(ax.n2p(x), DOWN, buff=0.3 + y)
        p1, n1 = mk(768, GREEN, "nomic-embed-text 768", 0)
        p2, n2 = mk(1536, GREEN, "OpenAI small 1,536", 0.4)
        p3, n3 = mk(3072, RED, "OpenAI large 3,072", 0)
        self.go(s, 1, FadeIn(p1), FadeIn(n1), FadeIn(p2), FadeIn(n2), FadeIn(p3), FadeIn(n3))
        w1 = T("way out 1: the dimensions setting, such as 1,536", 26, GOLD).to_edge(DOWN, buff=1.0)
        n3b = T("OpenAI large, set to 1,536", 22, GOLD).next_to(ax.n2p(1536) + UP * 0.35, UP, buff=0.2)
        self.go(s, 2, FadeIn(w1), p3.animate.move_to(ax.n2p(1536) + UP * 0.35).set_color(GOLD), Transform(n3, n3b), rt=1.0)
        d4, t4 = ln(4000, GREEN, "halfvec copy: up to 4,000")
        t4.shift(LEFT * 1.0)
        w2 = T("way out 2: index a halfvec copy.    Oracle VECTOR: no such limit below 65,535", 24, GREEN).to_edge(DOWN, buff=0.45)
        self.go(s, 3, Create(d4), FadeIn(t4), FadeIn(w2))
        self.close(s)

        # 6 · Nesting dolls
        s = "doll"; self.title(6, "Nesting dolls")
        dolls = VGroup(*[RoundedRectangle(corner_radius=0.3 * k, width=0.9 * k, height=1.4 * k, color=VIOLET, fill_opacity=0.08 * k) for k in [0.8, 1.2, 1.6]])
        for d in dolls: d.move_to(LEFT * 4.6 + DOWN * 1.0, aligned_edge=DOWN)
        mt = T("Matryoshka: the first part works on its own", 28, VIOLET).shift(RIGHT * 1.8 + UP * 2.2)
        self.go(s, 0, LaggedStart(*[FadeIn(d) for d in dolls[::-1]], lag_ratio=0.3), FadeIn(mt), rt=1.0)
        v = VGroup(*[Rectangle(width=0.12, height=0.5, stroke_width=0, fill_color=BLUE, fill_opacity=0.9 - 0.012 * i) for i in range(48)]).arrange(RIGHT, buff=0.02).shift(RIGHT * 1.8 + UP * 0.9)
        brs = VGroup(*[Brace(v[:n], DOWN, color=GOLD, buff=0.08 + 0.42 * j) for j, n in enumerate([6, 12, 48])])
        bl = VGroup(*[T(t, 22, GOLD).next_to(b, DOWN, buff=0.05) for t, b in zip(["64", "128", "full"], brs)])
        tr = T("in training: a score on each part", 24, GOLD).next_to(bl, DOWN, buff=0.3).align_to(v, LEFT)
        self.go(s, 1, FadeIn(v), FadeIn(brs), FadeIn(bl), FadeIn(tr))
        nm = T("nomic-embed-text: as short as 64. Shorter: cheaper, a little less precise.", 26, GREEN).shift(DOWN * 2.0)
        self.go(s, 2, FadeIn(nm))
        pc = T("the paint shop: the first digits name the color family", 26, VIOLET).to_edge(DOWN, buff=0.5)
        self.go(s, 3, FadeIn(pc))
        self.close(s)

        # 7 · Decide
        s = "decide"; self.title(7, "Decide")
        a = node("private help center on a laptop: nomic-embed-text, free, fits easily", GREEN, h=0.8, size=26).shift(UP * 1.6)
        self.go(s, 0, FadeIn(a))
        b = node("hosted: the small model first; move up only for a real gain", BLUE, h=0.8, size=26)
        self.go(s, 1, FadeIn(b))
        c = node("20 to 50 of your own questions: is the right chunk in the top 5?", GOLD, h=0.8, size=26).shift(DOWN * 1.6)
        self.go(s, 2, FadeIn(c))
        self.close(s)

        # 8 · The moral
        s = "moral"; self.title(8, "The moral")
        a = T("50,000 chunks: the price comes to cents, so it does not decide.", 32, GOLD).shift(UP * 1.6)
        self.go(s, 0, FadeIn(a))
        bx, ar = chain(["storage follows dimensions", "check the index limit"], [BLUE, RED], w=4.2, buff=1.0)
        self.go(s, 1, FadeIn(bx), FadeIn(ar))
        nx = T("Next: Normalize, and normalize again after a cut", 26, DIM).to_edge(DOWN, buff=0.6)
        self.go(s, 2, FadeIn(nx))
        self.close(s)
        self.until(TL["duration"])
