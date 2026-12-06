"""3Blue1Brown-style twin of "Text goes in as tokens" (w01d2-tokens), Manim CE with LaTeX.
Each scene waits for its narration lines by their start times in the timeline, and is padded to its exact length.
render: TIMELINE=.../w01d2-tokens.timeline.json manim -r 2560,1440 --fps 30 w01d2-tokens.manim.py Tokens"""
import json, os
from manim import *

TL = json.load(open(os.environ["TIMELINE"]))
SC = {s["id"]: s for s in TL["scenes"]}
BG, INK, DIM = "#0f1013", "#ece6da", "#6b6f7a"
BLUE, GREEN, RED, GOLD, VIOLET = "#58c4dd", "#83c167", "#fc6255", "#f0c674", "#b294f0"
config.background_color = BG

# Scripts write plain text with a little markup; tex() turns it into LaTeX, so "$5,000" stays a price, not math.
TEX_ESC = {"\\": r"\textbackslash{}", "&": r"\&", "%": r"\%", "$": r"\$", "#": r"\#", "_": r"\_",
           "{": r"\{", "}": r"\}", "~": r"\textasciitilde{}", "^": r"\textasciicircum{}"}
TEX_SUB = [("<b>", r"\textbf{"), ("</b>", "}"), ("<i>", r"\emph{"), ("</i>", "}"), ("<tt>", r"\texttt{"), ("</tt>", "}"),
           ("“", "``"), ("”", "''"), ("’", "'"), ("→", r"$\rightarrow$"), ("←", r"$\leftarrow$"), ("⇒", r"$\Rightarrow$"), ("    ", r"\quad ")]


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


def varrow(a, b, color=INK, buff=0.12):  # top to bottom, or bottom to top
    down = a.get_y() > b.get_y()
    return Arrow(a.get_bottom() if down else a.get_top(), b.get_top() if down else b.get_bottom(), buff=buff, stroke_width=4, color=color,
                 max_tip_length_to_length_ratio=0.15)


def person(color, r=0.3):
    return VGroup(Circle(r, color=color, fill_opacity=0.3), RoundedRectangle(corner_radius=0.2, width=r * 2.8, height=r * 2.6, color=color, fill_opacity=0.15)).arrange(DOWN, buff=0.08)


