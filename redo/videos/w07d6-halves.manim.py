"""3Blue1Brown-style twin of "Two halves, and four retrieval numbers" (w07d6-halves), Manim CE with LaTeX.
Each scene waits for its narration lines by their start times in the timeline, and is padded to its exact length.
render: TIMELINE=.../w07d6-halves.timeline.json manim -r 2560,1440 --fps 30 w07d6-halves.manim.py TwoHalves"""
import json, os
from manim import *

TL = json.load(open(os.environ["TIMELINE"]))
SC = {s["id"]: s for s in TL["scenes"]}
BG, INK, DIM = "#0f1013", "#ece6da", "#6b6f7a"
BLUE, GREEN, RED, GOLD, VIOLET = "#58c4dd", "#83c167", "#fc6255", "#f0c674", "#b294f0"
config.background_color = BG

# Scripts write plain text with a little markup; tex() turns it into LaTeX, so "$10" stays a price, not math.
TEX_ESC = {"\\": r"\textbackslash{}", "&": r"\&", "%": r"\%", "$": r"\$", "#": r"\#", "_": r"\_",
           "{": r"\{", "}": r"\}", "~": r"\textasciitilde{}", "^": r"\textasciicircum{}"}
TEX_SUB = [("<b>", r"\textbf{"), ("</b>", "}"), ("<i>", r"\emph{"), ("</i>", "}"), ("<tt>", r"\texttt{"), ("</tt>", "}"),
           ("“", "``"), ("”", "''"), ("’", "'"), ("→", r"$\rightarrow$"), ("←", r"$\leftarrow$"), ("⇒", r"$\Rightarrow$"),
           ("≠", r"$\neq$"), ("≤", r"$\leq$"), ("|", r"$|$"), ("    ", r"\quad "), (">", r"$>$")]


def tex(s):
    s = "".join(TEX_ESC.get(c, c) for c in s)
    for a, b in TEX_SUB:
        s = s.replace(a, b)
    return s


def T(s, size=36, color=INK):
    return Tex(tex(s), font_size=size, color=color)


def person(color, r=0.3):
    return VGroup(Circle(r, color=color, fill_opacity=0.3), RoundedRectangle(corner_radius=0.2, width=r * 2.8, height=r * 2.6, color=color, fill_opacity=0.15)).arrange(DOWN, buff=0.08)


def mark(ok, size=36):
    return Tex(r"$\checkmark$", font_size=size, color=GREEN) if ok else Tex(r"$\times$", font_size=size + 6, color=RED)


def says(text, color=BLUE, size=30, w=None):
    """A bot answer: the text in a rounded box with the bot's colour."""
    t = T(text, size, color)
    box = RoundedRectangle(corner_radius=0.16, width=(w or t.width + 0.6), height=t.height + 0.45, stroke_color=color, stroke_width=2.5, fill_color=color, fill_opacity=0.08)
    return VGroup(box, t.move_to(box))


def box(label, color=BLUE, w=None, size=28):
    """A step of the bot: a rounded box with its name inside."""
    t = T(label, size, color)
    b = RoundedRectangle(corner_radius=0.14, width=(w or t.width + 0.5), height=0.8, stroke_color=color, stroke_width=2.5, fill_color=color, fill_opacity=0.1)
    return VGroup(b, t.move_to(b))


