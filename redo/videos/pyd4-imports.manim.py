"""3Blue1Brown-style twin of "Modules, imports and the __main__ guard" (pyd4-imports), Manim CE with LaTeX.
Each scene waits for its narration lines by their start times in the timeline, and is padded to its exact length.
Code from the lesson: test_billing_fees.py does from pya.billing.fees import late_fee; the first import runs the whole of
fees.py, top to bottom, once; sys.path starts with the folder of the script, then .venv; a json.py notes file hides the
real module; __name__ is "pya.billing.fees" through an import and "__main__" on a direct run; keep top-level code small
and run with uv run.
render: TIMELINE=.../pyd4-imports.timeline.json manim -r 2560,1440 --fps 30 pyd4-imports.manim.py ImportsMain"""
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
           ("≈", r"$\approx$"), ("…", r"\dots{}"), ("    ", r"\quad "), ("≤", r"$\leq$"), ("≥", r"$\geq$"), ("ˋ", r"\textasciigrave{}")]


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
    g = VGroup(*[T("<tt>" + (l.lstrip() or "x") + "</tt>", size, color).set_opacity(1 if l.strip() else 0) for l in lines]).arrange(DOWN, buff=0.14, aligned_edge=LEFT)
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




class ImportsMain(Scene):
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
        t = node("test_billing_fees.py", BLUE, w=4.2).shift(LEFT * 3.6 + UP * 1.6)
        c = code(["from pya.billing.fees import late_fee"], 24, BLUE).next_to(t, DOWN, buff=0.25)
        f = node("fees.py: imported only", GOLD, w=4.0).shift(RIGHT * 3.6 + UP * 1.6)
        self.go(s, 0, FadeIn(t), FadeIn(c), FadeIn(f), Create(arrow(t.get_right(), f.get_left())), rt=0.7)
        q1 = code(["quick check: 6.0"], 26, INK).shift(RIGHT * 3.6 + UP * 0.1)
        q2 = T("a network call: waiting...", 26, RED).shift(RIGHT * 3.6 + DOWN * 0.7)
        self.go(s, 1, FadeIn(q1), rt=0.4)
        self.mid(s, 1, 0.5, FadeIn(q2), rt=0.4)
        q = T("You called nothing. Who started that code?", 30, GOLD).to_edge(DOWN, buff=0.7)
        self.go(s, 2, Write(q), rt=0.7)
        self.close(s)

        # 2 · With Kotlin eyes
        s = "familiar"; self.title(2, "With Kotlin eyes")
        k = code(["import billing.lateFee"], 28, VIOLET).shift(LEFT * 3.2 + UP * 1.4)
        kl = T("the compiler: names only → nothing runs", 22, VIOLET).next_to(k, DOWN, buff=0.25)
        self.go(s, 0, FadeIn(k), FadeIn(kl), rt=0.6)
        p = code(["from pya.billing.fees import late_fee"], 24, BLUE).shift(RIGHT * 2.8 + UP * 1.4)
        pl = T("→ the same, you expect", 22, BLUE).next_to(p, DOWN, buff=0.25)
        self.go(s, 1, FadeIn(p), FadeIn(pl), rt=0.6)
        h = T("a test hangs, on a line that you never called", 28, RED).shift(DOWN * 1.2)
        self.go(s, 2, FadeIn(h), rt=0.5)
        self.close(s)

        # 3 · Make a guess
        s = "runs"; self.title(3, "Make a guess")
        f = pycode(["RATE = 0.015", "", "def late_fee(balance, days_late, *, rate=RATE, cap=25.0):", "    ...", "", 'print("quick check:", late_fee(400.0, 3))'], 24).shift(LEFT * 1.0 + UP * 0.9)
        self.go(s, 0, FadeIn(f), rt=0.6)
        g = T("What runs, the first time?", 30, VIOLET).shift(DOWN * 1.2)
        self.go(s, 1, Write(g), rt=0.6)
        bar = Rectangle(width=0.18, height=f.height + 0.2, stroke_width=0, fill_color=GOLD, fill_opacity=0.8).next_to(f, LEFT, buff=0.3).align_to(f, UP)
        a = T("The whole file, top to bottom; each def is a statement that runs", 26, GOLD).shift(DOWN * 1.2)
        self.go(s, 2, FadeOut(g), GrowFromEdge(bar, UP), FadeIn(a), rt=0.8)
        o = T("a second import: the loaded module, no new run", 24, GREEN).to_edge(DOWN, buff=0.5)
        self.go(s, 3, FadeIn(o), rt=0.4)
        self.close(s)

        # 4 · Map it
        s = "courier"; self.title(4, "Map it")
        cr = VGroup(person(GOLD, 0.26), T("the courier, with a parcel", 20, GOLD)).arrange(DOWN, buff=0.12).shift(LEFT * 5.0 + UP * 1.2)
        self.go(s, 0, FadeIn(cr), rt=0.5)
        d1 = node("1: the folder of the script", BLUE, w=4.4, size=22).shift(RIGHT * 0.6 + UP * 1.6)
        d2 = node("2: .venv, the libraries", BLUE, w=4.4, size=22).shift(RIGHT * 0.6 + UP * 0.4)
        self.go(s, 1, FadeIn(d1), FadeIn(d2), Create(arrow(cr.get_right(), d1.get_left())), rt=0.6)
        sp = T("the list of addresses = sys.path, in order", 24, INK).shift(DOWN * 0.8)
        self.go(s, 2, FadeIn(sp), rt=0.4)
        self.go(s, 3, Indicate(d1, color=GOLD), rt=0.6)
        nb = code(["import json → your notes file json.py"], 24, RED).shift(DOWN * 1.9)
        self.go(s, 4, FadeIn(nb), rt=0.5)
        self.close(s)

        # 5 · Name it
        s = "name"; self.title(5, "Name it")
        h = T("These parts have names", 30, GOLD).shift(UP * 2.4)
        self.go(s, 0, FadeIn(h), rt=0.4)
        r = VGroup(code(["a module: one .py file"], 24), code(["a package: a folder with __init__.py"], 24)).arrange(DOWN, buff=0.25, aligned_edge=LEFT).shift(UP * 1.1)
        self.go(s, 1, FadeIn(r), rt=0.5)
        n1 = code(['__name__ == "pya.billing.fees"   # through an import'], 24, BLUE).shift(DOWN * 0.3)
        self.go(s, 2, FadeIn(n1), rt=0.5)
        n2 = code(['__name__ == "__main__"   # a direct run'], 24, GREEN).next_to(n1, DOWN, buff=0.3).align_to(n1, LEFT)
        q = T("Did someone start me directly?", 28, VIOLET).to_edge(DOWN, buff=0.6)
        self.go(s, 3, FadeIn(n2), rt=0.4)
        self.mid(s, 3, 0.5, FadeIn(q), rt=0.4)
        self.close(s)

        # 6 · Make a guess
        s = "guard"; self.title(6, "Make a guess")
        f = pycode(['if __name__ == "__main__":', '    print("quick check:", late_fee(400.0, 3))'], 26, GOLD).shift(UP * 1.6)
        self.go(s, 0, FadeIn(f), rt=0.5)
        g = T("The test imports fees. Does the check run?", 28, VIOLET).shift(UP * 0.1)
        self.go(s, 1, Write(g), rt=0.7)
        a = T("No: the guard skips it", 30, RED).shift(DOWN * 0.9)
        self.go(s, 2, FadeOut(g), FadeIn(a), rt=0.5)
        b = T("A direct run: the check runs", 30, GREEN).shift(DOWN * 1.9)
        self.go(s, 3, FadeIn(b), rt=0.4)
        self.close(s)

        # 7 · Where it breaks
        s = "limits"; self.title(7, "Where it breaks")
        h = T("Where does the picture break?", 30, GOLD).shift(UP * 2.4)
        self.go(s, 0, Write(h), rt=0.6)
        a = T("top-level code: runs on every first import", 26, RED).shift(UP * 1.0)
        self.go(s, 1, FadeIn(a), rt=0.4)
        b = code(["python3 use_fees.py → ModuleNotFoundError: pya"], 24, RED).shift(DOWN * 0.2)
        self.go(s, 2, FadeIn(b), rt=0.4)
        c = T("Keep top-level code small · run with uv run", 28, GREEN).shift(DOWN * 1.5)
        self.go(s, 3, FadeIn(c), rt=0.4)
        self.close(s)

        # 8 · The moral
        s = "moral"; self.title(8, "The moral")
        q = T("Who started that code?", 30, GOLD).shift(UP * 2.3)
        self.go(s, 0, FadeIn(q), rt=0.4)
        r = rows([("The import: it runs the whole file, once", BLUE), ("The main guard keeps the script part out (like fun main)", GREEN), ("Never give a file the name of a library", RED)], 26, 0.35).shift(UP * 0.4)
        for i in range(3):
            self.go(s, i + 1, FadeIn(r[i]), rt=0.4)
        n = T("Next: settings and pytest", 26, DIM).to_edge(DOWN, buff=0.7)
        self.go(s, 4, FadeIn(n), rt=0.4)
        self.close(s)
