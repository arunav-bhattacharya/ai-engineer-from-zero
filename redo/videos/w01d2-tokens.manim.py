"""3Blue1Brown-style twin of "Text goes in as tokens" (w01d2-tokens), Manim CE with LaTeX.
Each scene waits for its narration lines by their start times in the timeline, and is padded to its exact length.
Rules of thumb (English): 1 token is about 4 characters, about 3/4 of a word; 100 tokens is about 75 words.
Newer Claude models make about 30% more tokens for the same text. Token ID numbers on screen are made up.
render: TIMELINE=.../w01d2-tokens.timeline.json manim -r 2560,1440 --fps 30 w01d2-tokens.manim.py Tokens"""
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


class Tokens(Scene):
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
        # 1 · The puzzle
        s = "ask"; self.title(1, "The puzzle")
        a = node("The support assistant", GREEN, w=4.2).shift(UP * 2.2)
        self.go(s, 0, FadeIn(a), rt=0.5)
        q1 = T("“What is a late fee?”", 28, GOLD).shift(LEFT * 3.4 + UP * 0.9)
        a1 = T("A fee for a payment after its due date.", 26, GREEN).next_to(q1, DOWN, buff=0.2)
        self.go(s, 1, FadeIn(q1), rt=0.4)
        self.mid(s, 1, 0.45, FadeIn(a1), rt=0.5)
        q2 = T("“How many r's are in strawberry?”", 28, GOLD).shift(RIGHT * 3.2 + UP * 0.9)
        a2 = T("Strawberry has 2 r's.", 28, RED).next_to(q2, DOWN, buff=0.2)
        self.go(s, 2, FadeIn(q2), rt=0.5)
        self.go(s, 3, FadeIn(a2), Indicate(a2, color=RED) if False else FadeIn(a2), rt=0.5)
        q = T("How can it miss a simple count?", 38, VIOLET).to_edge(DOWN, buff=0.8)
        self.go(s, 4, Write(q), rt=0.8)
        self.close(s)

        # 2 · Letters or numbers?
        s = "why"; self.title(2, "Letters or numbers?")
        txt = T("Your late fee is $25", 40, INK).shift(LEFT * 3.0 + UP * 1.2)
        wy = T("what you see: letters, words, spaces", 24, DIM).next_to(txt, DOWN, buff=0.2)
        self.go(s, 0, FadeIn(txt), FadeIn(wy), rt=0.6)
        md = node("The model: a math function", VIOLET, w=5.0).shift(RIGHT * 3.0 + UP * 1.2)
        mm = T("math works on numbers", 24, VIOLET).next_to(md, DOWN, buff=0.2)
        self.go(s, 1, FadeIn(md), FadeIn(mm), rt=0.6)
        pipe = MathTex(r"\text{text}", r"\;\rightarrow\;", r"\text{?}", r"\;\rightarrow\;", r"[\,12,\ 7,\ 3,\ \dots\,]", font_size=48).shift(DOWN * 0.6)
        pipe[4].set_color(GOLD); pipe[2].set_color(VIOLET)
        self.go(s, 2, Write(pipe), rt=1.0)
        o = VGroup(T("one number per word?", 30, BLUE), T("one number per letter?", 30, BLUE)).arrange(RIGHT, buff=1.2).to_edge(DOWN, buff=0.7)
        self.go(s, 3, FadeIn(o[0]), rt=0.5)
        self.mid(s, 3, 0.5, FadeIn(o[1]), rt=0.5)
        self.close(s)

        # 3 · The obvious fix
        s = "split"; self.title(3, "The obvious fix")
        h = T("Give every word its own number", 32, INK).shift(UP * 2.5)
        wl = VGroup(*[T(t, 26, INK) for t in ["payment = 1", "fee = 2", "late = 3", "…"]]).arrange(DOWN, buff=0.12, aligned_edge=LEFT).shift(LEFT * 4.4 + UP * 0.6)
        wlh = T("Word list", 24, DIM).next_to(wl, UP, buff=0.15)
        self.go(s, 0, Write(h), FadeIn(wlh), FadeIn(wl), rt=0.8)
        nw = T("PayRiverPlus = ?", 30, RED).next_to(wl, RIGHT, buff=1.2)
        self.go(s, 1, FadeIn(nw), rt=0.5)
        nn = T("a typo, a new name: no number", 26, RED).next_to(nw, DOWN, buff=0.2)
        self.go(s, 2, FadeIn(nn), rt=0.5)
        ll = VGroup(*[node(c, BLUE, w=0.55, h=0.55, size=24) for c in "strawberry"]).arrange(RIGHT, buff=0.08).shift(DOWN * 1.3)
        llh = T("One number for each letter", 26, DIM).next_to(ll, UP, buff=0.2)
        self.go(s, 3, FadeIn(llh), LaggedStart(*[FadeIn(c) for c in ll], lag_ratio=0.1), rt=1.0)
        x4 = T("about 4 times more pieces", 28, GOLD).next_to(ll, DOWN, buff=0.25)
        self.go(s, 4, FadeIn(x4), rt=0.5)
        wl_ = T("Well. Neither one is the fix.", 30, VIOLET).to_edge(DOWN, buff=0.3)
        self.go(s, 5, FadeIn(wl_), rt=0.5)
        self.close(s)

        # 4 · A numbered menu
        s = "menu"; self.title(4, "A numbered menu")
        menu = VGroup(T("Menu", 28, GOLD), T("3 · bread", 24, INK), T("7 · pasta", 24, INK), T("12 · sauce", 24, INK), T("…", 24, INK)).arrange(DOWN, buff=0.12, aligned_edge=LEFT)
        mb = SurroundingRectangle(menu, color=GOLD, buff=0.25, corner_radius=0.12)
        M = VGroup(mb, menu).shift(LEFT * 4.6 + UP * 0.9)
        self.go(s, 0, FadeIn(M), rt=0.6)
        d1 = T("“The special, please.”", 26, INK).shift(LEFT * 0.6 + UP * 1.8)
        t1 = node("ticket: 7", BLUE, w=2.4, h=0.6, size=24).shift(LEFT * 0.6 + UP * 1.0)
        self.go(s, 1, FadeIn(t1), rt=0.5)
        t2 = node("ticket: 12 + 3", BLUE, w=2.8, h=0.6, size=24).next_to(t1, DOWN, buff=0.3)
        self.go(s, 2, FadeIn(d1), FadeIn(t2), rt=0.5)
        ck = node("cook", VIOLET, w=2.0).shift(RIGHT * 3.2 + UP * 0.6)
        ca = arrow(t2.get_right(), ck.get_left())
        cr = T("reads only numbers", 24, VIOLET).next_to(ck, DOWN, buff=0.15)
        self.go(s, 3, FadeIn(ck), GrowArrow(ca), FadeIn(cr), rt=0.6)
        mp = [("menu = vocabulary", 5), ("dish number = token ID", 6), ("ticket writer = tokenizer", 7), ("cook = the model", 8)]
        mv = VGroup(*[T(t, 26, VIOLET) for t, _ in mp]).arrange(DOWN, buff=0.12, aligned_edge=LEFT).shift(DOWN * 1.9 + LEFT * 0.5)
        mh = T("map it", 24, DIM).next_to(mv, LEFT, buff=0.6)
        self.go(s, 4, FadeIn(mh), rt=0.4)
        for k, (_, li) in enumerate(mp):
            self.go(s, li, FadeIn(mv[k], shift=RIGHT * 0.2), rt=0.5)
        spell = T("a very fast cook who never learned to spell", 22, RED).next_to(mv[3], RIGHT, buff=0.35)
        self.mid(s, 8, 0.45, FadeIn(spell), rt=0.5)
        self.close(s)

        # 5 · Make a guess
        s = "predict"; self.title(5, "Make a guess")
        sent = T("Your late fee is $25", 44, INK).shift(UP * 2.1)
        self.go(s, 0, Write(sent), rt=0.8)
        q = T("How many pieces? Pause and guess.", 32, VIOLET).shift(UP * 1.0)
        self.go(s, 1, FadeIn(q), rt=0.5)
        pcs = ["Your", "␣late", "␣fee", "␣is", "␣$", "25"]
        tk = VGroup(*[node(p.replace("␣", "_"), GOLD, w=1.6, h=0.7, size=28) for p in pcs]).arrange(RIGHT, buff=0.15).shift(DOWN * 0.2)
        six = T("6 tokens", 30, GOLD).next_to(tk, RIGHT, buff=0.3)
        self.go(s, 2, FadeOut(q), LaggedStart(*[FadeIn(t, shift=DOWN * 0.2) for t in tk], lag_ratio=0.2), rt=1.2)
        self.play(FadeIn(six), run_time=0.4)
        sp = T("the space rides with the next word ( _ = a space )", 26, BLUE).next_to(tk, DOWN, buff=0.3)
        self.go(s, 3, FadeIn(sp), rt=0.5)
        ids = VGroup(*[T(str(n), 28, VIOLET).next_to(t, DOWN, buff=0.9) for n, t in zip([7512, 3120, 11211, 374, 400, 914], tk)])
        il = T("token IDs (made-up numbers): the model sees only these", 24, VIOLET).to_edge(DOWN, buff=0.4)
        self.go(s, 4, FadeOut(sp), LaggedStart(*[FadeIn(i) for i in ids], lag_ratio=0.15), FadeIn(il), rt=1.0)
        self.close(s)

        # 6 · Name it
        s = "name"; self.title(6, "Name it")
        nm = T("Tokens", 56, GOLD).shift(UP * 2.2)
        self.go(s, 0, Write(nm), rt=0.7)
        r1 = T("“payment” → 1 token", 30, GREEN).shift(UP * 0.8 + LEFT * 3.0)
        r2 = T("“strawberry” → “str” “aw” “berry”", 30, RED).shift(UP * 0.8 + RIGHT * 2.8)
        self.go(s, 1, FadeIn(r1), rt=0.5)
        self.mid(s, 1, 0.5, FadeIn(r2), rt=0.5)
        e1 = MathTex(r"1\text{ token}\approx 4\text{ characters}\approx \tfrac{3}{4}\text{ of a word}", font_size=40, color=BLUE).shift(DOWN * 0.6)
        self.go(s, 2, Write(e1), rt=0.9)
        e2 = MathTex(r"100\text{ tokens}\approx 75\text{ words}", font_size=40, color=BLUE).shift(DOWN * 1.8)
        self.go(s, 3, Write(e2), rt=0.8)
        self.close(s)

        # 7 · Why it matters
        s = "limits"; self.title(7, "Why it matters")
        h = T("Why do tokens matter?", 36, INK).shift(UP * 2.5)
        self.go(s, 0, FadeIn(h), rt=0.5)
        r = rows([("1", "your bill and your limits: counted in tokens", INK), ("2", "another language: more tokens, more cost", INK),
                  ("3", "each model family, its own tokenizer · newer Claude: about 30% more tokens", INK),
                  ("4", "count letters or do arithmetic: ask for code", GREEN)], size=26, buff=0.5).shift(DOWN * 0.2)
        for k in range(4):
            self.go(s, k + 1, FadeIn(r[k], shift=RIGHT * 0.2), rt=0.6)
        self.close(s)

        # 8 · The moral
        s = "moral"; self.title(8, "The moral")
        h = T("Why did the model miss the r's?", 34, INK).shift(UP * 2.5)
        self.go(s, 0, Write(h), rt=0.7)
        ch = VGroup(node("str", GOLD, w=1.3, h=0.7), node("aw", GOLD, w=1.3, h=0.7), node("berry", GOLD, w=1.6, h=0.7)).arrange(RIGHT, buff=0.15).shift(UP * 1.2)
        ex = T("it saw chunks, as numbers, never the letters", 28, GOLD).next_to(ch, DOWN, buff=0.2)
        self.go(s, 1, FadeIn(ch), FadeIn(ex), rt=0.6)
        pipe = MathTex(r"\text{text}\;\rightarrow\;\text{tokens}\;\rightarrow\;\text{numbers}", font_size=44, color=VIOLET).shift(DOWN * 0.4)
        self.go(s, 2, Write(pipe), rt=0.8)
        rl = VGroup(T("measure text: tokens", 30, BLUE), T("count letters: code", 30, GREEN)).arrange(RIGHT, buff=1.0).shift(DOWN * 1.6)
        self.go(s, 3, FadeIn(rl), rt=0.6)
        nx = T("Next: one question, two answers", 28, DIM).to_edge(DOWN, buff=0.4)
        self.go(s, 4, FadeIn(nx), rt=0.5)
        self.close(s)
