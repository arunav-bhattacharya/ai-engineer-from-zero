"""3Blue1Brown-style twin of "How a model reads an image, and what it costs" (w11d6-patches), Manim CE with LaTeX.
Each scene waits for its narration lines by their start times in the timeline, and is padded to its exact length.
Facts from the lesson: tokens = ceil(w/28) x ceil(h/28); 1000 x 1000 is 36 x 36 = 1,296 tokens; the phone photo costs about
4,740 tokens at 3 MB or 300 KB (made-up sizes, real rule); on the Claude 5.5 models one image stops at 4,784 tokens;
a crop of the amount box is 645 tokens, about 86% less; under about 200 px the model can misread numbers.
render: TIMELINE=.../w11d6-patches.timeline.json manim -r 2560,1440 --fps 30 w11d6-patches.manim.py PatchCost"""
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
           ("≈", r"$\approx$"), ("…", r"\dots{}"), ("    ", r"\quad "), ("≤", r"$\leq$"), ("≥", r"$\geq$")]


def tex(s):
    s = "".join(TEX_ESC.get(c, c) for c in s)
    for a, b in TEX_SUB:
        s = s.replace(a, b)
    return s


def T(s, size=36, color=INK):
    m = Tex(tex(s), font_size=size, color=color)
    if m.width > 13.0:  # never wider than the frame
        m.scale_to_fit_width(13.0)
    return m


def node(label, color, w=2.3, h=0.9, size=28):
    box = RoundedRectangle(corner_radius=0.18, width=w, height=h, stroke_color=color, stroke_width=3, fill_color=color, fill_opacity=0.12)
    t = T(label, size)
    if t.width > w - 0.25:
        t.scale_to_fit_width(w - 0.25)
    return VGroup(box, t).arrange(ORIGIN)


def arrow(a, b, color=DIM, buff=0.1):
    return Arrow(a, b, buff=buff, stroke_width=3, color=color, max_tip_length_to_length_ratio=0.15)


def chain(labels, colors, w=2.6, buff=0.8, h=0.9, size=28):
    boxes = VGroup(*[node(t, c, w=w, h=h, size=size) for t, c in zip(labels, colors)]).arrange(RIGHT, buff=buff)
    arrows = VGroup(*[Arrow(boxes[i].get_right(), boxes[i + 1].get_left(), buff=0.06, stroke_width=3, color=DIM,
                            max_tip_length_to_length_ratio=0.3) for i in range(len(boxes) - 1)])
    return boxes, arrows


def rows(items, size=30, buff=0.3):  # items: (text, color)
    return VGroup(*[T(t, size, c) for t, c in items]).arrange(DOWN, buff=buff, aligned_edge=LEFT)


def code(lines, size=24, color=INK):
    return VGroup(*[T("<tt>" + l + "</tt>", size, color) for l in lines]).arrange(DOWN, buff=0.14, aligned_edge=LEFT)


def bars(vals, colors, labels, unit=1.0, w=1.1, buff=0.9, size=26):  # bars standing on one base line
    bs = VGroup(*[Rectangle(width=w, height=max(0.02, v * unit), stroke_width=0, fill_color=c, fill_opacity=0.85) for v, c in zip(vals, colors)])
    bs.arrange(RIGHT, buff=buff, aligned_edge=DOWN)
    ls = VGroup(*[T(l, size, c).next_to(b, DOWN, buff=0.2) for l, c, b in zip(labels, colors, bs)])
    return bs, ls


def person(color, r=0.28):
    h = Circle(radius=r, color=color, fill_opacity=0.3, stroke_width=3)
    b = Arc(radius=r * 1.6, start_angle=PI * 0.1, angle=PI * 0.8, color=color, stroke_width=3).next_to(h, DOWN, buff=0.08)
    return VGroup(h, b)


def photo(w, h, c=BLUE):
    r = Rectangle(width=w, height=h, color=c, fill_opacity=0.08)
    ls = VGroup(*[Line(LEFT * w * 0.35, RIGHT * w * (0.35 - 0.2 * (i % 2)), color=DIM, stroke_width=2).shift(UP * (h * 0.3 - i * h * 0.15)) for i in range(5)])
    return VGroup(r, ls.move_to(r))


