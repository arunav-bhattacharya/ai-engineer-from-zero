"""3Blue1Brown-style twin of "Type hints, str | None, and three kinds of record" (pyd3-hints), Manim CE with LaTeX.
Each scene waits for its narration lines by their start times in the timeline, and is padded to its exact length.
Code from the lesson: def add_fee(amount: float, fee: float = 1.5) -> float; add_fee("100", "1.5") returns "1001.5"
because Python ignores hints at run time; mypy reports 2 [arg-type] errors before a run; str | None and a None check;
of a TypedDict, a dataclass and a Pydantic model, only Pydantic refuses "amount": "oops".
render: TIMELINE=.../pyd3-hints.timeline.json manim -r 2560,1440 --fps 30 pyd3-hints.manim.py HintsRecords"""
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




class HintsRecords(Scene):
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
        p = node("a partner", VIOLET, w=2.6).shift(LEFT * 4.6 + UP * 1.6)
        j = node("payments.json", GOLD, w=3.0).shift(LEFT * 0.6 + UP * 1.6)
        c = node("your code: a fee on each", BLUE, w=4.0).shift(RIGHT * 4.0 + UP * 1.6)
        self.go(s, 0, FadeIn(p), FadeIn(j), FadeIn(c), Create(arrow(p.get_right(), j.get_left())), Create(arrow(j.get_right(), c.get_left())), rt=0.8)
        t = T("the tests: passed", 26, GREEN).shift(UP * 0.2)
        self.go(s, 1, FadeIn(t), rt=0.4)
        r = T("the report: 1001.5 for 100", 32, RED).shift(DOWN * 0.9)
        self.go(s, 2, FadeIn(r), rt=0.5)
        q = T("Where did the extra 900 come from?", 30, GOLD).to_edge(DOWN, buff=0.7)
        self.go(s, 3, Write(q), rt=0.7)
        self.close(s)

        # 2 · With Kotlin eyes
        s = "familiar"; self.title(2, "With Kotlin eyes")
        k = code(["fun addFee(amount: Double, fee: Double = 1.5): Double"], 24, VIOLET).shift(UP * 1.6)
        kl = T("Kotlin: the compiler refuses a call that breaks it", 24, VIOLET).next_to(k, DOWN, buff=0.25)
        self.go(s, 0, FadeIn(k), FadeIn(kl), rt=0.6)
        p = code(["def add_fee(amount: float, fee: float = 1.5) -> float:"], 24, BLUE).shift(DOWN * 0.4)
        pl = T("a float in, a float out · trusted", 24, BLUE).next_to(p, DOWN, buff=0.25)
        self.go(s, 1, FadeIn(p), FadeIn(pl), rt=0.6)
        self.close(s)

        # 3 · Make a guess
        s = "ignore"; self.title(3, "Make a guess")
        c = code(['add_fee("100", "1.5")'], 32).shift(UP * 1.8)
        self.go(s, 0, FadeIn(c), rt=0.5)
        g = T("Does Python stop the call?", 30, VIOLET).shift(UP * 0.6)
        self.go(s, 1, Write(g), rt=0.6)
        n = T("No: hints are ignored at run time", 30, RED).shift(DOWN * 0.5)
        self.go(s, 2, FadeOut(g), FadeIn(n), rt=0.5)
        r = code(['"100" + "1.5" → "1001.5"'], 32, GOLD).shift(DOWN * 1.7)
        self.go(s, 3, FadeIn(r), rt=0.5)
        self.close(s)

        # 4 · Map it
        s = "labels"; self.title(4, "Map it")
        bx = VGroup(*[VGroup(Square(1.0, color=GOLD, fill_opacity=0.2), Rectangle(width=0.7, height=0.25, color=INK if i != 3 else RED, fill_opacity=0.6).shift(UP * 0.25)) for i in range(5)]).arrange(RIGHT, buff=0.3).shift(UP * 1.2)
        bl = T("boxes with labels", 22, GOLD).next_to(bx, UP, buff=0.2)
        self.go(s, 0, FadeIn(bx), FadeIn(bl), rt=0.6)
        dr = Line(UP * 0.4, DOWN * 0.8, color=DIM, stroke_width=8).next_to(bx, RIGHT, buff=0.4)
        dl = T("the door: no guard", 20, DIM).next_to(dr, DOWN, buff=0.15)
        self.go(s, 1, Create(dr), FadeIn(dl), rt=0.5)
        mp = rows([("the labels = type hints", INK), ("the careful worker = mypy", INK), ("the open door = run time", INK)], 26, 0.25).shift(DOWN * 1.2)
        self.go(s, 2, FadeIn(mp[0]), rt=0.4)
        self.go(s, 3, FadeIn(mp[1]), rt=0.4)
        self.go(s, 4, FadeIn(mp[2]), rt=0.4)
        self.close(s)

        # 5 · Name it
        s = "name"; self.title(5, "Name it")
        h = T("These parts have names", 30, GOLD).shift(UP * 2.4)
        self.go(s, 0, FadeIn(h), rt=0.4)
        a = code(["amount: float"], 28, BLUE).shift(LEFT * 3.4 + UP * 1.2)
        al = T("a type hint", 22, BLUE).next_to(a, DOWN, buff=0.2)
        self.go(s, 1, FadeIn(a), FadeIn(al), rt=0.5)
        m = code(["$ mypy fees.py", "error: ... [arg-type]", "error: ... [arg-type]", "Found 2 errors"], 22, RED).shift(RIGHT * 3.2 + UP * 0.9)
        ml = T("mypy: a type checker, before a run", 22, RED).next_to(m, DOWN, buff=0.2)
        self.go(s, 2, FadeIn(m), FadeIn(ml), rt=0.6)
        u = pycode(["def pay(biller: str | None):", "    if biller is None:", "        return ...", "    biller.upper()  # safe"], 24, GREEN).shift(LEFT * 1.0 + DOWN * 1.6)
        ul = T("a union: the ? of Kotlin, in Python", 22, GREEN).next_to(u, RIGHT, buff=0.5)
        self.go(s, 3, FadeIn(u), FadeIn(ul), rt=0.6)
        self.close(s)

        # 6 · Make a guess
        s = "records"; self.title(6, "Make a guess")
        r = code(['{"amount": "oops"}'], 30, RED).shift(UP * 2.0)
        self.go(s, 0, FadeIn(r), rt=0.5)
        k = VGroup(node("TypedDict", DIM, w=2.8), node("dataclass", DIM, w=2.8), node("Pydantic model", GREEN, w=3.2)).arrange(RIGHT, buff=0.6).shift(UP * 0.4)
        self.go(s, 1, LaggedStart(*[FadeIn(x) for x in k], lag_ratio=0.4), rt=1.0)
        g = T("How many of them complain?", 30, VIOLET).shift(DOWN * 1.0)
        self.go(s, 2, Write(g), rt=0.6)
        t1 = T("takes it", 22, DIM).next_to(k[0], DOWN, buff=0.2); t2 = T("takes it", 22, DIM).next_to(k[1], DOWN, buff=0.2)
        t3 = T("refuses it", 22, GREEN).next_to(k[2], DOWN, buff=0.2)
        o = T("One: only Pydantic", 30, GREEN).shift(DOWN * 1.9)
        self.go(s, 3, FadeOut(g), FadeIn(t1), FadeIn(t2), FadeIn(t3), FadeIn(o), rt=0.6)
        self.close(s)

        # 7 · Where it breaks
        s = "limits"; self.title(7, "Where it breaks")
        h = T("Where does the picture break?", 30, GOLD).shift(UP * 2.4)
        self.go(s, 0, Write(h), rt=0.6)
        a = T("mypy reads only your own code", 26, INK).shift(LEFT * 3.2 + UP * 1.0)
        b = T("JSON at run time: unseen by mypy", 26, RED).shift(RIGHT * 3.2 + UP * 1.0)
        self.go(s, 1, FadeIn(a), rt=0.4)
        self.mid(s, 1, 0.5, FadeIn(b), rt=0.4)
        c = T("a TypedDict and a dataclass let it in, with no check", 26, RED).shift(DOWN * 0.3)
        self.go(s, 2, FadeIn(c), rt=0.4)
        d = T("Check outside data at the boundary", 30, GREEN).shift(DOWN * 1.6)
        self.go(s, 3, FadeIn(d), rt=0.5)
        self.close(s)

        # 8 · The moral
        s = "moral"; self.title(8, "The moral")
        q = T("Where did the extra 900 come from?", 30, GOLD).shift(UP * 2.3)
        self.go(s, 0, FadeIn(q), rt=0.5)
        r = rows([("two strings, joined by plus: Python ignored the hints", RED), ("a type checker catches it in your code", BLUE), ("at the door: a Pydantic model", GREEN)], 28, 0.35).shift(UP * 0.4)
        for i in range(3):
            self.go(s, i + 1, FadeIn(r[i]), rt=0.4)
        n = T("Next: the model, and its errors", 26, DIM).to_edge(DOWN, buff=0.7)
        self.go(s, 4, FadeIn(n), rt=0.4)
        self.close(s)
