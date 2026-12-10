"""3Blue1Brown-style twin of "Look at your docs before you cut" (w05d2-look), Manim CE with LaTeX.
Each scene waits for its narration lines by their start times in the timeline, and is padded to its exact length.
render: TIMELINE=.../w05d2-look.timeline.json manim -r 2560,1440 --fps 30 w05d2-look.manim.py LookFirst"""
import json, os
from manim import *

TL = json.load(open(os.environ["TIMELINE"]))
SC = {s["id"]: s for s in TL["scenes"]}
BG, INK, DIM = "#0f1013", "#ece6da", "#6b6f7a"
BLUE, GREEN, RED, GOLD, VIOLET = "#58c4dd", "#83c167", "#fc6255", "#f0c674", "#b294f0"
config.background_color = BG

# Scripts write plain text with a little markup; tex() turns it into LaTeX, so "$3" stays a price, not math.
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


def page(color, label, w=1.5, h=1.9, size=24):
    """A document as a page with a few text lines in its section colour."""
    sheet = RoundedRectangle(corner_radius=0.08, width=w, height=h, stroke_color=color, stroke_width=3, fill_color=color, fill_opacity=0.08)
    lines = VGroup(*[Line(LEFT * (w / 2 - 0.22), RIGHT * (w / 2 - 0.22 - (0.35 if i % 2 else 0)), stroke_width=4, color=color, stroke_opacity=0.6) for i in range(4)]).arrange(DOWN, buff=0.22)
    lines.move_to(sheet).shift(UP * 0.1)
    return VGroup(sheet, lines, T(label, size).next_to(sheet, DOWN, buff=0.18))