def tiles(w, h, n, m, c=GOLD):
    return VGroup(*[Rectangle(width=w / n, height=h / m, stroke_color=c, stroke_width=1.2) for _ in range(n * m)]).arrange_in_grid(rows=m, cols=n, buff=0)




class PatchCost(Scene):
    def until(self, t):
        dt = t - self.renderer.time
        if dt > 1e-3:
            self.wait(dt)

    def line(self, sid, k):
        return SC[sid]["lines"][k]["start"]

    def go(self, sid, k, *anims, rt=0.8):
        t = min(self.line(sid, k), SC[sid]["end"] - 1.75 - rt)  # every line fully drawn by the scene end minus 1.6 s
        self.until(t)
        if anims:
            self.play(*anims, run_time=rt)

    def mid(self, sid, k, frac, *anims, rt=0.5):  # an animation part way through line k
        ln = SC[sid]["lines"][k]
        self.until(min(ln["start"] + frac * (ln["end"] - ln["start"]), SC[sid]["end"] - 1.75 - rt))
        self.play(*anims, run_time=rt)

    def close(self, sid):
        self.until(SC[sid]["end"] - 1.9)  # a new movie part here: no forced keyframe in the last still seconds
        self.until(SC[sid]["end"] - 0.55)
        if self.mobjects:
            self.play(*[FadeOut(m) for m in self.mobjects], run_time=0.45)
        self.until(SC[sid]["end"])

    def title(self, n, text):
        self.add(T(f"<b>{n}</b>    {text}", 28, DIM).to_corner(UL, buff=0.45))

    def construct(self):
        # 1 · The question
        s = "ask"; self.title(1, "The question")
        ph = photo(2.4, 3.2).shift(LEFT * 3.4)
        mb = T("3 MB", 30, BLUE).next_to(ph, DOWN, buff=0.25)
        self.go(s, 0, FadeIn(ph), FadeIn(mb), rt=0.6)
        q = T("What does one photo cost?", 34, GOLD).shift(RIGHT * 2.6 + UP * 1.0)
        self.go(s, 1, Write(q), rt=0.8)
        b = T("bigger file, bigger bill?", 30, DIM).next_to(q, DOWN, buff=0.5)
        self.go(s, 2, FadeIn(b), rt=0.5)
        r = T("What does the model really count?", 30, VIOLET).to_edge(DOWN, buff=0.7)
        self.go(s, 3, Write(r), rt=0.8)
        self.close(s)

        # 2 · What you know
        s = "familiar"; self.title(2, "What you know")
        h = T("From the lesson: Tokens", 28, DIM).shift(UP * 2.4)
        self.go(s, 0, FadeIn(h), rt=0.5)
        p = T("you pay per token, in and out", 30, GOLD).shift(UP * 1.4)
        self.go(s, 1, FadeIn(p), rt=0.5)
        ws = ["the", " bill", " is", " due"]
        tk = VGroup(*[VGroup(RoundedRectangle(corner_radius=0.08, width=1.3, height=0.6, color=BLUE, fill_opacity=0.15), T(w.strip(), 26, INK)) for w in ws]).arrange(RIGHT, buff=0.12).shift(LEFT * 3.0 + DOWN * 0.3)
        tl = T("a few characters per token", 24, BLUE).next_to(tk, DOWN, buff=0.25)
        self.go(s, 2, LaggedStart(*[FadeIn(x) for x in tk], lag_ratio=0.3), FadeIn(tl), rt=1.0)
        ph = photo(1.8, 2.3).shift(RIGHT * 4.0 + DOWN * 0.3)
        qq = T("pixels to tokens: how?", 26, VIOLET).next_to(ph, DOWN, buff=0.25)
        self.go(s, 3, FadeIn(ph), rt=0.5)
        self.mid(s, 3, 0.5, FadeIn(qq), rt=0.5)
        self.close(s)

        # 3 · Compress it?
        s = "break"; self.title(3, "Compress it?")
        h = T("The obvious fix: compress the photo", 30, GOLD).shift(UP * 2.4)
        self.go(s, 0, Write(h), rt=0.8)
        a = photo(1.9, 2.5).shift(LEFT * 3.4 + UP * 0.2); al = T("3 MB", 28, BLUE).next_to(a, DOWN, buff=0.2)
        b = photo(1.9, 2.5, GREEN).shift(RIGHT * 3.4 + UP * 0.2); bl = T("300 KB: ten times smaller", 28, GREEN).next_to(b, DOWN, buff=0.2)
        self.go(s, 1, FadeIn(a), FadeIn(al), rt=0.5)
        self.mid(s, 1, 0.5, FadeIn(b), FadeIn(bl), rt=0.5)
        mu = T("made-up sizes, real rule", 22, DIM).shift(UP * 0.2)
        self.go(s, 2, FadeIn(mu), rt=0.4)
        ta = T("about 4,740 tokens", 28, RED).next_to(al, DOWN, buff=0.3)
        tb = T("about 4,740 tokens", 28, RED).next_to(bl, DOWN, buff=0.3)
        self.go(s, 3, FadeIn(ta), FadeIn(tb), rt=0.6)
        self.close(s)

        # 4 · A print shop scanner
        s = "analogy"; self.title(4, "A print shop scanner")
        pg = photo(2.6, 3.4, INK).shift(LEFT * 3.6 + UP * 0.2)
        self.go(s, 0, FadeIn(pg), rt=0.6)
        g = tiles(2.6, 3.4, 6, 8).move_to(pg)
        co = VGroup(*[Circle(radius=0.12, color=GOLD, fill_opacity=0.7) for _ in range(12)]).arrange_in_grid(rows=2, cols=6, buff=0.1).next_to(pg, RIGHT, buff=0.6).shift(UP * 1.2)
        cl = T("one coin per tile", 24, GOLD).next_to(co, DOWN, buff=0.2)
        self.go(s, 1, Create(g), rt=0.8)
        self.mid(s, 1, 0.6, FadeIn(co), FadeIn(cl), rt=0.5)
        sm = T("same size, same cost; too big: shrinks first", 24, INK).next_to(cl, DOWN, buff=0.5).align_to(co, LEFT)
        self.go(s, 2, FadeIn(sm), rt=0.5)
        mp = rows([("page = the image", INK), ("tile = 28×28 pixels", INK), ("coin = one token", INK), ("glass = the size limit", INK)], 26, 0.2).shift(RIGHT * 3.6 + DOWN * 1.4)
        self.go(s, 3, FadeIn(mp[0]), FadeIn(mp[1]), rt=0.6)
        self.go(s, 4, FadeIn(mp[2]), FadeIn(mp[3]), rt=0.6)
        wb = T("Where it breaks: the model makes a guess", 26, RED).to_edge(DOWN, buff=0.35)
        self.go(s, 5, FadeIn(wb), rt=0.5)
        self.close(s)

        # 5 · Make a guess
        s = "predict"; self.title(5, "Make a guess")
        sq = Square(3.6, color=BLUE, fill_opacity=0.06).shift(LEFT * 3.6 + DOWN * 0.2)
        wl = T("1000 × 1000 pixels", 26, BLUE).next_to(sq, UP, buff=0.2)
        self.go(s, 0, FadeIn(sq), FadeIn(wl), rt=0.6)
        g = T("Pause and guess: how many tokens?", 30, VIOLET).shift(RIGHT * 2.8 + UP * 1.6)
        self.go(s, 1, Write(g), rt=0.8)
        gr = tiles(3.6, 3.6, 36, 36).move_to(sq)
        e1 = MathTex(r"\lceil 1000 / 28 \rceil = \lceil 35.7 \rceil = 36", font_size=38, color=INK).shift(RIGHT * 2.8 + UP * 0.3)
        self.go(s, 2, Create(gr), FadeIn(e1), rt=1.2)
        e2 = MathTex(r"36 \times 36 = 1{,}296 \text{ tokens}", font_size=44, color=GOLD).shift(RIGHT * 2.8 + DOWN * 1.0)
        sp = T("the script prints 1,296", 26, GREEN).next_to(e2, DOWN, buff=0.4)
        self.go(s, 3, Write(e2), rt=0.8)
        self.mid(s, 3, 0.6, FadeIn(sp), rt=0.4)
        self.close(s)

        # 6 · Name it
        s = "name"; self.title(6, "Name it")
        h = T("The scanner has a name: the vision encoder", 30, GOLD).shift(UP * 2.4)
        self.go(s, 0, Write(h), rt=0.8)
        pt = tiles(1.8, 1.8, 3, 3, BLUE).shift(LEFT * 5.0 + UP * 0.3)
        vs = VGroup(*[VGroup(*[Rectangle(width=0.22, height=0.22, color=BLUE, fill_opacity=0.15 + 0.1 * ((i + j) % 4)) for j in range(5)]).arrange(DOWN, buff=0.03) for i in range(4)]).arrange(RIGHT, buff=0.12).shift(LEFT * 1.6 + UP * 0.3)
        vl = T("patch → vector", 24, BLUE).next_to(vs, DOWN, buff=0.25)
        self.go(s, 1, FadeIn(pt), rt=0.5)
        self.mid(s, 1, 0.5, Create(arrow(pt.get_right(), vs.get_left())), FadeIn(vs), FadeIn(vl), rt=0.7)
        lm = node("the language model", VIOLET, w=3.4).shift(RIGHT * 4.0 + UP * 0.3)
        qu = T("+ your question", 24, INK).next_to(lm, UP, buff=0.2)
        on = T("one patch = one token", 28, GOLD).shift(DOWN * 1.4)
        self.go(s, 2, Create(arrow(vs.get_right(), lm.get_left())), FadeIn(lm), FadeIn(qu), rt=0.7)
        self.mid(s, 2, 0.6, FadeIn(on), rt=0.4)
        f = T("file size: not in the math; width × height: all that counts", 26, RED).to_edge(DOWN, buff=0.5)
        self.go(s, 3, FadeIn(f), rt=0.5)
        self.close(s)

        # 7 · Three limits
        s = "guard"; self.title(7, "Three limits")
        h = T("Width times height, and three limits", 30, GOLD).shift(UP * 2.4)
        self.go(s, 0, Write(h), rt=0.8)
        l1 = T("1. a big image: stops at 4,784 tokens", 26, INK).shift(UP * 1.3 + LEFT * 2.6)
        self.go(s, 1, FadeIn(l1), rt=0.5)
        bill = photo(2.4, 3.2).shift(RIGHT * 4.2 + DOWN * 0.3)
        crop = Rectangle(width=2.1, height=0.5, color=GREEN, stroke_width=4).move_to(bill.get_bottom() + UP * 0.32)
        amt = T("Amount due: $8.42", 20, GREEN).move_to(crop)
        l2 = T("2. crop the amount box: 645 tokens, 86% less", 26, INK).shift(UP * 0.3 + LEFT * 2.0)
        l2b = T("the card number stays out", 24, GREEN).next_to(l2, DOWN, buff=0.15).align_to(l2, LEFT)
        self.go(s, 2, FadeIn(bill), Create(crop), rt=0.6)
        self.mid(s, 2, 0.4, FadeIn(l2), FadeIn(amt), rt=0.5)
        self.mid(s, 2, 0.75, FadeIn(l2b), rt=0.4)
        l3 = T("3. under about 200 px: misreads", 26, RED).shift(DOWN * 1.6).align_to(l2, LEFT)
        self.go(s, 3, FadeIn(l3), rt=0.5)
        self.close(s)

        # 8 · The moral
        s = "moral"; self.title(8, "The moral")
        a = T("3 MB photo: about 4,740 tokens, any file size", 30, INK).shift(UP * 2.2)
        self.go(s, 0, FadeIn(a), rt=0.5)
        b = T("The model pays for squares", 36, GOLD).shift(UP * 0.8)
        self.go(s, 2, Write(b), rt=0.8)
        c = T("Crop to what it needs. Check every number.", 30, GREEN).shift(DOWN * 0.4)
        self.go(s, 3, FadeIn(c), rt=0.5)
        n = T("Next: send the image, and check the reply", 28, VIOLET).to_edge(DOWN, buff=0.7)
        self.go(s, 4, FadeIn(n), rt=0.5)
        self.close(s)
