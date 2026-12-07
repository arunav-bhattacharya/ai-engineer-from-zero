"""3Blue1Brown-style twin of "Three ways to give a model your facts" (w05d1-options), Manim CE with LaTeX.
Each scene waits for its narration lines by their start times in the timeline, and is padded to its exact length.
render: TIMELINE=.../w05d1-options.timeline.json manim -r 2560,1440 --fps 30 w05d1-options.manim.py ThreeWays"""
import json, os
from manim import *

TL = json.load(open(os.environ["TIMELINE"]))
SC = {s["id"]: s for s in TL["scenes"]}
BG, INK, DIM = "#0f1013", "#ece6da", "#6b6f7a"
BLUE, GREEN, RED, GOLD, VIOLET = "#58c4dd", "#83c167", "#fc6255", "#f0c674", "#b294f0"
config.background_color = BG

# Scripts write plain text with a little markup; tex() turns it into LaTeX, so "$30" stays a price, not math.
TEX_ESC = {"\\": r"\textbackslash{}", "&": r"\&", "%": r"\%", "$": r"\$", "#": r"\#", "_": r"\_",
           "{": r"\{", "}": r"\}", "~": r"\textasciitilde{}", "^": r"\textasciicircum{}"}
TEX_SUB = [("<b>", r"\textbf{"), ("</b>", "}"), ("<i>", r"\emph{"), ("</i>", "}"), ("<tt>", r"\texttt{"), ("</tt>", "}"),
           ("“", "``"), ("”", "''"), ("’", "'"), ("→", r"$\rightarrow$"), ("⇒", r"$\Rightarrow$"), ("≈", r"$\approx$"), ("×", r"$\times$"), ("    ", r"\quad ")]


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


def tray(cap, fill, color=VIOLET, w=0.42, h=0.5):
    """A context window as a row of cells: cap cells inside a frame, any extra cells spill past a red wall."""
    cells = VGroup(*[Square(w, stroke_color=color if i < fill else DIM, stroke_width=2, fill_color=color, fill_opacity=0.35 if i < fill else 0) for i in range(cap)]).arrange(RIGHT, buff=0.04)
    wall = Line(UP * h, DOWN * h, color=RED, stroke_width=8).next_to(cells, RIGHT, buff=0.06)
    spill = VGroup(*[Square(w, stroke_color=RED, stroke_width=2, fill_color=RED, fill_opacity=0.3) for _ in range(max(0, fill - cap))])
    if len(spill): spill.arrange(RIGHT, buff=0.04).next_to(wall, RIGHT, buff=0.08)
    return VGroup(cells, wall, spill)


