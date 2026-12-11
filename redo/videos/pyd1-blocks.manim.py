"""3Blue1Brown-style twin of "Blocks, names and keyword arguments" (pyd1-blocks), Manim CE with LaTeX.
Each scene waits for its narration lines by their start times in the timeline, and is padded to its exact length.
Code from the lesson: late_fee(balance, days_late, rate=0.015, cap=25.0); the call late_fee(400.0, 3, 25.0) binds 25.0 to
rate and the fee jumps to the cap; a bare * makes rate and cap keyword-only, and the same call raises TypeError;
"1" + 1 raises TypeError: can only concatenate str.
render: TIMELINE=.../pyd1-blocks.timeline.json manim -r 2560,1440 --fps 30 pyd1-blocks.manim.py BlocksNames"""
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



def pycode(lines, size=24, color=INK):  # code lines that keep their indent
    g = VGroup(*[T("<tt>" + l.lstrip() + "</tt>", size, color) for l in lines]).arrange(DOWN, buff=0.14, aligned_edge=LEFT)
    cw = T("<tt>mmmmmmmmmm</tt>", size).width / 10
    for l, m in zip(lines, g):
        m.shift(RIGHT * cw * (len(l) - len(l.lstrip())))
    return g

def bars(vals, colors, labels, unit=1.0, w=1.1, buff=0.9, size=26):  # bars standing on one base line
    bs = VGroup(*[Rectangle(width=w, height=max(0.02, v * unit), stroke_width=0, fill_color=c, fill_opacity=0.85) for v, c in zip(vals, colors)])
    bs.arrange(RIGHT, buff=buff, aligned_edge=DOWN)
    ls = VGroup(*[T(l, size, c).next_to(b, DOWN, buff=0.2) for l, c, b in zip(labels, colors, bs)])
    return bs, ls


def person(color, r=0.28):
    h = Circle(radius=r, color=color, fill_opacity=0.3, stroke_width=3)
    b = Arc(radius=r * 1.6, start_angle=PI * 0.1, angle=PI * 0.8, color=color, stroke_width=3).next_to(h, DOWN, buff=0.08)
    return VGroup(h, b)




