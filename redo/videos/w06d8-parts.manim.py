"""3Blue1Brown-style twin of "What a framework replaces" (w06d8-parts), Manim CE with LaTeX.
Each scene waits for its narration lines by their start times in the timeline, and is padded to its exact length.
render: TIMELINE=.../w06d8-parts.timeline.json manim -r 2560,1440 --fps 30 w06d8-parts.manim.py FrameworkParts"""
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


class FrameworkParts(Scene):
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
        hd = T("a framework: about half the code", 36, GOLD).to_edge(UP, buff=1.1)
        self.go(s, 0, Write(hd))
        rows = [("your three files", 127, VIOLET), ("LangChain", 70, GOLD), ("LlamaIndex", 71, GREEN)]
        bars = VGroup()
        for i, (lab, n, col) in enumerate(rows):
            t = T(lab, 30).move_to(LEFT * 4.2 + UP * (0.9 - i * 0.9), aligned_edge=RIGHT)
            r = Rectangle(width=n * 0.045, height=0.45, stroke_color=col, fill_color=col, fill_opacity=0.35).next_to(t, RIGHT, buff=0.4)
            v = T(f"{n} lines", 28, col).next_to(r, RIGHT, buff=0.25)
            bars.add(VGroup(t, r, v))
        self.go(s, 1, LaggedStart(*[FadeIn(b, shift=RIGHT * 0.2) for b in bars], lag_ratio=0.4), rt=1.6)
        qq = T("If the code is half, is the bot better?", 38).to_edge(DOWN, buff=0.8)
        self.go(s, 2, Write(qq))
        self.close(s)

        # 2 · Five stages
        s = "stages"; self.title(2, "Five stages")
        st = VGroup(*[node(n, c, w=1.9) for n, c in [("load", VIOLET), ("chunk", GREEN), ("embed", GREEN), ("search", BLUE), ("answer", GOLD)]]).arrange(RIGHT, buff=0.6).shift(UP * 0.6)
        sa = VGroup(*[arrow(st[i], st[i + 1]) for i in range(4)])
        hand = T("your bot: five stages, written by hand", 32, VIOLET).next_to(st, DOWN, buff=0.7)
        self.go(s, 0, FadeIn(st), *[GrowArrow(a) for a in sa], FadeIn(hand), rt=1.0)
        self.go(s, 1, LaggedStart(*[Indicate(st[i], color=GREEN) for i in range(3)], lag_ratio=0.5), rt=2.0)
        self.go(s, 2, LaggedStart(*[Indicate(st[i], color=GOLD) for i in (3, 4)], lag_ratio=0.5), rt=1.6)
        self.close(s)

        # 3 · A meal kit
        s = "kit"; self.title(3, "A meal kit")
        k = VGroup(node("ingredients", GREEN, w=2.6), node("meal kit", GOLD, w=2.3), node("you, the cook", BLUE, w=2.9)).arrange(RIGHT, buff=1.0).shift(DOWN * 0.2)
        ka = VGroup(arrow(k[0], k[1]), arrow(k[1], k[2]))
        self.go(s, 0, FadeIn(k[1]))
        card = node("recipe card", VIOLET, w=2.4, size=26).next_to(k[1], UP, buff=0.8)
        cm = T("chopped and measured", 26, GOLD).next_to(k[0], DOWN, buff=0.35)
        self.go(s, 1, FadeIn(k[0]), GrowArrow(ka[0]), FadeIn(card), FadeIn(cm), rt=1.0)
        fs = T("you cooked it from scratch", 26, BLUE).next_to(k[2], DOWN, buff=0.35)
        self.go(s, 2, GrowArrow(ka[1]), FadeIn(k[2]), FadeIn(fs))
        qs = T("skips a step?  too much salt?", 34, RED).to_edge(DOWN, buff=0.9)
        self.go(s, 3, FadeIn(qs, shift=UP * 0.15))
        self.close(s)

        # 4 · Ready parts
        s = "parts"; self.title(4, "Ready parts")
        hdr = VGroup(T("stage", 30, DIM), T("LangChain", 30, GOLD), T("LlamaIndex", 30, GREEN))
        data = [("load", "document loaders", "readers"), ("chunk", "text splitters", "node parsers"), ("embed", "embeddings", "embeddings"),
                ("search", "vector stores", "retrievers"), ("answer", "chat models", "query engines")]
        cols = [-4.2, -0.6, 3.4]
        for j, h in enumerate(hdr):
            h.move_to([cols[j], 2.2, 0])
        self.go(s, 0, FadeIn(hdr))
        for i, (a, b, c) in enumerate(data):
            y = 1.3 - i * 0.75
            r = VGroup(T(a, 30), T(b, 30, GOLD), T(c, 30, GREEN))
            for j, m in enumerate(r):
                m.move_to([cols[j], y, 0])
            self.go(s, i + 1, FadeIn(r, shift=RIGHT * 0.15), rt=0.6)
        self.close(s)

        # 5 · Where the recipe hides
        s = "break"; self.title(5, "Where the recipe hides")
        hd = T("Where the picture breaks", 38).to_edge(UP, buff=1.1)
        self.go(s, 0, Write(hd))
        box = T("a meal kit: the recipe is printed on the box", 32, GREEN).shift(UP * 0.8)
        self.go(s, 1, FadeIn(box, shift=UP * 0.15))
        g = T("Where does a framework print its recipe?", 34, GOLD).next_to(box, DOWN, buff=0.6)
        self.go(s, 2, Write(g))
        ans = T("Nowhere, until you look. The defaults stay hidden.", 34, RED).move_to(g)
        self.go(s, 3, ReplacementTransform(g, ans))
        tk = T("one framework kept only 2 chunks: top k = 2, by default", 30, VIOLET).to_edge(DOWN, buff=1.0)
        self.go(s, 4, FadeIn(tk, shift=UP * 0.15))
        self.close(s)

        # 6 · Ready parts, your choices
        s = "name"; self.title(6, "Ready parts, your choices")
        nm = T("<b>Ready parts, your choices</b>", 52, GOLD).shift(UP * 2.2)
        self.go(s, 0, Write(nm), rt=1.0)
        gl = T("the framework: less glue code", 32, GREEN).shift(UP * 0.9)
        self.go(s, 1, FadeIn(gl, shift=UP * 0.15))
        ch = VGroup(*[node(n, VIOLET, w=2.7, size=28) for n in ("chunk size", "top k", "the prompt", "the refusal gate")]).arrange(RIGHT, buff=0.35).shift(DOWN * 0.4)
        ch[3].stretch_to_fit_width(3.2)
        ch.arrange(RIGHT, buff=0.35).shift(DOWN * 0.4)
        yc = T("your choices", 28, VIOLET).next_to(ch, DOWN, buff=0.3)
        self.go(s, 2, LaggedStart(*[FadeIn(x) for x in ch], lag_ratio=0.3), FadeIn(yc), rt=1.4)
        sw = T("Swap the parts. Keep the choices.", 36).to_edge(DOWN, buff=0.7)
        self.go(s, 3, Write(sw))
        self.close(s)

        # 7 · Shorter is not better
        s = "guard"; self.title(7, "Shorter is not better")
        hd = T("Shorter code does not mean better answers.", 38).to_edge(UP, buff=1.1)
        self.go(s, 0, Write(hd))
        nb = T("no framework makes answers better on its own", 30, DIM).shift(UP * 0.9)
        self.go(s, 1, FadeIn(nb, shift=UP * 0.1))
        dp = T("a default prompt: never directly reference the given context", 30, RED).next_to(nb, DOWN, buff=0.5)
        br = T("and that breaks citations", 28, RED).next_to(dp, DOWN, buff=0.2)
        self.go(s, 2, FadeIn(dp, shift=UP * 0.1), FadeIn(br))
        pr = T("Before you ship: print one real prompt and its chunks.", 34, GREEN).to_edge(DOWN, buff=0.9)
        self.go(s, 3, Write(pr), rt=1.0)
        self.close(s)

        # 8 · The moral
        s = "moral"; self.title(8, "The moral")
        q = T("If the code is half, is the bot better?", 38).to_edge(UP, buff=1.2)
        self.go(s, 0, Write(q))
        m1 = T("Not by itself. Quality still comes from your choices.", 34, BLUE).shift(UP * 0.4)
        self.go(s, 1, FadeIn(m1, shift=UP * 0.2))
        m2 = T("A meal kit: a faster dinner, and the same cook.", 36, GOLD).next_to(m1, DOWN, buff=0.6)
        self.go(s, 2, Write(m2), rt=1.0)
        m3 = T("Read the recipe before you serve it.", 36, GREEN).next_to(m2, DOWN, buff=0.45)
        self.go(s, 3, FadeIn(m3, shift=UP * 0.2))
        nx = T("Next: the words on each box", 30, DIM).to_edge(DOWN, buff=0.5)
        self.go(s, 4, FadeIn(nx))
        self.close(s)
        self.until(TL["duration"])
