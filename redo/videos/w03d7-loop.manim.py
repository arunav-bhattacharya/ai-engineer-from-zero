"""3Blue1Brown-style twin of "One turn of the chat loop" (w03d7-loop), Manim CE with LaTeX.
Each scene waits for its narration lines by their start times in the timeline, and is padded to its exact length.
render: TIMELINE=.../w03d7-loop.timeline.json manim -r 2560,1440 --fps 30 w03d7-loop.manim.py ChatLoop"""
import json, os
from manim import *

TL = json.load(open(os.environ["TIMELINE"]))
SC = {s["id"]: s for s in TL["scenes"]}
BG, INK, DIM = "#0f1013", "#ece6da", "#6b6f7a"
BLUE, GREEN, RED, GOLD, VIOLET = "#58c4dd", "#83c167", "#fc6255", "#f0c674", "#b294f0"
config.background_color = BG

# Scripts write plain text with a little markup; tex() turns it into LaTeX, so "$5" stays a price, not math.
TEX_ESC = {"\\": r"\textbackslash{}", "&": r"\&", "%": r"\%", "$": r"\$", "#": r"\#", "_": r"\_",
           "{": r"\{", "}": r"\}", "~": r"\textasciitilde{}", "^": r"\textasciicircum{}"}
TEX_SUB = [("<b>", r"\textbf{"), ("</b>", "}"), ("<i>", r"\emph{"), ("</i>", "}"), ("<tt>", r"\texttt{"), ("</tt>", "}"),
           ("“", "``"), ("”", "''"), ("’", "'"), ("→", r"$\rightarrow$"), ("←", r"$\leftarrow$"), ("⇒", r"$\Rightarrow$"), ("×", r"$\times$"), ("÷", r"$\div$"), ("    ", r"\quad ")]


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


