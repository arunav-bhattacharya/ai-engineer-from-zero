"""3Blue1Brown-style twin of "Memory is an attack surface" (w08d6-poison), Manim CE with LaTeX.
Each scene waits for its narration lines by their start times in the timeline, and is padded to its exact length.
OWASP Top 10 for Agentic Applications ASI06; Rehberger delayed tool invocation against Gemini (impact rated low: user takes part, memory writes show an alert); memory_paths.py.
render: TIMELINE=.../w08d6-poison.timeline.json manim -r 2560,1440 --fps 30 w08d6-poison.manim.py MemoryPoisoning"""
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
           ("≈", r"$\approx$"), ("…", r"\dots{}"), ("    ", r"\quad ")]


def tex(s):
    s = "".join(TEX_ESC.get(c, c) for c in s)
    for a, b in TEX_SUB:
        s = s.replace(a, b)
    return s


def T(s, size=36, color=INK):
    return Tex(tex(s), font_size=size, color=color)


def node(label, color, w=2.3, h=0.9, size=28):
    box = RoundedRectangle(corner_radius=0.18, width=w, height=h, stroke_color=color, stroke_width=3, fill_color=color, fill_opacity=0.12)
    return VGroup(box, T(label, size)).arrange(ORIGIN)


def arr(a, b, color=DIM, buff=0.1):  # left to right, a box edge to a box edge
    return Arrow(a.get_right(), b.get_left(), buff=buff, stroke_width=3, color=color, max_tip_length_to_length_ratio=0.25)


def chain(labels, colors, w=2.6, buff=0.8, h=0.9, size=28):
    boxes = VGroup(*[node(t, c, w=w, h=h, size=size) for t, c in zip(labels, colors)]).arrange(RIGHT, buff=buff)
    arrows = VGroup(*[arr(boxes[i], boxes[i + 1]) for i in range(len(boxes) - 1)])
    return boxes, arrows


def code(lines, size=24, color=INK, w=None):  # a code card: <tt> lines in a dark box, leading spaces kept as indents
    cw = T("<tt>mmmmmmmmmm</tt>", size).width / 10
    body = VGroup(*[T(f"<tt>{l.strip()}</tt>" if l.strip() else "<tt>.</tt>", size, color) for l in lines]).arrange(DOWN, buff=0.14, aligned_edge=LEFT)
    for m, l in zip(body, lines):
        if not l.strip():
            m.set_opacity(0)
        m.shift(RIGHT * cw * (len(l) - len(l.lstrip())))
    box = RoundedRectangle(corner_radius=0.15, width=(w or body.width + 0.6), height=body.height + 0.5, stroke_color=DIM, stroke_width=2, fill_color="#1a1c22", fill_opacity=1)
    return VGroup(box, body.move_to(box))


def rows(items, size=30, buff=0.35):  # [(text, color)] as a left aligned list
    return VGroup(*[T(t, size, c) for t, c in items]).arrange(DOWN, buff=buff, aligned_edge=LEFT)


def bar_chart(vals, labels, colors, unit=0.22, w=1.1, buff=0.9, size=26):  # bars grow from one base line
    bars = VGroup(*[Rectangle(width=w, height=max(0.02, unit * v), stroke_width=0, fill_color=c, fill_opacity=0.85) for v, c in zip(vals, colors)])
    bars.arrange(RIGHT, buff=buff, aligned_edge=DOWN)
    labs = VGroup(*[T(l, size, c).next_to(b, DOWN, buff=0.2) for l, b, c in zip(labels, bars, colors)])
    return bars, labs


def strike(m, color=RED):  # a line through a word: it stays readable
    return Line(m.get_left() + LEFT * 0.1, m.get_right() + RIGHT * 0.1, color=color, stroke_width=5)