class TwoHalves(Scene):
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

    def close(self, sid):
        self.until(SC[sid]["end"] - 0.55)
        if self.mobjects:
            self.play(*[FadeOut(m) for m in self.mobjects], run_time=0.45)
        self.until(SC[sid]["end"])

    def title(self, n, text):
        self.add(T(f"<b>{n}</b>    {text}", 28, DIM).to_corner(UL, buff=0.45))

    def arrow(self, a, b, color=DIM):
        return Arrow(a.get_right(), b.get_left(), buff=0.15, stroke_width=3, color=color, max_tip_length_to_length_ratio=0.15)

    def row(self, labels, colors, buff=0.75):
        bs = VGroup(*[box(l, c) for l, c in zip(labels, colors)]).arrange(RIGHT, buff=buff)
        ar = VGroup(*[self.arrow(bs[i], bs[i + 1]) for i in range(len(bs) - 1)])
        return bs, ar

    def construct(self):
        # 1 · The question
        s = "ask"; self.title(1, "The question")
        ch = T("one setting changed", 32, GOLD).to_edge(UP, buff=1.2)
        base = Line(LEFT * 1.6, RIGHT * 1.6, color=DIM).shift(DOWN * 0.6 + LEFT * 3.2)
        before = Rectangle(width=0.9, height=2.2, stroke_color=GREEN, fill_color=GREEN, fill_opacity=0.3).next_to(base, UP, buff=0).shift(LEFT * 0.7)
        after = Rectangle(width=0.9, height=1.0, stroke_color=RED, fill_color=RED, fill_opacity=0.3).next_to(base, UP, buff=0).shift(RIGHT * 0.7)
        lab = VGroup(T("before", 24, DIM).next_to(before, DOWN, buff=0.5), T("after", 24, DIM).next_to(after, DOWN, buff=0.5))
        cap = T("the answer score", 28, INK).next_to(base, DOWN, buff=0.95)
        self.go(s, 0, FadeIn(ch), Create(base), GrowFromEdge(before, DOWN), FadeIn(lab[0]), FadeIn(cap), rt=1.0)
        self.play(GrowFromEdge(after, DOWN), FadeIn(lab[1]), run_time=0.7)
        tries = VGroup(T("prompt, version 2: no better", 30, RED), T("prompt, version 3: no better", 30, RED)).arrange(DOWN, aligned_edge=LEFT, buff=0.3).shift(RIGHT * 2.6 + UP * 0.4)
        self.go(s, 1, FadeIn(tries[0], shift=RIGHT * 0.2))
        self.play(FadeIn(tries[1], shift=RIGHT * 0.2), run_time=0.6)
        q = T("Which half broke: search, or the model?", 38).to_edge(DOWN, buff=1.1)
        self.go(s, 2, FadeIn(q))
        self.go(s, 3, FadeIn(T("One score cannot say. Two scores can.", 30, GREEN).to_edge(DOWN, buff=0.45)))
        self.close(s)

        # 2 · One score for both
        s = "pain"; self.title(2, "One score for both")
        bs, ar = self.row(["question", "search", "chunks", "LLM", "answer"], [GOLD, BLUE, GOLD, VIOLET, GREEN], buff=0.8)
        VGroup(bs, ar).shift(UP * 1.2)
        self.go(s, 0, LaggedStart(*[FadeIn(b) for b in bs], lag_ratio=0.3), LaggedStart(*[GrowArrow(a) for a in ar], lag_ratio=0.3), rt=1.6)
        br = Brace(bs[4], DOWN, color=GOLD)
        bt = T("every eval so far grades this", 28, GOLD).next_to(br, DOWN, buff=0.15)
        self.go(s, 1, GrowFromCenter(br), FadeIn(bt))
        m1 = T("search missed a chunk?", 28, RED).next_to(bs[1], DOWN, buff=1.4)
        m2 = T("the LLM misused one?", 28, RED).next_to(bs[3], DOWN, buff=1.4).shift(DOWN * 0.7)
        self.go(s, 2, FadeIn(m1), Indicate(bs[1], color=RED))
        self.play(FadeIn(m2), Indicate(bs[3], color=RED), run_time=0.7)
        self.go(s, 3, FadeIn(T("a prompt fix, for a bug that lives in search", 30, RED).to_edge(DOWN, buff=1.1)))
        self.go(s, 4, FadeIn(T("Wish: a second score, for search alone.", 34, GREEN).to_edge(DOWN, buff=0.45)))
        self.close(s)

        # 3 · Ask the judge
        s = "break"; self.title(3, "Ask the judge")
        ins = VGroup(box("the answer", GREEN), box("the chunks", GOLD)).arrange(DOWN, buff=0.5).shift(LEFT * 3.6 + UP * 0.8)
        jd = box("one judge", VIOLET).shift(UP * 0.8)
        ar = VGroup(*[Arrow(b.get_right(), jd.get_left(), buff=0.15, stroke_width=3, color=DIM, max_tip_length_to_length_ratio=0.12) for b in ins])
        q = T("“Is this good?”", 34, VIOLET).next_to(jd, UP, buff=0.5)
        self.go(s, 0, FadeIn(ins), GrowArrow(ar[0]), GrowArrow(ar[1]), FadeIn(jd), rt=1.0)
        self.play(Write(q), run_time=0.7)
        vd = VGroup(mark(False), T("FAIL · but why?", 32, RED)).arrange(RIGHT, buff=0.2).next_to(jd, RIGHT, buff=0.9)
        why = VGroup(T("search missed a chunk?", 28, GOLD), T("the LLM ignored a chunk?", 28, GOLD)).arrange(DOWN, aligned_edge=LEFT, buff=0.2).next_to(vd, DOWN, buff=0.35).align_to(vd, LEFT)
        self.go(s, 1, FadeIn(vd))
        self.play(LaggedStart(*[FadeIn(w) for w in why], lag_ratio=0.5), run_time=1.0)
        cost = T("a model call per case    ·    the verdict changes from run to run", 30, GOLD).shift(DOWN * 1.6)
        self.go(s, 2, FadeIn(cost))
        self.go(s, 3, FadeIn(T("Which half? The guess only moved into a prompt.", 32, RED).to_edge(DOWN, buff=0.5)))
        self.close(s)

        # 4 · Time each hop
        s = "analogy"; self.title(4, "Time each hop")
        bs, ar = self.row(["payment", "gateway", "service", "database query"], [GOLD, BLUE, BLUE, VIOLET], buff=0.9)
        VGroup(bs, ar).shift(UP * 1.4)
        tot = T("total: slow", 30, RED).next_to(VGroup(bs, ar), DOWN, buff=0.45)
        self.go(s, 0, LaggedStart(*[FadeIn(b) for b in bs], lag_ratio=0.3), LaggedStart(*[GrowArrow(a) for a in ar], lag_ratio=0.3), rt=1.4)
        self.play(FadeIn(tot), run_time=0.5)
        hops = VGroup(T("fast", 26, GREEN).next_to(ar[0], UP, buff=0.15), T("fast", 26, GREEN).next_to(ar[1], UP, buff=0.15), T("slow", 26, RED).next_to(ar[2], UP, buff=0.15))
        self.go(s, 1, LaggedStart(*[FadeIn(h, shift=DOWN * 0.1) for h in hops], lag_ratio=0.5), rt=1.4)
        maps = VGroup(T("payment → the question", 30, VIOLET), T("hop 1 → search", 30, VIOLET), T("hop 2 → the LLM", 30, VIOLET)).arrange(DOWN, aligned_edge=LEFT, buff=0.2).shift(DOWN * 1.2 + LEFT * 3.0)
        self.go(s, 2, LaggedStart(*[FadeIn(m, shift=RIGHT * 0.2) for m in maps], lag_ratio=0.6), rt=1.8)
        self.go(s, 3, FadeIn(T("timings per hop → the two scores", 30, GREEN).shift(DOWN * 1.2 + RIGHT * 2.9)))
        self.go(s, 4, FadeIn(T("Breaks: a missing chunk also ruins the answer.", 32, RED).to_edge(DOWN, buff=0.45)))
        self.close(s)

        # 5 · Make a guess
        s = "predict"; self.title(5, "Make a guess")
        qt = VGroup(T("How far ahead can I schedule a payment,", 28, GOLD), T("and how much can I pay at once?", 28, GOLD)).arrange(DOWN, buff=0.12)
        qq = VGroup(RoundedRectangle(corner_radius=0.16, width=qt.width + 0.6, height=qt.height + 0.45, stroke_color=GOLD, stroke_width=2.5, fill_color=GOLD, fill_opacity=0.08), qt)
        qt.move_to(qq[0]); qq.to_edge(UP, buff=1.1)
        self.go(s, 0, FadeIn(qq, shift=UP * 0.2))
        need = T("needs: <b>Scheduling ahead</b> and <b>Limits</b>", 30, GOLD).next_to(qq, DOWN, buff=0.4)
        top = VGroup(*[T(f"<tt>{i + 1}  {c}</tt>", 26, INK) for i, c in enumerate(["scheduled-payments.md > Limits", "scheduled-payments.md > Editing or cancelling",
                                                                                   "scheduled-payments.md > Duplicate check", "cutoff-times.md > Same-day posting"])]
                     ).arrange(DOWN, aligned_edge=LEFT, buff=0.18).next_to(need, DOWN, buff=0.4).shift(LEFT * 0.6)
        self.go(s, 1, FadeIn(need))
        self.play(LaggedStart(*[FadeIn(r, shift=RIGHT * 0.2) for r in top], lag_ratio=0.3), run_time=1.2)
        pg = T("Pause and guess: what share of the needed chunks came back?", 30, DIM).to_edge(DOWN, buff=0.5)
        self.go(s, 2, FadeIn(pg))
        mk = VGroup(*[mark(i == 0, 30).next_to(r, RIGHT, buff=0.3) for i, r in enumerate(top)])
        ans = T("recall@4 = 1/2    ·    no chat model ran", 32, GREEN).to_edge(DOWN, buff=0.5)
        self.go(s, 3, LaggedStart(*[FadeIn(m) for m in mk], lag_ratio=0.2), ReplacementTransform(pg, ans), rt=1.0)
        self.close(s)

        # 6 · Name it
        s = "name"; self.title(6, "Name it")
        defs = [("<b>Hit@k</b>: at least one right chunk in the top k", "1", GREEN),
                ("<b>Recall@k</b>: the share of the needed chunks in the top k", "1/2", GOLD),
                ("<b>Precision@k</b>: the share of the top k that are relevant", "1/4", GOLD),
                ("<b>MRR</b>: 1 / the rank of the first right chunk, averaged", "1", GREEN)]
        rows = VGroup(*[VGroup(T(d, 30, INK), T(f"here: {v}", 30, c)).arrange(RIGHT, buff=0.6) for d, v, c in defs]).arrange(DOWN, aligned_edge=LEFT, buff=0.42).shift(UP * 0.2)
        for k in range(4):
            self.go(s, k, FadeIn(rows[k][0], shift=RIGHT * 0.2), FadeIn(rows[k][1]))
        self.close(s)

        # 7 · Its limits
        s = "guard"; self.title(7, "Its limits")
        lim = VGroup(T("one right chunk: precision is at most 1/4 at k = 4", 32, GOLD), T("so read precision as a trend", 32, GREEN),
                     T("recall: the key number for two-chunk questions", 32, VIOLET), T("name chunks by file and heading: <tt>scheduled-payments.md > Limits</tt>", 28, GREEN)
                     ).arrange(DOWN, aligned_edge=LEFT, buff=0.32).shift(UP * 0.5)
        for k in range(4):
            self.go(s, k, FadeIn(lim[k], shift=RIGHT * 0.2))
        self.go(s, 4, FadeIn(T("These numbers say nothing about the answer.", 34, RED).to_edge(DOWN, buff=0.6)))
        self.close(s)

        # 8 · The moral
        s = "moral"; self.title(8, "The moral")
        self.go(s, 0, Write(T("Which half of the bot broke?", 40).to_edge(UP, buff=1.2)))
        bs, ar = self.row(["search", "LLM"], [BLUE, VIOLET], buff=2.4)
        bs.shift(UP * 0.4); ar.shift(UP * 0.4)
        sc = VGroup(T("recall@k", 30, BLUE).next_to(bs[0], DOWN, buff=0.35), T("faithfulness", 30, VIOLET).next_to(bs[1], DOWN, buff=0.35))
        self.go(s, 1, FadeIn(bs), GrowArrow(ar[0]), rt=0.8)
        self.play(LaggedStart(*[FadeIn(x) for x in sc], lag_ratio=0.5), run_time=1.0)
        self.go(s, 2, FadeIn(T("search misses → no prompt can fix it. Score retrieval first.", 30, GOLD).shift(DOWN * 1.4)))
        mor = T("Two halves, two scores. Fix the half that broke.", 36, GREEN).to_edge(DOWN, buff=0.6)
        self.go(s, 3, FadeIn(mor))
        self.go(s, 4, FadeIn(T("Next: a score for the answer half.", 28, DIM).next_to(mor, UP, buff=0.35)))
        self.close(s)
