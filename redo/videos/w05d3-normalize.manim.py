"""3Blue1Brown-style twin of "Normalize, and normalize again after a cut" (w05d3-normalize), Manim CE with LaTeX.
Each scene waits for its narration lines by their start times in the timeline, and is padded to its exact length.
render: TIMELINE=.../w05d3-normalize.timeline.json manim -r 2560,1440 --fps 30 w05d3-normalize.manim.py NormalizeAgain"""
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


class NormalizeAgain(Scene):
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

    def plane(self, shift, unit=1.5):  # axes with equal scale and a unit circle
        ax = Axes(x_range=[-0.3, 2.0], y_range=[-0.3, 2.0], x_length=2.3 * unit, y_length=2.3 * unit, tips=False,
                  axis_config={"color": DIM, "stroke_width": 2}).shift(shift)
        circ = Circle(radius=unit, color=DIM, stroke_width=2).move_to(ax.c2p(0, 0))
        return ax, circ

    def vec(self, ax, x, y, color):
        return Arrow(ax.c2p(0, 0), ax.c2p(x, y), buff=0, color=color, stroke_width=5, max_tip_length_to_length_ratio=0.12)

    def construct(self):
        M = lambda s, size=34, color=INK: MathTex(s, font_size=size, color=color)

        # 1 · The cut
        s = "ask"; self.title(1, "The cut")
        full = VGroup(*[Rectangle(width=0.16, height=0.5, stroke_width=0, fill_color=BLUE, fill_opacity=0.35 + 0.55 * ((i * 37) % 11) / 11) for i in range(48)]).arrange(RIGHT, buff=0.03).shift(UP * 1.4)
        fl = T("a help center vector: length 1", 26, BLUE).next_to(full, UP, buff=0.25)
        self.go(s, 0, FadeIn(full), FadeIn(fl), rt=0.6, tail=1.0)
        keep = SurroundingRectangle(full[:16], color=GOLD, buff=0.08)
        kl = T("keep the first 256 numbers", 26, GOLD).next_to(keep, DOWN, buff=0.25)
        self.play(Create(keep), FadeIn(kl), full[16:].animate.set_opacity(0.1), run_time=1.0)
        q = T("And the length of the cut vector?", 34, VIOLET).shift(DOWN * 1.6)
        self.go(s, 1, Write(q))
        self.close(s)

        # 2 · The length of a vector
        s = "length"; self.title(2, "The length of a vector")
        ax, circ = self.plane(LEFT * 3.6 + DOWN * 0.6)
        v = self.vec(ax, 1.2, 1.6, GOLD)
        vl = M(r"v = (1.2,\ 1.6)", 30, GOLD).next_to(ax.c2p(1.2, 1.6), RIGHT, buff=0.15)
        f0 = M(r"\lVert v \rVert = \sqrt{x^2 + y^2}", 40).shift(RIGHT * 2.8 + UP * 2.0)
        self.go(s, 0, FadeIn(ax), Create(circ), GrowArrow(v), FadeIn(vl), Write(f0), rt=1.0)
        f1 = M(r"1.44 + 2.56 = 4", 36).next_to(f0, DOWN, buff=0.45)
        f2 = M(r"\sqrt{4} = 2", 36, GOLD).next_to(f1, DOWN, buff=0.3)
        self.go(s, 1, FadeIn(f1), FadeIn(f2))
        f3 = M(r"(1.2,\ 1.6)\, /\, 2 = (0.6,\ 0.8)", 36, GREEN).next_to(f2, DOWN, buff=0.5)
        u = self.vec(ax, 0.6, 0.8, GREEN)
        self.go(s, 2, FadeIn(f3), Transform(v, u), vl.animate.set_opacity(0.3), rt=1.0)
        f4 = T("same direction, length exactly 1", 28, GREEN).next_to(f3, DOWN, buff=0.45)
        self.go(s, 3, FadeIn(f4), Indicate(circ, color=GREEN))
        self.close(s)

        # 3 · Why bother
        s = "why"; self.title(3, "Why bother")
        d = M(r"a \cdot b = a_1 b_1 + a_2 b_2 + \dots", 40).shift(UP * 2.0)
        self.go(s, 0, Write(d))
        c = M(r"\cos\theta = \frac{a \cdot b}{\lVert a \rVert \, \lVert b \rVert}", 44).shift(UP * 0.4)
        one = M(r"\lVert a \rVert = \lVert b \rVert = 1", 32, GOLD).next_to(c, RIGHT, buff=0.8)
        self.go(s, 1, Write(c), FadeIn(one), rt=1.0)
        eq = T("dot product = cosine similarity, and it costs less", 32, GREEN).shift(DOWN * 1.2)
        self.go(s, 2, FadeIn(eq))
        src = VGroup(node("Ollama embed endpoint: length 1", BLUE, size=24, h=0.7), node("OpenAI vectors: normalized", BLUE, size=24, h=0.7)).arrange(RIGHT, buff=0.6).shift(DOWN * 2.5)
        self.go(s, 3, FadeIn(src))
        self.close(s)

        # 4 · Recipes
        s = "recipe"; self.title(4, "Recipes")
        r1 = card(["<b>Soup, 1 serving</b>", "2 carrots", "1 onion", "300 ml stock"], GOLD, 26).shift(LEFT * 4.2 + UP * 0.9)
        r2 = card(["<b>Stew, 1 serving</b>", "3 carrots", "1 potato", "200 ml stock"], GOLD, 26).shift(LEFT * 0.6 + UP * 0.9)
        cmp = T("same serving size: compare the lists", 24, GOLD).next_to(VGroup(r1, r2), DOWN, buff=0.3)
        self.go(s, 0, FadeIn(r1), FadeIn(r2), FadeIn(cmp))
        x = Line(r2[1][2].get_left() + LEFT * 0.1, r2[1][2].get_right() + RIGHT * 0.1, color=RED, stroke_width=4)
        up = T("less than 1 serving: scale the list back up", 24, RED).next_to(cmp, DOWN, buff=0.2)
        self.go(s, 1, Create(x), FadeIn(up))
        mp = VGroup(T("recipe = the vector", 26, VIOLET), T("one serving = length 1", 26, VIOLET)).arrange(DOWN, aligned_edge=LEFT, buff=0.18).shift(RIGHT * 4.0 + UP * 1.4)
        self.go(s, 2, FadeIn(mp))
        mp2 = VGroup(T("cross out = the cut", 26, VIOLET), T("scale back up = normalize again", 26, VIOLET)).arrange(DOWN, aligned_edge=LEFT, buff=0.18).next_to(mp, DOWN, buff=0.35).align_to(mp, LEFT)
        self.go(s, 3, FadeIn(mp2))
        br = T("It breaks: a serving adds the amounts; a length adds the squares, then takes a square root.", 26, RED).to_edge(DOWN, buff=0.45)
        self.go(s, 4, FadeIn(br))
        self.close(s)

        # 5 · The cut, in numbers
        s = "cut"; self.title(5, "The cut, in numbers")
        w = M(r"w = (0.48,\ 0.36,\ 0.8)", 38).shift(RIGHT * 2.6 + UP * 2.2)
        self.go(s, 0, Write(w))
        sq = M(r"0.2304 + 0.1296 + 0.64 = 1", 32).next_to(w, DOWN, buff=0.35)
        kp = M(r"\text{keep } (0.48,\ 0.36)", 32, GOLD).next_to(sq, DOWN, buff=0.3)
        self.go(s, 1, FadeIn(sq), FadeIn(kp))
        ax, circ = self.plane(LEFT * 3.6 + DOWN * 0.6)
        cv = self.vec(ax, 0.48, 0.36, RED)
        ln = M(r"0.2304 + 0.1296 = 0.36,\ \ \sqrt{0.36} = 0.6", 32, RED).next_to(kp, DOWN, buff=0.35)
        self.go(s, 2, FadeIn(ax), Create(circ), GrowArrow(cv), FadeIn(ln), rt=1.0)
        dr = T("not a unit vector: the scores drift", 28, RED).next_to(ln, DOWN, buff=0.35)
        self.go(s, 3, FadeIn(dr))
        fx = M(r"(0.48,\ 0.36)\, /\, 0.6 = (0.8,\ 0.6)", 34, GREEN).next_to(dr, DOWN, buff=0.4)
        nv = self.vec(ax, 0.8, 0.6, GREEN)
        self.go(s, 4, FadeIn(fx), Transform(cv, nv), rt=1.0)
        self.close(s)

        # 6 · The full recipe
        s = "recipe2"; self.title(6, "The full recipe")
        nm = T("Nomic: how to shorten a vector", 30, BLUE).shift(UP * 2.4)
        bx, ar = chain(["layer norm", "cut", "normalize"], [VIOLET, GOLD, GREEN], w=2.6)
        bx.shift(UP * 1.0); ar = VGroup(*[arrow(bx[i], bx[i + 1]) for i in range(2)])
        self.go(s, 0, FadeIn(nm), FadeIn(bx), FadeIn(ar))
        lnl = T("average 0, spread 1", 24, VIOLET).next_to(bx[0], DOWN, buff=0.25)
        self.go(s, 1, FadeIn(lnl))
        og = T("Ollama, EmbeddingGemma 2 page: normalize cut vectors again", 26, BLUE).shift(DOWN * 0.8)
        self.go(s, 2, FadeIn(og))
        code = card(["<tt>v / np.linalg.norm(v)</tt>", "<tt>M / np.linalg.norm(M, axis=1, keepdims=True)</tt>"], DIM, 26).shift(DOWN * 2.3)
        self.go(s, 3, FadeIn(code))
        self.close(s)

        # 7 · Normalize anyway
        s = "guard"; self.title(7, "Normalize anyway")
        ing = node("at ingest", BLUE, w=2.6); qq = node("for each question", BLUE, w=2.6)
        VGroup(ing, qq).arrange(DOWN, buff=0.4).shift(LEFT * 4.2 + UP * 1.3)
        nz = node("normalize", GREEN, w=2.6).shift(LEFT * 0.4 + UP * 1.3)
        a1 = arrow(ing, nz); a2 = arrow(qq, nz)
        ch = T("costs almost nothing", 24, GREEN).next_to(nz, DOWN, buff=0.25)
        self.go(s, 0, FadeIn(ing), FadeIn(qq), FadeIn(nz), Create(a1), Create(a2), FadeIn(ch))
        pr = T("protects you: a new model, a shorter vector", 26, GOLD).next_to(VGroup(ing, qq, nz), DOWN, buff=0.7).align_to(ing, LEFT)
        self.go(s, 1, FadeIn(pr))
        ax, circ = self.plane(RIGHT * 4.0 + UP * 0.6, unit=1.2)
        p1 = self.vec(ax, 1.5, 0.6, BLUE); p2 = self.vec(ax, 0.5, 1.4, VIOLET)
        ang = Angle(p1, p2, radius=0.6, color=GOLD)
        self.go(s, 2, FadeIn(ax), Create(circ), GrowArrow(p1), GrowArrow(p2), Create(ang), rt=0.8, tail=1.2)
        q1 = self.vec(ax, 0.928, 0.371, BLUE); q2 = self.vec(ax, 0.336, 0.942, VIOLET)
        same = T("same angle: only the scores become comparable", 26, GREEN).to_edge(DOWN, buff=0.5)
        self.play(Transform(p1, q1), Transform(p2, q2), FadeIn(same), run_time=1.2)
        self.close(s)

        # 8 · The moral
        s = "moral"; self.title(8, "The moral")
        a = T("a cut vector: length below 1, so normalize again", 30, GOLD).shift(UP * 1.6)
        self.go(s, 0, FadeIn(a))
        b = T("Divide by the length. After any cut, divide again.", 38, GREEN)
        self.go(s, 1, Write(b))
        nx = T("Next: Vector databases", 26, DIM).to_edge(DOWN, buff=0.6)
        self.go(s, 2, FadeIn(nx))
        self.close(s)
        self.until(TL["duration"])
