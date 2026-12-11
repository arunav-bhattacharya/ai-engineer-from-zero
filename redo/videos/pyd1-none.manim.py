"""3Blue1Brown-style twin of "None, truthiness, and a Kotlin function translated" (pyd1-none), Manim CE with LaTeX.
Each scene waits for its narration lines by their start times in the timeline, and is padded to its exact length.
Code from the lesson: fee or 25 turns a real zero into 25; Kotlin fee ?: 25 defaults only on null; None, 0 and every empty
thing count as false; a or b gives a if a counts as true, else b; the fix: 25 if fee is None else fee; status_line
translated from Kotlin statusLine with a conditional expression and early returns.
render: TIMELINE=.../pyd1-none.timeline.json manim -r 2560,1440 --fps 30 pyd1-none.manim.py NoneTruthy"""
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




class NoneTruthy(Scene):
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
        b = T("a bill with no late fee: fee = 0", 28, INK).shift(UP * 1.8)
        self.go(s, 0, FadeIn(b), rt=0.5)
        c = code(["fee or 25"], 34, GOLD).shift(UP * 0.6)
        self.go(s, 1, FadeIn(c), rt=0.4)
        p = T("the customer pays 25", 30, RED).shift(DOWN * 0.6)
        self.go(s, 2, FadeIn(p), rt=0.4)
        q = T("Where did the 25 come from?", 32, VIOLET).to_edge(DOWN, buff=0.7)
        self.go(s, 3, Write(q), rt=0.7)
        self.close(s)

        # 2 · With Kotlin eyes
        s = "familiar"; self.title(2, "With Kotlin eyes")
        k = code(["fee ?: 25"], 32, VIOLET).shift(LEFT * 3.4 + UP * 1.4)
        kl = T("Kotlin: the default only when fee is null", 24, VIOLET).next_to(k, DOWN, buff=0.3)
        self.go(s, 0, FadeIn(k), FadeIn(kl), rt=0.6)
        p = code(["fee or 25"], 32, BLUE).shift(RIGHT * 3.4 + UP * 1.4)
        pl = T("Python: read the same way", 24, BLUE).next_to(p, DOWN, buff=0.3)
        self.go(s, 1, FadeIn(p), FadeIn(pl), rt=0.6)
        z = MathTex(r"\text{a real zero fee} \;\to\; 25", font_size=40, color=RED).shift(DOWN * 1.2)
        self.go(s, 2, Write(z), rt=0.7)
        self.close(s)

        # 3 · Make a guess
        s = "falsy"; self.title(3, "Make a guess")
        h = T("In a condition, every value counts as true or false", 28, INK).shift(UP * 2.4)
        self.go(s, 0, FadeIn(h), rt=0.5)
        g = T("An empty list: true or false?", 30, VIOLET).shift(UP * 1.4)
        self.go(s, 1, Write(g), rt=0.7)
        ts = ["25", '"x"', "[1]"]
        fl = VGroup(*[code([v + "  → False"], 30, RED) for v in ["None", "0", '""', "[]"]]).arrange(DOWN, buff=0.15, aligned_edge=LEFT).shift(LEFT * 3.0 + DOWN * 0.4)
        tl = VGroup(*[code([v + "  → True"], 30, GREEN) for v in ts]).arrange(DOWN, buff=0.15, aligned_edge=LEFT).shift(RIGHT * 3.0 + DOWN * 0.2)
        self.go(s, 2, FadeOut(g), LaggedStart(*[FadeIn(x) for x in fl], lag_ratio=0.3), FadeIn(tl), rt=1.0)
        o = code(["a or b → a if a counts as true, else b"], 26, GOLD).to_edge(DOWN, buff=0.6)
        self.go(s, 3, FadeIn(o), rt=0.5)
        self.close(s)

        # 4 · Map it
        s = "form"; self.title(4, "Map it")
        def form(txt, c):
            box = Rectangle(width=3.6, height=1.4, color=INK, fill_opacity=0.04)
            ln = Line(LEFT * 1.2, RIGHT * 1.4, color=DIM).shift(DOWN * 0.2)
            lb = T("fee:", 22, DIM).next_to(ln, LEFT, buff=0.15)
            val = T(txt, 30, c).next_to(ln, UP, buff=0.05) if txt else VGroup()
            return VGroup(box, ln, lb, val)
        f1 = form("", INK).shift(LEFT * 3.4 + UP * 1.2); f2 = form("0", INK).shift(RIGHT * 3.4 + UP * 1.2)
        self.go(s, 0, FadeIn(f1), FadeIn(f2), rt=0.5)
        l1 = T("nobody filled it in", 22, INK).next_to(f1, DOWN, buff=0.2)
        l2 = T("no fee, on purpose", 22, INK).next_to(f2, DOWN, buff=0.2)
        self.go(s, 1, FadeIn(l1), rt=0.4)
        self.mid(s, 1, 0.55, FadeIn(l2), rt=0.4)
        m1 = T("a blank line = None", 24, BLUE).next_to(l1, DOWN, buff=0.2)
        m2 = T("a written 0 = a real zero", 24, BLUE).next_to(l2, DOWN, buff=0.2)
        self.go(s, 2, FadeIn(m1), FadeIn(m2), rt=0.5)
        q = T("fee or 25: does the line hold something?", 26, GOLD).shift(DOWN * 1.6)
        self.go(s, 3, FadeIn(q), rt=0.4)
        a = T("a blank and a zero both say no → 25", 26, RED).shift(DOWN * 2.5)
        self.go(s, 4, FadeIn(a), rt=0.4)
        self.close(s)

        # 5 · Name it
        s = "fix"; self.title(5, "Name it")
        h = T("Is the line blank?", 30, GOLD).shift(UP * 2.3)
        self.go(s, 0, Write(h), rt=0.6)
        c1 = code(["fee is None"], 32, BLUE).shift(UP * 1.2)
        self.go(s, 1, FadeIn(c1), rt=0.4)
        c2 = code(["25 if fee is None else fee"], 32, GREEN).shift(UP * 0.1)
        self.go(s, 2, FadeIn(c2), rt=0.5)
        r = T("a blank → 25 · a written 0 stays 0", 26, INK).shift(DOWN * 1.0)
        self.go(s, 3, FadeIn(r), rt=0.4)
        i = T("is: the same object · only one None", 26, VIOLET).shift(DOWN * 2.0)
        self.go(s, 4, FadeIn(i), rt=0.4)
        self.close(s)

        # 6 · Translate it
        s = "translate"; self.title(6, "Translate it")
        k = pycode(["fun statusLine(id: String, amount: Double?,", "    paid: Boolean = false)"], 22, VIOLET).shift(UP * 2.0 + LEFT * 2.0)
        self.go(s, 0, FadeIn(k), rt=0.5)
        k2 = code(['amount?.let { ... } ?: "unknown"', "when { paid -> ... amount == null -> ... }"], 22, VIOLET).next_to(k, DOWN, buff=0.2).align_to(k, LEFT)
        self.go(s, 1, FadeIn(k2), rt=0.5)
        p = pycode(["def status_line(bill_id, amount, paid=False):", '    shown = f"{amount:.2f}" if amount is not None else "unknown"', "    if paid:", '        return f"{bill_id}: paid"', "    if amount is None:", "        ...", '    return f"{bill_id}: amount {shown}"'], 22, BLUE).shift(DOWN * 0.8 + LEFT * 0.4)
        tg = T("types go · the default stays · snake_case", 24, GOLD).to_edge(DOWN, buff=0.35)
        self.go(s, 2, FadeIn(p[0]), FadeIn(tg), rt=0.5)
        self.go(s, 3, FadeIn(p[1]), rt=0.5)
        self.go(s, 4, FadeIn(p[2:]), rt=0.6)
        self.close(s)

        # 7 · Where it breaks
        s = "limits"; self.title(7, "Where it breaks")
        h = T("Where does truthiness help, and where does it hurt?", 28, GOLD).shift(UP * 2.4)
        self.go(s, 0, Write(h), rt=0.8)
        a = code(["if bills:"], 28, GREEN).shift(LEFT * 3.6 + UP * 1.0)
        al = T("does the list hold anything?", 24, GREEN).next_to(a, RIGHT, buff=0.4)
        self.go(s, 1, FadeIn(a), FadeIn(al), rt=0.5)
        b = code(["if balance:"], 28, RED).shift(DOWN * 0.2).align_to(a, LEFT)
        bl = T("a zero balance, skipped", 24, RED).next_to(b, RIGHT, buff=0.4).align_to(al, LEFT)
        self.go(s, 2, FadeIn(b), FadeIn(bl), rt=0.5)
        n = T("a caller can pass None: test the None case first", 28, VIOLET).shift(DOWN * 1.8)
        self.go(s, 3, FadeIn(n), rt=0.5)
        self.close(s)

        # 8 · The moral
        s = "moral"; self.title(8, "The moral")
        q = T("Where did the 25 come from?", 30, GOLD).shift(UP * 2.3)
        self.go(s, 0, FadeIn(q), rt=0.5)
        a = T("zero counts as false, so or picked the right side", 28, RED).shift(UP * 1.0)
        self.go(s, 1, FadeIn(a), rt=0.5)
        b = T("When zero is a real value, check is None", 32, GREEN).shift(DOWN * 0.2)
        self.go(s, 2, Write(b), rt=0.8)
        n = T("Next: loops over many bills, and the REPL", 26, DIM).to_edge(DOWN, buff=0.7)
        self.go(s, 3, FadeIn(n), rt=0.4)
        self.close(s)
