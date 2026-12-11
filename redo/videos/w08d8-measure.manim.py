"""3Blue1Brown-style twin of "Does the agent beat the pipeline?" (w08d8-measure), Manim CE with LaTeX.
Each scene waits for its narration lines by their start times in the timeline, and is padded to its exact length.
Ferrazzi et al. preprint: GPT-4o agent vs tuned pipeline on four datasets, NDCG@10 55.6 vs 52.8, the pipeline picks better final documents (reranker), agent up to 3.6x cost, about 1.5x time.
render: TIMELINE=.../w08d8-measure.timeline.json manim -r 2560,1440 --fps 30 w08d8-measure.manim.py AgentVsPipeline"""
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


class AgentVsPipeline(Scene):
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
        # 1 · Agent or pipeline?
        s = "pickup"; self.title(1, "Agent or pipeline?")
        a = node("agentic RAG", VIOLET, w=3.4); p = node("fixed pipeline", BLUE, w=3.4)
        VGroup(a, p).arrange(RIGHT, buff=2.0).shift(UP * 0.6)
        vs = T("vs", 34, DIM).move_to(VGroup(a, p))
        self.go(s, 0, FadeIn(a), FadeIn(p), FadeIn(vs), rt=0.6)
        c = T("costs more, does not always win", 30, GOLD).next_to(a, DOWN, buff=0.4)
        self.mid(s, 0, 0.55, FadeIn(c), rt=0.5)
        self.close(s)

        # 2 · Better queries
        s = "study"; self.title(2, "Better queries")
        h = T("Ferrazzi and others (preprint): GPT-4o agent vs a tuned pipeline, 4 datasets", 26, DIM).shift(UP * 2.2)
        self.go(s, 0, FadeIn(h), rt=0.6)
        bars, labs = bar_chart([55.6, 52.8], ["agent: 55.6", "pipeline: 52.8"], [VIOLET, BLUE], unit=0.055, w=1.6, buff=2.4, size=28)
        VGroup(bars, labs).shift(DOWN * 0.8)
        nd = T("NDCG@10, a ranking score", 26, DIM).next_to(bars, UP, buff=0.3)
        self.go(s, 1, FadeIn(nd), GrowFromEdge(bars[0], DOWN), GrowFromEdge(bars[1], DOWN), FadeIn(labs), rt=0.9)
        self.close(s)

        # 3 · Better documents, lower cost
        s = "rerank"; self.title(3, "Better documents, lower cost")
        rr = VGroup(T("pipeline: better final documents", 30, BLUE), T("its reranker: a slower second model that scores the top results again", 24, DIM)).arrange(DOWN, buff=0.2).shift(UP * 1.4)
        self.go(s, 0, FadeIn(rr), rt=0.7)
        cs = VGroup(T("agent cost: up to 3.6x", 32, RED), T("agent time: about 1.5x", 32, RED)).arrange(RIGHT, buff=1.4).shift(DOWN * 0.6)
        self.go(s, 1, FadeIn(cs), rt=0.6)
        self.close(s)

        # 4 · Neither wins everywhere
        s = "verdict"; self.title(4, "Neither wins everywhere")
        q = T("“Neither Enhanced nor Agentic RAG is universally superior.”", 30, GOLD).shift(UP * 1.6)
        en = T("Enhanced RAG = their tuned fixed pipeline", 26, DIM).next_to(q, DOWN, buff=0.3)
        self.go(s, 0, FadeIn(q), rt=0.7)
        self.mid(s, 0, 0.55, FadeIn(en), rt=0.5)
        r = T("one study, one tool: a reason to measure", 32, GREEN).shift(DOWN * 1.0)
        self.go(s, 1, FadeIn(r), rt=0.6)
        self.close(s)

        # 5 · More latency
        s = "azure"; self.title(5, "More latency")
        a = T("Azure docs: agentic retrieval adds latency", 30, INK).shift(UP * 1.4)
        ln = VGroup(Rectangle(width=2.0, height=0.5, stroke_width=0, fill_color=BLUE, fill_opacity=0.8), Rectangle(width=5.0, height=0.5, stroke_width=0, fill_color=VIOLET, fill_opacity=0.8)).arrange(DOWN, buff=0.5, aligned_edge=LEFT).shift(DOWN * 0.4 + RIGHT * 0.6)
        lb = VGroup(T("single query", 26, BLUE).next_to(ln[0], LEFT, buff=0.3), T("agentic", 26, VIOLET).next_to(ln[1], LEFT, buff=0.3))
        self.go(s, 0, FadeIn(a), GrowFromEdge(ln[0], LEFT), GrowFromEdge(ln[1], LEFT), FadeIn(lb), rt=0.9)
        self.close(s)

        # 6 · Two desks, one router
        s = "desks"; self.title(6, "Two desks, one router")
        sl = VGroup(node("request slip", BLUE, w=3.0), T("fast, cheap", 26, BLUE)).arrange(DOWN, buff=0.2).shift(RIGHT * 2.4 + UP * 1.4)
        lb = VGroup(node("reference librarian", VIOLET, w=3.8), T("slow, thorough", 26, VIOLET)).arrange(DOWN, buff=0.2).shift(RIGHT * 2.4 + DOWN * 0.6)
        rt_ = node("who sends each question", GOLD, w=4.0).shift(LEFT * 3.6 + UP * 0.4)
        self.go(s, 0, FadeIn(sl), FadeIn(lb), rt=0.6)
        self.mid(s, 0, 0.6, FadeIn(rt_), GrowArrow(Arrow(rt_.get_right(), sl[0].get_left(), buff=0.1, color=DIM, stroke_width=3)), GrowArrow(Arrow(rt_.get_right(), lb[0].get_left(), buff=0.1, color=DIM, stroke_width=3)), rt=0.7)
        mp = T("slip = pipeline    librarian = agent    the sender = your router", 26, VIOLET).to_edge(DOWN, buff=0.5)
        self.go(s, 1, FadeIn(mp), rt=0.6)
        self.close(s)

        # 7 · Run both on the same cases
        s = "compare"; self.title(7, "Run both on the same cases")
        f = T("<tt>compare.py</tt>: both bots, the same cases", 30, INK).shift(UP * 2.0)
        st = VGroup(*[VGroup(T(f"<b>{i}</b>", 30, GOLD), T(x, 28, INK)).arrange(RIGHT, buff=0.4) for i, x in enumerate(
            ["your existing test set, the same code checks", "compare cases + 3 multi-hop: docs seen and cited", "model calls and seconds per question"], 1)]).arrange(DOWN, buff=0.45, aligned_edge=LEFT).shift(DOWN * 0.3)
        self.go(s, 0, FadeIn(f), FadeIn(st[0]), rt=0.6)
        self.go(s, 1, FadeIn(st[1]), rt=0.5)
        self.mid(s, 1, 0.65, FadeIn(st[2]), rt=0.5)
        self.close(s)

        # 8 · Expect a split
        s = "split"; self.title(8, "Expect a split")
        r = node("router", GOLD, w=2.2).shift(LEFT * 4.4)
        p = node("single-doc questions: pipeline, one call", BLUE, w=6.0, h=0.8, size=26).shift(RIGHT * 1.8 + UP * 1.0)
        a = node("multi-hop and account questions: agent", VIOLET, w=6.0, h=0.8, size=26).shift(RIGHT * 1.8 + DOWN * 1.0)
        self.go(s, 0, FadeIn(r), GrowArrow(Arrow(r.get_right(), p.get_left(), buff=0.1, color=DIM, stroke_width=3)), FadeIn(p), rt=0.7)
        self.go(s, 1, GrowArrow(Arrow(r.get_right(), a.get_left(), buff=0.1, color=DIM, stroke_width=3)), FadeIn(a), rt=0.6)
        self.close(s)

        # 9 · The moral
        s = "moral"; self.title(9, "The moral")
        m = T("Measure both bots on the same evals.", 34, GREEN).shift(UP * 1.0)
        r = T("Route each kind of question to the one that wins.", 32, GOLD).shift(DOWN * 0.2)
        self.go(s, 0, FadeIn(m), rt=0.6)
        self.mid(s, 0, 0.5, FadeIn(r), rt=0.6)
        n = T("Next: LangGraph hands-on", 30, GOLD).to_edge(DOWN, buff=0.6)
        self.go(s, 1, FadeIn(n), rt=0.5)
        self.close(s)
