"""3Blue1Brown-style twin of "Sending an image, and checking what comes back" (w11d6-send), Manim CE with LaTeX.
Each scene waits for its narration lines by their start times in the timeline, and is padded to its exact length.
Facts from the lesson: the Claude user message holds an image block (base64), then a text block; image first works best;
JPEG, PNG, GIF (first frame only) or WebP, under 10 MB as base64; label Image 1, Image 2; the Files API uploads once;
OpenAI Responses API input image part: URL, base64 data URL or file ID, detail from low to original; Qwen3.5 4B in Ollama
reads images; known limits; read_bill flags empty fields and non-number amounts; Opus 5.5 at $4 per million input tokens:
1,000 images of 1000 x 1000 (1,296 tokens each) cost about $5.18; PDF pages: about 1,500 to 3,000 text tokens per page.
render: TIMELINE=.../w11d6-send.timeline.json manim -r 2560,1440 --fps 30 w11d6-send.manim.py SendImage"""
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




class SendImage(Scene):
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
        # 1 · How does it reach the model?
        s = "pickup"; self.title(1, "How does it reach the model?")
        b = node("a cropped bill", BLUE, w=3.0).shift(LEFT * 4.4 + UP * 0.6)
        m = node("the model", VIOLET, w=2.6).shift(UP * 0.6)
        o = node("what comes back", GOLD, w=3.2).shift(RIGHT * 4.4 + UP * 0.6)
        q1 = T("?", 40, RED).next_to(arrow(b.get_right(), m.get_left()), UP, buff=0.1)
        self.go(s, 0, FadeIn(b), FadeIn(m), FadeIn(o), Create(arrow(b.get_right(), m.get_left())), Create(arrow(m.get_right(), o.get_left())), rt=0.8)
        q = T("How does the image reach the model? What do you check?", 28, GOLD).shift(DOWN * 1.6)
        self.mid(s, 0, 0.55, FadeIn(q1), Write(q), rt=0.8)
        self.close(s)

        # 2 · The request shape
        s = "shape"; self.title(2, "The request shape")
        c = code(['{"role": "user", "content": [', '  {"type": "image", "source": {', '     "type": "base64", "data": "/9j/4AAQ..."}},', '  {"type": "text", "text": "What is the amount due?"}', ']}'], 24).shift(UP * 0.6)
        self.go(s, 0, FadeIn(c), rt=0.8)
        ib = SurroundingRectangle(VGroup(c[1], c[2]), color=BLUE, buff=0.08)
        tb = SurroundingRectangle(c[3], color=GREEN, buff=0.08)
        self.mid(s, 0, 0.55, Create(ib), rt=0.4)
        self.mid(s, 0, 0.8, Create(tb), rt=0.4)
        b6 = T("base64: the bytes as plain text, for JSON", 26, BLUE).shift(DOWN * 1.6)
        f = T("image first, then the question", 28, GOLD).next_to(b6, DOWN, buff=0.3)
        self.go(s, 1, FadeIn(b6), rt=0.5)
        self.mid(s, 1, 0.75, FadeIn(f), rt=0.5)
        self.close(s)

        # 3 · Practical rules
        s = "rules"; self.title(3, "Practical rules")
        r = rows([("JPEG, PNG, GIF or WebP", INK), ("a GIF: the first frame only", INK), ("under 10 MB as base64", INK)], 28, 0.3).shift(UP * 1.2)
        self.go(s, 0, FadeIn(r[0]), rt=0.4)
        self.mid(s, 0, 0.4, FadeIn(r[1]), rt=0.4)
        self.mid(s, 0, 0.75, FadeIn(r[2]), rt=0.4)
        i1 = node("Image 1:", BLUE, w=2.4, size=24).shift(LEFT * 2.0 + DOWN * 1.2)
        i2 = node("Image 2:", BLUE, w=2.4, size=24).shift(RIGHT * 1.0 + DOWN * 1.2)
        l = T("label each image in the text", 26, GOLD).shift(DOWN * 2.3)
        self.go(s, 1, FadeIn(i1), FadeIn(i2), rt=0.5)
        self.mid(s, 1, 0.5, FadeIn(l), rt=0.4)
        self.close(s)

        # 4 · Many turns, one bill
        s = "break"; self.title(4, "Many turns, one bill")
        h = T("The obvious way: keep the base64 in the history", 28, GOLD).shift(UP * 2.4)
        turns = VGroup(*[VGroup(RoundedRectangle(corner_radius=0.06, width=0.95, height=1.2, color=DIM), Rectangle(width=0.7, height=0.4, color=RED, fill_opacity=0.5).shift(UP * 0.2)) for _ in range(10)]).arrange(RIGHT, buff=0.12).shift(UP * 0.8)
        self.go(s, 0, Write(h), FadeIn(turns[0]), rt=0.8)
        tl = T("ten turns: ten copies of the same bytes", 28, RED).next_to(turns, DOWN, buff=0.3)
        self.go(s, 1, LaggedStart(*[FadeIn(x) for x in turns[1:]], lag_ratio=0.2), FadeIn(tl), rt=1.2)
        fa = T("the Files API: upload once, refer by file ID", 28, GREEN).shift(DOWN * 1.5)
        ex = code(['{"type": "file", "file_id": "file_011..."}'], 22, GREEN).next_to(fa, DOWN, buff=0.3)
        self.mid(s, 1, 0.55, FadeIn(fa), FadeIn(ex), rt=0.6)
        self.close(s)

        # 5 · Other providers
        s = "others"; self.title(5, "Other providers")
        oa = node("OpenAI Responses API", GREEN, w=4.4).shift(LEFT * 3.4 + UP * 1.6)
        pr = rows([("input image part:", INK), ("a URL, a base64 data URL, or a file ID", DIM)], 24, 0.15).next_to(oa, DOWN, buff=0.3)
        self.go(s, 0, FadeIn(oa), rt=0.5)
        self.mid(s, 0, 0.5, FadeIn(pr), rt=0.5)
        dl = NumberLine(x_range=[0, 3, 1], length=4.4, color=DIM, include_tip=False).shift(RIGHT * 3.4 + UP * 1.6)
        lo = T("low", 22, INK).next_to(dl.n2p(0), DOWN, buff=0.2); og = T("original", 22, INK).next_to(dl.n2p(3), DOWN, buff=0.2)
        dh = T("detail: from low to original", 24, GOLD).next_to(dl, UP, buff=0.3)
        w = T("low: not always fewer tokens than high", 24, RED).next_to(dl, DOWN, buff=0.75)
        self.go(s, 1, Create(dl), FadeIn(lo), FadeIn(og), FadeIn(dh), rt=0.6)
        self.mid(s, 1, 0.55, FadeIn(w), rt=0.5)
        ol = node("Qwen3.5 4B in Ollama: text and images", VIOLET, w=6.6).shift(DOWN * 1.8)
        self.go(s, 2, FadeIn(ol), rt=0.5)
        self.close(s)

        # 6 · A guess, not a copy
        s = "analogy"; self.title(6, "A guess, not a copy")
        pg = Rectangle(width=1.8, height=2.4, color=INK, fill_opacity=0.06).shift(LEFT * 4.6 + UP * 0.6)
        pl = T("the page", 24, INK).next_to(pg, DOWN, buff=0.2)
        sc = node("the scanner that bills per tile", GOLD, w=4.8, size=24).shift(UP * 0.6)
        self.go(s, 0, FadeIn(pg), FadeIn(pl), FadeIn(sc), Create(arrow(pg.get_right(), sc.get_left())), rt=0.7)
        gs = T("the model makes a guess", 26, VIOLET).next_to(sc, DOWN, buff=0.3)
        self.mid(s, 0, 0.6, FadeIn(gs), rt=0.4)
        j1 = code(['{"amount": 84.20}'], 26, GREEN).shift(RIGHT * 4.6 + UP * 1.2)
        j2 = code(['{"amount": 48.20}'], 26, RED).shift(RIGHT * 4.6 + DOWN * 0.0)
        m = T("the guess = the JSON that comes back", 26, INK).shift(DOWN * 1.6)
        w = T("a wrong digit looks just as sure", 28, RED).next_to(m, DOWN, buff=0.3)
        self.go(s, 1, FadeIn(m), Create(arrow(sc.get_right(), j1.get_left())), FadeIn(j1), rt=0.6)
        self.mid(s, 1, 0.5, Create(arrow(sc.get_right(), j2.get_left())), FadeIn(j2), FadeIn(w), rt=0.6)
        self.close(s)

        # 7 · Make a guess
        s = "predict"; self.title(7, "Make a guess")
        g = T("Pause and guess: which images go wrong?", 30, VIOLET).shift(UP * 2.3)
        self.go(s, 0, Write(g), rt=0.8)
        r = rows([("low quality", RED), ("rotated", RED), ("under 200 pixels", RED), ("counts and positions: approximate", GOLD), ("no identifying people", DIM), ("cannot tell if AI-generated", DIM)], 26, 0.2).shift(DOWN * 0.4)
        self.go(s, 1, LaggedStart(*[FadeIn(x) for x in r], lag_ratio=0.5), rt=2.4)
        self.close(s)

        # 8 · Check what comes back
        s = "guard"; self.title(8, "Check what comes back")
        h = T("Extracted values: input that you do not trust", 28, GOLD).shift(UP * 2.4)
        b, ar = chain(["the model", "parse the JSON", "flags", "a person checks"], [VIOLET, BLUE, RED, GOLD], w=2.8, buff=0.5, size=24)
        VGroup(b, ar).shift(UP * 0.7)
        self.go(s, 0, Write(h), FadeIn(b[0]), FadeIn(b[1]), Create(ar[0]), rt=0.8)
        fl = T("flags: an empty field, an amount that is no number", 24, RED).shift(DOWN * 0.7)
        self.go(s, 1, FadeIn(b[2]), Create(ar[1]), FadeIn(fl), rt=0.6)
        self.mid(s, 1, 0.45, FadeIn(b[3]), Create(ar[2]), rt=0.5)
        mm = T("money moves only on a match with the biller record", 28, GREEN).shift(DOWN * 1.9)
        self.mid(s, 1, 0.7, FadeIn(mm), rt=0.5)
        self.close(s)

        # 9 · Cost follows the patches
        s = "cost"; self.title(9, "Cost follows the patches")
        a = MathTex(r"1000 \times 1000:\ 36 \times 36 = 1{,}296 \text{ tokens}", font_size=38, color=INK).shift(UP * 1.8)
        p = T("Opus 5.5: $4 per million input tokens", 28, GOLD).shift(UP * 0.7)
        c = MathTex(r"1{,}000 \times 1{,}296 \times \frac{\$4}{10^6} \approx \$5.18", font_size=42, color=GREEN).shift(DOWN * 0.5)
        self.go(s, 0, Write(a), rt=0.8)
        self.mid(s, 0, 0.45, FadeIn(p), rt=0.5)
        self.mid(s, 0, 0.7, Write(c), rt=0.8)
        pd = T("PDFs: each page as an image plus its text, about 1,500 to 3,000 text tokens", 24, BLUE).to_edge(DOWN, buff=0.8)
        self.go(s, 1, FadeIn(pd), rt=0.5)
        self.close(s)

        # 10 · The moral
        s = "moral"; self.title(10, "The moral")
        r = rows([("1. crop before you send", BLUE), ("2. image first, question second", GOLD), ("3. check every field", GREEN)], 32, 0.4).shift(UP * 0.8)
        self.go(s, 0, LaggedStart(*[FadeIn(x) for x in r], lag_ratio=0.6), rt=2.0)
        n = T("Next: sound", 30, VIOLET).to_edge(DOWN, buff=0.9)
        self.go(s, 1, FadeIn(n), rt=0.5)
        self.close(s)
