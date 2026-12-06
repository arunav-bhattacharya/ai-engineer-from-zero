"""3Blue1Brown-style twin of "Why RAG: the open-book exam" (w01d4-why), Manim CE with LaTeX.
Each scene waits for its narration lines by their start times in the timeline, and is padded to its exact length.
render: TIMELINE=.../w01d4-why.timeline.json manim -r 2560,1440 --fps 30 w01d4-why.manim.py WhyRag"""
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
TEX_SUB = [("<b>", r"\textbf{"), ("</b>", "}"), ("<i>", r"\emph{"), ("</i>", "}"), ('<span size="smaller">', r"{\small "), ("</span>", "}"),
           ("“", "``"), ("”", "''"), ("→", r"$\rightarrow$"), ("←", r"$\leftarrow$"), ("⇒", r"$\Rightarrow$"), ("    ", r"\quad ")]


def tex(s):
    s = "".join(TEX_ESC.get(c, c) for c in s)
    for a, b in TEX_SUB:
        s = s.replace(a, b)
    return s


def T(s, size=36, color=INK):
    return Tex(tex(s), font_size=size, color=color)


def node(label, color, w=2.3, h=0.9):
    box = RoundedRectangle(corner_radius=0.18, width=w, height=h, stroke_color=color, stroke_width=3, fill_color=color, fill_opacity=0.12)
    return VGroup(box, T(label, 30)).arrange(ORIGIN)


def arrow(a, b, color=INK, buff=0.12):
    return Arrow(a.get_right() if a.get_x() < b.get_x() else a.get_left(), b.get_left() if a.get_x() < b.get_x() else b.get_right(),
                 buff=buff, stroke_width=4, color=color, max_tip_length_to_length_ratio=0.12)


