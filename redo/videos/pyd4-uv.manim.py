"""3Blue1Brown-style twin of "uv: the list, the lock, the toolbox and uv run" (pyd4-uv), Manim CE with LaTeX.
Each scene waits for its narration lines by their start times in the timeline, and is padded to its exact length.
Facts from the lesson: pip install on one Mac is recorded in no file; uv add httpx changes pyproject.toml, uv.lock and
.venv, and only the first two go into git; uv sync makes .venv match uv.lock; .venv holds its own Python; a bare python3
skips .venv; start every command with uv run.
render: TIMELINE=.../pyd4-uv.timeline.json manim -r 2560,1440 --fps 30 pyd4-uv.manim.py UvToolbox"""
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


def mac(label, c):
    sc = RoundedRectangle(corner_radius=0.1, width=3.2, height=2.0, color=c, fill_opacity=0.05)
    st = Rectangle(width=1.0, height=0.15, color=c, fill_opacity=0.4).next_to(sc, DOWN, buff=0.05)
    return VGroup(sc, st, T(label, 22, c).move_to(sc))




class UvToolbox(Scene):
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
        m1 = mac("your .venv: httpx", GREEN).shift(LEFT * 3.6 + UP * 0.8)
        self.go(s, 0, FadeIn(m1), rt=0.5)
        m2 = mac("their .venv: no httpx", RED).shift(RIGHT * 3.6 + UP * 0.8)
        rp = node("the repo", DIM, w=2.2, size=22).shift(UP * 0.8)
        self.go(s, 1, FadeIn(rp), FadeIn(m2), Create(arrow(m1.get_right(), rp.get_left())), Create(arrow(rp.get_right(), m2.get_left())), rt=0.7)
        e = code(["import httpx → ModuleNotFoundError"], 24, RED).shift(DOWN * 1.0)
        self.go(s, 2, FadeIn(e), rt=0.4)
        q = T("Why does the same code fail on the other Mac?", 30, GOLD).to_edge(DOWN, buff=0.6)
        self.go(s, 3, Write(q), rt=0.7)
        self.close(s)

        # 2 · With Kotlin eyes
        s = "familiar"; self.title(2, "With Kotlin eyes")
        g = code(['dependencies { implementation("...") }'], 24, VIOLET).shift(UP * 1.8)
        gl = T("build.gradle.kts: every machine gets the same jars", 22, VIOLET).next_to(g, DOWN, buff=0.2)
        self.go(s, 0, FadeIn(g), FadeIn(gl), rt=0.6)
        o = code(["pip install httpx", "source .venv/bin/activate", "requirements.txt"], 24, BLUE).shift(DOWN * 0.2)
        self.go(s, 1, FadeIn(o), rt=0.6)
        n = T("pip install on one Mac: recorded in no file", 28, RED).shift(DOWN * 1.9)
        self.go(s, 2, FadeIn(n), rt=0.5)
        self.close(s)

        # 3 · Make a guess
        s = "add"; self.title(3, "Make a guess")
        c = code(["uv add httpx"], 34, GOLD).shift(UP * 2.0)
        self.go(s, 0, FadeIn(c), rt=0.5)
        g = T("How many places change?", 30, VIOLET).shift(UP * 0.9)
        self.go(s, 1, Write(g), rt=0.6)
        pl = VGroup(node("pyproject.toml", BLUE, w=3.4, size=24), node("uv.lock", BLUE, w=3.4, size=24), node(".venv: httpx", DIM, w=3.4, size=24)).arrange(RIGHT, buff=0.5).shift(DOWN * 0.3)
        gt = VGroup(T("into git", 22, GREEN).next_to(pl[0], DOWN, buff=0.2), T("into git", 22, GREEN).next_to(pl[1], DOWN, buff=0.2), T("never in git", 22, RED).next_to(pl[2], DOWN, buff=0.2))
        self.go(s, 2, FadeOut(g), LaggedStart(*[FadeIn(x) for x in pl], lag_ratio=0.4), rt=1.0)
        self.go(s, 3, FadeIn(gt), rt=0.5)
        self.close(s)

        # 4 · Map it
        s = "workshop"; self.title(4, "Map it")
        ls = VGroup(Rectangle(width=1.4, height=1.8, color=INK, fill_opacity=0.05), *[Line(LEFT * 0.45, RIGHT * 0.45, color=DIM).shift(UP * (0.5 - 0.3 * i)) for i in range(4)])
        rc = VGroup(Rectangle(width=1.2, height=1.6, color=GOLD, fill_opacity=0.08), *[Line(LEFT * 0.4, RIGHT * 0.4, color=GOLD, stroke_width=1.5).shift(UP * (0.5 - 0.22 * i)) for i in range(5)])
        tb = VGroup(Rectangle(width=2.0, height=1.0, color=GREEN, fill_opacity=0.2), Rectangle(width=0.8, height=0.25, color=GREEN).shift(UP * 0.6))
        items = VGroup(ls, rc, tb).arrange(RIGHT, buff=1.2).shift(UP * 1.0)
        lb = VGroup(T("the list", 22, INK).next_to(ls, DOWN, buff=0.2), T("the receipt", 22, GOLD).next_to(rc, DOWN, buff=0.2), T("the toolbox", 22, GREEN).next_to(tb, DOWN, buff=0.2))
        self.go(s, 1, LaggedStart(*[FadeIn(VGroup(items[i], lb[i])) for i in range(3)], lag_ratio=0.5), rt=1.4)
        mp = rows([("the list = pyproject.toml · the receipt = uv.lock", INK), ("the toolbox = .venv, filled from the receipt", INK), ("uv run = use the toolbox on this bench", GREEN)], 24, 0.2).shift(DOWN * 1.5)
        self.go(s, 2, FadeIn(mp[0]), rt=0.4)
        self.go(s, 3, FadeIn(mp[1]), rt=0.4)
        self.go(s, 4, FadeIn(mp[2]), rt=0.4)
        self.close(s)

        # 5 · Name it
        s = "name"; self.title(5, "Name it")
        h = T("These parts have names", 30, GOLD).shift(UP * 2.4)
        self.go(s, 0, FadeIn(h), rt=0.4)
        r = rows([("a virtual environment: .venv, its own Python and libraries", INK), ("a lock file: uv.lock, the exact version of every library", INK), ("uv sync: .venv = uv.lock, after every pull", GREEN)], 26, 0.4).shift(DOWN * 0.1)
        for i in range(3):
            self.go(s, i + 1, FadeIn(r[i]), rt=0.4)
        self.close(s)

        # 6 · Make a guess
        s = "sync"; self.title(6, "Make a guess")
        c = code(["git pull && uv sync"], 30, GOLD).shift(UP * 2.0)
        self.go(s, 0, FadeIn(c), rt=0.5)
        g = T("Which versions do they get?", 30, VIOLET).shift(UP * 0.8)
        self.go(s, 1, Write(g), rt=0.6)
        a = T(".venv: exactly your versions", 30, GREEN).shift(DOWN * 0.3)
        self.go(s, 2, FadeOut(g), FadeIn(a), rt=0.5)
        r = code(["uv run python app.py → it runs"], 28, GREEN).shift(DOWN * 1.4)
        self.go(s, 3, FadeIn(r), rt=0.4)
        self.close(s)

        # 7 · Where it breaks
        s = "limits"; self.title(7, "Where it breaks")
        h = T("Where does the picture break?", 30, GOLD).shift(UP * 2.4)
        self.go(s, 0, Write(h), rt=0.6)
        a = T(".venv holds its own Python too: a toolbox with its own workbench", 24, INK).shift(UP * 1.0)
        self.go(s, 1, FadeIn(a), rt=0.4)
        b = code(["python3 app.py → the Python of the Mac, none of your libraries"], 22, RED).shift(DOWN * 0.2)
        self.go(s, 2, FadeIn(b), rt=0.4)
        c = T("Start every command with uv run", 30, GREEN).shift(DOWN * 1.5)
        self.go(s, 3, FadeIn(c), rt=0.4)
        self.close(s)

        # 8 · The moral
        s = "moral"; self.title(8, "The moral")
        q = T("Why did it fail on the other Mac?", 30, GOLD).shift(UP * 2.3)
        self.go(s, 0, FadeIn(q), rt=0.4)
        r = rows([("pip install: recorded in no file", RED), ("uv add writes the list and the receipt; uv sync fills the toolbox", BLUE), ("Commit the list and the receipt, never the toolbox", GREEN)], 26, 0.35).shift(UP * 0.4)
        for i in range(3):
            self.go(s, i + 1, FadeIn(r[i]), rt=0.4)
        n = T("Next: how an import finds a file", 26, DIM).to_edge(DOWN, buff=0.7)
        self.go(s, 4, FadeIn(n), rt=0.4)
        self.close(s)
