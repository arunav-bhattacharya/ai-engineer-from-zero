"""3Blue1Brown-style twin of "One turn through the new bot" (w06d6-pipeline), Manim CE with LaTeX.
Each scene waits for its narration lines by their start times in the timeline, and is padded to its exact length.
render: TIMELINE=.../w06d6-pipeline.timeline.json manim -r 2560,1440 --fps 30 w06d6-pipeline.manim.py OneTurn"""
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
           ("“", "``"), ("”", "''"), ("’", "'"), ("→", r"$\rightarrow$"), ("←", r"$\leftarrow$"), ("⇒", r"$\Rightarrow$"), ("    ", r"\quad "), (" > ", r" \textgreater{} ")]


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


def person(color, r=0.3):
    return VGroup(Circle(r, color=color, fill_opacity=0.3), RoundedRectangle(corner_radius=0.2, width=r * 2.8, height=r * 2.6, color=color, fill_opacity=0.15)).arrange(DOWN, buff=0.08)


def bubble(text, color, size=30, w=None):
    t = T(text, size)
    box = RoundedRectangle(corner_radius=0.2, width=(w or t.width + 0.6), height=t.height + 0.4, stroke_color=color, stroke_width=3, fill_color=color, fill_opacity=0.15)
    return VGroup(box, t).arrange(ORIGIN)


