"""3Blue1Brown-style twin of "How many tools, and safe writes" (w08d2-limits), Manim CE with LaTeX.
Each scene waits for its narration lines by their start times in the timeline, and is padded to its exact length.
OpenAI: fewer than 20 functions (a soft suggestion). Claude tool search page: selection gets worse past 30 to 50 tools; 5 MCP servers about 55,000 tokens of definitions; tool search from 10 tools on.
render: TIMELINE=.../w08d2-limits.timeline.json manim -r 2560,1440 --fps 30 w08d2-limits.manim.py ToolLimits"""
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


class ToolLimits(Scene):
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
        # 1 · How many tools?
        s = "pickup"; self.title(1, "How many tools?")
        ag = node("one agent", VIOLET, w=2.8).shift(UP * 0.4)
        tl = VGroup(*[node("tool", GREEN, w=1.1, h=0.55, size=20) for _ in range(12)]).arrange_in_grid(rows=2, cols=6, buff=0.25).next_to(ag, DOWN, buff=0.7)
        self.go(s, 0, FadeIn(ag), LaggedStart(*[FadeIn(x) for x in tl], lag_ratio=0.1), rt=1.2)
        q = T("How many can it handle?", 36, GOLD).next_to(ag, UP, buff=0.6)
        self.mid(s, 0, 0.7, FadeIn(q), rt=0.5)
        d = T("It depends on the model.", 32, INK).to_edge(DOWN, buff=0.6)
        self.go(s, 1, FadeIn(d), rt=0.4)
        self.close(s)

        # 2 · It depends on the model
        s = "counts"; self.title(2, "It depends on the model")
        nl = NumberLine(x_range=[0, 50, 10], length=10, include_numbers=True, font_size=26, color=DIM).shift(DOWN * 0.4)
        self.go(s, 0, Create(nl), rt=0.6)
        oa = VGroup(T("OpenAI: fewer than 20", 26, BLUE), T("a soft suggestion", 22, DIM)).arrange(DOWN, buff=0.1).next_to(nl.n2p(20), UP, buff=0.7)
        oam = Line(nl.n2p(20) + UP * 0.1, oa.get_bottom(), color=BLUE, stroke_width=2)
        self.mid(s, 0, 0.35, FadeIn(oa), Create(oam), rt=0.6)
        cz = Rectangle(width=nl.n2p(50)[0] - nl.n2p(30)[0], height=0.35, stroke_width=0, fill_color=RED, fill_opacity=0.5).move_to((nl.n2p(30) + nl.n2p(50)) / 2)
        cl = T("Claude: tool choice gets worse past 30 to 50", 26, RED).next_to(cz, DOWN, buff=0.7).align_to(cz, RIGHT)
        sm = Rectangle(width=nl.n2p(5)[0] - nl.n2p(3)[0], height=0.35, stroke_width=0, fill_color=GREEN, fill_opacity=0.7).move_to((nl.n2p(3) + nl.n2p(5)) / 2)
        sl = T("small local models: 3 to 5", 26, GREEN).next_to(sm, UP, buff=2.0).align_to(sm, LEFT)
        slm = Line(sm.get_top(), sl.get_bottom(), color=GREEN, stroke_width=2)
        self.go(s, 1, FadeIn(cz), FadeIn(cl), rt=0.6)
        self.mid(s, 1, 0.65, FadeIn(sm), FadeIn(sl), Create(slm), rt=0.6)
        self.close(s)

        # 3 · Definitions cost tokens
        s = "cost"; self.title(3, "Definitions cost tokens")
        call = node("every call", BLUE, w=2.6).shift(LEFT * 4.2 + UP * 1.0)
        defs = VGroup(*[Rectangle(width=4.4, height=0.28, stroke_width=0, fill_color=GOLD, fill_opacity=0.7) for _ in range(5)]).arrange(DOWN, buff=0.1).shift(RIGHT * 1.6 + UP * 1.0)
        dl = T("tool definitions, sent each time", 26, GOLD).next_to(defs, UP, buff=0.2)
        self.go(s, 0, FadeIn(call), LaggedStart(*[FadeIn(d_) for d_ in defs], lag_ratio=0.15), FadeIn(dl), GrowArrow(arr(call, defs)), rt=1.0)
        n = T("5 MCP servers: about 55,000 tokens of definitions", 32, RED).shift(DOWN * 0.9)
        self.mid(s, 0, 0.6, Write(n), rt=0.9)
        mc = T("MCP, the Model Context Protocol: a standard plug for ready-made tools", 26, DIM).to_edge(DOWN, buff=0.6)
        self.go(s, 1, FadeIn(mc), rt=0.6)
        self.close(s)

        # 4 · A parts counter
        s = "counter"; self.title(4, "A parts counter")
        cat = node("catalog", VIOLET, w=2.4, h=1.2).shift(LEFT * 4.2 + UP * 0.6)
        clerk = node("clerk", BLUE, w=2.0).shift(UP * 0.6)
        part = node("one part", GREEN, w=2.2).shift(RIGHT * 4.0 + UP * 0.6)
        shelf = VGroup(*[Square(0.4, stroke_color=DIM, stroke_width=1.5) for _ in range(18)]).arrange_in_grid(rows=3, cols=6, buff=0.08).next_to(clerk, DOWN, buff=0.6)
        sl = T("the store room", 22, DIM).next_to(shelf, DOWN, buff=0.15)
        self.go(s, 0, FadeIn(clerk), FadeIn(shelf), FadeIn(sl), rt=0.6)
        a1 = Arrow(clerk.get_left(), cat.get_right(), buff=0.1, color=DIM, stroke_width=3)
        self.mid(s, 0, 0.5, FadeIn(cat), GrowArrow(a1), rt=0.6)
        self.mid(s, 0, 0.8, FadeIn(part), GrowArrow(arr(clerk, part)), shelf[8].animate.set_fill(GREEN, 0.8), rt=0.6)
        mp = rows([("catalog = a search tool", VIOLET), ("parts = the tool definitions", VIOLET)], 28, 0.2).to_edge(DOWN, buff=0.45).shift(RIGHT * 3.4)
        self.go(s, 1, FadeIn(mp), rt=0.6)
        self.close(s)

        # 5 · Tool search
        s = "search"; self.title(5, "Tool search")
        m = node("model", VIOLET, w=2.2).shift(LEFT * 4.4 + UP * 0.4)
        st = node("tool search", GOLD, w=2.8).shift(LEFT * 0.8 + UP * 0.4)
        self.go(s, 0, FadeIn(m), FadeIn(st), GrowArrow(arr(m, st)), rt=0.7)
        all_ = VGroup(*[Rectangle(width=0.5, height=0.5, stroke_color=DIM, stroke_width=1.5) for _ in range(12)]).arrange_in_grid(rows=3, cols=4, buff=0.12).shift(RIGHT * 3.6 + UP * 0.4)
        self.mid(s, 0, 0.5, FadeIn(all_), GrowArrow(arr(st, all_)), rt=0.6)
        ld = T("only these load in full", 28, GREEN).next_to(all_, DOWN, buff=0.35)
        self.go(s, 1, all_[2].animate.set_fill(GREEN, 0.8), all_[7].animate.set_fill(GREEN, 0.8), FadeIn(ld), rt=0.6)
        tn = T("suggested from 10 tools on", 30, GOLD).to_edge(DOWN, buff=0.8)
        self.mid(s, 1, 0.5, FadeIn(tn), rt=0.5)
        self.close(s)

        # 6 · Rule one: safe to repeat
        s = "idem"; self.title(6, "Rule one: safe to repeat")
        h = T("Tools that write: two rules from payments", 30, DIM).shift(UP * 2.2)
        self.go(s, 0, FadeIn(h), rt=0.5)
        c1 = node("pay bill", GOLD, w=2.2); c2 = node("pay bill (again)", GOLD, w=3.0)
        VGroup(c1, c2).arrange(RIGHT, buff=0.5).shift(LEFT * 2.5 + UP * 0.3)
        eff = node("one payment", GREEN, w=2.8).shift(RIGHT * 3.8 + UP * 0.3)
        ea = VGroup(Arrow(c2.get_right(), eff.get_left(), buff=0.1, color=DIM, stroke_width=3))
        self.go(s, 1, FadeIn(c1), rt=0.4)
        self.mid(s, 1, 0.3, FadeIn(c2), rt=0.5)
        self.mid(s, 1, 0.55, GrowArrow(ea[0]), FadeIn(eff), rt=0.6)
        idm = T("idempotent: two runs have the effect of one run", 32, GREEN).shift(DOWN * 1.4)
        self.mid(s, 1, 0.75, Write(idm), rt=0.8)
        self.close(s)

        # 7 · Idempotency keys
        s = "stripe"; self.title(7, "Idempotency keys")
        k1 = VGroup(T("key K1, amount 50", 28, INK), T("charged", 28, GREEN)).arrange(RIGHT, buff=1.0)
        k2 = VGroup(T("key K1, amount 50", 28, INK), T("same result, no new charge", 28, GREEN)).arrange(RIGHT, buff=1.0)
        k3 = VGroup(T("key K1, amount 90", 28, INK), T("error", 28, RED)).arrange(RIGHT, buff=1.0)
        ks = VGroup(k1, k2, k3).arrange(DOWN, buff=0.45, aligned_edge=LEFT).shift(UP * 0.6)
        self.go(s, 0, FadeIn(k1), rt=0.5)
        self.mid(s, 0, 0.3, FadeIn(k2), rt=0.5)
        self.mid(s, 0, 0.6, FadeIn(k3), rt=0.5)
        sd = T("A key never holds sensitive data.", 30, GOLD).to_edge(DOWN, buff=0.9)
        self.go(s, 1, FadeIn(sd), rt=0.5)
        self.close(s)

        # 8 · Rule two: a person approves
        s = "person"; self.title(8, "Rule two: a person approves")
        ag = node("agent", VIOLET, w=2.2).shift(LEFT * 4.4 + UP * 0.4)
        pr = node("person", GOLD, w=2.2).shift(UP * 0.4)
        mv = node("refund or payment", GREEN, w=3.4).shift(RIGHT * 4.0 + UP * 0.4)
        self.go(s, 0, FadeIn(ag), FadeIn(mv), rt=0.5)
        self.mid(s, 0, 0.5, FadeIn(pr), GrowArrow(arr(ag, pr)), GrowArrow(arr(pr, mv)), rt=0.7)
        sp = T("Stripe MCP server: human confirmation first", 26, DIM).next_to(VGroup(ag, mv), DOWN, buff=0.7)
        self.mid(s, 0, 0.75, FadeIn(sp), rt=0.5)
        ln = T("a link, approved within 24 hours", 30, GOLD).to_edge(DOWN, buff=0.8)
        self.go(s, 1, FadeIn(ln), rt=0.5)
        self.close(s)

        # 9 · What needs a yes
        s = "confirm"; self.title(9, "What needs a yes")
        g = T("GPT-6 guide: confirm first for", 28, DIM).shift(UP * 2.2)
        it = VGroup(*[node(x, GOLD, w=3.2, h=0.75, size=24) for x in ["external writes", "destructive actions", "purchases", "a wider scope"]]).arrange_in_grid(rows=2, cols=2, buff=(0.5, 0.3)).shift(UP * 0.7)
        self.go(s, 0, FadeIn(g), LaggedStart(*[FadeIn(x) for x in it], lag_ratio=0.35), rt=1.6)
        sp = T("Spring AI: give risky tools only to the call that needs them, never by default", 26, GREEN).to_edge(DOWN, buff=1.0)
        self.go(s, 1, FadeIn(sp), rt=0.6)
        self.close(s)

        # 10 · The moral
        s = "moral"; self.title(10, "The moral")
        it = rows([("a small tool set, or tool search", GREEN), ("every write safe to repeat", GREEN), ("a person in front of every money move", GOLD)], 34, 0.45).shift(UP * 0.6)
        self.go(s, 0, LaggedStart(*[FadeIn(x, shift=RIGHT * 0.2) for x in it], lag_ratio=0.8), rt=3.0)
        n = T("Next: The agent loop", 30, GOLD).to_edge(DOWN, buff=0.6)
        self.go(s, 1, FadeIn(n), rt=0.5)
        self.close(s)