class ThreeWays(Scene):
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

    def construct(self):
        # 1 · The question
        s = "ask"; self.title(1, "The question")
        cust, bot, docs = node("Customer", BLUE), node("Support bot", GOLD), node("Help center", VIOLET, w=2.6)
        VGroup(cust, bot, docs).arrange(RIGHT, buff=1.6).shift(DOWN * 0.4)
        docs_on = docs.copy(); docs.set_opacity(0.25)
        self.go(s, 0, FadeIn(cust, shift=UP * 0.2), FadeIn(bot, shift=UP * 0.2), FadeIn(docs))
        q = T("“When does AutoPay run?”", 34).next_to(cust, UP, buff=0.5).shift(RIGHT * 0.6)
        a1 = arrow(cust, bot)
        self.go(s, 1, Write(q), GrowArrow(a1))
        self.travel(a1)
        ans = T("“On the due date.”", 36, RED).next_to(bot, DOWN, buff=0.5)
        self.go(s, 2, Write(ans))
        fact = T("2 days before the due date", 32, GREEN).next_to(docs, UP, buff=0.5)
        self.go(s, 3, Transform(docs, docs_on), Write(fact))
        qm = T(r"How do you hand a model the facts?", 44).to_edge(UP, buff=1.2)
        gap = DashedLine(bot.get_right(), docs.get_left(), color=RED, dash_length=0.12)
        self.go(s, 4, Write(qm), Create(gap), Indicate(ans, color=RED))
        self.close(s)

        # 2 · Why it guesses
        s = "why"; self.title(2, "Why it guesses")
        web, model, docs = node("Training data", BLUE, w=2.8), node("Model", GOLD, w=2.2), node("Your help center", VIOLET, w=3.2)
        VGroup(web, model, docs).arrange(RIGHT, buff=1.3).shift(UP * 0.4)
        self.go(s, 0, FadeIn(model))
        a1 = arrow(web, model)
        cut = T(r"stops at the knowledge cutoff", 28, GOLD).next_to(web, DOWN, buff=0.35)
        self.go(s, 1, FadeIn(web), GrowArrow(a1), Write(cut))
        x = Cross(docs, stroke_color=RED, stroke_width=5)
        self.go(s, 2, FadeIn(docs), Create(x))
        rule = T("“be accurate” ⇒ no facts to be accurate with", 32, RED).next_to(model, DOWN, buff=1.4)
        self.go(s, 3, Write(rule))
        wish = T("The wish: the right facts, at the moment of the question", 34, VIOLET).to_edge(UP, buff=1.1)
        a2 = arrow(docs, model, color=VIOLET)
        self.go(s, 4, FadeOut(x), GrowArrow(a2), Write(wish))
        self.close(s)

        # 3 · The obvious fix
        s = "paste"; self.title(3, "The obvious fix")
        hd = T(r"Paste every doc into the prompt, on every call", 36).to_edge(UP, buff=1.2)
        small = tray(12, 6).shift(UP * 0.3)
        lbl = T(r"context window", 28, DIM).next_to(small, DOWN, buff=0.3)
        self.go(s, 0, Write(hd), FadeIn(small), FadeIn(lbl))
        fits = T(r"under 200,000 tokens: it fits", 32, GREEN).next_to(lbl, DOWN, buff=0.4)
        self.go(s, 1, Write(fits))
        big = tray(12, 18).shift(UP * 0.3)
        rules = T(r"10,000 pages of dispute rules", 34, GOLD).next_to(hd, DOWN, buff=0.4)
        self.go(s, 2, FadeOut(fits), Write(rules), Transform(small, big))
        line = T(r"≈ 8 million tokens: 40 × the line", 34, RED).next_to(lbl, DOWN, buff=0.4)
        self.go(s, 3, Write(line))
        bill = T(r"every token, on every call: billed", 32, RED).next_to(line, DOWN, buff=0.3)
        self.go(s, 4, FadeIn(bill, shift=UP * 0.15))
        well = T(r"Well. Not the fix we wanted, for big docs.", 34, DIM).to_edge(DOWN, buff=0.5)
        self.go(s, 5, FadeIn(well))
        self.close(s)

        # 4 · An open-book exam
        s = "exam"; self.title(4, "An open-book exam")
        lib, libn, stu, tch = node("Library", VIOLET, w=2.0, h=0.8, size=26), person(GREEN), person(GOLD), person(BLUE)
        row = VGroup(lib, libn, stu, tch).arrange(RIGHT, buff=1.6).shift(UP * 1.0)
        names = VGroup(T("librarian", 26).next_to(libn, DOWN), T("student", 26).next_to(stu, DOWN), T("extra classes", 26).next_to(tch, DOWN))
        self.go(s, 0, FadeIn(stu), FadeIn(names[1]))
        memo = T(r"closed book: from memory", 28, DIM).next_to(stu, UP, buff=0.35)
        self.go(s, 1, FadeIn(memo))
        whole = Arrow(lib.get_right(), stu.get_left(), buff=0.15, stroke_width=4, color=VIOLET)
        thin = T(r"the whole library in the room: fine for a thin book", 28, GOLD).to_edge(UP, buff=1.2)
        self.go(s, 2, FadeIn(lib), GrowArrow(whole), Write(thin))
        a1, a2 = arrow(lib, libn), arrow(libn, stu)
        five = T(r"five pages", 26, GOLD).next_to(a2, UP, buff=0.15)
        self.go(s, 3, FadeOut(whole), FadeIn(libn), FadeIn(names[0]), GrowArrow(a1), GrowArrow(a2), FadeIn(five))
        a3 = arrow(tch, stu)
        self.go(s, 4, FadeIn(tch), FadeIn(names[2]), GrowArrow(a3))
        maps = [(r"student", r"the model"), (r"library in the room", r"long context"), (r"librarian + five pages", r"retriever + chunks: RAG"), (r"extra classes", r"fine-tuning")]
        table = VGroup(*[VGroup(T(a, 32, GOLD), T("→", 32, DIM), T(b, 32)) for a, b in maps])
        w = max(r[0].width for r in table)
        for r in table:  # arrows in one column
            r[1].next_to(r[0], RIGHT, buff=0.35 + w - r[0].width); r[2].next_to(r[1], RIGHT, buff=0.35)
        table.arrange(DOWN, aligned_edge=LEFT, buff=0.26).to_edge(DOWN, buff=0.45)
        self.go(s, 5, FadeOut(thin), FadeOut(memo), Indicate(stu, color=GOLD))
        for k in range(4):
            self.go(s, 6 + k, FadeIn(table[k], shift=RIGHT * 0.2), rt=0.6)
        self.close(s)

        # 5 · Make a guess
        s = "guess"; self.title(5, "Make a guess")
        edit = T(r"AutoPay: 2 days → 3 days", 40, GOLD).to_edge(UP, buff=1.2)
        self.go(s, 0, Write(edit))
        q = T(r"?", 120, GOLD).shift(UP * 0.2)
        self.go(s, 1, Write(q))
        opts = VGroup(node("Long context", BLUE, w=3.2), node("RAG", GREEN, w=3.2), node("Fine-tuning", RED, w=3.2)).arrange(RIGHT, buff=0.6).shift(UP * 0.2)
        r1 = T("edit the doc ⇒ 3 days", 28, GREEN).next_to(opts[0], DOWN, buff=0.35)
        self.go(s, 2, ReplacementTransform(q, opts), Write(r1))
        r2 = T(r"re-index one page", 28, GREEN).next_to(opts[1], DOWN, buff=0.35)
        self.go(s, 3, Write(r2))
        r3 = VGroup(T(r"new training run", 28, RED), T(r"test, deploy", 28, RED)).arrange(DOWN, buff=0.15).next_to(opts[2], DOWN, buff=0.35)
        self.go(s, 4, Write(r3), Indicate(opts[2], color=RED))
        self.close(s)

        # 6 · Name it
        s = "name"; self.title(6, "Name it")
        hd = T(r"Three ways to give a model your facts", 52).shift(UP * 2.0)
        self.go(s, 0, Write(hd), rt=1.0)
        parts = [(r"<b>long context</b>: every page in the prompt", BLUE), (r"<b>RAG</b>: retrieve, augment, generate", GREEN),
                 (r"<b>fine-tuning</b>: more training, new weights", GOLD)]
        lst = VGroup(*[T(t, 38, c) for t, c in parts]).arrange(DOWN, aligned_edge=LEFT, buff=0.55).next_to(hd, DOWN, buff=0.9)
        for k in range(3):
            self.go(s, 1 + k, FadeIn(lst[k], shift=UP * 0.15), rt=0.6)
        self.close(s)

        # 7 · Where each one breaks
        s = "limits"; self.title(7, "Where each one breaks")
        hd = T(r"Where does each one break?", 44).to_edge(UP, buff=1.2)
        self.go(s, 0, Write(hd))
        items = [(1, r"Fine-tuning: style well, a new fact poorly.", GOLD), (2, r"A fine-tuned model cannot point to its source.", RED),
                 (3, r"RAG: the wrong pages in, a wrong answer out.", RED), (4, r"Look first at what the retriever found.", GREEN)]
        lst = VGroup(*[T(t, 34, c) for _, t, c in items]).arrange(DOWN, aligned_edge=LEFT, buff=0.55).shift(DOWN * 0.3)
        for k, (ln, _, _) in enumerate(items):
            self.go(s, ln, FadeIn(lst[k], shift=UP * 0.15), rt=0.6)
        self.close(s)

        # 8 · The moral
        s = "moral"; self.title(8, "The moral")
        q = T(r"How do you hand a model the facts?", 44).to_edge(UP, buff=1.2)
        self.go(s, 0, Write(q))
        m1 = T(r"Small docs go in the prompt.", 38, BLUE).shift(UP * 0.8)
        self.go(s, 1, FadeIn(m1, shift=UP * 0.2))
        m2 = T(r"Large or changing docs need RAG.", 38, GREEN).next_to(m1, DOWN, buff=0.5)
        self.go(s, 2, FadeIn(m2, shift=UP * 0.2))
        m3 = T(r"Fine-tuning is for behavior: tone and format.", 38, GOLD).next_to(m2, DOWN, buff=0.5)
        self.go(s, 3, FadeIn(m3, shift=UP * 0.2))
        nx = T(r"Next: a size rule", 30, DIM).to_edge(DOWN, buff=0.5)
        self.go(s, 4, FadeIn(nx))
        self.close(s)
        self.until(TL["duration"])
