"""3Blue1Brown-style twin of "Thinking happens in tokens" (w04d3-tokens), Manim CE with LaTeX.
Each scene waits for its narration lines by their start times in the timeline, and is padded to its exact length.
render: TIMELINE=.../w04d3-tokens.timeline.json manim -r 2560,1440 --fps 30 w04d3-tokens.manim.py ThinkingTokens"""
import json, os
from manim import *

TL = json.load(open(os.environ["TIMELINE"]))
SC = {s["id"]: s for s in TL["scenes"]}
BG, INK, DIM = "#0f1013", "#ece6da", "#6b6f7a"
BLUE, GREEN, RED, GOLD, VIOLET = "#58c4dd", "#83c167", "#fc6255", "#f0c674", "#b294f0"
config.background_color = BG

# Scripts write plain text with a little markup; tex() turns it into LaTeX, so "$142.50" stays a price, not math.
TEX_ESC = {"\\": r"\textbackslash{}", "&": r"\&", "%": r"\%", "$": r"\$", "#": r"\#", "_": r"\_",
           "{": r"\{", "}": r"\}", "~": r"\textasciitilde{}", "^": r"\textasciicircum{}", "|": r"\textbar{}"}
TEX_SUB = [("<b>", r"\textbf{"), ("</b>", "}"), ("<i>", r"\emph{"), ("</i>", "}"), ("<tt>", r"\texttt{"), ("</tt>", "}"),
           ("“", "``"), ("”", "''"), ("’", "'"), ("→", r"$\rightarrow$"), ("−", r"$-$"), ("←", r"$\leftarrow$"), ("⇒", r"$\Rightarrow$"), ("    ", r"\quad "), ("\x01", r"\textless{}"), ("\x02", r"\textgreater{}")]


def tex(s):
    s = s.replace("&lt;", "\x01").replace("&gt;", "\x02")  # angle brackets as text, after the escapes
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


def sticky(text, size=28):
    t = T(text, size, BG)
    return VGroup(Square(max(t.width, 1.6) + 0.5, fill_color=GOLD, fill_opacity=1, stroke_width=0).stretch_to_fit_height(t.height + 0.6), t).arrange(ORIGIN)


