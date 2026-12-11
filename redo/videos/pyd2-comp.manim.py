"""3Blue1Brown-style twin of "Slices, and comprehensions as filter and map" (pyd2-comp), Manim CE with LaTeX.
Each scene waits for its narration lines by their start times in the timeline, and is padded to its exact length.
Code from the lesson: bills.json with 6 fake bills; card[-4:] gives the last four; "abc"[:10] gives "abc", no IndexError;
[b["id"] for b in bills if b["status"] == "due"] gives B-101, B-103, B-105, B-106; a dict comprehension;
sum(b["amount"] for b in bills if b["status"] != "paid") gives 1545.28, with a generator and no list.
render: TIMELINE=.../pyd2-comp.timeline.json manim -r 2560,1440 --fps 30 pyd2-comp.manim.py SlicesComps"""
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




class SlicesComps(Scene):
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
        f = node("bills.json · 6 fake bills", BLUE, w=4.4).shift(UP * 1.8)
        self.go(s, 0, FadeIn(f), rt=0.5)
        q = rows([("Which bills are due?", INK), ("How much do the open ones add up to?", INK)], 28, 0.25).shift(UP * 0.4)
        self.go(s, 1, FadeIn(q), rt=0.5)
        k = T("Kotlin: filter, map, sumOf · done", 26, VIOLET).shift(DOWN * 0.9)
        self.go(s, 2, FadeIn(k), rt=0.4)
        p = T("How does Python say it in one line?", 32, GOLD).to_edge(DOWN, buff=0.7)
        self.go(s, 3, Write(p), rt=0.7)
        self.close(s)

        # 2 · With Kotlin eyes
        s = "familiar"; self.title(2, "With Kotlin eyes")
        k = code(['bills.filter { it.status == "due" }.map { it.id }', 'bills.filter { it.status != "paid" }.sumOf { it.amount }'], 24, VIOLET).shift(UP * 1.8)
        self.go(s, 0, FadeIn(k), rt=0.6)
        p = pycode(["due = []", "for b in bills:", '    if b["status"] == "due":', '        due.append(b["id"])'], 26, BLUE).shift(DOWN * 0.3)
        pl = T("Python, word for word", 22, BLUE).next_to(p, UP, buff=0.2).align_to(p, LEFT)
        self.go(s, 1, FadeIn(pl), LaggedStart(*[FadeIn(x) for x in p], lag_ratio=0.4), rt=1.2)
        n = T("six lines · every reviewer: shorten it", 28, RED).to_edge(DOWN, buff=0.6)
        self.go(s, 2, FadeIn(n), rt=0.5)
        self.close(s)

        # 3 · Make a guess
        s = "slice"; self.title(3, "Make a guess")
        c = code(['card = "4111111111111111"'], 30).shift(UP * 2.0)
        self.go(s, 0, FadeIn(c), rt=0.5)
        g = code(['card[-4:] → ?'], 32, VIOLET).shift(UP * 0.8)
        self.go(s, 1, FadeIn(g), rt=0.5)
        a = code(['card[-4:] → "1111"'], 32, GREEN).move_to(g)
        ng = T("negative indexes count from the end", 26, INK).shift(DOWN * 0.2)
        self.go(s, 2, Transform(g, a), FadeIn(ng), rt=0.6)
        m = code(['"*" * 12 + card[-4:] → "************1111"'], 28, GOLD).shift(DOWN * 1.2)
        self.go(s, 3, FadeIn(m), rt=0.5)
        n = code(['"abc"[:10] → "abc"  · no IndexError'], 28, BLUE).shift(DOWN * 2.3)
        self.go(s, 4, FadeIn(n), rt=0.5)
        self.close(s)

        # 4 · Map it
        s = "belt"; self.title(4, "Map it")
        belt = Line(LEFT * 6.0, RIGHT * 6.0, color=DIM, stroke_width=10).shift(UP * 0.3)
        st = ["due", "paid", "due", "paid", "due", "due"]
        ids = ["B-101", "B-102", "B-103", "B-104", "B-105", "B-106"]
        bx = VGroup(*[VGroup(Rectangle(width=1.1, height=0.6, color=GREEN if x == "due" else DIM, fill_opacity=0.2), T(x, 18, INK)) for x in st]).arrange(RIGHT, buff=0.25).next_to(belt, UP, buff=0.05).shift(LEFT * 2.2)
        self.go(s, 0, Create(belt), rt=0.5)
        self.go(s, 1, LaggedStart(*[FadeIn(b) for b in bx], lag_ratio=0.2), rt=1.0)
        gate = VGroup(Line(UP * 1.4, DOWN * 0.0, color=GOLD, stroke_width=6)).move_to(belt.get_center() + RIGHT * 3.2 + UP * 0.8)
        gl = T("the gate: only due bills", 22, GOLD).next_to(belt, DOWN, buff=0.25)
        gl.shift(RIGHT * (gate.get_x() + 0.3 - gl.get_right()[0]))
        self.go(s, 2, Create(gate), FadeIn(gl), rt=0.5)
        stp = Square(0.8, color=VIOLET, fill_opacity=0.3).move_to(belt.get_right() + LEFT * 0.8 + UP * 0.9)
        sl = T("the stamp: prints the id", 22, VIOLET).next_to(stp, UP, buff=0.2)
        if sl.get_right()[0] > 6.7: sl.shift(LEFT * (sl.get_right()[0] - 6.7))
        out = T("B-101 · B-103 · B-105 · B-106", 26, GREEN).shift(DOWN * 1.3 + RIGHT * 2.6)
        self.go(s, 3, FadeIn(stp), FadeIn(sl), FadeIn(out), rt=0.6)
        mp = T("the belt = the loop · the gate = the filter · the stamp = what each bill becomes", 22, INK).to_edge(DOWN, buff=0.6)
        self.go(s, 4, FadeIn(mp), rt=0.5)
        self.close(s)

        # 5 · Name it
        s = "name"; self.title(5, "Name it")
        h = T("A list comprehension", 32, GOLD).shift(UP * 2.4)
        self.go(s, 0, Write(h), rt=0.6)
        parts = ['[', 'b["id"]', ' for b in bills', ' if b["status"] == "due"', ']']
        cs = [INK, VIOLET, BLUE, GOLD, INK]
        lc = VGroup(*[T("<tt>" + p.strip() + "</tt>", 30, c) for p, c in zip(parts, cs)]).arrange(RIGHT, buff=0.22).shift(UP * 1.2)
        self.go(s, 1, FadeIn(lc), rt=0.6)
        b1 = T("the belt", 22, BLUE).next_to(lc[2], DOWN, buff=0.25)
        self.mid(s, 1, 0.5, FadeIn(b1), rt=0.4)
        b2 = T("the gate", 22, GOLD).next_to(lc[3], DOWN, buff=0.25)
        b3 = T("the stamp", 22, VIOLET).next_to(lc[1], DOWN, buff=0.25)
        self.go(s, 2, FadeIn(b2), rt=0.4)
        self.mid(s, 2, 0.55, FadeIn(b3), rt=0.4)
        r = rows([("[ ... ] → a list", INK), ('{b["id"]: b["amount"] for b in bills} → a dict', VIOLET)], 24, 0.25).shift(DOWN * 1.2)
        r[1].become(code(['{b["id"]: b["amount"] for b in bills} → a dict'], 24, VIOLET).move_to(r[1], aligned_edge=LEFT))
        self.go(s, 3, FadeIn(r[0]), rt=0.4)
        self.mid(s, 3, 0.5, FadeIn(r[1]), rt=0.4)
        self.close(s)

        # 6 · Make a guess
        s = "gen"; self.title(6, "Make a guess")
        c = code(['sum(b["amount"] for b in bills if b["status"] != "paid")'], 26, GREEN).shift(UP * 2.0)
        self.go(s, 0, FadeIn(c), rt=0.5)
        g = T("Does Python build a list of amounts first?", 28, VIOLET).shift(UP * 0.8)
        self.go(s, 1, Write(g), rt=0.7)
        am = VGroup(*[Dot(color=GOLD, radius=0.12) for _ in range(5)]).arrange(RIGHT, buff=0.5).shift(LEFT * 2.0 + DOWN * 0.4)
        sm = node("sum()", GREEN, w=1.8).shift(RIGHT * 3.0 + DOWN * 0.4)
        n = T("no list: one amount at a time, like a Sequence in Kotlin", 24, INK).shift(DOWN * 1.4)
        self.go(s, 2, FadeOut(g), FadeIn(am), FadeIn(sm), FadeIn(n), rt=0.5)
        self.play(LaggedStart(*[d.animate.move_to(sm.get_center()).set_opacity(0) for d in am], lag_ratio=0.3), run_time=1.6)
        r = T("$1,545.28 · in one line", 32, GOLD).to_edge(DOWN, buff=0.6)
        self.go(s, 3, FadeIn(r), rt=0.5)
        self.close(s)

        # 7 · Where it breaks
        s = "limits"; self.title(7, "Where it breaks")
        h = T("Where does the belt break?", 30, GOLD).shift(UP * 2.4)
        self.go(s, 0, Write(h), rt=0.6)
        c = code(['[x for b in bills for x in b["items"] if b["due"] if x > 0]'], 22, RED).shift(UP * 1.1)
        l = T("two loops, two conditions: hard to read", 26, RED).next_to(c, DOWN, buff=0.3)
        self.go(s, 1, FadeIn(c), FadeIn(l), rt=0.6)
        f = T("a plain for loop wins", 28, GREEN).shift(DOWN * 0.6)
        self.go(s, 2, FadeIn(f), rt=0.4)
        m = T("a huge file: a generator keeps the memory small", 26, BLUE).shift(DOWN * 1.8)
        self.go(s, 3, FadeIn(m), rt=0.5)
        self.close(s)

        # 8 · The moral
        s = "moral"; self.title(8, "The moral")
        q = T("How does Python say it in one line?", 30, GOLD).shift(UP * 2.3)
        self.go(s, 0, FadeIn(q), rt=0.5)
        r = rows([("a comprehension, read from the middle out", BLUE), ("a slice, which never fails", GREEN), ("a generator inside sum, which builds no list", VIOLET)], 28, 0.35).shift(UP * 0.4)
        for i in range(3):
            self.go(s, i + 1, FadeIn(r[i]), rt=0.4)
        n = T("Next: numbers, pairs, and a sort", 26, DIM).to_edge(DOWN, buff=0.7)
        self.go(s, 4, FadeIn(n), rt=0.4)
        self.close(s)
