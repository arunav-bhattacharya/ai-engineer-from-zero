"""3Blue1Brown-style twin of "Why models make things up, and what it costs" (w04d6-why), Manim CE with LaTeX.
Each scene waits for its narration lines by their start times in the timeline, and is padded to its exact length.
render: TIMELINE=.../w04d6-why.timeline.json manim -r 2560,1440 --fps 30 w04d6-why.manim.py WhyModelsGuess"""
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



def card(lines, color, size=28, w=None):  # a reply or a prompt as a card of text lines
    txt = VGroup(*[T(s, size, color) for s in lines]).arrange(DOWN, aligned_edge=LEFT, buff=0.18)
    box = RoundedRectangle(corner_radius=0.15, width=(w or txt.width + 0.7), height=txt.height + 0.6,
                           stroke_color=color, stroke_width=3, fill_color=color, fill_opacity=0.08)
    return VGroup(box, txt.move_to(box))


class WhyModelsGuess(Scene):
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

    def construct(self):
        # 1 · The question
        s = "ask"; self.title(1, "The question")
        ask = card(["What is your late fee?"], GOLD, 34).shift(LEFT * 3 + DOWN * 0.4)
        bot = node("the bot", BLUE, w=2.4).shift(RIGHT * 3.2 + DOWN * 0.4)
        a = arrow(ask, bot)
        self.go(s, 0, FadeIn(ask), FadeIn(bot), GrowArrow(a), rt=0.9)
        self.travel(a, GOLD, 0.8)
        q = T("So why does it not just say so?", 48).to_edge(UP, buff=1.2)
        # drawn ahead of the short last line, so the scene is complete 1.6 s before it ends
        self.until(self.line(s, 1) - 0.2)
        self.play(Write(q), run_time=0.5)
        self.close(s)

        # 2 · A fee nobody wrote
        s = "why"; self.title(2, "A fee nobody wrote")
        ask = card(["What is your late fee?"], GOLD, 30).shift(LEFT * 3.6 + UP * 1.7)
        self.go(s, 0, FadeIn(ask, shift=RIGHT * 0.2))
        pr = card(["the prompt:", "rules for the bill-pay bot", "no fee policy"], INK, 28).shift(LEFT * 3.6 + DOWN * 0.6)
        pr[1][2].set_color(RED)
        self.go(s, 1, FadeIn(pr))
        ans = card(["The late fee is $29."], BLUE, 32).shift(RIGHT * 3.0 + UP * 0.6)
        a = arrow(pr, ans)
        self.go(s, 2, GrowArrow(a), FadeIn(ans), rt=0.8)
        mk = T("made up: no source says $29", 30, RED).next_to(ans, DOWN, buff=0.35)
        self.go(s, 3, ans[0].animate.set_stroke(RED), FadeIn(mk), rt=0.7)
        wish = T("The wish: a bot that says ``I do not know'' when it does not know", 32, VIOLET).to_edge(DOWN, buff=0.5)
        self.go(s, 4, Write(wish), rt=1.1)
        self.close(s)

        # 3 · The obvious fix
        s = "fix"; self.title(3, "The obvious fix")
        f1 = T("prompt: ``Do not make things up.''", 34, GOLD).to_edge(UP, buff=1.2)
        self.go(s, 0, Write(f1))
        f2 = T("<tt>temperature = 0</tt>", 34, GOLD).next_to(f1, DOWN, buff=0.35)
        self.go(s, 1, FadeIn(f2, shift=UP * 0.15))
        runs = VGroup(*[card([f"run {k}: The late fee is $29."], RED, 28) for k in (1, 2, 3)]).arrange(DOWN, buff=0.25).shift(DOWN * 0.7)
        self.go(s, 2, LaggedStart(*[FadeIn(r, shift=RIGHT * 0.2) for r in runs], lag_ratio=0.5), rt=2.0)
        well = T("The guess is still there. It is only more steady.", 32, DIM).to_edge(DOWN, buff=0.45)
        self.go(s, 3, FadeIn(well))
        self.close(s)

        # 4 · An exam with no blanks
        s = "exam"; self.title(4, "An exam with no blanks")
        hd = T("A multiple-choice exam, 4 options a question", 34).to_edge(UP, buff=1.2)
        self.go(s, 0, Write(hd), rt=0.9)
        bl = VGroup(T("leave it blank", 30, DIM), T("0 points", 40, DIM)).arrange(DOWN, buff=0.2).shift(LEFT * 3 + UP * 0.6)
        gs = VGroup(T("guess", 30, GOLD), T("0.25 points on average", 40, GOLD)).arrange(DOWN, buff=0.2).shift(RIGHT * 3 + UP * 0.6)
        self.add(bl.set_opacity(0))
        self.play(bl.animate.set_opacity(1), run_time=0.5)
        self.go(s, 1, FadeIn(gs, shift=UP * 0.15))
        maps = [("the exam", "training, and the evals that score a model"), ("the blank", "an honest ``I do not know''"), ("the guess", "the confident late fee")]
        table = VGroup(*[VGroup(T(x, 30, GOLD), T("→", 30, DIM), T(y, 30)) for x, y in maps])
        w = max(r[0].width for r in table)
        for r in table:
            r[1].next_to(r[0], RIGHT, buff=0.35 + w - r[0].width); r[2].next_to(r[1], RIGHT, buff=0.35)
        table.arrange(DOWN, aligned_edge=LEFT, buff=0.3).to_edge(DOWN, buff=0.6)
        for k in range(3):
            self.go(s, 2 + k, FadeIn(table[k], shift=RIGHT * 0.2), rt=0.6)
        self.close(s)

        # 5 · Make a guess
        s = "cost"; self.title(5, "Make a guess")
        q = T("What can one guess cost?", 44).to_edge(UP, buff=1.2)
        self.go(s, 0, Write(q))
        rows = [("Air Canada, 2024: a bereavement discount the policy did not allow", RED, 1),
                ("about 650 Canadian dollars, plus interest and fees", INK, 2),
                ("``a separate entity'': the tribunal did not accept that", GOLD, 3),
                ("Deloitte Australia, 2025: repaid almost 98,000 dollars", RED, 4)]
        lst = VGroup(*[T(t, 30, c) for t, c, _ in rows]).arrange(DOWN, aligned_edge=LEFT, buff=0.42).shift(DOWN * 0.5)
        for k, (_, _, ln) in enumerate(rows):
            self.go(s, ln, FadeIn(lst[k], shift=UP * 0.15), rt=0.6)
        self.close(s)

        # 6 · Name it
        s = "name"; self.title(6, "Name it")
        hd = T("Hallucination", 60).shift(UP * 2.0)
        sub = T("a fluent answer that the facts or sources do not support", 32, DIM).next_to(hd, DOWN, buff=0.3)
        self.go(s, 0, Write(hd), FadeIn(sub), rt=1.0)
        it = VGroup(T("rare facts", 32, VIOLET), T("exact values: IDs, amounts", 32, VIOLET)).arrange(RIGHT, buff=1.2).shift(DOWN * 0.2)
        self.go(s, 1, LaggedStart(*[FadeIn(m, shift=UP * 0.15) for m in it], lag_ratio=0.5), rt=1.0)
        lg = T("long answers: more claims, more chances to be wrong", 32, GOLD).to_edge(DOWN, buff=0.8)
        self.go(s, 2, FadeIn(lg))
        self.close(s)

        # 7 · Where it breaks
        s = "limits"; self.title(7, "Where it breaks")
        hd = T("Where does the picture break?", 44).to_edge(UP, buff=1.2)
        self.go(s, 0, Write(hd))
        a1 = T("A student usually knows when they guess.", 32, GREEN).shift(UP * 0.9)
        a2 = T("A model often does not.", 32, RED).next_to(a1, DOWN, buff=0.3)
        self.go(s, 1, FadeIn(a1), rt=0.6)
        self.play(FadeIn(a2), run_time=0.6)
        rd = T("Hallucinations: reduced, never removed", 32, GOLD).next_to(a2, DOWN, buff=0.55)
        self.go(s, 2, FadeIn(rd, shift=UP * 0.15))
        ch = VGroup(T("sources", 32, VIOLET), T("a way out", 32, VIOLET), T("checks in code", 32, VIOLET)).arrange(RIGHT, buff=1.0).to_edge(DOWN, buff=0.7)
        self.go(s, 3, LaggedStart(*[FadeIn(m, shift=UP * 0.15) for m in ch], lag_ratio=0.4), rt=1.2)
        self.close(s)

        # 8 · The moral
        s = "moral"; self.title(8, "The moral")
        q = T("Why does the bot not just say so?", 44).to_edge(UP, buff=1.2)
        self.go(s, 0, Write(q))
        m1 = T("Training rewards the guess, and the prompt gave no way out.", 34, GOLD).shift(UP * 0.6)
        self.go(s, 1, FadeIn(m1, shift=UP * 0.2))
        m2 = T("Give it sources and a way out. Check its answers in code.", 38, GREEN).next_to(m1, DOWN, buff=0.6)
        self.go(s, 2, Write(m2), rt=1.2)
        nx = T("Next: sources, and a safe way out", 30, DIM).to_edge(DOWN, buff=0.5)
        self.go(s, 3, FadeIn(nx))
        self.close(s)
        self.until(TL["duration"])