class ThinkingTokens(Scene):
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

    def tokens(self, words, color, size=26):  # a row of token boxes, one pass each
        return VGroup(*[VGroup(RoundedRectangle(corner_radius=0.1, width=max(0.7, 0.2 * len(w) + 0.4), height=0.6, stroke_color=color, stroke_width=2.5, fill_color=color, fill_opacity=0.12), T(w, size)).arrange(ORIGIN) for w in words]).arrange(RIGHT, buff=0.12)

    def construct(self):
        # 1 · The question
        s = "ask"; self.title(1, "The question")
        calc = node("Calculator", GREEN, w=2.8).shift(LEFT * 3.4 + UP * 0.3)
        csum = T("1240 − 30 − 450 + 30 = 790", 30, GREEN).next_to(calc, DOWN, buff=0.4)
        mod = node("Model", BLUE, w=2.8).shift(RIGHT * 3.4 + UP * 0.3)
        msum = T("760? 790? 760?", 30, RED).next_to(mod, DOWN, buff=0.4)
        self.go(s, 0, FadeIn(calc), Write(csum), rt=1.0)
        self.play(FadeIn(mod), Write(msum), run_time=1.0)
        q = T("Why does a model miss a simple sum?", 44).to_edge(UP, buff=1.1)
        self.go(s, 1, Write(q))
        self.close(s)

        # 2 · The ticket
        s = "why"; self.title(2, "The ticket")
        facts = VGroup(T("balance $1,240", 32), T("minimum $40, due the 20th", 32), T("paid $30 on the 5th", 32, GOLD), T("paid $450 on the 22nd", 32, GOLD), T("late fee $30", 32, RED)).arrange(DOWN, aligned_edge=LEFT, buff=0.22).shift(LEFT * 3.2 + UP * 0.6)
        self.go(s, 0, LaggedStart(*[FadeIn(f, shift=RIGHT * 0.15) for f in facts[:2]], lag_ratio=0.4), rt=1.0)
        self.go(s, 1, LaggedStart(*[FadeIn(f, shift=RIGHT * 0.15) for f in facts[2:4]], lag_ratio=0.4), rt=1.0)
        self.go(s, 2, FadeIn(facts[4], shift=RIGHT * 0.15), Indicate(facts[2], color=GOLD), rt=0.9)
        runs = VGroup(T("Run 1: 760", 38, RED), T("Run 2: 790", 38, GREEN)).arrange(DOWN, aligned_edge=LEFT, buff=0.4).shift(RIGHT * 3.4 + UP * 0.6)
        self.go(s, 3, Write(runs[0]))
        self.play(Write(runs[1]), run_time=0.8)
        wish = T("The wish: the right number, on every run", 36, VIOLET).to_edge(DOWN, buff=0.7)
        self.go(s, 4, Write(wish))
        self.close(s)

        # 3 · The obvious fix
        s = "careful"; self.title(3, "The obvious fix")
        ask = T("<b>Be very careful with the math.</b>", 38, GOLD).to_edge(UP, buff=1.2)
        self.go(s, 0, Write(ask))
        bot = node("Model", BLUE, w=2.4).shift(LEFT * 3.6 + DOWN * 0.2)
        self.go(s, 1, FadeIn(bot), Indicate(ask, color=GOLD))
        out = self.tokens(["760"], RED, 32).next_to(bot, RIGHT, buff=1.4)
        a = arrow(bot, out, DIM)
        first = T("the very first token", 28, RED).next_to(out, DOWN, buff=0.35)
        self.go(s, 2, GrowArrow(a), FadeIn(out, shift=RIGHT * 0.2), FadeIn(first), rt=0.8)
        well = T("A request for care gives no more room to work.", 34, DIM).to_edge(DOWN, buff=0.6)
        self.go(s, 3, FadeIn(well))
        self.close(s)

        # 4 · The cashier
        s = "pad"; self.title(4, "The cashier")
        cash = person(GOLD).shift(LEFT * 4.6 + UP * 1.2)
        pays = T("$40 + $25 + $60, in one breath", 30).next_to(cash, RIGHT, buff=0.5)
        self.go(s, 0, FadeIn(cash), FadeIn(pays, shift=RIGHT * 0.2))
        lines = VGroup(T("40 + 25 + 60 = 125", 24, GOLD), T("150 − 125 = 25", 24, GOLD)).arrange(DOWN, buff=0.18)
        pad = VGroup(Rectangle(width=lines.width + 0.5, height=lines.height + 0.5, color=GOLD, fill_opacity=0.12), lines).arrange(ORIGIN)
        pad.next_to(pays, RIGHT, buff=0.6)
        self.go(s, 1, FadeIn(pad, shift=UP * 0.2))
        maps = [("the cashier", "the model"), ("one breath", "one pass per token"), ("the scratch pad", "the written steps"), ("each line on the pad", "context for the next step"), ("the time to write", "output tokens: slow, costly")]
        table = VGroup(*[VGroup(T(x, 30, GOLD), T("→", 30, DIM), T(y, 30)) for x, y in maps])
        w = max(r[0].width for r in table)
        for r in table:
            r[1].next_to(r[0], RIGHT, buff=0.35 + w - r[0].width); r[2].next_to(r[1], RIGHT, buff=0.35)
        table.arrange(DOWN, aligned_edge=LEFT, buff=0.22).shift(DOWN * 1.3)
        self.go(s, 2, FadeIn(table[0], shift=RIGHT * 0.2), rt=0.6)
        self.go(s, 3, FadeIn(table[1], shift=RIGHT * 0.2), rt=0.6)
        self.go(s, 4, FadeIn(table[2], shift=RIGHT * 0.2), FadeIn(table[3], shift=RIGHT * 0.2), rt=0.7)
        self.go(s, 5, FadeIn(table[4], shift=RIGHT * 0.2), rt=0.6)
        self.close(s)

        # 5 · Make a guess
        s = "steps"; self.title(5, "Make a guess")
        small = T("Bill $150. Payments $40, $25, $60.", 36).to_edge(UP, buff=1.1)
        self.go(s, 0, Write(small))
        q = T("With written steps, does the answer change?", 34, GOLD).next_to(small, DOWN, buff=0.4)
        self.go(s, 1, FadeIn(q))
        st = VGroup(T("40 + 25 + 60 = 125", 32), T("150 − 125 = 25", 32, GREEN)).arrange(DOWN, aligned_edge=LEFT, buff=0.2).shift(LEFT * 3.4 + DOWN * 0.6)
        self.go(s, 2, FadeOut(q), Write(st[0]), rt=0.8)
        self.play(Write(st[1]), run_time=0.8)
        real = VGroup(T("by the 20th: $30 &lt; $40", 32), T("so the $30 fee applies", 32, RED)).arrange(DOWN, aligned_edge=LEFT, buff=0.2).shift(RIGHT * 2.8 + DOWN * 0.3)
        self.go(s, 3, FadeIn(real[0], shift=UP * 0.15), rt=0.7)
        self.play(FadeIn(real[1], shift=UP * 0.15), run_time=0.7)
        ans = T("1240 − 30 − 450 + 30 = 790", 36, GREEN).next_to(real, DOWN, buff=0.45, aligned_edge=LEFT)
        self.go(s, 4, Write(ans))
        self.close(s)

        # 6 · Name it
        s = "name"; self.title(6, "Name it")
        hd = T("Chain of thought", 60).shift(UP * 2.2)
        sub = T("the model writes steps before its final answer", 32, DIM).next_to(hd, DOWN, buff=0.3)
        self.go(s, 0, Write(hd), FadeIn(sub), rt=1.0)
        wei = T("Wei et al., 2022: worked steps sharply improve math on large models", 30, BLUE).shift(UP * 0.1)
        self.go(s, 1, FadeIn(wei, shift=UP * 0.15))
        koj = T("Kojima et al., 2022: one line, <i>think step by step</i>", 30, VIOLET).next_to(wei, DOWN, buff=0.4)
        base = Line(LEFT * 2.2, RIGHT * 2.2, color=DIM).shift(DOWN * 2.9)
        b1 = Rectangle(width=1.1, height=0.18 * 18 / 10, color=DIM, fill_opacity=0.5).next_to(base, UP, buff=0).shift(LEFT * 1.0)
        b2 = Rectangle(width=1.1, height=0.18 * 79 / 10, color=GREEN, fill_opacity=0.5).next_to(base, UP, buff=0).shift(RIGHT * 1.0)
        l1 = T("about 18%", 26, DIM).next_to(b1, UP, buff=0.15)
        l2 = T("about 79%", 26, GREEN).next_to(b2, UP, buff=0.15)
        self.go(s, 2, FadeIn(koj), Create(base), GrowFromEdge(b1, DOWN), FadeIn(l1), rt=0.9)
        self.play(GrowFromEdge(b2, DOWN), FadeIn(l2), run_time=0.9)
        self.close(s)

        # 7 · Where it breaks
        s = "limits"; self.title(7, "Where it breaks")
        hd = T("Where does the picture break?", 44).to_edge(UP, buff=1.2)
        self.go(s, 0, Write(hd))
        items = [(1, "The steps add no new knowledge, only room to use it.", BLUE),
                 (2, "Every step is output tokens: time and money.", GOLD),
                 (3, "Reasoning models think on their own.", VIOLET),
                 (4, "The steps prove nothing. Let your code compute the sum.", RED)]
        lst = VGroup(*[T(t, 32, c) for _, t, c in items]).arrange(DOWN, aligned_edge=LEFT, buff=0.45).shift(DOWN * 0.4)
        for k, (ln, _, _) in enumerate(items):
            self.go(s, ln, FadeIn(lst[k], shift=UP * 0.15), rt=0.6)
        self.close(s)

        # 8 · The moral
        s = "moral"; self.title(8, "The moral")
        q = T("Why does a model miss a simple sum?", 44).to_edge(UP, buff=1.2)
        self.go(s, 0, Write(q))
        m1 = T("It must answer in one breath: one pass per token.", 36, GOLD).shift(UP * 0.6)
        self.go(s, 1, FadeIn(m1, shift=UP * 0.2))
        m2 = T("Give it room to think. The room is tokens.", 40, GREEN).next_to(m1, DOWN, buff=0.6)
        self.go(s, 2, Write(m2), rt=1.2)
        nx = T("Next: models that think on their own, and the effort dial", 30, DIM).to_edge(DOWN, buff=0.5)
        self.go(s, 3, FadeIn(nx))
        self.close(s)
        self.until(TL["duration"])