class ChatLoop(Scene):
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

    def bubble(self, text, color, size=30):
        t = T(text, size, color)
        box = RoundedRectangle(corner_radius=0.2, width=t.width + 0.5, height=t.height + 0.4, stroke_color=color, stroke_width=2.5, fill_color=color, fill_opacity=0.1)
        return VGroup(box, t)


    def page(self, color, w=1.1, h=1.4, n=4):  # a sheet of paper with text lines
        box = RoundedRectangle(corner_radius=0.08, width=w, height=h, stroke_color=color, stroke_width=3, fill_color=color, fill_opacity=0.1)
        lines = VGroup(*[Line(LEFT * w * 0.3, RIGHT * w * 0.3, stroke_width=2, color=color) for _ in range(n)]).arrange(DOWN, buff=h / (n + 2))
        return VGroup(box, lines.move_to(box))

    def chip(self, text, color=INK, size=28):  # an opaque box, so a line behind it does not show through
        t = T(text, size, color)
        box = RoundedRectangle(corner_radius=0.18, width=t.width + 0.5, height=t.height + 0.4, stroke_color=color, stroke_width=2.5, fill_color=BG, fill_opacity=1)
        return VGroup(box, t)

    def construct(self):
        # 1 · The question
        s = "ask"; self.title(1, "The question")
        you, code, model = node("You", GOLD), node("Your loop", GREEN), node("Claude", BLUE)
        row = VGroup(you, code, model).arrange(RIGHT, buff=1.4).shift(UP * 0.6)
        a1, a2 = arrow(you, code, GOLD), arrow(code, model)
        q = self.bubble("Does autopay pay the full balance?", GOLD, 28).next_to(row, DOWN, buff=0.8).align_to(you, LEFT)
        r = self.bubble("Autopay pays the full statement balance on the due date.", BLUE, 28).next_to(q, DOWN, buff=0.35).align_to(model, RIGHT)
        self.go(s, 0, FadeIn(row), GrowArrow(a1), GrowArrow(a2), FadeIn(q))
        self.travel(a2, GOLD)
        self.play(FadeIn(r, shift=LEFT * 0.2), run_time=0.7)
        hd = T("How many steps does one turn take?", 42).to_edge(UP, buff=1.2)
        self.go(s, 1, Write(hd))
        self.close(s)

        # 2 · A telephone switchboard
        s = "board"; self.title(2, "A telephone switchboard")
        hd = T("Think of an old telephone switchboard.", 42).to_edge(UP, buff=1.2)
        caller, op, ex = person(GOLD), person(GREEN), node("Exchange", BLUE, w=2.2)
        row = VGroup(caller, op, ex).arrange(RIGHT, buff=2.2).shift(UP * 0.7)
        labs = VGroup(T("Caller", 28, GOLD).next_to(caller, DOWN, buff=0.25), T("Operator", 28, GREEN).next_to(op, DOWN, buff=0.25))
        c1, c2 = arrow(caller, op, GOLD, buff=0.25), arrow(op, ex, GREEN, buff=0.25)
        self.go(s, 0, Write(hd), FadeIn(row), FadeIn(labs))
        maps = VGroup(T("operator = your loop", 30, GREEN), T("exchange = the provider", 30, BLUE), T("ticket = the cost line", 30, GOLD)).arrange(DOWN, aligned_edge=LEFT, buff=0.3).move_to([3.2, -1.7, 0])
        self.go(s, 1, GrowArrow(c1), GrowArrow(c2))
        self.travel(c1, GOLD, rt=0.7)
        self.travel(c2, GREEN, rt=0.7)
        self.play(FadeIn(maps[0]), FadeIn(maps[1]), run_time=0.6)
        ticket = self.chip("ticket: $0.00005", GOLD, 28).move_to([-3.6, -1.4, 0])
        self.go(s, 2, FadeIn(ticket, shift=UP * 0.2), FadeIn(maps[2]))
        log = self.page(VIOLET, w=0.8, h=1.0).move_to([-0.6, -1.7, 0])
        logl = T("call log", 28, VIOLET).next_to(log, DOWN, buff=0.2)
        k = T("A real operator remembers. Your loop hands over the whole log, every time.", 30, VIOLET).to_edge(DOWN, buff=0.45)
        self.go(s, 3, FadeIn(log), FadeIn(logl))
        self.play(Write(k), run_time=1.0)
        self.close(s)

        # 3 · One turn, six steps
        s = "steps"; self.title(3, "One turn, six steps")
        A, B, CY = 3.7, 2.25, -0.35
        ept = lambda th: np.array([A * np.cos(th), B * np.sin(th) + CY, 0])
        ell = Ellipse(width=2 * A, height=2 * B, color=DIM, stroke_width=2).move_to([0, CY, 0])
        heads = VGroup()
        for i in range(6):
            th = PI / 2 - i * TAU / 6 - TAU / 12
            d = np.array([A * np.sin(th), -B * np.cos(th), 0])
            heads.add(Triangle(color=DIM, fill_opacity=1, stroke_width=0).scale(0.1).rotate(np.arctan2(d[1], d[0]) - PI / 2).move_to(ept(th)))
        labels = ["read a line", "append the question", "stream the reply", "append the whole reply", "trim the oldest pair", "count, and print"]
        chips = [self.chip(f"{i + 1}.  {t}", INK, 28).move_to(ept(PI / 2 - i * TAU / 6)) for i, t in enumerate(labels)]
        mid = T("one turn", 34, DIM).move_to([0, CY, 0])
        self.go(s, 0, Create(ell), FadeIn(heads), FadeIn(mid), FadeIn(chips[0]))
        self.play(chips[0][0].animate.set_stroke(GREEN, width=4), chips[0][1].animate.set_color(GREEN), run_time=0.4)
        for i in range(1, 6):
            prev = chips[i - 1]
            self.go(s, i, FadeIn(chips[i]), prev[0].animate.set_stroke(INK, width=2.5), prev[1].animate.set_color(INK), rt=0.5)
            self.play(chips[i][0].animate.set_stroke(GREEN, width=4), chips[i][1].animate.set_color(GREEN), run_time=0.4)
        self.close(s)

        # 4 · A stream breaks
        s = "break"; self.title(4, "A stream breaks")
        hd = T("Retry at once?", 42).to_edge(UP, buff=1.2)
        line = T("bot:  Autopay pays the", 34, BLUE).move_to(UP * 1.3 + LEFT * 1.0)
        brk = T("stream broke", 30, RED).next_to(line, RIGHT, buff=0.5)
        self.go(s, 0, Write(line), rt=1.0)
        self.play(FadeIn(brk, scale=1.2), Write(hd), run_time=0.8)
        bad = VGroup(T("A retry now:", 32, RED), T("bot:  Autopay pays the", 28, DIM), T("bot:  Autopay covers the full ...", 28, DIM)).arrange(DOWN, aligned_edge=LEFT, buff=0.25).move_to([-3.3, -0.7, 0])
        self.go(s, 1, FadeIn(bad, shift=DOWN * 0.2))
        good = VGroup(T("Drop the turn.", 32, GREEN), T("History: 21, then 20", 28, GREEN), T("Ask the user again.", 28, GREEN)).arrange(DOWN, aligned_edge=LEFT, buff=0.25).move_to([3.3, -0.7, 0])
        self.go(s, 2, FadeIn(good, shift=DOWN * 0.2))
        k = T("No text yet? Then a retry is safe: retry once.", 32, GOLD).to_edge(DOWN, buff=0.7)
        self.go(s, 3, Write(k), rt=1.0)
        self.close(s)

        # 5 · Why trim in pairs
        s = "pairs"; self.title(5, "Why trim in pairs")
        hd = T("And why trim in pairs?", 42).to_edge(UP, buff=1.2)
        self.go(s, 0, Write(hd))
        roles = [("user", GOLD), ("assistant", GREEN)] * 3
        col = VGroup(*[self.chip(r, c, 28) for r, c in roles])
        for b in col:
            b[0].stretch_to_fit_width(2.6)
        col.arrange(DOWN, buff=0.18).move_to([-2.6, -0.5, 0])
        rule = T("start with user, then alternate", 30, VIOLET).move_to([2.4, 0.6, 0])
        self.go(s, 1, LaggedStart(*[FadeIn(b, shift=DOWN * 0.1) for b in col], lag_ratio=0.15), FadeIn(rule), rt=1.4)
        gone = T("an answer to a question that is gone", 30, RED).move_to([2.4, -0.2, 0])
        self.go(s, 2, FadeOut(col[0], shift=LEFT * 0.4), rt=0.6)
        self.play(col[1][0].animate.set_stroke(RED, width=4), col[1][1].animate.set_color(RED), FadeIn(gone), run_time=0.6)
        self.close(s)

        # 6 · Trimming forgets
        s = "limits"; self.title(6, "Trimming forgets")
        hd = T("Trimming caps the cost. It also forgets.", 42).to_edge(UP, buff=1.2)
        sq = VGroup(*[Square(0.55, color=DIM, stroke_width=2) for _ in range(15)]).arrange(RIGHT, buff=0.15).shift(UP * 0.5)
        nums = VGroup(*[T(str(i + 1), 22, DIM).move_to(sq[i]) for i in range(15)])
        tl = T("turns", 26, DIM).next_to(sq, LEFT, buff=0.3)
        self.go(s, 0, Write(hd), FadeIn(sq), FadeIn(nums), FadeIn(tl))
        due = T("turn 1: due on the 20th", 28, GOLD).next_to(sq[0], DOWN, buff=0.35).align_to(sq[0], LEFT)
        self.go(s, 1, sq[0].animate.set_stroke(GOLD, width=3), FadeIn(due))
        win = SurroundingRectangle(VGroup(*sq[5:]), color=GREEN, buff=0.12)
        wl = T("sent: the last 20 messages", 28, GREEN).next_to(win, UP, buff=0.25)
        self.play(Create(win), FadeIn(wl), VGroup(sq[0], nums[0], due).animate.set_opacity(0.3), run_time=1.0)
        ask = VGroup(T("turn 15: when is my bill due?", 28, INK), T("bot: I do not know your due date.", 28, RED)).arrange(DOWN, aligned_edge=RIGHT, buff=0.25).next_to(sq[14], DOWN, buff=0.35).align_to(sq[14], RIGHT)
        self.play(FadeIn(ask[0]), run_time=0.5)
        self.play(FadeIn(ask[1]), run_time=0.5)
        k = T("Real apps summarize the old turns, or pin the key facts.", 32, GREEN).to_edge(DOWN, buff=0.7)
        self.go(s, 2, FadeIn(k, shift=UP * 0.2))
        self.close(s)

        # 7 · The moral
        s = "moral"; self.title(7, "The moral")
        m = T("read, append, stream, append, trim, count", 42).shift(UP * 0.6)
        self.go(s, 0, Write(m), rt=1.2)
        k1 = T("Every turn, the same way.", 36, GOLD).next_to(m, DOWN, buff=0.7)
        k2 = T("A boring loop is a loop that you can debug.", 36, GREEN).next_to(k1, DOWN, buff=0.4)
        self.go(s, 1, FadeIn(k1, shift=UP * 0.2))
        self.play(FadeIn(k2, shift=UP * 0.2), run_time=0.6)
        self.close(s)
