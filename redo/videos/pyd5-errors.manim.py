"""3Blue1Brown-style twin of "try, else, finally, raise, and with" (pyd5-errors), Manim CE with LaTeX.
Each scene waits for its narration lines by their start times in the timeline, and is padded to its exact length.
Code from the lesson: one big try with except Exception: pass hides a typo; try holds only the risky line, except one
narrow error, else the follow-up, finally runs every time; a bug in else raises; raise InvalidAmount(...) from e keeps the
cause ("The above exception was the direct cause of the following exception"); without from: "During handling of the
above exception, another exception occurred"; @contextmanager with set-up before yield and finally after it.
render: TIMELINE=.../pyd5-errors.timeline.json manim -r 2560,1440 --fps 30 pyd5-errors.manim.py TryElseWith"""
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




class TryElseWith(Scene):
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
        a = code(['amounts: "84.20", "abc", ...'], 28, INK).shift(UP * 2.0)
        self.go(s, 0, FadeIn(a), rt=0.5)
        c = pycode(["try:", "    ... the whole loop ...", "except Exception:", "    pass"], 26, GOLD).shift(UP * 0.4)
        self.go(s, 1, FadeIn(c), rt=0.5)
        b = T("the bad row goes away; so does a typo in your code, without a sound", 24, RED).shift(DOWN * 1.2)
        self.go(s, 2, FadeIn(b), rt=0.5)
        q = T("Skip the bad row, and still see your bugs?", 30, VIOLET).to_edge(DOWN, buff=0.6)
        self.go(s, 3, Write(q), rt=0.7)
        self.close(s)

        # 2 · With Kotlin eyes
        s = "familiar"; self.title(2, "With Kotlin eyes")
        k = T("no checked exceptions in Kotlin, and none in Python", 26, VIOLET).shift(UP * 1.8)
        self.go(s, 0, FadeIn(k), rt=0.4)
        bc = RoundedRectangle(corner_radius=0.2, width=7, height=2.2, color=GOLD).shift(DOWN * 0.2)
        bl = T("one big catch", 24, GOLD).next_to(bc, UP, buff=0.15)
        self.go(s, 1, Create(bc), FadeIn(bl), rt=0.6)
        bug = VGroup(Dot(color=RED, radius=0.15), T("a bug, hidden for weeks", 22, RED)).arrange(RIGHT, buff=0.2).move_to(bc)
        self.go(s, 2, FadeIn(bug), rt=0.4)
        self.close(s)

        # 3 · Make a guess
        s = "branches"; self.title(3, "Make a guess")
        c = pycode(["try:", "    amount = Decimal(raw)", "except InvalidOperation:", "    skipped += 1", "else:", "    total += amonut   # a typo", "finally:", "    rows += 1"], 24, INK).shift(LEFT * 3.0 + DOWN * 0.1)
        self.go(s, 0, FadeIn(c), rt=0.6)
        l = rows([("try: only the risky line", BLUE), ("except: one narrow error", GOLD), ("else: the follow-up work", GREEN), ("finally: runs every time", VIOLET)], 24, 0.25).shift(RIGHT * 3.4 + UP * 0.8)
        self.go(s, 1, LaggedStart(*[FadeIn(x) for x in l], lag_ratio=0.5), rt=1.8)
        g = T("A bug in the follow-up work: swallowed?", 26, VIOLET).shift(RIGHT * 3.4 + DOWN * 1.0)
        self.go(s, 2, Write(g), Indicate(c[5], color=RED), rt=0.8)
        a = T("No: else sits outside the try; it raises, you see it", 24, RED).shift(RIGHT * 3.0 + DOWN * 1.9)
        self.go(s, 3, FadeIn(a), rt=0.4)
        self.close(s)

        # 4 · Map it
        s = "rental"; self.title(4, "Map it")
        b, ar = chain(["the desk hands you the keys", "the drive", "the car goes back"], [GOLD, BLUE, GREEN], w=3.8, buff=0.5, size=22)
        VGroup(b, ar).shift(UP * 1.6)
        self.go(s, 0, FadeIn(b[0]), rt=0.4)
        self.go(s, 1, FadeIn(b[1]), FadeIn(b[2]), Create(ar), rt=0.6)
        c = pycode(["@contextmanager", "def opened(path):", "    f = open(path)   # the keys", "    try:", "        yield f   # the drive: the with block", "    finally:", "        f.close()   # the car goes back"], 22, INK).shift(DOWN * 1.0)
        self.go(s, 2, FadeIn(c[:3]), rt=0.4)
        self.go(s, 3, FadeIn(c[3:5]), rt=0.4)
        self.go(s, 4, FadeIn(c[5:]), rt=0.4)
        self.close(s)

        # 5 · Name it
        s = "name"; self.title(5, "Name it")
        h = T("These parts have names", 30, GOLD).shift(UP * 2.4)
        self.go(s, 0, FadeIn(h), rt=0.4)
        a = pycode(["class InvalidAmount(ValueError):", "    pass", "", "raise InvalidAmount(raw)"], 24, BLUE).shift(LEFT * 3.0 + UP * 0.8)
        self.go(s, 1, FadeIn(a), rt=0.5)
        b = code(["raise InvalidAmount(raw) from e"], 24, GREEN).shift(RIGHT * 3.0 + UP * 0.8)
        bl = T("raise ... from e: the cause, kept", 22, GREEN).next_to(b, DOWN, buff=0.2)
        self.go(s, 2, FadeIn(b), FadeIn(bl), rt=0.5)
        c = T("a context manager: an object for the word with", 24, INK).shift(DOWN * 1.2)
        c = VGroup(c, code(["@contextmanager  # on one function"], 22, INK).next_to(c, DOWN, buff=0.25))
        self.go(s, 3, FadeIn(c), rt=0.5)
        self.close(s)

        # 6 · Make a guess
        s = "chain"; self.title(6, "Make a guess")
        e1 = code(["decimal.InvalidOperation: [<class 'decimal.ConversionSyntax'>]"], 20, INK).shift(UP * 2.1)
        e2 = code(["InvalidAmount: abc"], 24, RED).shift(DOWN * 1.8)
        self.go(s, 0, FadeIn(e1), FadeIn(e2), rt=0.5)
        g = T("Without from: what sits between the two errors?", 26, VIOLET).shift(UP * 0.6)
        self.go(s, 1, Write(g), rt=0.7)
        w = code(["During handling of the above exception,", "another exception occurred:"], 20, RED).shift(UP * 0.8)
        wl = T("reads like a second bug", 22, RED).next_to(w, RIGHT, buff=0.4)
        self.go(s, 2, FadeOut(g), FadeIn(w), FadeIn(wl), rt=0.5)
        r = code(["The above exception was the direct cause", "of the following exception:"], 20, GREEN).shift(DOWN * 0.5)
        rl = T("with from: the story reads right", 22, GREEN).next_to(r, RIGHT, buff=0.4)
        self.go(s, 3, FadeIn(r), FadeIn(rl), rt=0.5)
        self.close(s)

        # 7 · Where it breaks
        s = "limits"; self.title(7, "Where it breaks")
        h = T("Where does the picture break?", 30, GOLD).shift(UP * 2.4)
        self.go(s, 0, Write(h), rt=0.6)
        a = T("with cleans up only its own resource; a file opened by hand stays open", 24, INK).shift(UP * 1.0)
        self.go(s, 1, FadeIn(a), rt=0.4)
        b = T("code in else: no except protects it", 26, RED).shift(DOWN * 0.1)
        self.go(s, 2, FadeIn(b), rt=0.4)
        c = T("A small try, and one with for each resource", 28, GREEN).shift(DOWN * 1.4)
        self.go(s, 3, FadeIn(c), rt=0.4)
        self.close(s)

        # 8 · The moral
        s = "moral"; self.title(8, "The moral")
        q = T("Skip the bad row, and still see your bugs?", 28, GOLD).shift(UP * 2.3)
        self.go(s, 0, FadeIn(q), rt=0.4)
        r = rows([("only the risky line in try · the narrowest except", BLUE), ("raise ... from e: the whole story", GREEN), ("with does the clean-up, every time", VIOLET)], 26, 0.35).shift(UP * 0.4)
        for i in range(3):
            self.go(s, i + 1, FadeIn(r[i]), rt=0.4)
        n = T("Next: timeouts, retries, async", 26, DIM).to_edge(DOWN, buff=0.7)
        self.go(s, 4, FadeIn(n), rt=0.4)
        self.close(s)