class Tokens(Scene):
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


    def row(self, words, size=32, color=INK, buff=0.35):
        return VGroup(*[T(w, size, color) for w in words]).arrange(RIGHT, buff=buff)

    def construct(self):
        # 1 · The puzzle
        s = "ask"; self.title(1, "The puzzle")
        you, model = node("You", BLUE), node("Model", GOLD)
        VGroup(you, model).arrange(RIGHT, buff=4.2).shift(DOWN * 0.6)
        a = arrow(you, model)
        self.go(s, 0, FadeIn(you), FadeIn(model), GrowArrow(a))
        good = T("“A late fee: a fee for a payment after its due date.”", 32, GREEN).to_edge(UP, buff=1.3)
        self.go(s, 1, Write(good), rt=1.0)
        self.travel(a)
        q = T("“How many r’s are in strawberry?”", 36).next_to(good, DOWN, buff=0.5)
        self.go(s, 2, Write(q))
        bad = T("“Strawberry has 2 r’s.”", 36, RED).next_to(model, DOWN, buff=0.6)
        self.go(s, 3, Write(bad), model[0].animate.set_stroke(RED))
        why = T(r"How can it miss a count that a child can do?", 38, GOLD).to_edge(DOWN, buff=0.6)
        self.go(s, 4, Write(why))
        self.close(s)

        # 2 · Letters or numbers?
        s = "why"; self.title(2, "Letters or numbers?")
        letters = self.row(list("strawberry"), 48, INK, 0.28).shift(UP * 1.5)
        self.go(s, 0, *[FadeIn(c, shift=DOWN * 0.15) for c in letters], rt=1.0)
        fn = node(r"$f(x)$: a math function", BLUE, w=4.6, h=1.0).shift(DOWN * 0.2)
        fn[1].become(Tex(r"$f(x)$\,: a math function", font_size=32, color=INK).move_to(fn[0]))
        nums = T(r"it works on numbers", 32, GOLD).next_to(fn, DOWN, buff=0.4)
        self.go(s, 1, FadeIn(fn), Write(nums))
        a = varrow(letters, fn)
        self.go(s, 2, GrowArrow(a))
        opts = VGroup(T(r"one number per word?", 32, VIOLET), T(r"one number per letter?", 32, VIOLET)).arrange(RIGHT, buff=1.5).to_edge(DOWN, buff=0.8)
        self.go(s, 3, FadeIn(opts[0], shift=UP * 0.2))
        self.play(FadeIn(opts[1], shift=UP * 0.2), run_time=0.6)
        self.close(s)

        # 3 · The obvious fix
        s = "split"; self.title(3, "The obvious fix")
        hd = T(r"Give every word its own number", 38, GOLD).to_edge(UP, buff=1.2)
        tbl = VGroup(*[T(t, 32) for t in ["payment = 1", "fee = 2", "late = 3"]]).arrange(DOWN, aligned_edge=LEFT, buff=0.25).shift(LEFT * 3.2 + UP * 0.2)
        self.go(s, 0, Write(hd), FadeIn(tbl))
        rare = T(r"PayRiverPlus = ?", 36, RED).shift(RIGHT * 2.6 + UP * 0.4)
        self.go(s, 1, Write(rare))
        none = T(r"a typo, a new name: no number", 30, RED).next_to(rare, DOWN, buff=0.35)
        self.go(s, 2, FadeIn(none))
        hd2 = T(r"One number for each letter", 38, GOLD).to_edge(UP, buff=1.2)
        lets = self.row([f"{c}" for c in "strawberry"], 40, INK, 0.3).shift(DOWN * 1.2)
        idx = VGroup(*[T(str(i + 1), 24, DIM).next_to(c, DOWN, buff=0.2) for i, c in enumerate(lets)])
        self.go(s, 3, FadeOut(tbl), FadeOut(rare), FadeOut(none), ReplacementTransform(hd, hd2), FadeIn(lets), FadeIn(idx))
        four = T(r"about 4 times more pieces for the same text", 32, RED).next_to(lets, DOWN, buff=0.9)
        self.go(s, 4, Write(four))
        well = T(r"Well. Neither one is the fix we wanted.", 34, DIM).next_to(hd2, DOWN, buff=0.8)
        self.go(s, 5, FadeIn(well))
        self.close(s)

        # 4 · A numbered menu
        s = "menu"; self.title(4, "A numbered menu")
        cust, taker, cook = person(BLUE), person(GOLD), person(GREEN)
        row = VGroup(cust, taker, cook).arrange(RIGHT, buff=2.6).shift(UP * 1.0)
        names = VGroup(T("customer", 26).next_to(cust, DOWN), T("ticket writer", 26).next_to(taker, DOWN), T("cook", 26).next_to(cook, DOWN))
        menu = VGroup(RoundedRectangle(corner_radius=0.12, width=2.2, height=1.3, color=INK, fill_opacity=0.08),
                      VGroup(T("7  pasta", 22), T("12  rice", 22), T("3  soup", 22)).arrange(DOWN, buff=0.08)).arrange(ORIGIN).to_corner(UR, buff=0.6)
        self.go(s, 0, FadeIn(row), FadeIn(names), FadeIn(menu))
        self.go(s, 1, Indicate(menu[1][0], color=GOLD))
        a1, a2 = arrow(cust, taker), arrow(taker, cook)
        ticket = T(r"ticket: 12 + 3", 30, VIOLET).next_to(a2, UP, buff=0.25)
        self.go(s, 2, GrowArrow(a1), GrowArrow(a2), Write(ticket))
        nums = T(r"reads only numbers", 28, GREEN).next_to(names[2], DOWN, buff=0.25)
        self.go(s, 3, Indicate(cook, color=GREEN), FadeIn(nums))
        maps = [(r"menu", r"vocabulary"), (r"dish number", r"token ID"), (r"ticket writer", r"tokenizer"), (r"cook", r"the model")]
        table = VGroup(*[VGroup(T(a, 32, GOLD), T("→", 32, DIM), T(b, 32)) for a, b in maps])
        w = max(r[0].width for r in table)
        for r in table:
            r[1].next_to(r[0], RIGHT, buff=0.35 + w - r[0].width); r[2].next_to(r[1], RIGHT, buff=0.35)
        table.arrange(DOWN, aligned_edge=LEFT, buff=0.24).to_edge(DOWN, buff=0.4)
        self.go(s, 4, FadeOut(nums))
        for k in range(4):
            self.go(s, 5 + k, FadeIn(table[k], shift=RIGHT * 0.2), rt=0.6)
        self.close(s)

        # 5 · Make a guess
        s = "predict"; self.title(5, "Make a guess")
        sent = T(r"Your late fee is $25", 48).to_edge(UP, buff=1.3)
        self.go(s, 0, Write(sent))
        q = T(r"How many pieces?", 40, GOLD).next_to(sent, DOWN, buff=0.7)
        self.go(s, 1, FadeIn(q))
        toks = ["“Your”", "“ late”", "“ fee”", "“ is”", "“ $”", "“25”"]
        boxes = VGroup(*[VGroup(RoundedRectangle(corner_radius=0.12, width=1.45, height=0.7, color=GOLD, fill_opacity=0.12), T(t, 28)).arrange(ORIGIN) for t in toks]).arrange(RIGHT, buff=0.2)
        boxes.next_to(sent, DOWN, buff=0.7)
        self.go(s, 2, FadeOut(q), *[FadeIn(b, shift=DOWN * 0.15) for b in boxes], rt=1.2)
        six = T(r"6 tokens", 32, GREEN).next_to(boxes, RIGHT, buff=0.3)
        self.play(FadeIn(six), run_time=0.4)
        sp = T(r"the space rides with the next word", 30, GREEN).next_to(boxes, DOWN, buff=0.4)
        self.go(s, 3, *[b[0].animate.set_stroke(GREEN) for b in boxes[1:5]], FadeIn(sp))
        ids = VGroup(*[T(i, 28, VIOLET).next_to(b, DOWN, buff=1.2) for i, b in zip(["7120", "3389", "11307", "374", "400", "914"], boxes)])
        model = node("Model", BLUE, w=2.0).to_edge(DOWN, buff=0.4)
        self.go(s, 4, FadeOut(sp), FadeIn(ids, shift=DOWN * 0.15), FadeIn(model))
        self.close(s)

        # 6 · Name it
        s = "name"; self.title(6, "Name it")
        hd = T(r"Tokens", 80).shift(UP * 2.0)
        self.go(s, 0, Write(hd), rt=1.0)
        l1 = Tex(r"``payment'' $\rightarrow$ 1 token", font_size=36, color=GREEN)
        l2 = Tex(r"``strawberry'' $\rightarrow$ ``str'' ``aw'' ``berry''", font_size=36, color=GOLD)
        l3 = T(r"1 token: about 4 characters, or 3/4 of a word", 36, VIOLET)
        l4 = T(r"100 tokens: about 75 words", 36, VIOLET)
        lst = VGroup(l1, l2, l3, l4).arrange(DOWN, aligned_edge=LEFT, buff=0.45).next_to(hd, DOWN, buff=0.7)
        self.go(s, 1, FadeIn(l1, shift=UP * 0.15))
        self.play(FadeIn(l2, shift=UP * 0.15), run_time=0.6)
        self.go(s, 2, FadeIn(l3, shift=UP * 0.15))
        self.go(s, 3, FadeIn(l4, shift=UP * 0.15))
        self.close(s)

        # 7 · Why it matters
        s = "limits"; self.title(7, "Why it matters")
        hd = T(r"Why do tokens matter?", 44).to_edge(UP, buff=1.2)
        self.go(s, 0, Write(hd))
        items = [(1, r"Your bill and your limits: counted in tokens.", GOLD), (2, r"Another language: more tokens, more cost.", RED),
                 (3, r"Newer Claude models: about 30% more tokens.", VIOLET), (4, r"Exact counts and arithmetic: ask for code.", GREEN)]
        lst = VGroup(*[T(t, 34, c) for _, t, c in items]).arrange(DOWN, aligned_edge=LEFT, buff=0.55).shift(DOWN * 0.3)
        for k, (ln, _, _) in enumerate(items):
            self.go(s, ln, FadeIn(lst[k], shift=UP * 0.15), rt=0.6)
        self.close(s)

        # 8 · The moral
        s = "moral"; self.title(8, "The moral")
        q = T(r"Why did the model miss the r’s?", 44).to_edge(UP, buff=1.2)
        self.go(s, 0, Write(q))
        m1 = T(r"It never saw the letters. It saw chunks, as numbers.", 36, RED).shift(UP * 0.6)
        self.go(s, 1, FadeIn(m1, shift=UP * 0.2))
        m2 = Tex(r"Text $\rightarrow$ tokens $\rightarrow$ numbers", font_size=44, color=VIOLET).next_to(m1, DOWN, buff=0.6)
        self.go(s, 2, Write(m2), rt=1.0)
        m3 = T(r"Count words in tokens. Count letters in code.", 38, GREEN).next_to(m2, DOWN, buff=0.6)
        self.go(s, 3, FadeIn(m3, shift=UP * 0.2))
        nx = T(r"Next: one token at a time", 30, DIM).to_edge(DOWN, buff=0.5)
        self.go(s, 4, FadeIn(nx))
        self.close(s)
        self.until(TL["duration"])