class WhyRag(Scene):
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
        t = T(f"<b>{n}</b>    {text}", 28, DIM).to_corner(UL, buff=0.45)
        self.add(t)

    def construct(self):
        # 1 · The question
        s = "ask"; self.title(1, "The question")
        cust, bot, doc = node("Customer", BLUE), node("Support bot", GOLD), node("Fee schedule", GREEN)
        VGroup(cust, bot, doc).arrange(RIGHT, buff=1.6).shift(DOWN * 0.4)
        doc_on = doc.copy(); doc.set_opacity(0.25)  # fade in to its normal look later, not to a solid fill
        self.go(s, 0, FadeIn(cust, shift=UP * 0.2), FadeIn(bot, shift=UP * 0.2), FadeIn(doc))
        q = T("“What is the late fee?”", 34).next_to(cust, UP, buff=0.5)
        a1 = arrow(cust, bot); dot = Dot(color=GOLD).move_to(a1.get_start())
        self.go(s, 1, Write(q), GrowArrow(a1))
        self.play(MoveAlongPath(dot, Line(a1.get_start(), a1.get_end())), run_time=0.9)
        self.remove(dot)
        ans = T("“Usually $35.”", 38, RED).next_to(bot, DOWN, buff=0.5)
        self.go(s, 2, Write(ans))
        rule = T("Late fee: $25", 34, GREEN).next_to(doc, UP, buff=0.5)
        self.go(s, 3, Transform(doc, doc_on), Write(rule))
        qm = T(r"Where did 35 come from?", 44).to_edge(UP, buff=1.2)
        self.go(s, 4, Write(qm), Indicate(ans, color=RED))
        self.close(s)

        # 2 · Why it guesses
        s = "why"; self.title(2, "Why it guesses")
        axis = NumberLine(x_range=[0, 10, 1], length=9, include_ticks=False, color=DIM).shift(UP * 1.6)
        cut = DashedLine(axis.n2p(7) + UP * 0.45, axis.n2p(7) + DOWN * 0.45, color=GOLD)
        known = Line(axis.n2p(0), axis.n2p(7), stroke_width=10, color=BLUE)
        lab = T("public text the model learned", 28, BLUE).next_to(known, UP, buff=0.25)
        cl = T("cutoff", 26, GOLD).next_to(cut, UP, buff=0.1)
        self.go(s, 1, Create(axis), Create(known), Write(lab), rt=1.2)
        self.play(Create(cut), Write(cl), run_time=0.6)
        doc = node("Your fee schedule", GREEN, w=3.2).next_to(axis, DOWN, buff=0.9).shift(RIGHT * 3)
        x = Cross(doc, stroke_color=RED, stroke_width=5)
        self.go(s, 2, FadeIn(doc), Create(x))
        # next-word bars (illustrative numbers)
        names, vals = ["$35", "$25", "$39", "$40"], [0.41, 0.12, 0.09, 0.07]
        bars = VGroup(*[Rectangle(width=0.8, height=4 * v, fill_color=BLUE if i else RED, fill_opacity=0.8, stroke_width=0) for i, v in enumerate(vals)]).arrange(RIGHT, buff=0.35, aligned_edge=DOWN)
        bars.next_to(axis, DOWN, buff=0.9).shift(LEFT * 2.6)
        bl = VGroup(*[T(n, 28).next_to(b, DOWN, buff=0.15) for n, b in zip(names, bars)])
        cap = T(r"next word, illustrative", 24, DIM).next_to(bl, DOWN, buff=0.2)
        self.go(s, 3, *[GrowFromEdge(b, DOWN) for b in bars], FadeIn(bl), FadeIn(cap), rt=1.0)
        self.go(s, 4, Indicate(bars[0], color=RED), Indicate(bl[0], color=RED))
        wish = T("The wish: read the rule <i>first</i>, then answer", 34, VIOLET).to_edge(DOWN, buff=0.5)
        self.go(s, 5, FadeOut(x), Write(wish))
        self.close(s)

        # 3 · The obvious fix
        s = "tune"; self.title(3, "The obvious fix")
        doc, tune, model = node("Fee schedule", GREEN), node("Fine-tune", GOLD), node("Model weights", BLUE, w=2.8)
        VGroup(doc, tune, model).arrange(RIGHT, buff=1.3).shift(UP * 0.4)
        a1, a2 = arrow(doc, tune), arrow(tune, model)
        self.go(s, 0, FadeIn(doc), FadeIn(tune), FadeIn(model), GrowArrow(a1), GrowArrow(a2))
        self.go(s, 1, Indicate(tune, color=GOLD))
        clock = T(r"train again: hours", 32, GOLD).next_to(tune, DOWN, buff=0.5)
        v2 = T(r"v2", 28, GREEN).next_to(doc, UP, buff=0.2)
        self.go(s, 2, FadeIn(v2), Write(clock))
        ask = T("“Which page says that?”", 34).next_to(model, DOWN, buff=1.2)
        self.go(s, 3, Write(ask))
        blur = T(r"no page to point to", 34, RED).next_to(model, UP, buff=0.5)
        self.go(s, 4, model[0].animate.set_fill(opacity=0.5), Write(blur))
        well = T(r"Well. That is not the fix we wanted.", 36, DIM).to_edge(DOWN, buff=0.6)
        self.go(s, 5, FadeIn(well))
        self.close(s)

        # 4 · An open-book exam
        s = "exam"; self.title(4, "An open-book exam")
        shelf = VGroup(*[Rectangle(width=0.28, height=1.1 + 0.15 * (i % 3), fill_color=c, fill_opacity=0.8, stroke_width=0) for i, c in enumerate([GREEN, BLUE, GOLD, VIOLET, GREEN, RED])]).arrange(RIGHT, buff=0.06, aligned_edge=DOWN)
        lib = VGroup(Circle(0.32, color=GREEN, fill_opacity=0.3), RoundedRectangle(corner_radius=0.2, width=0.9, height=0.8, color=GREEN, fill_opacity=0.15)).arrange(DOWN, buff=0.08)
        stu = VGroup(Circle(0.32, color=BLUE, fill_opacity=0.3), Rectangle(width=1.8, height=0.18, color=INK, fill_opacity=0.6)).arrange(DOWN, buff=0.85)  # room for the pages on the desk
        row = VGroup(shelf, lib, stu).arrange(RIGHT, buff=2.4).shift(UP * 0.9)
        names = VGroup(T("handbook", 28).next_to(shelf, DOWN), T("librarian", 28).next_to(lib, DOWN), T("student", 28).next_to(stu, DOWN))
        self.go(s, 0, FadeIn(row), FadeIn(names))
        self.go(s, 1, Indicate(stu, color=BLUE))
        pages = VGroup(*[Rectangle(width=0.45, height=0.6, color=INK, fill_color=INK, fill_opacity=0.9) for _ in range(2)]).arrange(RIGHT, buff=0.1).move_to(shelf)
        self.go(s, 2, FadeIn(pages))
        self.play(pages.animate.move_to(lib.get_top() + UP * 0.3), run_time=1.0)
        self.play(pages.animate.next_to(stu[1], UP, buff=0.05), run_time=1.0)
        self.go(s, 3, Indicate(stu, color=GREEN))
        rows = [(r"student", r"the model"), (r"handbook", r"your documents"), (r"librarian", r"the search step in your code"), (r"pages on the desk", r"chunks of text in the prompt")]
        table = VGroup(*[VGroup(T(a, 32, GOLD), T("→", 32, DIM), T(b, 32)) for a, b in rows])
        w = max(r[0].width for r in table)
        for r in table:  # arrows in one column
            r[1].next_to(r[0], RIGHT, buff=0.35 + w - r[0].width); r[2].next_to(r[1], RIGHT, buff=0.35)
        table.arrange(DOWN, aligned_edge=LEFT, buff=0.28).to_edge(DOWN, buff=0.45)
        self.go(s, 4, Indicate(lib, color=GREEN))
        for k in range(4):
            self.go(s, 5 + k, FadeIn(table[k], shift=RIGHT * 0.2), rt=0.6)
        self.close(s)

        # 5 · Make a guess
        s = "guess"; self.title(5, "Make a guess")
        prompt = VGroup(T("<b>Context:</b> Late fee: $25 after 5 pm", 30, GREEN), T("<b>Question:</b> What is the late fee?", 30)).arrange(DOWN, aligned_edge=LEFT, buff=0.2)
        pbox = SurroundingRectangle(prompt, color=DIM, buff=0.3, corner_radius=0.15)
        model = node("same model", BLUE, w=2.6)
        VGroup(VGroup(pbox, prompt), model).arrange(RIGHT, buff=1.4).shift(UP * 0.6)
        a = arrow(pbox, model)
        self.go(s, 0, FadeIn(pbox), FadeIn(prompt), FadeIn(model), GrowArrow(a), rt=1.0)
        q = T(r"?", 120, GOLD).next_to(model, DOWN, buff=0.6)
        self.go(s, 1, Write(q))
        ans = T("“$25”    <span size=\"smaller\">source: Late fee</span>", 40, GREEN).next_to(model, DOWN, buff=0.7)
        self.go(s, 2, ReplacementTransform(q, ans))
        note = T(r"The model stayed the same. Only what it reads changed.", 34, VIOLET).to_edge(DOWN, buff=0.6)
        self.go(s, 3, Write(note), rt=1.2)
        self.close(s)

        # 6 · Name it
        s = "name"; self.title(6, "Name it")
        name = VGroup(T(r"Retrieval", 64), T(r"Augmented", 64), T(r"Generation", 64)).arrange(RIGHT, buff=0.3, aligned_edge=UP).shift(UP * 1.2)
        self.go(s, 0, Write(name), rt=1.2)
        sub = [(0, r"the librarian fetches the pages", GREEN), (1, r"the pages go into the prompt", GOLD), (2, r"the model writes the answer", BLUE)]
        notes = VGroup()
        for k, (i, txt, col) in enumerate(sub):
            n = T(txt, 32, col).next_to(name, DOWN, buff=0.7 + 0.65 * k)
            self.go(s, 1 + k, name[i].animate.set_color(col), FadeIn(n), rt=0.6)
            notes.add(n)
        rag = T(r"= RAG", 72, INK).to_edge(DOWN, buff=0.8)
        self.go(s, 4, Write(rag))
        self.close(s)

        # 7 · Where it breaks
        s = "limits"; self.title(7, "Where it breaks")
        items = [(1, r"A real student notices bad pages.", INK), (2, "A model can guess. Tell it to say: <i>I do not know</i>.", VIOLET),
                 (3, "Wrong pages ⇒ wrong answer, even from a perfect student.", RED), (4, r"All docs fit in the prompt? Skip the search.", GOLD)]
        lst = VGroup(*[T(t, 36, c) for _, t, c in items]).arrange(DOWN, aligned_edge=LEFT, buff=0.55).shift(DOWN * 0.2)
        hd = T(r"Where does the picture break?", 44).to_edge(UP, buff=1.2)
        self.go(s, 0, Write(hd))
        for k, (ln, _, _) in enumerate(items):
            self.go(s, ln, FadeIn(lst[k], shift=UP * 0.15), rt=0.6)
        self.close(s)

        # 8 · The moral
        s = "moral"; self.title(8, "The moral")
        q = T(r"Where did 35 come from?", 44).to_edge(UP, buff=1.2)
        self.go(s, 0, Write(q))
        m1 = T("$35 ← memory in the weights: blurry, old", 38, RED).shift(UP * 0.5)
        self.go(s, 1, FadeIn(m1, shift=UP * 0.2))
        m2 = T("$25 ← the page in the prompt: sharp", 38, GREEN).next_to(m1, DOWN, buff=0.5)
        self.go(s, 2, FadeIn(m2, shift=UP * 0.2))
        m3 = T(r"The model stays the same. Only the pages change.", 40, VIOLET).next_to(m2, DOWN, buff=0.8)
        self.go(s, 3, Write(m3), rt=1.2)
        nx = T(r"Next: inside the librarian", 30, DIM).to_edge(DOWN, buff=0.5)
        self.go(s, 4, FadeIn(nx))
        self.close(s)
        self.until(TL["duration"])
