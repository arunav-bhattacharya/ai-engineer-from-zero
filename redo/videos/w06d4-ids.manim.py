"""3Blue1Brown-style twin of "Grounded answers and chunk ids" (w06d4-ids), Manim CE with LaTeX.
Each scene waits for its narration lines by their start times in the timeline, and is padded to its exact length.
render: TIMELINE=.../w06d4-ids.timeline.json manim -r 2560,1440 --fps 30 w06d4-ids.manim.py GroundedIds"""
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


class GroundedIds(Scene):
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
        cust = person(GOLD).shift(LEFT * 4.6 + DOWN * 0.4)
        self.go(s, 0, FadeIn(cust, shift=UP * 0.2))
        a1 = bubble("The late fee is $30.", BLUE).shift(RIGHT * 1.2 + UP * 1.2)
        self.go(s, 1, FadeIn(a1, shift=UP * 0.2))
        q = bubble("Where does it say that?", GOLD).next_to(a1, DOWN, buff=0.5).shift(LEFT * 1.4)
        self.go(s, 2, FadeIn(q, shift=UP * 0.2), Indicate(cust, color=GOLD))
        qq = T("Can your bot point to the exact place?", 40).to_edge(DOWN, buff=0.7)
        self.go(s, 3, Write(qq))
        self.close(s)

        # 2 · No source
        s = "trust"; self.title(2, "No source")
        ch, bot, llm = node("chunks", VIOLET, w=2.2), node("prompt", BLUE, w=2.2), node("LLM", BLUE, w=1.8)
        VGroup(ch, bot, llm).arrange(RIGHT, buff=1.2).shift(UP * 0.8)
        b1, b2 = arrow(ch, bot), arrow(bot, llm)
        self.go(s, 0, FadeIn(ch), FadeIn(bot), FadeIn(llm), GrowArrow(b1), GrowArrow(b2), rt=1.0)
        ans = T("answer: no source", 34, RED).next_to(llm, DOWN, buff=0.6)
        self.go(s, 1, FadeIn(ans, shift=UP * 0.15))
        mem = T("so you trust the memory of the model", 34, GOLD).shift(DOWN * 1.0)
        self.go(s, 2, FadeIn(mem, shift=UP * 0.15))
        no = T("The customer cannot check it. You cannot debug it.", 34, RED).to_edge(DOWN, buff=0.7)
        self.go(s, 3, FadeIn(no, shift=UP * 0.15))
        self.close(s)

        # 3 · An expense report
        s = "receipts"; self.title(3, "An expense report")
        rep = VGroup(*[VGroup(Rectangle(width=2.6, height=0.36, stroke_color=INK, stroke_width=1.5), T(f"line {i + 1}", 24, DIM)) for i in range(3)]).arrange(DOWN, buff=0.12)
        for r in rep: r[1].move_to(r[0]).align_to(r[0], LEFT).shift(RIGHT * 0.15)
        rh = T("expense report", 28, INK).next_to(rep, UP, buff=0.2)
        report = VGroup(rh, rep).shift(LEFT * 3.6 + UP * 0.3)
        self.go(s, 0, FadeIn(report, shift=UP * 0.2))
        recs = VGroup(*[T("receipt", 22, GREEN).next_to(r, RIGHT, buff=0.3) for r in rep])
        fin = node("finance", GREEN, w=2.2).shift(RIGHT * 3.4 + UP * 0.3)
        fa = Arrow(recs.get_right() + RIGHT * 0.2, fin.get_left(), buff=0.15, stroke_width=4, color=INK)
        self.go(s, 1, LaggedStart(*[FadeIn(r, shift=LEFT * 0.2) for r in recs], lag_ratio=0.3), FadeIn(fin), GrowArrow(fa), rt=1.4)
        cross = Cross(recs[2], stroke_color=RED, stroke_width=5)
        nopay = T("no receipt: no payment", 30, RED).next_to(fin, DOWN, buff=0.4)
        self.go(s, 2, Create(cross), FadeIn(nopay))
        m1 = T("receipt = chunk id", 32, VIOLET).to_edge(DOWN, buff=1.2)
        m2 = T("finance = the checks in your code", 32, VIOLET).next_to(m1, DOWN, buff=0.25)
        self.go(s, 3, FadeIn(m1, shift=UP * 0.15), FadeIn(m2, shift=UP * 0.15))
        self.close(s)

        # 4 · Numbers or ids?
        s = "numbers"; self.title(4, "Numbers or ids?")
        nums = VGroup(T("[1]", 40, GOLD), T("[2]", 40, GOLD), T("[3]", 40, GOLD)).arrange(RIGHT, buff=0.8).shift(UP * 1.4)
        self.go(s, 0, LaggedStart(*[FadeIn(n_, shift=UP * 0.2) for n_ in nums], lag_ratio=0.3), rt=1.0)
        guess = T("Why are those numbers bad receipts?", 38).shift(UP * 0.2)
        self.go(s, 1, Write(guess))
        tbl = VGroup(T("question 1:  [1] = an AutoPay chunk", 30, DIM), T("question 2:  [1] = a fee chunk", 30, RED)).arrange(DOWN, aligned_edge=LEFT, buff=0.25).shift(DOWN * 0.3)
        self.go(s, 2, FadeOut(guess), FadeIn(tbl, shift=UP * 0.15))
        sid = T("<tt>autopay.md#2</tt>  =  file name + position", 36, GREEN).next_to(tbl, DOWN, buff=0.6)
        self.go(s, 3, Write(sid), rt=1.0)
        back = T("→ the file · the heading · the full text", 32, VIOLET).next_to(sid, DOWN, buff=0.4)
        self.go(s, 4, FadeIn(back, shift=UP * 0.15))
        self.close(s)

        # 5 · A grounded answer
        s = "name"; self.title(5, "A grounded answer")
        nm = T("<b>Grounded answer</b>", 52, GOLD).shift(UP * 1.8)
        self.go(s, 0, Write(nm), rt=1.0)
        d1 = T("every claim comes from the sources that you gave the model", 32).next_to(nm, DOWN, buff=0.6)
        self.go(s, 1, FadeIn(d1, shift=UP * 0.15))
        sent = T("AutoPay runs 2 days before the due date", 32, INK)
        cid = T("<tt>[autopay.md#2]</tt>", 32, GREEN)
        row = VGroup(sent, cid).arrange(RIGHT, buff=0.25).next_to(d1, DOWN, buff=0.8)
        lab = T("citation: the pointer to the exact chunk", 30, VIOLET).next_to(row, DOWN, buff=0.5)
        self.go(s, 2, FadeIn(row), FadeIn(lab, shift=UP * 0.15), rt=1.0)
        self.play(Indicate(cid, color=GREEN), run_time=0.8)
        self.close(s)

        # 6 · The prompt and its rules
        s = "rules"; self.title(6, "The prompt and its rules")
        src = VGroup(T("<tt>[autopay.md#2]</tt> AutoPay > When AutoPay runs ...", 28), T("<tt>[autopay.md#3]</tt> AutoPay > Turning AutoPay off ...", 28), T("Question: ... (last)", 28, GOLD)).arrange(DOWN, aligned_edge=LEFT, buff=0.2)
        sb = SurroundingRectangle(src, color=BLUE, buff=0.25, corner_radius=0.12)
        VGroup(sb, src).shift(UP * 1.4)
        self.go(s, 0, Create(sb), FadeIn(src))
        r1 = T("1. Use only the sources.", 32, VIOLET)
        r2 = T("2. End every sentence with its id: <tt>[autopay.md#2]</tt>", 32, VIOLET)
        r3 = T("3. No answer in the sources? One exact sentence.", 32, VIOLET)
        rules = VGroup(r1, r2, r3).arrange(DOWN, aligned_edge=LEFT, buff=0.3).next_to(sb, DOWN, buff=0.7)
        self.go(s, 1, FadeIn(r1, shift=UP * 0.15))
        self.go(s, 2, FadeIn(r2, shift=UP * 0.15))
        self.go(s, 3, FadeIn(r3, shift=UP * 0.15))
        self.close(s)

        # 7 · Two cautions
        s = "guard"; self.title(7, "Two cautions")
        hd = T("Two cautions", 40).to_edge(UP, buff=1.1)
        self.go(s, 0, Write(hd))
        c1 = T("A refusal is a grounded answer too.", 34, GREEN).shift(UP * 1.0)
        c1b = T("A wrong fee costs a customer far more.", 30, DIM).next_to(c1, DOWN, buff=0.2)
        self.go(s, 1, FadeIn(c1, shift=UP * 0.15), FadeIn(c1b, shift=UP * 0.15))
        c2 = T("Small local models still break the rules.", 34, RED).next_to(c1b, DOWN, buff=0.6)
        self.go(s, 2, FadeIn(c2, shift=UP * 0.15))
        g1, m_, g2 = node("gate 1", GREEN, w=1.8), node("LLM", BLUE, w=1.6), node("gate 2", GREEN, w=1.8)
        pipe = VGroup(g1, m_, g2).arrange(RIGHT, buff=0.9).to_edge(DOWN, buff=0.6)
        pa, pb = arrow(g1, m_), arrow(m_, g2)
        self.go(s, 3, FadeIn(pipe, shift=UP * 0.2), GrowArrow(pa), GrowArrow(pb), rt=1.0)
        self.close(s)

        # 8 · The moral
        s = "moral"; self.title(8, "The moral")
        q = T("Can your bot point to the exact place?", 40).to_edge(UP, buff=1.2)
        self.go(s, 0, Write(q))
        m1 = T("Only with a stable id for every chunk, and a citation in every sentence.", 32, BLUE).shift(UP * 0.4)
        self.go(s, 1, FadeIn(m1, shift=UP * 0.2))
        m2 = T("Chunk ids are the receipts.", 38, GOLD).next_to(m1, DOWN, buff=0.6)
        self.go(s, 2, Write(m2), rt=1.0)
        m3 = T("And code, like finance, checks them.", 38, GREEN).next_to(m2, DOWN, buff=0.4)
        self.go(s, 3, FadeIn(m3, shift=UP * 0.2))
        nx = T("Next: two gates in code", 30, DIM).to_edge(DOWN, buff=0.5)
        self.go(s, 4, FadeIn(nx))
        self.close(s)
        self.until(TL["duration"])