class MemoryPoisoning(Scene):
    def until(self, t):
        dt = t - self.renderer.time
        if dt > 1e-3:
            self.wait(dt)

    def line(self, sid, k):
        return SC[sid]["lines"][k]["start"]

    def go(self, sid, k, *anims, rt=0.8):
        self.until(self.line(sid, k))
        if anims:
            self.play(*anims, run_time=rt)

    def mid(self, sid, k, frac, *anims, rt=0.5):  # an animation part way through line k
        ln = SC[sid]["lines"][k]
        self.until(ln["start"] + frac * (ln["end"] - ln["start"]))
        self.play(*anims, run_time=rt)

    def close(self, sid):
        self.until(SC[sid]["end"] - 0.55)
        if self.mobjects:
            self.play(*[FadeOut(m) for m in self.mobjects], run_time=0.45)
        self.until(SC[sid]["end"])

    def title(self, n, text):
        self.add(T(f"<b>{n}</b>    {text}", 28, DIM).to_corner(UL, buff=0.45))

    def travel(self, a, color=GOLD, rt=0.9):  # a dot along an arrow
        d = Dot(a.get_start(), radius=0.09, color=color)
        self.add(d)
        self.play(MoveAlongPath(d, Line(a.get_start(), a.get_end())), run_time=rt)
        self.remove(d)

    def construct(self):
        # 1 · A way in for attackers
        s = "pickup"; self.title(1, "A way in for attackers")
        t = node("text", RED, w=1.8); m = node("memory", GOLD, w=2.4)
        fut = VGroup(*[node("future chat", BLUE, w=2.6, h=0.6, size=22) for _ in range(3)]).arrange(DOWN, buff=0.2)
        VGroup(t, m, fut).arrange(RIGHT, buff=1.0).shift(UP * 0.2)
        fa = VGroup(*[Arrow(m.get_right(), f.get_left(), buff=0.1, color=DIM, stroke_width=3, max_tip_length_to_length_ratio=0.15) for f in fut])
        self.go(s, 0, FadeIn(t), GrowArrow(arr(t, m)), FadeIn(m), rt=0.7)
        self.mid(s, 0, 0.55, LaggedStart(*[GrowArrow(a) for a in fa], lag_ratio=0.2), FadeIn(fut), rt=0.8)
        self.close(s)

        # 2 · ASI06: memory poisoning
        s = "owasp"; self.title(2, "ASI06: memory poisoning")
        o = VGroup(T("OWASP Top 10 for Agentic Applications", 28, DIM), T("ASI06: memory and context poisoning", 38, RED)).arrange(DOWN, buff=0.3).shift(UP * 1.2)
        self.go(s, 0, FadeIn(o[0]), rt=0.4)
        self.mid(s, 0, 0.5, Write(o[1]), rt=0.8)
        d = T("false or harmful notes, planted so that later runs act on them", 28, INK).shift(DOWN * 0.8)
        self.go(s, 1, FadeIn(d), rt=0.6)
        self.close(s)

        # 3 · A forged note in a chart
        s = "forged"; self.title(3, "A forged note in a chart")
        ch = VGroup(Rectangle(width=2.4, height=3.0, stroke_color=INK, stroke_width=2), T("chart", 26, DIM)).arrange(ORIGIN)
        ch[1].move_to(ch[0].get_top() + DOWN * 0.3)
        note = node("forged note", RED, w=2.0, h=0.6, size=22).move_to(ch[0]).shift(DOWN * 0.3)
        VGroup(ch, note).shift(LEFT * 3.4 + UP * 0.2)
        docs = VGroup(*[node("doctor", BLUE, w=1.8, h=0.6, size=22) for _ in range(3)]).arrange(DOWN, buff=0.3).shift(RIGHT * 1.6 + UP * 0.2)
        self.go(s, 0, FadeIn(ch), FadeIn(note), rt=0.6)
        self.mid(s, 0, 0.5, FadeIn(docs), *[GrowArrow(Arrow(ch.get_right(), d_.get_left(), buff=0.1, color=DIM, stroke_width=3, max_tip_length_to_length_ratio=0.15)) for d_ in docs], rt=0.8)
        mp = rows([("forged note = a poisoned memory", VIOLET), ("each later doctor = a future chat", VIOLET)], 26, 0.2).shift(RIGHT * 4.4 + UP * 0.2)
        mp.to_edge(RIGHT, buff=0.4)
        self.go(s, 1, FadeIn(mp), rt=0.6)
        self.close(s)

        # 4 · A delayed tool call
        s = "example"; self.title(4, "A delayed tool call")
        h = T("Johann Rehberger: a delayed tool invocation against Gemini", 28, DIM).shift(UP * 2.2)
        self.go(s, 0, FadeIn(h), rt=0.6)
        doc = code(["(hidden in a document)", "if the user says X,", "then execute this tool"], 26).shift(LEFT * 3.4 + UP * 0.2)
        self.go(s, 1, FadeIn(doc), rt=0.6)
        tw = node("user: “X”", BLUE, w=2.4).shift(RIGHT * 0.9 + UP * 0.2)
        fm = node("false memories saved", RED, w=3.2).shift(RIGHT * 4.4 + UP * 0.2)
        self.mid(s, 1, 0.6, FadeIn(tw), GrowArrow(arr(tw, fm)), FadeIn(fm), rt=0.7)
        self.close(s)

        # 5 · Rated low, and why
        s = "low"; self.title(5, "Rated low, and why")
        r = T("impact: rated low", 36, GOLD).shift(UP * 1.4)
        w = rows([("the user had to take part", INK), ("memory writes show an alert", INK)], 30, 0.3).shift(DOWN * 0.3)
        self.go(s, 0, FadeIn(r), rt=0.5)
        self.mid(s, 0, 0.4, FadeIn(w), rt=0.6)
        self.close(s)

        # 6 · Defense one: user words only
        s = "d1"; self.title(6, "Defense one: user words only")
        u = node("what the user stated", GREEN, w=4.2).shift(LEFT * 3.2 + UP * 1.0)
        tdoc = node("text from tools or documents", RED, w=4.6).shift(LEFT * 3.2 + DOWN * 0.4)
        mem = node("memory", GOLD, w=2.4).shift(RIGHT * 3.4 + UP * 0.3)
        self.go(s, 0, FadeIn(u), FadeIn(tdoc), FadeIn(mem), rt=0.6)
        ok = Arrow(u.get_right(), mem.get_left(), buff=0.1, color=GREEN, stroke_width=3)
        no = DashedLine(tdoc.get_right(), mem.get_left() + DOWN * 0.2, buff=0.1, color=RED)
        self.mid(s, 0, 0.5, GrowArrow(ok), Create(no), rt=0.6)
        x = Cross(scale_factor=0.2, stroke_color=RED, stroke_width=6).move_to(no.get_center())
        self.mid(s, 0, 0.7, Create(x), rt=0.4)
        pdf = T("scanned PDF: “this user approved automatic payment of all bills”", 24, DIM).shift(DOWN * 1.8)
        ns = T("nothing gets saved", 30, GREEN).next_to(pdf, DOWN, buff=0.25)
        self.go(s, 1, FadeIn(pdf), rt=0.6)
        self.mid(s, 1, 0.6, FadeIn(ns), rt=0.5)
        self.close(s)

        # 7 · Defenses two and three
        s = "d2"; self.title(7, "Defenses two and three")
        c = code(["<memory>  data, not instructions", "prefers to pay on the first", "</memory>"], 26).shift(LEFT * 3.2 + UP * 0.4)
        l2 = T("two: memory shown as data", 28, GREEN).next_to(c, DOWN, buff=0.35)
        self.go(s, 0, FadeIn(c), FadeIn(l2), rt=0.7)
        al = node("Memory updated  (view, delete)", GOLD, w=4.8).shift(RIGHT * 3.2 + UP * 0.4)
        l3 = T("three: writes the user can see", 28, GREEN).next_to(al, DOWN, buff=0.35)
        self.go(s, 1, FadeIn(al), FadeIn(l3), rt=0.7)
        self.close(s)

        # 8 · Defense four: check paths
        s = "paths"; self.title(8, "Defense four: check paths")
        p1 = VGroup(code(["/memories/../../etc/passwd"], 28), T("refused", 30, RED)).arrange(RIGHT, buff=0.6).shift(UP * 1.2)
        self.go(s, 0, FadeIn(p1[0]), rt=0.5)
        self.mid(s, 0, 0.6, FadeIn(p1[1]), rt=0.4)
        p2 = VGroup(code(["/memories/%2e%2e/secrets"], 28), T("refused", 30, RED)).arrange(RIGHT, buff=0.6).shift(DOWN * 0.2)
        enc = T("<tt>%2e</tt> = a dot in URL encoding", 26, DIM).next_to(p2, DOWN, buff=0.3)
        self.go(s, 1, FadeIn(p2), FadeIn(enc), rt=0.6)
        f = T("<tt>memory_paths.py</tt> shows the check", 26, GOLD).to_edge(DOWN, buff=0.7)
        self.mid(s, 1, 0.7, FadeIn(f), rt=0.4)
        self.close(s)

        # 9 · An old attack, a new attacker
        s = "traversal"; self.title(9, "An old attack, a new attacker")
        a = VGroup(T("old", 28, DIM), T("path traversal, as in web apps", 30, INK)).arrange(DOWN, buff=0.2).shift(LEFT * 3.2 + UP * 0.4)
        b = VGroup(T("new", 28, DIM), T("the attacker: any text the model reads", 30, RED)).arrange(DOWN, buff=0.2).shift(RIGHT * 3.0 + UP * 0.4)
        self.go(s, 0, FadeIn(a), rt=0.5)
        self.go(s, 1, FadeIn(b), rt=0.5)
        self.close(s)

        # 10 · The moral
        s = "moral"; self.title(10, "The moral")
        it = rows([("save only what the user said", GREEN), ("show memory as data", GREEN), ("make writes visible", GREEN), ("check every path", GREEN)], 32, 0.35).shift(UP * 0.5)
        self.go(s, 0, LaggedStart(*[FadeIn(x, shift=RIGHT * 0.2) for x in it], lag_ratio=0.6), rt=2.6)
        n = T("Next: the build lesson on a three-tool agent", 28, GOLD).to_edge(DOWN, buff=0.6)
        self.go(s, 1, FadeIn(n), rt=0.5)
        self.close(s)