class OneTurn(Scene):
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

    def construct(self):
        # 1 · The question
        s = "ask"; self.title(1, "The question")
        names = [("hybrid search", BLUE), ("reranker", GREEN), ("rewrite", VIOLET), ("gate 1", GOLD), ("gate 2", GOLD), ("filter by user", BLUE)]
        pcs = VGroup(*[node(n, c, w=2.9) for n, c in names]).arrange_in_grid(rows=2, cols=3, buff=(0.9, 1.1)).shift(UP * 0.5)
        self.go(s, 0, LaggedStart(*[FadeIn(p, shift=UP * 0.15) for p in pcs], lag_ratio=0.25), rt=1.6)
        ok = VGroup(*[T("passed", 26, GREEN).next_to(p, DOWN, buff=0.18) for p in pcs])
        self.go(s, 1, LaggedStart(*[FadeIn(x) for x in ok], lag_ratio=0.3), rt=1.8)
        qq = T("If each piece works, does the whole bot work?", 38).to_edge(DOWN, buff=0.7)
        self.go(s, 2, Write(qq))
        self.close(s)

        # 2 · All at once
        s = "pain"; self.title(2, "All at once")
        one = node("reranker", GREEN, w=2.4).shift(UP * 1.2)
        fine = T("one piece, one demo: fine", 30, GREEN).next_to(one, DOWN, buff=0.3)
        self.go(s, 0, FadeIn(one), FadeIn(fine, shift=UP * 0.1))
        ch = VGroup(node("rewrite", VIOLET, w=1.9), node("filter", BLUE, w=1.6), node("search", BLUE, w=1.7), node("rerank", GREEN, w=1.7), node("LLM", RED, w=1.4)).arrange(RIGHT, buff=0.55).shift(UP * 1.2)
        ca = VGroup(*[arrow(ch[i], ch[i + 1]) for i in range(4)])
        worse = T("every piece on at once: the answers get worse", 30, RED).next_to(ch, DOWN, buff=0.4)
        self.go(s, 1, FadeOut(fine), ReplacementTransform(one, ch[3]), FadeIn(ch[:3]), FadeIn(ch[4]), *[GrowArrow(a) for a in ca], rt=1.0)
        self.play(FadeIn(worse, shift=UP * 0.1), run_time=0.5)
        qs = VGroup(T("the rewrite?", 32, VIOLET), T("the fusion?", 32, BLUE), T("the threshold?", 32, GOLD)).arrange(RIGHT, buff=1.0).next_to(worse, DOWN, buff=0.6)
        self.go(s, 2, LaggedStart(*[FadeIn(x, shift=UP * 0.1) for x in qs], lag_ratio=0.4), rt=1.4)
        nt = T("Three changes at once: you cannot tell.", 36, RED).to_edge(DOWN, buff=0.7)
        self.go(s, 3, Write(nt))
        self.close(s)

        # 3 · An assembly line
        s = "line"; self.title(3, "An assembly line")
        st = VGroup(node("station 1", BLUE, w=2.3), node("station 2", BLUE, w=2.3), node("station 3", BLUE, w=2.3), node("counter", GOLD, w=2.1)).arrange(RIGHT, buff=0.8).shift(UP * 0.9)
        sa = VGroup(*[arrow(st[i], st[i + 1]) for i in range(3)])
        self.go(s, 0, FadeIn(st[:3]), GrowArrow(sa[0]), GrowArrow(sa[1]), rt=1.0)
        ticks = VGroup(*[T("test passed", 26, GREEN).next_to(st[i], UP, buff=0.25) for i in range(3)])
        self.go(s, 1, LaggedStart(*[FadeIn(x) for x in ticks], lag_ratio=0.4), rt=1.4)
        ex = T("run the whole line, end to end", 30, GOLD).next_to(st, DOWN, buff=0.5)
        self.go(s, 2, GrowArrow(sa[2]), FadeIn(st[3]), FadeIn(ex, shift=UP * 0.1), rt=1.0)
        m1 = T("stations = the pieces of your bot", 32, BLUE).to_edge(DOWN, buff=1.4)
        m2 = T("counter = a number that you measure", 32, GOLD).next_to(m1, DOWN, buff=0.3)
        self.go(s, 3, FadeIn(m1, shift=UP * 0.1))
        self.play(FadeIn(m2, shift=UP * 0.1), run_time=0.6)
        self.close(s)

        # 4 · One turn
        s = "turn"; self.title(4, "One turn")
        q = bubble("and on weekends?", GOLD).to_edge(UP, buff=1.05).shift(LEFT * 3.6)
        self.go(s, 0, FadeIn(q, shift=UP * 0.2))
        r1 = VGroup(node("rewrite", VIOLET, w=2.4), node("filter + search", BLUE, w=3.2), node("gate 1", GOLD, w=2.0)).arrange(RIGHT, buff=0.9).shift(UP * 0.2)
        r2 = VGroup(node("log", VIOLET, w=1.6), node("LLM + gate 2", GOLD, w=3.0), node("rerank (optional)", GREEN, w=3.4)).arrange(RIGHT, buff=0.9)
        r2.shift(DOWN * 2.0 + RIGHT * (r1[2].get_right()[0] - r2[2].get_right()[0]))
        a1 = VGroup(arrow(r1[0], r1[1]), arrow(r1[1], r1[2]))
        a2 = VGroup(arrow(r2[2], r2[1]), arrow(r2[1], r2[0]))
        down = Arrow(r1[2].get_bottom(), [r1[2].get_x(), r2[2].get_top()[1], 0], buff=0.12, stroke_width=4, color=INK, max_tip_length_to_length_ratio=0.15)
        full = T("Do payments made on weekends post the same day?", 28, GREEN).next_to(q, RIGHT, buff=0.5)
        self.go(s, 1, FadeIn(r1[0]), FadeIn(full, shift=RIGHT * 0.2))
        f1 = T("only chunks this user can read", 24, BLUE).next_to(r1[1], UP, buff=0.2)
        self.go(s, 2, GrowArrow(a1[0]), FadeIn(r1[1]), FadeIn(f1))
        g1 = T("nothing close? refuse", 24, GOLD).next_to(r1[2], UP, buff=0.2)
        self.go(s, 3, GrowArrow(a1[1]), FadeIn(r1[2]), FadeIn(g1))
        rr = T("20 in, best 4 out", 24, GREEN).next_to(r2[2], DOWN, buff=0.2)
        self.go(s, 4, GrowArrow(down), FadeIn(r2[2]), FadeIn(rr))
        ci = T("cited ids, checked", 24, GOLD).next_to(r2[1], DOWN, buff=0.2)
        self.go(s, 5, GrowArrow(a2[0]), FadeIn(r2[1]), FadeIn(ci), rt=0.8)
        self.play(GrowArrow(a2[1]), FadeIn(r2[0]), run_time=0.6)
        self.close(s)

        # 5 · Where it breaks
        s = "break"; self.title(5, "Where it breaks")
        hd = T("Where the picture breaks", 38).to_edge(UP, buff=1.1)
        self.go(s, 0, Write(hd))
        rl = T("A real line: stations rarely change the next input. Here, they do.", 30, DIM).next_to(hd, DOWN, buff=0.4)
        self.go(s, 1, FadeIn(rl, shift=UP * 0.1))
        b1 = bubble("and on weekends?", GOLD).shift(LEFT * 4.0 + DOWN * 0.1)
        b2 = bubble("How do I close my account on weekends?", RED).shift(RIGHT * 2.0 + DOWN * 0.1)
        ab = arrow(b1, b2, color=VIOLET)
        self.go(s, 2, FadeIn(b1), GrowArrow(ab), FadeIn(b2), rt=1.0)
        g = T("Which station shows the error first?", 34, GOLD).to_edge(DOWN, buff=1.5)
        self.go(s, 3, Write(g))
        ans = T("Search: good chunks for the wrong question.", 34, RED).move_to(g)
        self.go(s, 4, ReplacementTransform(g, ans))
        mo = T("A bad rewrite upstream changes everything that search sees.", 32, GREEN).next_to(ans, DOWN, buff=0.35)
        self.go(s, 5, FadeIn(mo, shift=UP * 0.15))
        self.close(s)

        # 6 · One feature at a time
        s = "name"; self.title(6, "One feature at a time")
        nm = T("<b>One feature at a time</b>", 52, GOLD).shift(UP * 2.2)
        self.go(s, 0, Write(nm), rt=1.0)
        hdr = VGroup(T("<tt>compare.py</tt>", 30), T("hit rate at 4", 30, BLUE), T("MRR", 30, BLUE)).arrange(RIGHT, buff=1.0)
        rows = VGroup(*[T(v, 30, DIM) for v in ("v1 vector", "v2 hybrid", "v2 rerank")]).arrange(DOWN, aligned_edge=LEFT, buff=0.25)
        rows.next_to(hdr[0], DOWN, buff=0.35).align_to(hdr[0], LEFT)
        tb = VGroup(hdr, rows).shift(UP * 0.4)
        cnt = T("the counter at the exit", 26, GOLD).next_to(tb, RIGHT, buff=0.6)
        self.go(s, 1, FadeIn(hdr), LaggedStart(*[FadeIn(r) for r in rows], lag_ratio=0.3), FadeIn(cnt), rt=1.2)
        sq = T("same questions, after each change", 30, VIOLET).next_to(tb, DOWN, buff=0.5)
        self.go(s, 2, FadeIn(sq, shift=UP * 0.1))
        kp = T("moved the numbers: keep it", 34, GREEN).to_edge(DOWN, buff=0.8)
        self.go(s, 3, Write(kp))
        self.close(s)

        # 7 · Noise and cost
        s = "guard"; self.title(7, "Noise and cost")
        hd = T("Six questions are a smoke test.", 38).to_edge(UP, buff=1.1)
        self.go(s, 0, Write(hd))
        ns = VGroup(T("one question can be noise", 32, RED), T("read every miss", 32, GREEN)).arrange(DOWN, buff=0.3).shift(UP * 0.3)
        self.go(s, 1, FadeIn(ns[0], shift=UP * 0.1))
        self.play(FadeIn(ns[1], shift=UP * 0.1), run_time=0.6)
        sc = T("watch the seconds: a slow step can cost more than a small gain", 30, VIOLET).to_edge(DOWN, buff=1.0)
        self.go(s, 2, FadeIn(sc, shift=UP * 0.15))
        self.close(s)

        # 8 · The moral
        s = "moral"; self.title(8, "The moral")
        q = T("If each piece works, does the whole bot work?", 38).to_edge(UP, buff=1.2)
        self.go(s, 0, Write(q))
        m1 = T("Only a run of the whole line can tell you.", 36, BLUE).shift(UP * 0.4)
        self.go(s, 1, FadeIn(m1, shift=UP * 0.2))
        m2 = T("Add one feature at a time, and measure after each.", 36, GOLD).next_to(m1, DOWN, buff=0.6)
        self.go(s, 2, Write(m2), rt=1.0)
        m3 = T("Keep the log. It tells you why a number moved.", 34, GREEN).next_to(m2, DOWN, buff=0.45)
        self.go(s, 3, FadeIn(m3, shift=UP * 0.2))
        nx = T("Next: two numbers at the exit, and the log", 30, DIM).to_edge(DOWN, buff=0.5)
        self.go(s, 4, FadeIn(nx))
        self.close(s)
        self.until(TL["duration"])
