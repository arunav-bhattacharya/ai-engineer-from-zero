"""3Blue1Brown-style twin of "Retrieve wide, then rerank" (w06d2-rough), Manim CE with LaTeX.
Each scene waits for its narration lines by their start times in the timeline, and is padded to its exact length.
render: TIMELINE=.../w06d2-rough.timeline.json manim -r 2560,1440 --fps 30 w06d2-rough.manim.py RetrieveRerank"""
import json, os
from manim import *

TL = json.load(open(os.environ["TIMELINE"]))
SC = {s["id"]: s for s in TL["scenes"]}
BG, INK, DIM = "#0f1013", "#ece6da", "#6b6f7a"
BLUE, GREEN, RED, GOLD, VIOLET = "#58c4dd", "#83c167", "#fc6255", "#f0c674", "#b294f0"
config.background_color = BG

# Scripts write plain text with a little markup; tex() turns it into LaTeX, so "$25" stays a price, not math.
TEX_ESC = {"\\": r"\textbackslash{}", "&": r"\&", "%": r"\%", "$": r"\$", "#": r"\#", "_": r"\_",
           "{": r"\{", "}": r"\}", "~": r"\textasciitilde{}", "^": r"\textasciicircum{}"}
TEX_SUB = [("<b>", r"\textbf{"), ("</b>", "}"), ("<i>", r"\emph{"), ("</i>", "}"), ("<tt>", r"\texttt{"), ("</tt>", "}"),
           ("“", "``"), ("”", "''"), ("’", "'"), ("→", r"$\rightarrow$"), ("←", r"$\leftarrow$"), ("⇒", r"$\Rightarrow$"), ("    ", r"\quad ")]


def tex(s):
    s = "".join(TEX_ESC.get(c, c) for c in s)
    for a, b in TEX_SUB:
        s = s.replace(a, b)
    return s


def T(s, size=36, color=INK):
    return Tex(tex(s), font_size=size, color=color)


def node(label, color, w=2.3, h=0.9, size=30):
    box = RoundedRectangle(corner_radius=0.18, width=w, height=h, stroke_color=color, stroke_width=3, fill_color=color, fill_opacity=0.12)
    return VGroup(box, T(label, size)).arrange(ORIGIN)


def arrow(a, b, color=INK, buff=0.12):
    return Arrow(a.get_right() if a.get_x() < b.get_x() else a.get_left(), b.get_left() if a.get_x() < b.get_x() else b.get_right(),
                 buff=buff, stroke_width=4, color=color, max_tip_length_to_length_ratio=0.12)


def bars(n, w=0.9, h=0.13, gap=0.07, color=DIM):
    return VGroup(*[RoundedRectangle(corner_radius=0.04, width=w, height=h, stroke_width=0, fill_color=color, fill_opacity=0.8) for _ in range(n)]).arrange(DOWN, buff=gap)


