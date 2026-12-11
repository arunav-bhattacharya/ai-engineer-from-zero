"""3Blue1Brown-style twin of "Make wrong calls hard to write" (w08d2-inputs), Manim CE with LaTeX.
Each scene waits for its narration lines by their start times in the timeline, and is padded to its exact length.
Poka-yoke and absolute file paths: Anthropic, Building effective agents. Out of band values: good_tools.py find_bills; Spring AI ToolContext, LangChain4j invocation parameters.
render: TIMELINE=.../w08d2-inputs.timeline.json manim -r 2560,1440 --fps 30 w08d2-inputs.manim.py HardToGetWrong"""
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


class HardToGetWrong(Scene):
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
        # 1 · A form that takes any text
        s = "pickup"; self.title(1, "A form that takes any text")
        lab = T("amount", 30, DIM); box = Rectangle(width=3.2, height=0.8, stroke_color=INK, stroke_width=2)
        f = VGroup(lab, box).arrange(RIGHT, buff=0.4).shift(UP * 1.2)
        self.go(s, 0, FadeIn(f), rt=0.6)
        w = T("eighty", 32, RED).move_to(box)
        self.mid(s, 0, 0.75, Write(w), rt=0.6)
        g = VGroup(T("a good form:", 30, GREEN), T("digits only", 30, INK)).arrange(RIGHT, buff=0.3).shift(DOWN * 0.6)
        sc = T("A tool schema can do the same.", 32, VIOLET).next_to(g, DOWN, buff=0.5)
        self.go(s, 1, FadeIn(g), rt=0.5)
        self.mid(s, 1, 0.5, FadeIn(sc), rt=0.5)
        self.close(s)

        # 2 · Mistake-proofing
        s = "poka"; self.title(2, "Mistake-proofing")
        pk = VGroup(T("poka-yoke", 48, GOLD), T("a Japanese term for mistake-proofing", 28, INK)).arrange(DOWN, buff=0.25).shift(UP * 1.6)
        self.go(s, 0, FadeIn(pk), rt=0.7)
        adv = T("Change the arguments, so mistakes are harder to make.", 30, GREEN).next_to(pk, DOWN, buff=0.4)
        self.mid(s, 0, 0.6, FadeIn(adv), rt=0.6)
        rel = T("<tt>../src/app.py</tt>", 30, RED); ab = T("<tt>/repo/src/app.py</tt>", 30, GREEN)
        pa = VGroup(rel, ab).arrange(RIGHT, buff=2.0).shift(DOWN * 1.0)
        pa_ = Arrow(rel.get_right(), ab.get_left(), buff=0.2, color=DIM, stroke_width=3)
        self.go(s, 1, FadeIn(rel), rt=0.4)
        self.play(GrowArrow(pa_), FadeIn(ab), run_time=0.6)
        tm = T("more time on the tools than on the prompt", 28, DIM).to_edge(DOWN, buff=0.6)
        self.mid(s, 1, 0.6, FadeIn(tm), rt=0.5)
        self.close(s)

        # 3 · Habit one: enums
        s = "enums"; self.title(3, "Habit one: enums")
        h = T("four habits for tight inputs", 30, DIM).shift(UP * 2.2)
        self.go(s, 0, FadeIn(h), rt=0.5)
        c = code(['"status": {', '    "type": "string",', '    "enum": ["unpaid", "paid", "any"]', "}"], 28).shift(UP * 0.1)
        self.mid(s, 0, 0.4, FadeIn(c), rt=0.7)
        ty = T('“unpiad”: cannot be sent', 30, RED).next_to(c, DOWN, buff=0.45)
        self.go(s, 1, FadeIn(ty), rt=0.6)
        self.close(s)

        # 4 · Habit two: fix the shape
        s = "shape"; self.title(4, "Habit two: fix the shape")
        c1 = code(['"additionalProperties": false'], 30).shift(UP * 1.3)
        n1 = T("forbids every field that the schema does not list", 28, INK).next_to(c1, DOWN, buff=0.3)
        self.go(s, 0, FadeIn(c1), rt=0.6)
        self.mid(s, 0, 0.5, FadeIn(n1), rt=0.5)
        c2 = code(['"strict": true'], 30).shift(DOWN * 0.8)
        fx = T("together: a fixed shape", 32, GREEN).next_to(c2, DOWN, buff=0.4)
        self.go(s, 1, FadeIn(c2), rt=0.5)
        self.mid(s, 1, 0.5, FadeIn(fx), rt=0.5)
        self.close(s)

        # 5 · Habit three: ranges in code
        s = "range"; self.title(5, "Habit three: ranges in code")
        c = code(['"limit": 500'], 32).shift(UP * 1.4 + LEFT * 3)
        sm = VGroup(T("strict mode:", 30, INK), T("an integer, accepted", 30, GREEN)).arrange(DOWN, buff=0.2).next_to(c, RIGHT, buff=1.2)
        self.go(s, 0, FadeIn(c), rt=0.6)
        self.mid(s, 0, 0.55, FadeIn(sm), rt=0.6)
        ck = code(["if not 1 <= limit <= 10:", "    return error(...)"], 28).shift(DOWN * 1.0)
        yc = T("your code checks range and meaning", 30, GOLD).next_to(ck, DOWN, buff=0.35)
        self.go(s, 1, FadeIn(ck), FadeIn(yc), rt=0.6)
        self.close(s)

        # 6 · Habit four: no guessing
        s = "invent"; self.title(6, "Habit four: no guessing")
        r = T("Never ask the model for a value that your code already knows.", 30, GOLD).shift(UP * 2.0)
        self.go(s, 0, Write(r), rt=1.0)
        m = node("model", VIOLET, w=2.2).shift(LEFT * 3.4 + DOWN * 0.3)
        p = code(['"user_id": "u-4821"'], 28).shift(RIGHT * 2.2 + DOWN * 0.3)
        a = arr(m, p)
        inv = T("required, unknown to the model: it makes one up", 28, RED).next_to(VGroup(m, p), DOWN, buff=0.5)
        sp = T("Spring AI warns about this", 26, DIM).to_edge(DOWN, buff=0.5)
        self.go(s, 1, FadeIn(m), FadeIn(sp), rt=0.5)
        self.mid(s, 1, 0.45, GrowArrow(a), FadeIn(p), FadeIn(inv), rt=0.7)
        self.close(s)

        # 7 · A terminal knows its shop
        s = "terminal"; self.title(7, "A terminal knows its shop")
        term = VGroup(node("card terminal", BLUE, w=3.2, h=1.2), T("merchant ID: built in", 26, GOLD))
        term[1].next_to(term[0], DOWN, buff=0.25); term.shift(LEFT * 2.6 + UP * 0.8)
        cu = node("customer", GREEN, w=2.4).shift(RIGHT * 3.0 + UP * 0.8)
        ca = Arrow(cu.get_left(), term[0].get_right(), buff=0.1, color=DIM, stroke_width=3)
        cl = T("card only", 24, DIM).next_to(ca, UP, buff=0.1)
        self.go(s, 0, FadeIn(term), FadeIn(cu), GrowArrow(ca), FadeIn(cl), rt=0.8)
        mp = rows([("terminal = your code", VIOLET), ("merchant ID = user ID", VIOLET), ("customer = the model", VIOLET)], 28, 0.2).shift(DOWN * 1.8)
        self.go(s, 1, LaggedStart(*[FadeIn(x) for x in mp], lag_ratio=0.6), rt=1.8)
        self.close(s)

        # 8 · Values your code owns
        s = "whose"; self.title(8, "Values your code owns")
        vs = VGroup(node("signed-in user", GOLD, w=3.2), node("tenant", GOLD, w=3.2), node("current date", GOLD, w=3.2)).arrange(RIGHT, buff=0.6).shift(UP * 0.6)
        tn = T("tenant: the customer company of a user", 26, DIM).next_to(vs, DOWN, buff=0.5)
        self.go(s, 0, FadeIn(vs[0]), rt=0.5)
        self.mid(s, 0, 0.3, FadeIn(vs[1]), FadeIn(tn), rt=0.5)
        self.mid(s, 0, 0.8, FadeIn(vs[2]), rt=0.5)
        self.close(s)

        # 9 · Out of band
        s = "outofband"; self.title(9, "Out of band")
        fn = code(["def find_bills(payee, status, limit, *, user_id):"], 26).shift(UP * 2.0)
        self.go(s, 0, FadeIn(fn), rt=0.7)
        m = node("model", VIOLET, w=2.2).shift(LEFT * 4.2 + DOWN * 0.2)
        y = node("your code", GOLD, w=2.4).shift(RIGHT * 4.2 + DOWN * 0.2)
        fm = T("payee, status, limit", 28, VIOLET).next_to(m, DOWN, buff=0.3)
        fy = T("user ID, from the login session", 28, GOLD).next_to(y, DOWN, buff=0.3)
        tool = node("<tt>find_bills</tt>", GREEN, w=2.8).shift(DOWN * 0.2)
        self.go(s, 1, FadeIn(tool), FadeIn(m), GrowArrow(arr(m, tool)), FadeIn(fm), rt=0.8)
        ys = Arrow(y.get_left(), tool.get_right(), buff=0.1, color=GOLD, stroke_width=3)
        self.mid(s, 1, 0.45, FadeIn(y), GrowArrow(ys), FadeIn(fy), rt=0.7)
        ns = T("user ID is not in the schema", 28, RED).to_edge(DOWN, buff=1.2)
        self.mid(s, 1, 0.75, FadeIn(ns), rt=0.5)
        jv = T("JVM: Spring AI tool context, LangChain4j invocation parameters", 26, DIM).to_edge(DOWN, buff=0.5)
        self.go(s, 2, FadeIn(jv), rt=0.6)
        self.close(s)

        # 10 · The moral
        s = "moral"; self.title(10, "The moral")
        it = VGroup(*[VGroup(T(a_, 32, GOLD), T(b_, 32, INK)).arrange(RIGHT, buff=0.5) for a_, b_ in
                      [("enums", "for choices"), ("strict mode", "for the shape"), ("your code", "for ranges"), ("your code", "for every value it knows")]]).arrange(DOWN, buff=0.4, aligned_edge=LEFT).shift(UP * 0.3)
        self.go(s, 0, LaggedStart(*[FadeIn(x, shift=RIGHT * 0.2) for x in it], lag_ratio=0.6), rt=3.0)
        n = T("Next: small results, and errors that say what to try", 28, GOLD).to_edge(DOWN, buff=0.6)
        self.go(s, 1, FadeIn(n), rt=0.5)
        self.close(s)
