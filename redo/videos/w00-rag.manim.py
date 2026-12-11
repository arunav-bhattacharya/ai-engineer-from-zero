"""3Blue1Brown-style twin of "RAG: look it up first, then answer" (w00-rag), Manim CE with LaTeX.
Each scene waits for its narration lines by their start times in the timeline, and is padded to its exact length.
The similarity scores (0.82, 0.71, 0.44) are for illustration only, as in the House 3D video.
render: TIMELINE=.../w00-rag.timeline.json manim -r 2560,1440 --fps 30 w00-rag.manim.py RagLookItUp"""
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


def tag(label, color, size=18):
    t = T(label, size, color)
    box = RoundedRectangle(corner_radius=0.1, width=t.width + 0.24, height=t.height + 0.16, stroke_color=color, stroke_width=2, fill_color=BG, fill_opacity=1)
    return VGroup(box, t.move_to(box))


def arrow(a, b, color=DIM, buff=0.08):
    return Arrow(a, b, buff=buff, stroke_width=3, color=color, max_tip_length_to_length_ratio=0.15)


def chain(labels, colors, w=2.6, buff=0.8, h=0.9, size=28):
    boxes = VGroup(*[node(t, c, w=w, h=h, size=size) for t, c in zip(labels, colors)]).arrange(RIGHT, buff=buff)
    arrows = VGroup(*[Arrow(boxes[i].get_right(), boxes[i + 1].get_left(), buff=0.06, stroke_width=3, color=DIM,
                            max_tip_length_to_length_ratio=0.3) for i in range(len(boxes) - 1)])
    return boxes, arrows


def rows(items, size=30, buff=0.4):
    """Numbered rows: [(n, text, color)], left aligned."""
    return VGroup(*[VGroup(T(f"<b>{n}</b>", size + 4, GOLD), T(t, size, c)).arrange(RIGHT, buff=0.4) for n, t, c in items]).arrange(DOWN, buff=buff, aligned_edge=LEFT)


