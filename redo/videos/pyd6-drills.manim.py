"""3Blue1Brown-style twin of "How a timed drill works" (pyd6-drills), Manim CE with LaTeX.
Each scene waits for its narration lines by their start times in the timeline, and is padded to its exact length.
Facts from the lesson: a drill is a stub with a docstring and a test (raise NotImplementedError); the runner shows the task
and starts a clock; d07 passes in 0:38 (38 s); a read-then-type pass trains reading, not recall; targets of 1, 2 or 3 min by
tier; d12 passes in 240 s against a target of 120 s and goes on the list for tomorrow; three easy runs: drop it; repeats
after 1 day, 3 days and a week.
render: TIMELINE=.../pyd6-drills.timeline.json manim -r 2560,1440 --fps 30 pyd6-drills.manim.py TimedDrill"""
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




class TimedDrill(Scene):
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
        a = code(['[b for b in bills if ...]'], 28, BLUE).shift(LEFT * 3.4 + UP * 1.4)
        al = T("you: it makes sense", 24, GREEN).next_to(a, DOWN, buff=0.25)
        self.go(s, 0, FadeIn(a), FadeIn(al), rt=0.5)
        f = RoundedRectangle(corner_radius=0.1, width=3.4, height=2.0, color=DIM).shift(RIGHT * 3.4 + UP * 1.2)
        fl = T("a lab: an empty file", 22, DIM).next_to(f, DOWN, buff=0.2)
        cur = Rectangle(width=0.06, height=0.32, stroke_width=0, fill_color=INK, fill_opacity=1).move_to(f.get_corner(UL) + RIGHT * 0.3 + DOWN * 0.3)
        self.go(s, 1, Create(f), FadeIn(fl), FadeIn(cur), rt=0.5)
        m = T("familiar, not yours yet", 28, RED).shift(DOWN * 0.8)
        self.go(s, 2, FadeIn(m), rt=0.4)
        q = T("Python from your fingers, with no search?", 30, GOLD).to_edge(DOWN, buff=0.7)
        self.go(s, 3, Write(q), rt=0.7)
        self.close(s)

        # 2 · With Kotlin eyes
        s = "familiar"; self.title(2, "With Kotlin eyes")
        k = code(['bills.filter { it.status == "due" }.map { it.id }'], 24, VIOLET).shift(UP * 1.6)
        kl = T("years of practice: no thought needed", 24, VIOLET).next_to(k, DOWN, buff=0.25)
        self.go(s, 0, FadeIn(k), rt=0.5)
        self.go(s, 1, FadeIn(kl), rt=0.4)
        p = code(['[b["id"] for b in bills if b["status"] == "due"]'], 24, BLUE).shift(DOWN * 0.5)
        pl = T("Python: a search for each pattern", 24, RED).next_to(p, DOWN, buff=0.25)
        self.go(s, 2, FadeIn(p), FadeIn(pl), rt=0.6)
        self.close(s)

        # 3 · Make a guess
        s = "runner"; self.title(3, "Make a guess")
        st = pycode(["def swap(pair):", '    """Return the pair, swapped."""', "    raise NotImplementedError"], 24, INK).shift(LEFT * 3.0 + UP * 1.4)
        stl = T("drills.py: d07 · a stub, a docstring, a test", 22, DIM).next_to(st, DOWN, buff=0.25)
        self.go(s, 0, FadeIn(st), FadeIn(stl), rt=0.6)
        cc = RIGHT * 3.6 + UP * 1.4
        ck = VGroup(Circle(0.55, color=GOLD).move_to(cc), Line(cc, cc + UP * 0.4, color=GOLD, stroke_width=4), Line(cc, cc + RIGHT * 0.3, color=GOLD, stroke_width=4), Dot(cc, radius=0.05, color=GOLD))
        self.go(s, 1, FadeIn(ck), rt=0.5)
        self.mid(s, 1, 0.4, Rotate(ck[1], -PI * 0.75, about_point=cc), rt=1.0)
        g = T("Read the solution, then type it. Does it count?", 26, VIOLET).shift(DOWN * 0.5)
        self.go(s, 2, Write(g), rt=0.7)
        a = code(["d07: PASS"], 26, GREEN).shift(DOWN * 1.4 + LEFT * 2.6)
        b = T("your memory: nothing new", 26, RED).shift(DOWN * 1.4 + RIGHT * 2.4)
        self.go(s, 3, FadeIn(a), rt=0.4)
        self.mid(s, 3, 0.4, FadeIn(b), rt=0.4)
        self.close(s)

        # 4 · Map it
        s = "scales"; self.title(4, "Map it")
        st = VGroup(*[Line(LEFT * 1.6, RIGHT * 1.6, color=DIM, stroke_width=2).shift(UP * 0.18 * i) for i in range(5)])
        nt = VGroup(*[Dot(radius=0.08, color=GOLD).move_to(st[0].get_left() + RIGHT * (0.4 + 0.35 * i) + UP * 0.09 * i) for i in range(8)])
        sc = VGroup(st, nt).shift(LEFT * 4.2 + UP * 1.4)
        scl = T("the scales", 22, GOLD).next_to(sc, DOWN, buff=0.2)
        self.go(s, 0, FadeIn(sc), FadeIn(scl), rt=0.6)
        ns = T("nobody plays scales on stage", 24, DIM).shift(RIGHT * 2.4 + UP * 1.4)
        self.go(s, 1, FadeIn(ns), rt=0.4)
        mp = rows([("a scale = a drill", INK), ("the fingers = your recall of syntax", INK), ("the music = the AI code in the labs", GREEN)], 26, 0.25).shift(DOWN * 0.9)
        for i in range(3):
            self.go(s, i + 2, FadeIn(mp[i]), rt=0.4)
        self.close(s)

        # 5 · Name it
        s = "name"; self.title(5, "Name it")
        h = T("These parts have names", 30, GOLD).shift(UP * 2.4)
        self.go(s, 0, FadeIn(h), rt=0.4)
        r = rows([("retrieval practice: an answer pulled out of memory", INK), ("spaced repetition: a repeat after a day, or more", INK), ("a target: 1, 2 or 3 min, by tier", GOLD)], 26, 0.45).shift(UP * 0.2)
        for i in range(3):
            self.go(s, i + 1, FadeIn(r[i]), rt=0.4)
        e = code(["d07: PASS in 0:38"], 24, GREEN).to_edge(DOWN, buff=0.7)
        self.mid(s, 3, 0.5, FadeIn(e), rt=0.4)
        self.close(s)

        # 6 · Make a guess
        s = "log"; self.title(6, "Make a guess")
        ax = NumberLine(x_range=[0, 240, 60], length=8, include_numbers=True, font_size=20, color=DIM).shift(DOWN * 0.2 + RIGHT * 0.6)
        un = T("seconds", 18, DIM).next_to(ax, RIGHT, buff=0.2)
        b7 = Rectangle(width=ax.n2p(38)[0] - ax.n2p(0)[0], height=0.4, stroke_width=0, fill_color=GREEN, fill_opacity=0.7)
        b7.move_to(ax.n2p(0) + UP * 1.6, aligned_edge=LEFT)
        b12 = Rectangle(width=ax.n2p(240)[0] - ax.n2p(0)[0], height=0.4, stroke_width=0, fill_color=RED, fill_opacity=0.7)
        b12.move_to(ax.n2p(0) + UP * 0.9, aligned_edge=LEFT)
        l7 = T("d07: 38 s", 20, GREEN).next_to(b7, LEFT, buff=0.2); l12 = T("d12: 240 s", 20, RED).next_to(b12, LEFT, buff=0.2)
        tg = DashedLine(ax.n2p(120) + DOWN * 0.1, ax.n2p(120) + UP * 2.1, color=GOLD)
        tgl = T("target 120 s", 20, GOLD).next_to(tg, UP, buff=0.1)
        self.go(s, 0, Create(ax), FadeIn(un), GrowFromEdge(b7, LEFT), FadeIn(l7), GrowFromEdge(b12, LEFT), FadeIn(l12), Create(tg), FadeIn(tgl), rt=1.2)
        g = T("Is drill twelve done?", 28, VIOLET).shift(DOWN * 1.3)
        self.go(s, 1, Write(g), rt=0.6)
        a = T("No: a slow pass, not automatic yet", 28, RED).shift(DOWN * 1.3)
        self.go(s, 2, FadeOut(g), FadeIn(a), rt=0.5)
        t = T("tomorrow: type it again, from memory", 26, GREEN).shift(DOWN * 2.2)
        self.go(s, 3, FadeIn(t), rt=0.4)
        self.close(s)

        # 7 · Where it breaks
        s = "limits"; self.title(7, "Where it breaks")
        h = T("Where does the picture break?", 30, GOLD).shift(UP * 2.4)
        self.go(s, 0, Write(h), rt=0.6)
        a = T("a musician: the same scale for years", 26, DIM).shift(UP * 1.0 + LEFT * 3.0)
        b = T("three easy runs: drop it", 26, GREEN).shift(UP * 1.0 + RIGHT * 3.4)
        self.go(s, 1, FadeIn(a), rt=0.4)
        self.mid(s, 1, 0.5, FadeIn(b), rt=0.4)
        c = T("drills test small pieces; a real lab joins the pieces", 26, INK).shift(DOWN * 0.6)
        self.go(s, 2, FadeIn(c), rt=0.4)
        self.close(s)

        # 8 · The moral
        s = "moral"; self.title(8, "The moral")
        q = T("Python from your fingers, with no search?", 30, GOLD).shift(UP * 2.3)
        self.go(s, 0, FadeIn(q), rt=0.4)
        r = rows([("Type every drill from memory, on the clock", BLUE), ("A solution only after a pass, or a timeout", INK), ("Repeat the slow ones: 1 day, 3 days, a week", GREEN)], 28, 0.35).shift(UP * 0.4)
        for i in range(3):
            self.go(s, i + 1, FadeIn(r[i]), rt=0.4)
        n = T("Next: one tool from these pieces", 26, DIM).to_edge(DOWN, buff=0.7)
        self.go(s, 4, FadeIn(n), rt=0.4)
        self.close(s)