class LookFirst(Scene):
    def until(self, t):
        dt = t - self.renderer.time
        if dt > 1e-3:
            self.wait(dt)

    def line(self, sid, k):
        return SC[sid]["lines"][k]["start"]

    def go(self, sid, k, *anims, rt=0.8):
        # Late-lines rule: everything is drawn by the scene end minus 1.6 s. A draw due later starts early enough,
        # and runs no longer than the room left (at least 0.3 s).
        last = SC[sid]["end"] - 1.65
        self.until(min(self.line(sid, k), last - rt))
        if anims:
            self.play(*anims, run_time=max(0.3, min(rt, last - self.renderer.time)))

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
        folder, cut, chunks = node("Help docs", VIOLET), node("The cutter", GOLD), node("Chunks", BLUE)
        VGroup(folder, cut, chunks).arrange(RIGHT, buff=1.5).shift(DOWN * 0.3)
        a1, a2 = arrow(folder, cut), arrow(cut, chunks)
        self.go(s, 0, FadeIn(folder, shift=UP * 0.2))
        q = T("Where do you start?", 44).to_edge(UP, buff=1.2)
        self.go(s, 1, Write(q))
        fun = T("the fun part", 30, GOLD).next_to(cut, UP, buff=0.4)
        self.go(s, 2, FadeIn(cut, shift=UP * 0.2), GrowArrow(a1), FadeIn(fun))
        wait = T("Wait: a cutter cannot fix a bad folder.", 36).next_to(cut, DOWN, buff=0.8)
        self.go(s, 3, Write(wait), cut[0].animate.set_stroke(opacity=0.35).set_fill(opacity=0.05), cut[1].animate.set_opacity(0.35), FadeOut(fun))
        bad = T("bad folder in → bad chunks out → bad answers", 32, RED).to_edge(DOWN, buff=0.9)
        self.go(s, 4, cut[0].animate.set_stroke(opacity=1).set_fill(opacity=0.12), cut[1].animate.set_opacity(1), GrowArrow(a2), FadeIn(chunks), FadeOut(wait), Write(bad))
        self.close(s)

        # 2 · First, plain text
        s = "text"; self.title(2, "First, plain text")
        md, pdf = node("Markdown, HTML", GREEN, w=3.0), node("PDF, Word", VIOLET, w=3.0)
        parser, txt = node("Parser", GOLD), node("Plain text", BLUE, w=2.6)
        VGroup(md, pdf).arrange(DOWN, buff=1.0).shift(LEFT * 4.2 + DOWN * 0.3)
        parser.move_to(pdf).shift(RIGHT * 3.6)
        txt.move_to(VGroup(md, pdf)).shift(RIGHT * 7.4)
        self.go(s, 0, FadeIn(txt, shift=UP * 0.2))
        am = Arrow(md.get_right(), txt.get_left(), buff=0.15, stroke_width=4, color=GREEN)
        easy = T("easy", 28, GREEN).next_to(am, UP, buff=0.1)
        self.go(s, 1, FadeIn(md), GrowArrow(am), FadeIn(easy))
        ap, at = arrow(pdf, parser), Arrow(parser.get_right(), txt.get_left(), buff=0.15, stroke_width=4, color=INK)
        self.go(s, 2, FadeIn(pdf), GrowArrow(ap), FadeIn(parser), GrowArrow(at))
        mess = T("<tt>Debitcard$3perpayment</tt>", 30, RED).next_to(txt, DOWN, buff=0.6)
        self.go(s, 3, Indicate(parser, color=RED), Write(mess))
        scr = T("a table: cells in a scramble", 28, RED).next_to(mess, DOWN, buff=0.3)
        self.go(s, 4, FadeIn(scr))
        tika = T("Quarkus Easy RAG → Apache Tika: most office formats", 30, VIOLET).to_edge(UP, buff=1.2)
        self.go(s, 5, Write(tika))
        rd = T("Read the extracted text yourself.", 34).to_edge(DOWN, buff=0.7)
        self.go(s, 6, Write(rd), Circumscribe(txt, color=GOLD))
        self.close(s)

        # 3 · Moving house
        s = "pack"; self.title(3, "Moving house")
        cup, you, box = node("Cupboard", GOLD), node("You, sorting", BLUE, w=2.6), node("Boxes", GREEN)
        VGroup(cup, you, box).arrange(RIGHT, buff=1.5).shift(UP * 0.6)
        self.go(s, 0, FadeIn(cup, shift=UP * 0.2), FadeIn(box, shift=UP * 0.2))
        tip = DashedLine(cup.get_right(), box.get_left(), color=RED, dash_length=0.12)
        no = T("tip it all in?", 30, RED).next_to(tip, UP, buff=0.15)
        self.go(s, 1, Create(tip), FadeIn(no))
        a1, a2 = arrow(cup, you), arrow(you, box)
        rules = VGroup(T("two copies of one shirt: keep one", 32), T("old bills: out", 32), T("shop tags: cut them off", 32)).arrange(DOWN, aligned_edge=LEFT, buff=0.3).shift(DOWN * 1.6)
        self.go(s, 2, FadeOut(tip), FadeOut(no), FadeIn(you), GrowArrow(a1), GrowArrow(a2), FadeIn(rules[0]))
        self.go(s, 3, FadeIn(rules[1]), FadeIn(rules[2]))
        m1 = T("cupboard → your folder", 30, VIOLET).next_to(cup, UP, buff=0.4)
        m2 = T("boxes → your chunks", 30, VIOLET).next_to(box, UP, buff=0.4)
        self.go(s, 4, FadeIn(m1), FadeIn(m2))
        m3 = T("the sort → a look at the whole folder, before the cutter", 30, VIOLET).next_to(you, UP, buff=1.2)
        self.go(s, 5, Write(m3))
        self.close(s)

        # 4 · Make a guess
        s = "guess"; self.title(4, "Make a guess")
        names = ["autopay.md", "autopay-faq.md", "fees.md", "fees-2024.md", "disputes.md"]
        docs = VGroup(*[page(c, n, size=22) for c, n in zip([BLUE, BLUE, GOLD, GOLD, GREEN], names)]).arrange(RIGHT, buff=0.55).shift(DOWN * 0.2)
        self.go(s, 0, LaggedStart(*[FadeIn(d, shift=UP * 0.2) for d in docs], lag_ratio=0.2), rt=1.2)
        q = T("How many problems hide in here?", 42).to_edge(UP, buff=1.2)
        self.go(s, 2, Write(q))
        script = T("<tt>corpus_stats.py</tt>: no model", 30, GOLD).to_edge(DOWN, buff=0.8)
        self.go(s, 3, FadeIn(script))
        four = T("four", 54, RED).next_to(q, DOWN, buff=0.3)
        self.go(s, 4, Write(four), *[d[0].animate.set_stroke(RED) for d in docs[:4]])
        self.close(s)

        # 5 · Two pages, one word apart
        s = "copies"; self.title(5, "Two pages, one word apart")
        a, b = page(BLUE, "autopay.md"), page(BLUE, "autopay-faq.md")
        VGroup(a, b).arrange(RIGHT, buff=1.2).shift(LEFT * 3 + DOWN * 0.2)
        self.go(s, 0, FadeIn(a), FadeIn(b))
        same = T("89% of the text: the same", 32, GOLD).next_to(VGroup(a, b), UP, buff=0.5)
        self.go(s, 1, Write(same))
        d2 = T("2 days", 34, GREEN).next_to(a[0], DOWN, buff=0.9)
        d3 = T("3 days", 34, RED).next_to(b[0], DOWN, buff=0.9)
        self.go(s, 3, FadeIn(d2), FadeIn(d3), Indicate(a[1][1], color=GREEN), Indicate(b[1][1], color=RED))
        slots = VGroup(*[RoundedRectangle(corner_radius=0.08, width=2.6, height=0.42, stroke_color=INK, stroke_width=2) for _ in range(5)]).arrange(DOWN, buff=0.12).shift(RIGHT * 3.8 + DOWN * 0.2)
        top = T("top 5", 30).next_to(slots, UP, buff=0.25)
        self.go(s, 4, FadeIn(slots), FadeIn(top))
        fill = VGroup(*[T(t, 22, c).move_to(slots[i]) for i, (t, c) in enumerate([("AutoPay, copy 1", BLUE), ("AutoPay, copy 2", RED), ("AutoPay, copy 3", RED), ("late fee", INK), ("disputes", INK)])])
        self.go(s, 5, LaggedStart(*[FadeIn(f) for f in fill], lag_ratio=0.15), slots[1].animate.set_stroke(RED), slots[2].animate.set_stroke(RED), rt=1.0)
        coin = T("2 days? 3 days? Whichever came first.", 32, RED).to_edge(DOWN, buff=0.6)
        self.go(s, 6, Write(coin))
        keep = T("Keep one copy.", 40, GREEN).to_edge(UP, buff=1.2)
        self.go(s, 7, FadeOut(same), Write(keep))
        self.close(s)

        # 6 · Three more problems
        s = "rest"; self.title(6, "Three more problems")
        rows = [(0, "A footer in 4 of 5 docs", "strip it", GOLD), (2, "fees-2024.md next to fees.md", "keep the current one, or tag a date", GOLD),
                (4, "a table in fees.md", "Debit card: $3 per payment", GOLD), (6, "text inside an image", "needs a tool that reads it", GOLD)]
        grid = VGroup(*[VGroup(T(p, 32), T("→ " + f, 32, GREEN)).arrange(RIGHT, buff=0.4) for _, p, f, _ in rows]).arrange(DOWN, aligned_edge=LEFT, buff=0.6).shift(DOWN * 0.1)
        for k, (ln, _, _, _) in enumerate(rows):
            self.go(s, ln, FadeIn(grid[k][0], shift=UP * 0.15), rt=0.6)
            self.go(s, min(ln + 1, 6) if ln < 6 else 6, FadeIn(grid[k][1]), rt=0.5)
        self.close(s)

        # 7 · Name it
        s = "name"; self.title(7, "Name it")
        word = T("<b>the corpus</b>", 60, GREEN).to_edge(UP, buff=1.2)
        sub = T("the whole set of docs", 32, DIM).next_to(word, DOWN, buff=0.25)
        self.go(s, 0, Write(word), FadeIn(sub))
        rule = T("Look at the corpus before you chunk it.", 40).shift(UP * 0.2)
        self.go(s, 1, Write(rule))
        k1 = T("keep the headings: they show where a topic ends", 32, GREEN).next_to(rule, DOWN, buff=0.6)
        self.go(s, 2, FadeIn(k1, shift=UP * 0.15))
        k2 = T("keep the file name and the last-updated date", 32, VIOLET).next_to(k1, DOWN, buff=0.35)
        self.go(s, 3, FadeIn(k2, shift=UP * 0.15))
        k3 = T("real projects spend more time here than they expect", 30, GOLD).to_edge(DOWN, buff=0.7)
        self.go(s, 4, FadeIn(k3))
        self.close(s)

        # 8 · The moral
        s = "moral"; self.title(8, "The moral")
        q = T("Where do you start?", 44).to_edge(UP, buff=1.2)
        self.go(s, 0, Write(q))
        m1 = T("Clean the text, then look at the whole folder.", 38, GREEN).shift(UP * 0.7)
        self.go(s, 1, FadeIn(m1, shift=UP * 0.2))
        m2 = T("Copies and old versions hurt search.", 38, RED).next_to(m1, DOWN, buff=0.5)
        self.go(s, 2, FadeIn(m2, shift=UP * 0.2))
        m3 = T("Then pick up the cutter.", 38, GOLD).next_to(m2, DOWN, buff=0.5)
        self.go(s, 3, FadeIn(m3, shift=UP * 0.2))
        nx = T("Next: why we cut at all", 30, DIM).to_edge(DOWN, buff=0.5)
        self.go(s, 4, FadeIn(nx))
        self.close(s)
        self.until(TL["duration"])