class RetrieveRerank(Scene):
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

    def travel(self, a, color=GOLD, rt=0.9):  # a dot along an arrow
        d = Dot(color=color, radius=0.1).move_to(a.get_start())
        self.add(d)
        self.play(MoveAlongPath(d, Line(a.get_start(), a.get_end())), run_time=rt)
        self.remove(d)

    def ranks(self, n, hit, cut=4, x=3.6, y=1.9, step=0.52, size=28):
        """A ranked list 1..n; the right chunk at rank `hit` in violet; a red cut line after rank `cut`."""
        rows = VGroup()
        for i in range(n):
            t = f"rank {i + 1}" + ("    failed-payments.md" if i + 1 == hit else "")
            rows.add(T(t, size, VIOLET if i + 1 == hit else INK).move_to([x, y - i * step - (0.35 if i >= cut else 0), 0], aligned_edge=LEFT))
        cutl = DashedLine([x - 0.2, y - cut * step + step / 2 - 0.15, 0], [x + 3.4, y - cut * step + step / 2 - 0.15, 0], color=RED, dash_length=0.1)
        return rows, cutl

    def construct(self):
        # 1 · The question
        s = "ask"; self.title(1, "The question")
        cust, bot, hs = node("Customer", BLUE), node("Your bot", GOLD), node("Hybrid search", VIOLET, w=2.8)
        VGroup(cust, bot, hs).arrange(RIGHT, buff=1.0).shift(LEFT * 2.0 + UP * 0.6)
        a1, a2 = arrow(cust, bot), arrow(bot, hs)
        q = T("“Can I get my money back if a payment fails?”", 32).to_edge(UP, buff=1.1)
        self.go(s, 0, FadeIn(cust, shift=UP * 0.2), FadeIn(bot, shift=UP * 0.2), FadeIn(hs, shift=UP * 0.2), Write(q))
        rows, cutl = self.ranks(6, 6, x=3.0, y=0.2)
        self.go(s, 1, GrowArrow(a1), GrowArrow(a2))
        self.travel(a2)
        self.play(LaggedStart(*[FadeIn(r, shift=LEFT * 0.2) for r in rows], lag_ratio=0.15), run_time=1.2)
        only = T("the model sees only these 4", 28, RED).next_to(cutl, LEFT, buff=0.3)
        self.go(s, 2, Create(cutl), FadeIn(only), rows[4:].animate.set_opacity(0.4))
        found = T("Was the chunk found or not?", 40).to_edge(DOWN, buff=0.6)
        self.go(s, 3, Write(found), Indicate(rows[5], color=VIOLET))
        self.close(s)

        # 2 · Why the top is rough
        s = "rough"; self.title(2, "Why the top is rough")
        chunk, emb, vec = node("every chunk", VIOLET, w=2.4), node("embedding", GREEN, w=2.4), node("vectors · word counts", GOLD, w=3.4)
        left = VGroup(chunk, emb, vec).arrange(DOWN, buff=0.6).shift(LEFT * 3.8 + DOWN * 0.2)
        d1, d2 = Arrow(chunk.get_bottom(), emb.get_top(), buff=0.1, color=INK, stroke_width=4), Arrow(emb.get_bottom(), vec.get_top(), buff=0.1, color=INK, stroke_width=4)
        fast = T("fast over every chunk", 30, DIM).next_to(left, UP, buff=0.4)
        self.go(s, 0, FadeIn(chunk), FadeIn(fast))
        ahead = T("ahead of time, at ingest", 30, VIOLET).next_to(left, DOWN, buff=0.35)
        self.go(s, 1, GrowArrow(d1), FadeIn(emb), GrowArrow(d2), FadeIn(vec), FadeIn(ahead))
        qn = node("question", BLUE, w=2.4).shift(RIGHT * 3.6 + UP * 1.5)
        qv = node("one vector, or words", BLUE, w=3.4).next_to(qn, DOWN, buff=0.6)
        d3 = Arrow(qn.get_bottom(), qv.get_top(), buff=0.1, color=INK, stroke_width=4)
        self.go(s, 2, FadeIn(qn), GrowArrow(d3), FadeIn(qv))
        cmp = DoubleArrow(vec.get_right(), qv.get_left(), buff=0.15, color=GOLD, stroke_width=4)
        lab = T("two summaries, compared", 28, GOLD).next_to(cmp, UP, buff=0.12)
        meet = T("the question and the chunk never meet", 30, RED).move_to(RIGHT * 3.2 + DOWN * 1.5)
        self.go(s, 3, GrowArrow(cmp), FadeIn(lab))
        self.play(FadeIn(meet), run_time=0.5)
        rough = T("so the top of the list is rough", 36).to_edge(DOWN, buff=0.5)
        self.go(s, 4, Write(rough))
        self.close(s)

        # 3 · Why not send twenty?
        s = "twenty"; self.title(3, "Why not send twenty?")
        q = T(r"Why not send twenty chunks instead?", 40).to_edge(UP, buff=1.1)
        strip = VGroup(*[RoundedRectangle(corner_radius=0.05, width=0.42, height=0.7, stroke_color=INK, stroke_width=1.5, fill_color=BLUE, fill_opacity=0.25) for _ in range(20)]).arrange(RIGHT, buff=0.08).shift(DOWN * 1.6)
        self.go(s, 0, Write(q), LaggedStart(*[FadeIn(b, shift=DOWN * 0.2) for b in strip], lag_ratio=0.05), rt=1.2)
        cost = T("more tokens · the answer buried in noise", 30, RED).next_to(strip, DOWN, buff=0.35)
        self.go(s, 1, FadeIn(cost))
        lim = T("lost in the middle  (Context window)", 34, VIOLET).move_to(q)
        self.go(s, 2, ReplacementTransform(q, lim))
        x0, x1 = strip[0].get_center()[0], strip[-1].get_center()[0]
        curve = FunctionGraph(lambda x: 0.1 + 1.2 * ((x - (x0 + x1) / 2) / ((x1 - x0) / 2)) ** 2, x_range=[x0, x1], color=GOLD, stroke_width=5)
        use = T("how well the model uses each part", 26, GOLD).next_to(curve, UP, buff=0.2)
        se = VGroup(T("start", 26, GREEN).next_to(strip[0], UP, buff=0.15), T("end", 26, GREEN).next_to(strip[-1], UP, buff=0.15))
        self.go(s, 3, Create(curve), FadeIn(use), FadeIn(se), rt=1.0)
        ans = strip[10]
        self.go(s, 4, ans.animate.set_fill(RED, opacity=0.9), Indicate(ans, color=RED))
        hid = T("the answer, in the middle", 28, RED).next_to(ans, UP, buff=0.9)
        self.play(FadeIn(hid), run_time=0.5)
        self.close(s)

        # 4 · A second stage
        s = "stages"; self.title(4, "A second stage")
        hs, rr, llm = node("Hybrid search", VIOLET, w=2.8), node("Reranker", GREEN, w=2.4), node("LLM", BLUE, w=1.6)
        VGroup(hs, rr, llm).arrange(RIGHT, buff=2.0).shift(UP * 1.4)
        b1, b2 = arrow(hs, rr), arrow(rr, llm)
        self.go(s, 0, FadeIn(hs), FadeIn(llm), GrowFromCenter(rr))
        pool = bars(20, w=1.0, h=0.09, gap=0.05).next_to(hs, DOWN, buff=0.5)
        pool[5].set_fill(VIOLET, 1)
        top20 = T("top 20", 26, VIOLET).next_to(b1, UP, buff=0.1)
        self.go(s, 1, GrowArrow(b1), FadeIn(top20), LaggedStart(*[FadeIn(b) for b in pool], lag_ratio=0.04), rt=1.0)
        careful = T("score each one again, carefully", 28, GOLD).next_to(rr, DOWN, buff=0.4)
        self.go(s, 2, Indicate(rr, color=GREEN), FadeIn(careful))
        best = bars(4, w=1.0, h=0.12, gap=0.08).next_to(llm, DOWN, buff=0.5)
        best[0].set_fill(GREEN, 1)
        first = T("failed-payments.md is 1st", 28, GREEN).next_to(best, DOWN, buff=0.3)
        self.go(s, 3, GrowArrow(b2), TransformFromCopy(VGroup(pool[5], pool[0], pool[2], pool[7]), best))
        self.play(FadeIn(first), run_time=0.5)
        self.close(s)

        # 5 · Resume screen and interview
        s = "hiring"; self.title(5, "Resume screen and interview")
        dots = VGroup(*[Dot(radius=0.045, color=DIM) for _ in range(500)]).arrange_in_grid(rows=20, cols=25, buff=0.06).shift(LEFT * 4.3 + DOWN * 0.2)
        n500 = T("500 applicants", 30).next_to(dots, UP, buff=0.3)
        self.go(s, 0, FadeIn(dots, lag_ratio=0.002), FadeIn(n500), rt=1.2)
        rec = node("recruiter", GOLD, w=2.4).shift(LEFT * 0.4 + UP * 0.6)
        r1 = T("seconds each", 26, GOLD).next_to(rec, DOWN, buff=0.2)
        r2 = T("keywords, job titles", 26, DIM).next_to(r1, DOWN, buff=0.12)
        self.go(s, 1, FadeIn(rec), FadeIn(r1), FadeIn(r2))
        twenty = VGroup(*[Dot(radius=0.07, color=GOLD) for _ in range(20)]).arrange_in_grid(rows=4, cols=5, buff=0.12).shift(RIGHT * 2.2 + UP * 0.6)
        intv = node("interview", GREEN, w=2.4).next_to(twenty, RIGHT, buff=0.6)
        i1 = T("one hour each", 26, GREEN).next_to(intv, DOWN, buff=0.2)
        self.go(s, 2, TransformFromCopy(VGroup(*dots[:20]), twenty), FadeIn(intv), FadeIn(i1), rt=1.0)
        m1 = T("= your first search", 32, VIOLET).next_to(r2, DOWN, buff=0.5)
        m2 = T("= the reranker", 32, GREEN).next_to(i1, DOWN, buff=0.5)
        self.go(s, 3, FadeIn(m1, shift=UP * 0.15))
        self.play(FadeIn(m2, shift=UP * 0.15), run_time=0.6)
        self.close(s)

        # 6 · Retrieve, then rerank
        s = "name"; self.title(6, "Retrieve, then rerank")
        st1 = VGroup(T("<b>Stage 1</b>: recall", 40, VIOLET), T("the right chunk is somewhere in the pool", 30, DIM)).arrange(DOWN, buff=0.2).shift(UP * 1.2)
        self.go(s, 0, FadeIn(st1, shift=UP * 0.2))
        st2 = VGroup(T("<b>Stage 2</b>: precision", 40, GREEN), T("the right chunk is at the top", 30, DIM)).arrange(DOWN, buff=0.2).next_to(st1, DOWN, buff=0.7)
        self.go(s, 1, FadeIn(st2, shift=UP * 0.2))
        nm = T(r"<b>Retrieve, then rerank</b>", 52, GOLD).to_edge(DOWN, buff=0.8)
        self.go(s, 2, Write(nm), rt=1.0)
        self.close(s)

        # 7 · Where the picture breaks
        s = "pool"; self.title(7, "Where the picture breaks")
        more = T("A real interviewer can ask for more candidates.", 34).to_edge(UP, buff=1.1)
        self.go(s, 0, Write(more))
        lst = bars(40, w=0.55, h=0.07, gap=0.035).shift(LEFT * 3.4 + DOWN * 0.3)
        br = Brace(lst[:20], RIGHT, color=GREEN)
        bl = T("the pool: 20", 28, GREEN).next_to(br, RIGHT, buff=0.15)
        self.go(s, 1, FadeIn(lst, lag_ratio=0.02), GrowFromCenter(br), FadeIn(bl), rt=1.0)
        lst[34].set_fill(RED, 1)
        r35 = T("right chunk: rank 35", 28, RED).next_to(lst[34], RIGHT, buff=0.4)
        guess = T(r"What does the reranker do?", 36).move_to(RIGHT * 2.6 + UP * 0.4)
        self.go(s, 2, Indicate(lst[34], color=RED, scale_factor=1.6), FadeIn(r35), FadeOut(more))
        self.play(Write(guess), run_time=0.8)
        nothing = T("Nothing. It never sees that chunk.", 34, RED).move_to(guess)
        self.go(s, 3, ReplacementTransform(guess, nothing))
        rule = T(r"A reranker cannot promote a chunk that never reached the pool.", 32, VIOLET).to_edge(UP, buff=1.1)
        self.go(s, 4, Write(rule), rt=1.0)
        fix = T("Print the pool first. Then widen it, or fix chunking.", 30, GREEN).next_to(nothing, DOWN, buff=0.6)
        self.go(s, 5, FadeIn(fix, shift=UP * 0.15))
        self.close(s)

        # 8 · The moral
        s = "moral"; self.title(8, "The moral")
        q = T(r"Was the chunk found or not?", 40).to_edge(UP, buff=1.2)
        self.go(s, 0, Write(q))
        m1 = T(r"Search found it, and the model never saw it.", 36, RED).shift(UP * 0.6)
        self.go(s, 1, FadeIn(m1, shift=UP * 0.2))
        m2 = T(r"Retrieve wide and cheap, for recall.", 36, VIOLET).next_to(m1, DOWN, buff=0.5)
        self.go(s, 2, FadeIn(m2, shift=UP * 0.2))
        m3 = T(r"Then rerank a short list carefully, for precision.", 36, GREEN).next_to(m2, DOWN, buff=0.4)
        self.go(s, 3, FadeIn(m3, shift=UP * 0.2))
        nx = T(r"Next: inside the reranker", 30, DIM).to_edge(DOWN, buff=0.5)
        self.go(s, 4, FadeIn(nx))
        self.close(s)
        self.until(TL["duration"])