class RagLookItUp(Scene):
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

    def construct(self):
        # 1 · The question
        s = "ask"; self.title(1, "The question")
        cu = T("A customer", 26, DIM).shift(LEFT * 4.6 + UP * 2.0)
        q1 = node("I was late once. Can you waive the fee?", BLUE, w=6.4, h=0.8, size=28).next_to(cu, DOWN, buff=0.2).align_to(cu, LEFT)
        self.go(s, 0, FadeIn(cu), FadeIn(q1, shift=RIGHT * 0.3), rt=0.7)
        pol = node("Your fee policy: yes, once a year, with autopay", GREEN, w=7.0, h=0.8, size=26).shift(DOWN * 0.1 + LEFT * 1.0)
        a1 = node("No. Late fees are never waived.", RED, w=5.6, h=0.8, size=28).shift(RIGHT * 3.0 + DOWN * 1.5)
        bt = T("Your bot", 26, DIM).next_to(a1, UP, buff=0.15).align_to(a1, RIGHT)
        self.go(s, 1, FadeIn(pol), rt=0.6)
        self.mid(s, 1, 0.5, FadeIn(bt), FadeIn(a1, shift=LEFT * 0.3), rt=0.6)
        fold = T("the policy sits in your docs folder", 24, GREEN).next_to(pol, DOWN, buff=0.15)
        q = T("Why did the model not read your docs?", 36, VIOLET).to_edge(DOWN, buff=0.45)
        self.go(s, 2, FadeIn(fold), rt=0.5)
        self.mid(s, 2, 0.4, Write(q), rt=0.8)
        self.close(s)

        # 2 · What the model knows
        s = "blur"; self.title(2, "What the model knows")
        m = T("looks it up on its own? not by default", 34, RED).shift(UP * 2.4)
        self.go(s, 0, Write(m), rt=0.8)
        boxes, arr = chain(["Public text", "Training", "The model"], [BLUE, GOLD, VIOLET], w=2.6, buff=0.9)
        VGroup(boxes, arr).shift(UP * 0.7)
        cut = T("training stops at a knowledge cutoff", 26, GOLD).next_to(boxes[1], DOWN, buff=0.3)
        self.go(s, 1, LaggedStart(*[FadeIn(b) for b in boxes], lag_ratio=0.3), Create(arr), rt=1.2)
        self.play(FadeIn(cut), run_time=0.4)
        fp = node("Your fee policy", GREEN, w=3.0).shift(LEFT * 4.4 + DOWN * 1.4)
        dl = DashedLine(fp.get_right(), boxes[1].get_bottom() + DOWN * 0.7, color=DIM)
        x = Cross(scale_factor=0.18, stroke_color=RED).move_to(dl.get_center())
        np_ = T("never part of the training text", 24, RED).next_to(fp, DOWN, buff=0.2)
        fp.shift(UP * 0.0)
        self.mid(s, 1, 0.55, FadeIn(fp), Create(dl), FadeIn(x), FadeIn(np_), rt=0.8)
        blur = boxes[2][0].copy().set_stroke(width=12, opacity=0.25)
        bl = T("rebuilt from the blurry memory in its weights", 26, VIOLET).move_to(DOWN * 1.8).align_to(boxes[2], RIGHT)
        self.go(s, 2, FadeIn(blur), FadeIn(bl), rt=0.7)
        rd = T("It reads only what your app puts in the request.", 32, GREEN).to_edge(DOWN, buff=0.5)
        self.go(s, 3, Write(rd), rt=0.8)
        self.close(s)

        # 3 · The right binder
        s = "hire"; self.title(3, "The right binder")
        lib = node("A huge library", BLUE, w=3.0).shift(LEFT * 4.4 + UP * 1.2)
        hire = node("A new hire, no memory", GOLD, w=3.6).shift(UP * 1.2)
        la = arrow(lib.get_right(), hire.get_left())
        fp = node("Your fee policy", GREEN, w=3.0).shift(RIGHT * 4.4 + UP * 1.2)
        nl = DashedLine(hire.get_right(), fp.get_left(), color=RED)
        self.go(s, 0, FadeIn(lib), FadeIn(hire), GrowArrow(la), rt=0.9)
        self.mid(s, 0, 0.6, FadeIn(fp), Create(nl), rt=0.6)
        g = node("Late fees? Probably no waiver.", RED, w=5.2, h=0.7, size=26).next_to(hire, DOWN, buff=0.6)
        self.go(s, 1, FadeIn(g, shift=UP * 0.2), rt=0.6)
        bd = node("The right binder, open", GREEN, w=3.6).move_to(fp)
        y = node("Yes: one waiver a year, with autopay.", GREEN, w=5.8, h=0.7, size=26).move_to(g)
        self.go(s, 2, ReplacementTransform(fp, bd), FadeOut(nl), rt=0.6)
        ba = arrow(bd.get_left(), hire.get_right(), color=GREEN)
        self.play(GrowArrow(ba), ReplacementTransform(g, y), run_time=0.7)
        mp = VGroup(T("the binder = the text in the context window", 28, VIOLET), T("the new hire = the model, the same weights", 28, VIOLET),
                    T("only what they read changes", 28, GREEN)).arrange(DOWN, buff=0.18).shift(DOWN * 2.1)
        self.go(s, 3, LaggedStart(*[FadeIn(r) for r in mp], lag_ratio=0.7), rt=2.4)
        self.close(s)

        # 4 · Name it
        s = "name"; self.title(4, "Name it")
        nm = T("RAG: retrieval augmented generation", 44, VIOLET).shift(UP * 2.3)
        self.go(s, 0, Write(nm), rt=1.0)
        r = rows([("R", "retrieval: find the passages", INK), ("A", "augmented: add them to the prompt", INK), ("G", "generation: answer from them", INK)], size=32, buff=0.45).shift(DOWN * 0.1)
        self.go(s, 1, FadeIn(r[0], shift=RIGHT * 0.2), rt=0.6)
        self.go(s, 2, FadeIn(r[1], shift=RIGHT * 0.2), rt=0.6)
        self.mid(s, 2, 0.5, FadeIn(r[2], shift=RIGHT * 0.2), rt=0.6)
        k = MathTex(r"\text{weights: fuzzy}", r"\quad\cdot\quad", r"\text{context: sharp}", font_size=40).to_edge(DOWN, buff=0.7)
        k[0].set_color(DIM); k[2].set_color(GREEN)
        kl = T("Karpathy", 24, DIM).next_to(k, UP, buff=0.15)
        self.go(s, 3, FadeIn(kl), Write(k), rt=0.9)
        self.close(s)

        # 5 · Ahead of time: the index
        s = "index"; self.title(5, "Ahead of time: the index")
        h = T("ahead of time: build an index", 34, GOLD).shift(UP * 2.4)
        self.go(s, 0, Write(h), rt=0.8)
        boxes, arr = chain(["Your docs", "Split into chunks", "Embedding model", "Vector database"], [GREEN, BLUE, VIOLET, GOLD], w=2.9, buff=0.45, size=24)
        boxes.shift(UP * 0.9); arr.shift(UP * 0.9)
        self.mid(s, 0, 0.5, FadeIn(boxes[0]), rt=0.4)
        c1 = T("chunks: a few hundred tokens each", 24, BLUE).next_to(boxes[1], DOWN, buff=0.3)
        self.go(s, 1, GrowArrow(arr[0]), FadeIn(boxes[1]), FadeIn(c1), rt=0.7)
        vec = MathTex(r"[\,0.12,\ -0.80,\ 0.33,\ \dots\,]", font_size=34, color=VIOLET).next_to(boxes[2], DOWN, buff=0.9)
        c2 = T("embedding: numbers for the meaning", 24, VIOLET).next_to(vec, DOWN, buff=0.15)
        self.go(s, 2, GrowArrow(arr[1]), FadeIn(boxes[2]), rt=0.6)
        self.play(FadeIn(vec), FadeIn(c2), run_time=0.5)
        self.mid(s, 2, 0.6, GrowArrow(arr[2]), FadeIn(boxes[3]), rt=0.6)
        c3 = T("each chunk + its embedding, stored", 24, GOLD).next_to(boxes[3], DOWN, buff=0.3)
        self.play(FadeIn(c3), run_time=0.4)
        bl = T("one embedding for a whole document: its topics blur", 28, RED).to_edge(DOWN, buff=0.5)
        self.go(s, 3, FadeIn(bl), rt=0.6)
        self.close(s)

        # 6 · On every question
        s = "answer"; self.title(6, "On every question")
        q = node("I was late once. Can you waive the fee?", BLUE, w=6.0, h=0.7, size=26).shift(UP * 2.3 + LEFT * 2.8)
        e = T("the question becomes an embedding, with the same model", 24, VIOLET).next_to(q, DOWN, buff=0.15).align_to(q, LEFT)
        self.go(s, 0, FadeIn(q), rt=0.5)
        self.mid(s, 0, 0.5, FadeIn(e), rt=0.5)
        sc = [("0.82", "late-fee waiver", GREEN), ("0.71", "late-fee amount", BLUE), ("0.44", "turn on autopay", DIM)]
        bars = VGroup()
        for k, (v, lab, c) in enumerate(sc):
            y = 0.5 - 0.7 * k
            num = T(v, 26, c).move_to([-6.0, y, 0])
            b = Rectangle(width=float(v) * 4.0, height=0.42, stroke_width=0, fill_color=c, fill_opacity=0.8).move_to([-5.4, y, 0], aligned_edge=LEFT)
            bars.add(VGroup(num, b, T(lab, 24, c).next_to(b, RIGHT, buff=0.25)))
        il = T("scores for illustration only", 20, DIM).next_to(bars, DOWN, buff=0.2).align_to(bars, LEFT)
        self.go(s, 1, LaggedStart(*[FadeIn(b, shift=RIGHT * 0.2) for b in bars], lag_ratio=0.3), FadeIn(il), rt=1.2)
        hl = SurroundingRectangle(bars[0], color=GREEN, buff=0.1)
        self.mid(s, 1, 0.6, Create(hl), rt=0.5)
        pr = VGroup(T("Your app: the prompt", 26, GOLD), T("top chunks + the question", 24, INK), T("answer only from these, and cite the chunk", 24, GREEN)).arrange(DOWN, buff=0.15)
        pb = SurroundingRectangle(pr, color=GOLD, buff=0.25, corner_radius=0.15)
        pg = VGroup(pb, pr).shift(RIGHT * 3.8 + DOWN * 0.2)
        self.go(s, 2, FadeIn(pg), rt=0.7)
        y = node("Yes: one waiver a year, with autopay. [late-fee waiver]", GREEN, w=9.0, h=0.7, size=26).to_edge(DOWN, buff=0.45)
        self.go(s, 3, FadeIn(y, shift=UP * 0.2), rt=0.6)
        self.close(s)

        # 7 · Where it breaks
        s = "limits"; self.title(7, "Where it breaks")
        h = T("simple RAG breaks in known ways", 36, RED).shift(UP * 2.4)
        self.go(s, 0, Write(h), rt=0.8)
        r = rows([("1", "right chunk not found: the model guesses", INK), ("2", "error codes: add keyword search", INK),
                  ("3", "wrong answer? check what the search found first", GOLD), ("4", "retrieved text: untrusted input", RED)], size=30, buff=0.45).shift(DOWN * 0.2)
        for k in range(4):
            self.go(s, k + 1, FadeIn(r[k], shift=RIGHT * 0.2), rt=0.6)
        hid = T("a doc can hide instructions", 24, RED).next_to(r[3], RIGHT, buff=0.4)
        self.mid(s, 4, 0.5, FadeIn(hid), rt=0.5)
        self.close(s)

        # 8 · The moral
        s = "moral"; self.title(8, "The moral")
        boxes, arr = chain(["Your docs, searched", "Your app", "The model"], [GREEN, GOLD, VIOLET], w=3.2, buff=0.9)
        boxes.shift(UP * 1.4); arr.shift(UP * 1.4)
        n = T("your app looked it up, not the model", 30, GOLD).next_to(boxes, DOWN, buff=0.4)
        self.go(s, 0, LaggedStart(*[FadeIn(b) for b in boxes], lag_ratio=0.3), Create(arr), rt=1.2)
        self.mid(s, 0, 0.5, FadeIn(n), rt=0.5)
        up = T("the policy changes? update the doc, index it again · no retraining", 28, GREEN).shift(DOWN * 0.6)
        self.go(s, 1, FadeIn(up), rt=0.6)
        m = T("Look it up first. Then answer.", 46, VIOLET).shift(DOWN * 1.7)
        self.go(s, 2, Write(m), rt=0.8)
        nx = T("Next: evals, how you know that it works", 28, GOLD).to_edge(DOWN, buff=0.4)
        self.go(s, 3, FadeIn(nx), rt=0.5)
        self.close(s)
