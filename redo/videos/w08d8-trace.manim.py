"""3Blue1Brown-style twin of "The agent writes its own searches" (w08d8-trace), Manim CE with LaTeX.
Each scene waits for its narration lines by their start times in the timeline, and is padded to its exact length.
search_policies takes 1 to 3 queries, hybrid search per query, RRF fusion; WEAK note, one retry; IRCoT: up to 21 points retrieval, 15 points answers on four multi-hop datasets.
render: TIMELINE=.../w08d8-trace.timeline.json manim -r 2560,1440 --fps 30 w08d8-trace.manim.py AgentQueries"""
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


class AgentQueries(Scene):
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
        # 1 · The model writes the queries
        s = "pickup"; self.title(1, "The model writes the queries")
        old = VGroup(T("before", 26, DIM), node("your code: a standalone rewrite", DIM, w=5.0, h=0.8, size=26)).arrange(DOWN, buff=0.2).shift(LEFT * 3.2 + UP * 1.0)
        new = VGroup(T("now", 26, GREEN), node("the model: queries as tool arguments", GREEN, w=5.6, h=0.8, size=26)).arrange(DOWN, buff=0.2).shift(RIGHT * 3.0 + UP * 1.0)
        self.go(s, 0, FadeIn(old), rt=0.6)
        self.mid(s, 0, 0.55, FadeIn(new), rt=0.6)
        fu = VGroup(T("“and on weekends?”", 30, INK), T("a full query, no separate rewrite call", 28, GREEN)).arrange(RIGHT, buff=0.8).shift(DOWN * 1.2)
        fa = Arrow(fu[0].get_right(), fu[1].get_left(), buff=0.15, color=DIM, stroke_width=3)
        self.go(s, 1, FadeIn(fu[0]), rt=0.5)
        self.mid(s, 1, 0.5, GrowArrow(fa), FadeIn(fu[1]), rt=0.6)
        self.close(s)

        # 2 · One to three queries
        s = "tool"; self.title(2, "One to three queries")
        c = code(['search_policies(queries=[', '    "returned payment retry",', '    "returned payment fee"])'], 26).shift(UP * 1.4)
        self.go(s, 0, FadeIn(c), rt=0.7)
        ls = VGroup(*[VGroup(*[Rectangle(width=1.4, height=0.25, stroke_width=0, fill_color=col, fill_opacity=0.7) for _ in range(4)]).arrange(DOWN, buff=0.08) for col in [BLUE, VIOLET]]).arrange(RIGHT, buff=0.5).shift(LEFT * 2.6 + DOWN * 1.0)
        ll = T("hybrid search per query", 24, DIM).next_to(ls, DOWN, buff=0.2)
        fused = VGroup(*[Rectangle(width=1.6, height=0.25, stroke_width=0, fill_color=GREEN, fill_opacity=0.8) for _ in range(4)]).arrange(DOWN, buff=0.08).shift(RIGHT * 2.8 + DOWN * 1.0)
        fl = T("RRF: high in several lists rises", 24, GREEN).next_to(fused, DOWN, buff=0.2)
        self.go(s, 1, FadeIn(ls), FadeIn(ll), rt=0.6)
        self.mid(s, 1, 0.5, GrowArrow(arr(ls, fused)), FadeIn(fused), FadeIn(fl), rt=0.7)
        self.close(s)

        # 3 · A WEAK note, then one retry
        s = "weak"; self.title(3, "A WEAK note, then one retry")
        b = VGroup(T("before", 26, DIM), T("best similarity under a threshold: refuse", 28, INK)).arrange(DOWN, buff=0.15).shift(UP * 1.8)
        self.go(s, 0, FadeIn(b), rt=0.5)
        wk = node("WEAK, no chunks", GOLD, w=3.4).shift(UP * 0.3)
        why = T("weak chunks invite the model to guess", 26, DIM).next_to(wk, DOWN, buff=0.2)
        self.mid(s, 0, 0.5, FadeIn(wk), FadeIn(why), rt=0.6)
        bx, ar = chain(["search", "WEAK", "retry, other words", "WEAK: exact refusal"], [BLUE, GOLD, BLUE, RED], w=2.7, buff=0.45, h=0.75, size=24)
        VGroup(bx, ar).shift(DOWN * 1.6)
        self.go(s, 1, LaggedStart(*[FadeIn(x) for x in bx], lag_ratio=0.4), Create(ar), rt=1.6)
        self.close(s)

        # 4 · Back to the shelf
        s = "shelf"; self.title(4, "Back to the shelf")
        lib = node("librarian", BLUE, w=2.4).shift(LEFT * 4.2 + UP * 0.6)
        b1 = node("book 1: “returned payment”", INK, w=4.4).shift(RIGHT * 1.6 + UP * 1.4)
        b2 = node("fee schedule", GREEN, w=3.0).shift(RIGHT * 1.6 + DOWN * 0.2)
        self.go(s, 0, FadeIn(lib), GrowArrow(arr(lib, b1)), FadeIn(b1), rt=0.7)
        self.mid(s, 0, 0.6, GrowArrow(arr(lib, b2)), FadeIn(b2), rt=0.7)
        mp = rows([("each trip to the shelf = a search", VIOLET), ("what the first book says decides the next trip", VIOLET)], 26, 0.2).to_edge(DOWN, buff=0.6)
        self.go(s, 1, FadeIn(mp), rt=0.6)
        self.close(s)

        # 5 · A multi-hop question
        s = "route"; self.title(5, "A multi-hop question")
        q = T("“My payment PAY-0043 failed. Will you try it again?”", 30, INK).shift(UP * 1.8)
        self.go(s, 0, FadeIn(q), rt=0.6)
        h = T("one result first, then you know what to search next", 26, DIM).next_to(q, DOWN, buff=0.3)
        self.mid(s, 0, 0.25, FadeIn(h), rt=0.4)
        r = node("router", GOLD, w=2.2).shift(LEFT * 5.0 + DOWN * 0.8)
        lb = node("label: account", GOLD, w=3.2).shift(LEFT * 1.6 + DOWN * 0.8)
        tl = VGroup(*[node("tool", GREEN, w=1.0, h=0.55, size=20) for _ in range(5)]).arrange(RIGHT, buff=0.12).shift(RIGHT * 3.6 + DOWN * 0.8)
        self.go(s, 1, FadeIn(r), GrowArrow(arr(r, lb)), FadeIn(lb), rt=0.7)
        self.mid(s, 1, 0.6, GrowArrow(arr(lb, tl)), FadeIn(tl), rt=0.6)
        self.close(s)

        # 6 · Status first
        s = "status"; self.title(6, "Status first")
        c1 = node("call 1: payment status", BLUE, w=4.4).shift(LEFT * 2.6 + UP * 1.2)
        lg = T("user ID from login: only this user's payments", 26, DIM).next_to(c1, DOWN, buff=0.25)
        self.go(s, 0, FadeIn(c1), rt=0.6)
        self.mid(s, 0, 0.6, FadeIn(lg), rt=0.5)
        st = node("status: failed", RED, w=3.0).shift(RIGHT * 3.6 + UP * 1.2)
        nx = node("now search: returned payments", GREEN, w=5.0).shift(DOWN * 1.3)
        self.go(s, 1, GrowArrow(arr(c1, st)), FadeIn(st), rt=0.6)
        self.mid(s, 1, 0.55, FadeIn(nx), rt=0.5)
        self.close(s)

        # 7 · Two queries, two citations
        s = "cite"; self.title(7, "Two queries, two citations")
        qs = VGroup(node("query: retry rule", BLUE, w=3.4, h=0.75, size=24), node("query: fee", BLUE, w=3.4, h=0.75, size=24)).arrange(DOWN, buff=0.3).shift(LEFT * 4.0 + UP * 0.8)
        dr = node("draft cites 2 chunk IDs", VIOLET, w=4.0).shift(RIGHT * 0.4 + UP * 0.8)
        self.go(s, 0, FadeIn(qs), rt=0.6)
        self.mid(s, 0, 0.6, GrowArrow(arr(qs, dr)), FadeIn(dr), rt=0.6)
        ok = node("finish: IDs confirmed, checker YES", GREEN, w=5.0, h=0.8, size=24).shift(RIGHT * 2.4 + DOWN * 0.7)
        rp = T("“Returned payments get no retry. Each one costs $25.”", 28, INK).to_edge(DOWN, buff=0.6)
        self.go(s, 1, FadeIn(ok), rt=0.6)
        self.mid(s, 1, 0.55, FadeIn(rp), rt=0.6)
        self.close(s)

        # 8 · What the old bot misses
        s = "gap"; self.title(8, "What the old bot misses")
        o = VGroup(T("old bot", 30, DIM), T("one search, the raw question", 26, INK), T("never looks up the payment", 26, RED)).arrange(DOWN, buff=0.2).shift(LEFT * 3.2 + UP * 0.6)
        a = VGroup(T("agent", 30, GREEN), T("knows: this payment failed", 26, INK), T("pays extra calls for that", 26, GOLD)).arrange(DOWN, buff=0.2).shift(RIGHT * 3.2 + UP * 0.6)
        self.go(s, 0, FadeIn(o), rt=0.6)
        self.go(s, 1, FadeIn(a), rt=0.6)
        self.close(s)

        # 9 · Search after each step
        s = "ircot"; self.title(9, "Search after each step")
        st = VGroup(*[VGroup(node("reason", VIOLET, w=1.7, h=0.65, size=22), node("search", BLUE, w=1.7, h=0.65, size=22)).arrange(DOWN, buff=0.2) for _ in range(4)]).arrange(RIGHT, buff=0.6).shift(UP * 1.0)
        ir = T("IRCoT: a new search after each reasoning step", 28, INK).next_to(st, UP, buff=0.4)
        self.go(s, 0, FadeIn(ir), rt=0.5)
        self.mid(s, 0, 0.4, LaggedStart(*[FadeIn(x) for x in st], lag_ratio=0.3), rt=1.4)
        bars, labs = bar_chart([21, 15], ["retrieval: up to +21 points", "answers: up to +15 points"], [GREEN, GREEN], unit=0.07, w=1.2, buff=3.0, size=26)
        VGroup(bars, labs).shift(DOWN * 1.9)
        self.go(s, 1, GrowFromEdge(bars[0], DOWN), GrowFromEdge(bars[1], DOWN), FadeIn(labs), rt=0.8)
        self.close(s)

        # 10 · The moral
        s = "moral"; self.title(10, "The moral")
        it = rows([("the model writes the queries, one per part", GREEN), ("a weak result gets one retry", GOLD), ("a second hop can depend on the first", BLUE)], 32, 0.4).shift(UP * 0.5)
        self.go(s, 0, LaggedStart(*[FadeIn(x, shift=RIGHT * 0.2) for x in it], lag_ratio=0.7), rt=2.4)
        n = T("Next: enough evidence, hard limits, citations that work", 28, GOLD).to_edge(DOWN, buff=0.6)
        self.go(s, 1, FadeIn(n), rt=0.5)
        self.close(s)
