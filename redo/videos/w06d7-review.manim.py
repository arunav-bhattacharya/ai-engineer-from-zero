"""3Blue1Brown-style twin of "Better RAG, in one picture" (w06d7-review), Manim CE with LaTeX.
Each scene waits for its narration lines by their start times in the timeline, and is padded to its exact length.
render: TIMELINE=.../w06d7-review.timeline.json manim -r 2560,1440 --fps 30 w06d7-review.manim.py ReviewMap"""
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



class ReviewMap(Scene):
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
        q = bubble("How do you improve a basic RAG bot?", GOLD, 36).to_edge(UP, buff=1.2)
        self.go(s, 0, FadeIn(q, shift=DOWN * 0.15))
        names = ["hybrid search", "rewrite", "reranker", "filter by user", "citation check", "log"]
        pcs = VGroup(*[node(n, BLUE, w=3.0, size=28) for n in names]).arrange_in_grid(rows=2, cols=3, buff=(0.7, 0.5)).shift(DOWN * 0.2)
        wk = T("you built every piece in Better RAG", 28, DIM).next_to(pcs, DOWN, buff=0.35)
        self.go(s, 1, LaggedStart(*[FadeIn(p, shift=UP * 0.1) for p in pcs], lag_ratio=0.2), FadeIn(wk), rt=1.4)
        qq = T("An answer goes wrong. Which piece do you fix?", 38).to_edge(DOWN, buff=0.7)
        self.go(s, 2, Write(qq))
        self.close(s)

        # 2 · The week in one breath
        s = "pipeline"; self.title(2, "The pipeline in one breath")
        hd = T("The pipeline, in one breath", 38).to_edge(UP, buff=1.1)
        self.go(s, 0, Write(hd))
        ms = node("measure first: 20 to 30 labeled questions", GOLD, w=7.4, size=30).next_to(hd, DOWN, buff=0.45)
        self.go(s, 1, FadeIn(ms, shift=DOWN * 0.1))
        r1 = VGroup(node("rewrite", VIOLET, w=2.4), node("filter by user", VIOLET, w=3.2), node("BM25 + vectors, RRF", VIOLET, w=3.9)).arrange(RIGHT, buff=0.95).shift(UP * 0.1)
        a1 = VGroup(arrow(r1[0], r1[1]), arrow(r1[1], r1[2]))
        self.go(s, 2, LaggedStart(*[FadeIn(x, shift=RIGHT * 0.1) for x in r1], lag_ratio=0.5), *[GrowArrow(a) for a in a1], rt=1.6)
        r2 = VGroup(node("rerank, if it helps", BLUE, w=3.6), node("refuse when nothing is close", BLUE, w=5.0)).arrange(RIGHT, buff=0.95).shift(DOWN * 1.3)
        a2 = arrow(r2[0], r2[1])
        self.go(s, 3, FadeIn(r2[0], shift=RIGHT * 0.1), GrowArrow(a2), FadeIn(r2[1], shift=RIGHT * 0.1), rt=1.2)
        r3 = VGroup(node("answer with chunk ids", GREEN, w=3.9), node("check the ids in code", GREEN, w=3.9), node("log", GREEN, w=1.6)).arrange(RIGHT, buff=0.95).shift(DOWN * 2.7)
        a3 = VGroup(arrow(r3[0], r3[1]), arrow(r3[1], r3[2]))
        self.go(s, 4, LaggedStart(*[FadeIn(x, shift=RIGHT * 0.1) for x in r3], lag_ratio=0.5), *[GrowArrow(a) for a in a3], rt=1.6)
        self.close(s)

        # 3 · A mechanic
        s = "mechanic"; self.title(3, "A mechanic")
        mech = VGroup(person(GOLD), T("a mechanic", 26)).arrange(DOWN, buff=0.15).shift(LEFT * 5.2 + UP * 0.4)
        self.go(s, 0, FadeIn(mech, shift=UP * 0.15))
        n1, n2 = bubble("squeal", RED, 30).shift(LEFT * 2.2 + UP * 1.3), bubble("clunk", RED, 30).shift(LEFT * 2.2 + DOWN * 0.5)
        p1, p2 = node("brakes", BLUE, w=2.4).shift(RIGHT * 1.0 + UP * 1.3), node("suspension", BLUE, w=2.8).shift(RIGHT * 1.0 + DOWN * 0.5)
        b1, b2 = arrow(n1, p1), arrow(n2, p2)
        self.until(self.line(s, 1))
        self.play(FadeIn(n1), GrowArrow(b1), FadeIn(p1), run_time=0.8)
        self.wait(1.0)
        self.play(FadeIn(n2), GrowArrow(b2), FadeIn(p2), run_time=0.8)
        f1, f2 = node("its own fix", GREEN, w=2.6, size=28).shift(RIGHT * 4.6 + UP * 1.3), node("its own fix", GREEN, w=2.6, size=28).shift(RIGHT * 4.6 + DOWN * 0.5)
        c1, c2 = arrow(p1, f1), arrow(p2, f2)
        self.go(s, 2, GrowArrow(c1), FadeIn(f1), GrowArrow(c2), FadeIn(f2), rt=1.0)
        mp = T("noise = symptom    part = stage    fix = the fix for that stage", 30, GOLD).to_edge(DOWN, buff=1.4)
        mm = T("A symptom points to a stage.", 36, GREEN).to_edge(DOWN, buff=0.7)
        self.go(s, 3, FadeIn(mp, shift=UP * 0.15))
        self.play(Write(mm), run_time=0.9)
        self.close(s)

        # 4 · Symptom to stage
        s = "search"; self.title(4, "Symptom to stage")
        rows = [("missed exact codes", "add BM25, fuse with RRF"), ("the right chunk at rank 8", "retrieve wider, then rerank"),
                ("follow-ups fail", "a standalone rewrite"), ("off-topic answers", "a similarity gate, an exact refusal"),
                ("invented sources", "a citation check in code")]
        hdr = VGroup(T("symptom", 30, RED), T("fix", 30, GREEN)).arrange(RIGHT, buff=5.2).to_edge(UP, buff=1.1)
        self.add(hdr)
        for i, (a, b) in enumerate(rows):
            y = 1.7 - i * 1.0
            ta, tb = T(a, 30).move_to(LEFT * 3.2 + UP * y), T(b, 30, GREEN).move_to(RIGHT * 3.2 + UP * y)
            ar = Arrow(LEFT * 0.6 + UP * y, RIGHT * 0.4 + UP * y, buff=0, stroke_width=3, color=DIM, max_tip_length_to_length_ratio=0.25)
            self.go(s, i, FadeIn(ta, shift=RIGHT * 0.1), GrowArrow(ar), FadeIn(tb, shift=RIGHT * 0.1), rt=0.9)
        self.close(s)

        # 5 · Before search
        s = "before"; self.title(5, "Before search")
        hd = T("Now the picture breaks a little.", 38).to_edge(UP, buff=1.1)
        self.go(s, 0, Write(hd))
        g = bubble("Can a better search find a doc that nobody wrote?", GOLD, 32).next_to(hd, DOWN, buff=0.5)
        self.go(s, 1, FadeIn(g, shift=DOWN * 0.1))
        ch = VGroup(node("ingest", RED, w=2.2), node("search", BLUE, w=2.2), node("answer", GREEN, w=2.2)).arrange(RIGHT, buff=1.0).shift(UP * 0.2)
        ca = VGroup(arrow(ch[0], ch[1]), arrow(ch[1], ch[2]))
        no = T("No. Some failures happen before search runs.", 32, RED).next_to(ch, DOWN, buff=0.4)
        self.go(s, 2, FadeOut(g), FadeIn(ch), *[GrowArrow(a) for a in ca], FadeIn(no), rt=1.0)
        fl = VGroup(*[T(x, 28, RED) for x in ["split answers", "missing docs", "stale facts", "two-fact questions", "leaked docs"]]).arrange(RIGHT, buff=0.55).next_to(no, DOWN, buff=0.45)
        self.go(s, 3, LaggedStart(*[FadeIn(x, shift=UP * 0.1) for x in fl], lag_ratio=0.35), rt=2.2)
        fx = T("Fix these in ingest, and in permissions.", 34, GREEN).to_edge(DOWN, buff=0.6)
        self.go(s, 4, Write(fx), Indicate(ch[0], color=GOLD), rt=1.0)
        self.close(s)

        # 6 · Symptom, stage, fix
        s = "name"; self.title(6, "Symptom, stage, fix")
        nm = T("<b>Symptom, stage, fix</b>", 56, GOLD).shift(UP * 2.4)
        self.go(s, 0, Write(nm), rt=1.0)
        sy = node("symptom", RED, w=2.4).shift(LEFT * 4.6 + DOWN * 0.1)
        st = VGroup(node("ingest", VIOLET, w=2.4), node("retrieval", BLUE, w=2.4), node("generation", GREEN, w=2.6)).arrange(DOWN, buff=0.35).shift(RIGHT * 0.6 + DOWN * 0.1)
        sa = Arrow(sy.get_right(), st.get_left(), buff=0.3, stroke_width=4, color=INK, max_tip_length_to_length_ratio=0.12)
        self.go(s, 1, FadeIn(sy), GrowArrow(sa), FadeIn(st), rt=1.0)
        for x in st:
            self.play(Indicate(x, color=GOLD), run_time=0.6)
        fx = T("fix that stage, and only that stage", 34, GREEN).to_edge(DOWN, buff=0.8)
        hl = SurroundingRectangle(st[1], color=GOLD, buff=0.12)
        self.go(s, 2, st[0].animate.set_opacity(0.3), st[2].animate.set_opacity(0.3), Create(hl), Write(fx), rt=1.0)
        self.close(s)

        # 7 · Not every technique
        s = "guard"; self.title(7, "Not every technique")
        hd = T("Do not reach for every technique on every bot.", 38).to_edge(UP, buff=1.1)
        self.go(s, 0, Write(hd))
        cs = VGroup(node("+ latency", RED, w=2.6), node("+ cost", RED, w=2.2), node("+ moving parts", RED, w=3.2)).arrange(RIGHT, buff=0.8).shift(UP * 0.6)
        self.go(s, 1, LaggedStart(*[FadeIn(x, shift=UP * 0.1) for x in cs], lag_ratio=0.4), rt=1.4)
        a = T("start with hybrid search and citations", 34, GREEN).shift(DOWN * 1.0)
        b = T("add the rest when your logs show the failure", 34, GOLD).next_to(a, DOWN, buff=0.4)
        self.go(s, 2, FadeIn(a, shift=UP * 0.1), rt=0.8)
        self.wait(1.6)
        self.play(FadeIn(b, shift=UP * 0.1), run_time=0.8)
        self.close(s)

        # 8 · The moral
        s = "moral"; self.title(8, "The moral")
        q = T("An answer goes wrong. Which piece do you fix?", 38).to_edge(UP, buff=1.2)
        self.go(s, 0, Write(q))
        m1 = T("The one that the symptom points to.", 38, BLUE).shift(UP * 0.3)
        self.go(s, 1, FadeIn(m1, shift=UP * 0.2), rt=1.0)
        m2 = T("Fix that stage. Measure the change.", 40, GOLD).to_edge(DOWN, buff=1.2)
        self.go(s, 2, Write(m2), rt=1.0)
        nx = T("Next: Why gut feel fails", 30, DIM).to_edge(DOWN, buff=0.5)
        self.go(s, 3, FadeIn(nx))
        self.close(s)
        self.until(TL["duration"])
