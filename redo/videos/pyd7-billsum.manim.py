"""3Blue1Brown-style twin of "The billsum build plan: four files, four checkpoints" (pyd7-billsum), Manim CE with LaTeX.
Each scene waits for its narration lines by their start times in the timeline, and is padded to its exact length.
Facts from the lesson: payments.json has 2 broken rows; a payments API that answers 503 now and then; four files with one
job each (models.py, summary.py, client.py, cli.py); only client.py touches the network; the entry point in
[project.scripts]; checkpoints: step 1 prints Hello, step 2: 3 passed, step 3: 4 passed, step 4: 9 in all (3 + 4 + 2);
the Idempotency-Key is sha256(payments.json).
render: TIMELINE=.../pyd7-billsum.timeline.json manim -r 2560,1440 --fps 30 pyd7-billsum.manim.py BillsumPlan"""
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




class BillsumPlan(Scene):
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
        f = node("payments.json: 2 rows broken", GOLD, w=4.6).shift(LEFT * 3.6 + UP * 1.4)
        self.go(s, 0, FadeIn(f), rt=0.4)
        a = node("a payments API: 503 now and then", VIOLET, w=5.0).shift(RIGHT * 3.4 + UP * 1.4)
        self.go(s, 1, FadeIn(a), Create(arrow(f.get_right(), a.get_left())), rt=0.6)
        o = T("count each file once", 28, GREEN).shift(DOWN * 0.2)
        self.go(s, 2, FadeIn(o), rt=0.4)
        q = T("Build it, and know that each piece works?", 30, GOLD).to_edge(DOWN, buff=0.7)
        self.go(s, 3, Write(q), rt=0.7)
        self.close(s)

        # 2 · With Kotlin eyes
        s = "familiar"; self.title(2, "With Kotlin eyes")
        k = code(["@Command class BillSum : Runnable { ... }"], 24, VIOLET).shift(UP * 1.8)
        kl = T("a Quarkus command app · quarkus-picocli", 22, VIOLET).next_to(k, DOWN, buff=0.2)
        self.go(s, 0, FadeIn(k), FadeIn(kl), rt=0.6)
        m = node("one big main()", RED, w=3.4).shift(DOWN * 0.1)
        self.go(s, 1, FadeIn(m), rt=0.4)
        x = rows([("a test needs a server", RED), ("a network hiccup fails the build", RED)], 24, 0.2).shift(DOWN * 1.6)
        self.go(s, 2, FadeIn(x[0]), rt=0.4)
        self.mid(s, 2, 0.5, FadeIn(x[1]), rt=0.4)
        self.close(s)

        # 3 · Make a guess
        s = "files"; self.title(3, "Make a guess")
        h = T("Four files, one job each", 30, GOLD).shift(UP * 2.4)
        self.go(s, 0, FadeIn(h), rt=0.4)
        fs = VGroup(*[VGroup(node(n, BLUE, w=2.8, size=24), T(j, 20, DIM)).arrange(DOWN, buff=0.15) for n, j in [("models.py", "the shapes"), ("summary.py", "the logic"), ("client.py", "the call"), ("cli.py", "args, print")]]).arrange(RIGHT, buff=0.35).shift(UP * 0.9)
        self.go(s, 1, LaggedStart(*[FadeIn(x) for x in fs], lag_ratio=0.5), rt=1.6)
        g = T("Which file touches the network?", 28, VIOLET).shift(DOWN * 0.8)
        self.go(s, 2, Write(g), rt=0.6)
        nt = node("the network", VIOLET, w=2.6, size=22).next_to(fs[2], DOWN, buff=1.3)
        a = T("every other file: tests with no network", 24, GREEN).to_edge(DOWN, buff=0.5)
        self.go(s, 3, FadeOut(g), fs[2][0][0].animate.set_color(GOLD), FadeIn(nt), Create(arrow(fs[2].get_bottom(), nt.get_top())), FadeIn(a), rt=0.7)
        self.close(s)

        # 4 · Map it
        s = "batch"; self.title(4, "Map it")
        b, ar = chain(["read, check", "add up", "a retry policy"], [GOLD, BLUE, VIOLET], w=3.2, buff=0.6, size=24)
        VGroup(b, ar).shift(UP * 1.5 + LEFT * 0.8)
        ed = T("the network, at the edge", 20, VIOLET).next_to(b[2], DOWN, buff=0.2)
        self.go(s, 0, FadeIn(b[0]), rt=0.4)
        self.go(s, 1, FadeIn(b[1]), FadeIn(b[2]), Create(ar), rt=0.6)
        mp = rows([("read, check = models, the loader", INK), ("add up = the summary", INK), ("a retry policy = the client", VIOLET)], 26, 0.25).shift(DOWN * 1.0)
        self.go(s, 2, FadeIn(mp[0]), rt=0.4)
        self.go(s, 3, FadeIn(mp[1]), rt=0.4)
        self.go(s, 4, FadeIn(mp[2]), FadeIn(ed), rt=0.4)
        self.close(s)

        # 5 · Name it
        s = "name"; self.title(5, "Name it")
        h = T("These parts have names", 30, GOLD).shift(UP * 2.4)
        self.go(s, 0, FadeIn(h), rt=0.4)
        e = pycode(["[project.scripts]", 'billsum = "billsum.cli:main"'], 24, BLUE).shift(LEFT * 3.4 + UP * 1.0)
        el = T("the entry point", 22, BLUE).next_to(e, DOWN, buff=0.2)
        self.go(s, 1, FadeIn(e), FadeIn(el), rt=0.5)
        c = code(["checkpoint: 3 passed"], 24, GREEN).shift(RIGHT * 3.2 + UP * 1.0)
        cl = T("a test run that passes, before the next step", 22, GREEN).next_to(c, DOWN, buff=0.2)
        self.go(s, 2, FadeIn(c), FadeIn(cl), rt=0.5)
        k = code(["Idempotency-Key: one id on every try"], 24, VIOLET).shift(DOWN * 1.2)
        kl = T("a repeat counts once", 22, VIOLET).next_to(k, DOWN, buff=0.2)
        self.go(s, 3, FadeIn(k), FadeIn(kl), rt=0.5)
        self.close(s)

        # 6 · Make a guess
        s = "checkpoints"; self.title(6, "Make a guess")
        st = VGroup(*[code([t], 26, c) for t, c in [("step 1: uv run billsum → Hello", INK), ("step 2: 3 passed", GREEN), ("step 3: 4 passed", GREEN), ("step 4: ? passed", GOLD)]]).arrange(DOWN, buff=0.3, aligned_edge=LEFT).shift(UP * 0.8 + LEFT * 1.6)
        self.go(s, 0, FadeIn(st[0]), rt=0.4)
        self.go(s, 1, FadeIn(st[1]), rt=0.4)
        self.mid(s, 1, 0.55, FadeIn(st[2]), rt=0.4)
        g = T("After step four: how many tests pass?", 28, VIOLET).shift(DOWN * 1.2)
        self.go(s, 2, FadeIn(st[3]), Write(g), rt=0.7)
        n = code(["step 4: 9 passed"], 26, GREEN).move_to(st[3], aligned_edge=LEFT)
        a = T("Nine: 3 + 4 + 2 for the command line", 28, GREEN).shift(DOWN * 1.2)
        self.go(s, 3, FadeOut(g), Transform(st[3], n), FadeIn(a), rt=0.6)
        self.close(s)

        # 7 · Where it breaks
        s = "limits"; self.title(7, "Where it breaks")
        h = T("Where does the picture break?", 30, GOLD).shift(UP * 2.4)
        self.go(s, 0, Write(h), rt=0.6)
        a = T("a real batch job: a scheduler, monitoring, and restarts", 26, INK).shift(UP * 0.8)
        self.go(s, 1, FadeIn(a), rt=0.4)
        b = T("a CLI leaves those to its user · cli.py: run by hand", 26, RED).shift(DOWN * 0.5)
        self.go(s, 2, FadeIn(b), rt=0.4)
        self.close(s)

        # 8 · The moral
        s = "moral"; self.title(8, "The moral")
        q = T("Build it, and know that each piece works?", 30, GOLD).shift(UP * 2.3)
        self.go(s, 0, FadeIn(q), rt=0.4)
        r = rows([("One job per file · the network in the client", BLUE), ("A checkpoint after each step", GREEN), ("key = sha256(payments.json): a replay counts once", VIOLET)], 26, 0.35).shift(UP * 0.4)
        for i in range(3):
            self.go(s, i + 1, FadeIn(r[i]), rt=0.4)
        n = T("Now build it, one checkpoint at a time", 28, GOLD).to_edge(DOWN, buff=0.7)
        self.go(s, 4, FadeIn(n), rt=0.4)
        self.close(s)
