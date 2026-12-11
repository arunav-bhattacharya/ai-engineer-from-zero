"""3Blue1Brown-style twin of "Why RAG: the open-book exam" (w01d4-why), Manim CE with LaTeX.
Each scene waits for its narration lines by their start times in the timeline, and is padded to its exact length.
The story: the fee schedule says $25; the model, from memory, says $35.
render: TIMELINE=.../w01d4-why.timeline.json manim -r 2560,1440 --fps 30 w01d4-why.manim.py WhyRag"""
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


class WhyRag(Scene):
    def until(self, t):
        dt = t - self.renderer.time
        if dt > 1e-3:
            self.wait(dt)

    def line(self, sid, k):
        return SC[sid]["lines"][k]["start"]

    def go(self, sid, k, *anims, rt=0.8):
        t, lim = self.line(sid, k), SC[sid]["end"] - 1.65  # every line fully drawn by the scene end minus 1.6 s
        if anims:
            rt = min(rt, max(0.4, lim - t)); t = min(t, lim - rt)
        self.until(t)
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
        a = node("Support assistant", GREEN, w=3.6).shift(UP * 2.2)
        self.go(s, 0, FadeIn(a), rt=0.5)
        q = T("“What is the late fee?”", 34, GOLD).shift(UP * 1.0)
        self.go(s, 1, FadeIn(q), rt=0.5)
        an = node("Usually $35.", RED, w=3.2, h=0.8).shift(LEFT * 3.0 + DOWN * 0.4)
        self.go(s, 2, FadeIn(an, shift=RIGHT * 0.2), rt=0.5)
        fs = node("Your fee schedule: $25", GREEN, w=4.4, h=0.8).shift(RIGHT * 3.0 + DOWN * 0.4)
        self.go(s, 3, FadeIn(fs), rt=0.5)
        w = T("Where did 35 come from?", 38, VIOLET).to_edge(DOWN, buff=0.7)
        self.go(s, 4, Write(w), rt=0.6)
        self.close(s)

        # 2 · Why it guesses
        s = "why"; self.title(2, "Why it guesses")
        h = T("Start with what you already know", 28, DIM).shift(UP * 2.6)
        self.go(s, 0, FadeIn(h), rt=0.4)
        pw = node("Public web text", BLUE, w=3.0).shift(LEFT * 4.7 + UP * 1.2)
        md = node("The model", VIOLET, w=2.3).shift(UP * 1.2)
        pa = arrow(pw.get_right(), md.get_left())
        ct = T("up to a cutoff date", 22, BLUE).next_to(pa, DOWN, buff=0.5)
        self.go(s, 1, FadeIn(pw), FadeIn(md), GrowArrow(pa), FadeIn(ct), rt=0.7)
        fs = node("Your fee schedule", GREEN, w=3.0).shift(RIGHT * 4.7 + UP * 1.2)
        nv = DashedLine(fs.get_left(), md.get_right(), color=RED)
        nl = T("never in that text", 22, RED).next_to(nv, UP, buff=0.5)
        self.go(s, 2, FadeIn(fs), Create(nv), FadeIn(nl), rt=0.6)
        bars = VGroup()
        for k, (l, v, c) in enumerate([("$35", 0.55, RED), ("$25", 0.15, DIM), ("$30", 0.12, DIM)]):
            b = Rectangle(width=v * 7, height=0.4, stroke_width=0, fill_color=c, fill_opacity=0.85).move_to([-2.2, -0.4 - 0.55 * k, 0], aligned_edge=LEFT)
            bars.add(VGroup(T(l, 26, c).next_to(b, LEFT, buff=0.2), b))
        bl = T("most likely next words → $35", 26, GOLD).next_to(bars, RIGHT, buff=0.5)
        self.go(s, 3, LaggedStart(*[FadeIn(b) for b in bars], lag_ratio=0.3), rt=1.0)
        self.mid(s, 3, 0.6, FadeIn(bl), rt=0.5)
        wr = T("likely on the web, wrong for you", 26, RED).next_to(bl, DOWN, buff=0.2)
        self.go(s, 4, FadeIn(wr), rt=0.5)
        wi = T("the wish: read the rule first, then answer", 30, GREEN).to_edge(DOWN, buff=0.4)
        self.go(s, 5, Write(wi), rt=0.8)
        self.close(s)

        # 3 · The obvious fix
        s = "tune"; self.title(3, "The obvious fix")
        h = T("Train the model on the fee schedule?", 32, GOLD).shift(UP * 2.5)
        self.go(s, 0, Write(h), rt=0.8)
        ft = node("fine-tuning", GOLD, w=3.0).shift(LEFT * 3.6 + UP * 1.1)
        self.go(s, 1, FadeIn(ft), rt=0.5)
        v2 = node("Fee schedule · v2", BLUE, w=3.6).shift(RIGHT * 1.0 + UP * 1.1)
        hr = T("train again · it takes hours", 26, RED).next_to(v2, DOWN, buff=0.2)
        self.go(s, 2, FadeIn(v2), FadeIn(hr), rt=0.6)
        q = T("“Which page says that?”", 30, INK).shift(LEFT * 2.8 + DOWN * 0.8)
        self.go(s, 3, FadeIn(q), rt=0.5)
        np_ = T("no page to point to: the rule is a blur in its weights", 26, RED).shift(DOWN * 1.7)
        self.go(s, 4, FadeIn(np_), rt=0.5)
        wl = T("Well. Not the fix we wanted.", 30, VIOLET).to_edge(DOWN, buff=0.4)
        self.go(s, 5, FadeIn(wl), rt=0.5)
        self.close(s)

        # 4 · An open-book exam
        s = "exam"; self.title(4, "An open-book exam")
        h = T("An open-book exam", 34, INK).shift(UP * 2.6)
        self.go(s, 0, FadeIn(h), rt=0.4)
        st = node("student", VIOLET, w=2.4).shift(RIGHT * 3.6 + UP * 1.3)
        sl = T("smart, never read your handbook", 22, VIOLET).next_to(st, DOWN, buff=0.12)
        self.go(s, 1, FadeIn(st), FadeIn(sl), rt=0.5)
        hb = node("Handbook shelf", BLUE, w=3.0).shift(LEFT * 4.4 + UP * 1.3)
        lb = node("librarian", GOLD, w=2.4).shift(LEFT * 0.6 + UP * 1.3)
        pg = node("2 pages", GREEN, w=1.8, h=0.6, size=24).move_to(lb).shift(DOWN * 0.9)
        a1, a2 = arrow(hb.get_right(), lb.get_left()), arrow(lb.get_right(), st.get_left())
        self.go(s, 2, FadeIn(hb), FadeIn(lb), GrowArrow(a1), GrowArrow(a2), rt=0.7)
        self.mid(s, 2, 0.6, FadeIn(pg), rt=0.4)
        self.go(s, 3, pg.animate.move_to(st.get_center() + DOWN * 1.35), rt=0.8)
        mh = T("map it, part by part", 24, DIM).shift(DOWN * 0.9)
        self.go(s, 4, FadeIn(mh), rt=0.4)
        mp = [("student = the model", 5), ("handbook = your documents", 6), ("librarian = the search step", 7), ("pages on the desk = chunks in the prompt", 8)]
        mv = VGroup(*[T(t, 26, VIOLET) for t, _ in mp]).arrange_in_grid(2, 2, buff=(0.8, 0.2)).shift(DOWN * 2.0)
        for k, (_, li) in enumerate(mp):
            self.go(s, li, FadeIn(mv[k]), rt=0.4)
        self.close(s)

        # 5 · Make a guess
        s = "guess"; self.title(5, "Make a guess")
        pr = node("prompt = late-fee rule + question", BLUE, w=6.0, h=0.8, size=26).shift(UP * 1.8)
        sm = T("same model · same question", 24, DIM).next_to(pr, UP, buff=0.15)
        self.go(s, 0, FadeIn(sm), FadeIn(pr), rt=0.6)
        q = T("What does it say now?", 34, VIOLET).shift(UP * 0.5)
        self.go(s, 1, FadeIn(q), rt=0.5)
        a = node("Late fee: $25 · source: Late fee policy", GREEN, w=7.0, h=0.8, size=26).shift(DOWN * 0.7)
        self.go(s, 2, FadeIn(a), rt=0.6)
        n = T("same model · only the pages change", 30, GOLD).to_edge(DOWN, buff=0.6)
        self.go(s, 3, FadeIn(n), rt=0.5)
        self.close(s)

        # 6 · Name it
        s = "name"; self.title(6, "Name it")
        nm = T("Retrieval-augmented generation", 44, VIOLET).shift(UP * 2.2)
        self.go(s, 0, Write(nm), rt=0.8)
        r = rows([("R", "retrieval: the librarian fetches the pages", INK), ("A", "augmented: the pages go into the prompt", INK), ("G", "generation: the model writes the answer", INK)], size=30, buff=0.4).shift(DOWN * 0.2)
        for k in range(3):
            self.go(s, k + 1, FadeIn(r[k], shift=RIGHT * 0.2), rt=0.5)
        rg = T("RAG", 40, GOLD).to_edge(DOWN, buff=0.5)
        self.go(s, 4, FadeIn(rg), rt=0.4)
        self.close(s)

        # 7 · Where it breaks
        s = "limits"; self.title(7, "Where it breaks")
        h = T("Where does the picture break?", 32, INK).shift(UP * 2.5)
        self.go(s, 0, FadeIn(h), rt=0.5)
        r = rows([("1", "a real student notices when the pages do not answer", INK), ("2", "a model can still guess: tell it to say “I do not know”", GOLD),
                  ("3", "wrong pages → wrong answer, even from a perfect student", RED), ("4", "all docs fit in the prompt? skip the search", GREEN)], size=26, buff=0.45).shift(DOWN * 0.2)
        for k in range(4):
            self.go(s, k + 1, FadeIn(r[k], shift=RIGHT * 0.2), rt=0.5)
        self.close(s)

        # 8 · The moral
        s = "moral"; self.title(8, "The moral")
        h = T("Where did 35 come from?", 36, INK).shift(UP * 2.4)
        self.go(s, 0, Write(h), rt=0.7)
        a = T("$35 came from memory: blurry, old", 30, RED).shift(UP * 1.1)
        self.go(s, 1, FadeIn(a), rt=0.5)
        b = T("$25 came from the page: sharp", 30, GREEN).next_to(a, DOWN, buff=0.3)
        self.go(s, 2, FadeIn(b), rt=0.5)
        c = T("The model stays the same. Only the pages change.", 32, VIOLET).shift(DOWN * 0.9)
        self.go(s, 3, Write(c), rt=0.8)
        nx = T("Next: inside the librarian", 28, DIM).to_edge(DOWN, buff=0.5)
        self.go(s, 4, FadeIn(nx), rt=0.5)
        self.close(s)