class BlocksNames(Scene):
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
        y = node("You, the reviewer", BLUE, w=3.4).shift(LEFT * 4.0 + UP * 1.4)
        f = pycode(["def late_fee(balance, days_late, ...):", "    if days_late <= 0:", "        return 0.0", "    ..."], 24).shift(RIGHT * 2.2 + UP * 1.2)
        self.go(s, 0, FadeIn(y), FadeIn(f), rt=0.7)
        r = rows([("no braces", RED), ("no val", RED), ("no types", RED)], 26, 0.2).shift(LEFT * 4.0 + DOWN * 0.5)
        self.go(s, 1, LaggedStart(*[FadeIn(x) for x in r], lag_ratio=0.5), rt=1.2)
        t = T("the tests: passed", 26, GREEN).shift(RIGHT * 2.2 + DOWN * 0.6)
        self.go(s, 2, FadeIn(t), rt=0.4)
        q = T("Where does Python keep its rules?", 32, GOLD).to_edge(DOWN, buff=0.7)
        self.go(s, 3, Write(q), rt=0.8)
        self.close(s)

        # 2 · With Kotlin eyes
        s = "familiar"; self.title(2, "With Kotlin eyes")
        k = code(["val fee = balance * rate"], 26, VIOLET).shift(LEFT * 3.4 + UP * 1.4)
        kl = T("Kotlin: what you know", 24, VIOLET).next_to(k, UP, buff=0.25)
        kr = rows([("braces mark each block", INK), ("the compiler checks every type", INK)], 22, 0.15).next_to(k, DOWN, buff=0.35)
        self.go(s, 0, FadeIn(kl), FadeIn(k), rt=0.5)
        self.mid(s, 0, 0.5, FadeIn(kr), rt=0.5)
        p = code(["fee = balance * rate"], 26, BLUE).shift(RIGHT * 3.4 + UP * 1.4)
        pl = T("Python: the new file", 24, BLUE).next_to(p, UP, buff=0.25)
        lo = T("every line looks loose", 22, RED).next_to(p, DOWN, buff=0.35)
        self.go(s, 1, FadeIn(pl), FadeIn(p), FadeIn(lo), rt=0.6)
        q = T("Can any name hold anything, anywhere?", 30, GOLD).shift(DOWN * 1.8)
        self.go(s, 2, Write(q), rt=0.8)
        self.close(s)

        # 3 · The obvious guess
        s = "strict"; self.title(3, "The obvious guess")
        h = T("no declared types: anything goes?", 30, GOLD).shift(UP * 2.3)
        self.go(s, 0, Write(h), rt=0.7)
        c = code(['>>> "1" + 1'], 30, INK).shift(UP * 1.0 + LEFT * 2.0)
        self.go(s, 1, FadeIn(c), rt=0.5)
        e = code(["TypeError: can only concatenate str"], 26, RED).next_to(c, DOWN, buff=0.3).align_to(c, LEFT)
        r = T("raise = the Python word for throw", 26, INK).next_to(e, DOWN, buff=0.4).align_to(c, LEFT)
        self.go(s, 2, FadeIn(e), rt=0.4)
        self.mid(s, 2, 0.5, FadeIn(r), rt=0.4)
        a = T("Python: checks types when the line runs", 28, BLUE).shift(DOWN * 1.4)
        b = T("Kotlin: checks types when it compiles", 28, VIOLET).next_to(a, DOWN, buff=0.3)
        self.go(s, 3, FadeIn(a), rt=0.4)
        self.mid(s, 3, 0.5, FadeIn(b), rt=0.4)
        self.close(s)

        # 4 · Map it
        s = "car"; self.title(4, "Map it")
        k = node("Kotlin: your own car", VIOLET, w=3.8).shift(LEFT * 3.4 + UP * 1.6)
        p = node("Python: the rental abroad", BLUE, w=4.2).shift(RIGHT * 3.2 + UP * 1.6)
        self.go(s, 0, FadeIn(k), FadeIn(p), rt=0.5)
        same = T("the same pedals, wheel and road; a few controls in odd places", 24, INK).shift(UP * 0.5)
        self.go(s, 1, FadeIn(same), rt=0.5)
        mp = rows([("the wipers on the wrong stalk = a colon and an indent, not braces", INK), ("the word on the fuel cap = None, not null", INK), ("the light switch = and, not &&", INK)], 24, 0.25).shift(DOWN * 1.3)
        self.go(s, 3, FadeIn(mp[0]), rt=0.5)
        self.go(s, 4, FadeIn(mp[1]), rt=0.5)
        self.go(s, 5, FadeIn(mp[2]), rt=0.5)
        self.close(s)

        # 5 · Make a guess
        s = "guess"; self.title(5, "Make a guess")
        f = code(["def late_fee(balance, days_late, rate=0.015, cap=25.0):"], 24).shift(UP * 2.2)
        self.go(s, 0, FadeIn(f), rt=0.5)
        c = code(["late_fee(400.0, 3, 25.0)"], 28, GOLD).shift(UP * 1.1)
        g = T("Which setting gets the 25?", 28, VIOLET).shift(UP * 0.2)
        self.go(s, 1, FadeIn(c), rt=0.4)
        self.mid(s, 1, 0.6, Write(g), rt=0.6)
        a = T("rate = 25.0 · the caller meant cap", 26, RED).shift(DOWN * 0.6)
        b = T("the fee jumps to the cap: 25.0", 26, RED).next_to(a, DOWN, buff=0.2)
        self.go(s, 2, FadeOut(g), FadeIn(a), rt=0.4)
        self.mid(s, 2, 0.5, FadeIn(b), rt=0.4)
        f2 = code(["def late_fee(balance, days_late, *, rate=0.015, cap=25.0):"], 24, GREEN).move_to(f)
        self.go(s, 3, Transform(f, f2), rt=0.7)
        t = T("TypeError, before a wrong fee goes out", 28, GREEN).to_edge(DOWN, buff=0.6)
        self.go(s, 4, FadeIn(t), rt=0.4)
        self.close(s)

        # 6 · Name it
        s = "name"; self.title(6, "Name it")
        c = pycode(["if days_late <= 0:", "    return 0.0"], 28).shift(LEFT * 3.4 + UP * 1.3)
        br = Brace(c, LEFT, color=GOLD)
        bl = T("a block: the lines under a colon", 24, GOLD).next_to(c, DOWN, buff=0.3).align_to(c, LEFT)
        self.go(s, 1, FadeIn(c), Create(br), FadeIn(bl), rt=0.6)
        k = code(["late_fee(400.0, 3, rate=0.05)"], 26, BLUE).shift(RIGHT * 2.8 + UP * 1.3)
        kl = T("a keyword argument: rate=0.05", 24, BLUE).next_to(k, DOWN, buff=0.3)
        self.go(s, 2, FadeIn(k), FadeIn(kl), rt=0.6)
        o = T("keyword-only: any parameter after *", 30, GREEN).shift(DOWN * 1.4)
        self.go(s, 3, FadeIn(o), rt=0.5)
        self.close(s)

        # 7 · Where it breaks
        s = "limits"; self.title(7, "Where it breaks")
        h = T("Where does the picture break?", 30, GOLD).shift(UP * 2.4)
        self.go(s, 0, Write(h), rt=0.6)
        w = VGroup(Circle(radius=0.35, color=GOLD, fill_opacity=0.6), T("!", 30, BG)).shift(LEFT * 4.0 + UP * 0.9)
        wl = T("a rental car: a warning light", 24, INK).next_to(w, RIGHT, buff=0.3)
        self.go(s, 1, FadeIn(w), FadeIn(wl), rt=0.5)
        n = T("Python: no warning light for types; a bad type shows only when its line runs", 24, RED).shift(DOWN * 0.3)
        self.go(s, 2, FadeIn(n), rt=0.5)
        r = T("Run each new line once, in the REPL", 30, GREEN).shift(DOWN * 1.6)
        self.go(s, 3, FadeIn(r), rt=0.5)
        self.close(s)

        # 8 · The moral
        s = "moral"; self.title(8, "The moral")
        q = T("Where does Python keep its rules?", 30, GOLD).shift(UP * 2.3)
        self.go(s, 0, FadeIn(q), rt=0.5)
        r = rows([("1 · in the indent: each block", BLUE), ("2 · in the values: their types", GREEN), ("3 · in the names, after a bare *", VIOLET)], 30, 0.35).shift(UP * 0.4)
        for i in range(3):
            self.go(s, i + 1, FadeIn(r[i]), rt=0.4)
        n = T("Next: f-strings, and a zero that counts as false", 26, DIM).to_edge(DOWN, buff=0.7)
        self.go(s, 4, FadeIn(n), rt=0.4)
        self.close(s)
