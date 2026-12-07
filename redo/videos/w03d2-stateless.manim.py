"""3Blue1Brown-style twin of "The model remembers nothing between calls" (w03d2-stateless), Manim CE with LaTeX.
Each scene waits for its narration lines by their start times in the timeline, and is padded to its exact length.
render: TIMELINE=.../w03d2-stateless.timeline.json manim -r 2560,1440 --fps 30 w03d2-stateless.manim.py Stateless"""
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


def person(color, r=0.3):
    return VGroup(Circle(r, color=color, fill_opacity=0.3), RoundedRectangle(corner_radius=0.2, width=r * 2.8, height=r * 2.6, color=color, fill_opacity=0.15)).arrange(DOWN, buff=0.08)


class Stateless(Scene):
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

    def construct(self):
        # 1 · The question
        s = "ask"; self.title(1, "The question")
        sam, model = person(GOLD), node("The model", BLUE, w=2.8)
        VGroup(sam, model).arrange(RIGHT, buff=5.5).shift(DOWN * 0.6)
        lbl = T("Sam", 26).next_to(sam, DOWN)
        a = arrow(sam, model, GOLD)
        b1 = self.bubble("“My name is Sam.”", GOLD).next_to(sam, UP, buff=0.5).shift(RIGHT * 1.0)
        self.go(s, 0, FadeIn(sam), FadeIn(lbl), FadeIn(model), GrowArrow(a), FadeIn(b1))
        self.travel(a)
        b2 = self.bubble("“What is my name?”", GOLD).move_to(b1)
        b3 = self.bubble("“Sorry, I do not know.”", RED).next_to(model, UP, buff=0.5)
        self.go(s, 1, Transform(b1, b2))
        self.travel(a)
        self.play(FadeIn(b3, shift=UP * 0.2), run_time=0.6)
        q = T("Where does the memory of a chat live?", 42).to_edge(UP, buff=1.2)
        self.go(s, 2, Write(q))
        self.close(s)

        # 2 · Two turns
        s = "forget"; self.title(2, "Two turns")
        sam, code, model = person(GOLD), node("Your code", GREEN, w=2.6), node("The model", BLUE, w=2.8)
        VGroup(sam, code, model).arrange(RIGHT, buff=2.2).shift(DOWN * 0.4)
        a1, a2 = arrow(sam, code, GOLD), arrow(code, model)
        t1 = T("Turn 1:  1 message", 34, VIOLET).to_edge(UP, buff=1.2)
        b1 = self.bubble("“My name is Sam. My bill is due on the 20th.”", GOLD, 28).next_to(VGroup(sam, code), UP, buff=0.7)
        self.go(s, 0, FadeIn(sam), FadeIn(code), FadeIn(model), GrowArrow(a1), GrowArrow(a2), Write(t1), FadeIn(b1))
        self.travel(a2)
        r1 = self.bubble("“Thanks, Sam. Noted: the 20th.”", BLUE, 28).next_to(model, UP, buff=0.7).shift(LEFT * 0.6)
        over = T("the call is over · nothing stays", 30, DIM).next_to(model, DOWN, buff=0.5)
        self.go(s, 1, FadeIn(r1, shift=UP * 0.2))
        self.play(FadeIn(over), run_time=0.6)
        t2 = T("Turn 2:  1 message", 34, VIOLET).to_edge(UP, buff=1.2)
        b2 = self.bubble("“What is my name?”", GOLD, 28).move_to(b1)
        self.go(s, 2, Transform(t1, t2), Transform(b1, b2), FadeOut(r1))
        self.travel(a2)
        r2 = self.bubble("“Sorry, I do not know your name.”", RED, 28).next_to(model, UP, buff=0.7).shift(LEFT * 0.6)
        self.go(s, 3, FadeIn(r2, shift=UP * 0.2), Indicate(model, color=RED))
        well = T("Well. Not the memory we expected.", 32, INK).to_edge(DOWN, buff=0.5)
        self.go(s, 4, FadeOut(over), Write(well))
        self.close(s)

        # 3 · Stateless
        s = "stateless"; self.title(3, "Stateless")
        hd = T("Each API call is <b>stateless</b>.", 44).to_edge(UP, buff=1.2)
        self.go(s, 0, Write(hd))
        code, model = node("Your code", GREEN, w=2.6), node("The model", BLUE, w=2.8)
        VGroup(code, model).arrange(RIGHT, buff=4.2).shift(UP * 0.2)
        a1 = arrow(code, model)
        sees = T("it sees only this one request", 30, VIOLET).next_to(a1, UP, buff=0.3)
        self.go(s, 1, FadeIn(code), FadeIn(model), GrowArrow(a1), FadeIn(sees))
        self.travel(a1)
        forget = T("then it forgets", 30, RED).next_to(a1, DOWN, buff=0.3)
        self.play(FadeIn(forget), run_time=0.6)
        f = Tex(r"text in $\rightarrow$ fixed function $\rightarrow$ text out", font_size=34, color=GREEN).to_edge(DOWN, buff=1.0)
        same = T("nothing inside it changes", 30, DIM).next_to(f, DOWN, buff=0.25)
        self.go(s, 2, Write(f), FadeIn(same))
        self.close(s)

        # 4 · Send it all again
        s = "resend"; self.title(4, "Send it all again")
        hd = T("A chat that seems to remember is <b>your code</b>.", 40).to_edge(UP, buff=1.2)
        self.go(s, 0, Write(hd))
        code, model = node("Your code", GREEN, w=2.6), node("The model", BLUE, w=2.8)
        VGroup(code, model).arrange(RIGHT, buff=4.6).shift(UP * 0.6)
        a1 = arrow(code, model)
        rows = ["user: My name is Sam...", "assistant: Thanks, Sam...", "user: What is my name?"]
        cols = [GOLD, BLUE, GOLD]
        lst = VGroup(*[T(f"<tt>{r}</tt>", 24, c) for r, c in zip(rows, cols)]).arrange(DOWN, aligned_edge=LEFT, buff=0.15)
        frame = SurroundingRectangle(lst, color=GREEN, buff=0.2, corner_radius=0.12)
        hist = VGroup(frame, lst).next_to(code, DOWN, buff=0.6)
        tag = T("the history list", 26, GREEN).next_to(hist, DOWN, buff=0.2)
        self.go(s, 1, FadeIn(code), FadeIn(model), GrowArrow(a1), Create(frame), FadeIn(lst[0]), FadeIn(lst[1]), FadeIn(tag))
        self.go(s, 2, FadeIn(lst[2]))
        pack = hist.copy()
        self.play(pack.animate.scale(0.45).move_to(a1.get_start()), run_time=0.5)
        self.play(pack.animate.move_to(a1.get_end()), run_time=1.0)
        self.play(FadeOut(pack), run_time=0.3)
        r = self.bubble("“You are Sam, and your bill is due on the 20th.”", GREEN, 28).next_to(model, DOWN, buff=0.6).shift(LEFT * 0.4)
        self.go(s, 3, FadeIn(r, shift=UP * 0.2), Indicate(model, color=GREEN))
        self.close(s)

        # 5 · A contractor with no memory
        s = "folder"; self.title(5, "A contractor with no memory")
        pro, folder = person(BLUE), node("Folder", GOLD, w=2.2)
        VGroup(folder, pro).arrange(RIGHT, buff=2.2).to_edge(LEFT, buff=1.0).shift(DOWN * 0.2)
        a1 = arrow(folder, pro, GOLD)
        lbl = T("contractor", 26).next_to(pro, DOWN)
        self.go(s, 0, FadeIn(folder), FadeIn(pro), FadeIn(lbl), GrowArrow(a1))
        self.travel(a1, GOLD)
        maps = [("folder", "your list of messages"), ("contract on the front", "the system prompt"), ("visit notes", "the messages, in order")]
        mt = VGroup(*[Tex(tex(k) + r"\enspace$\rightarrow$\enspace " + tex(v), font_size=30, color=VIOLET) for k, v in maps]).arrange(DOWN, aligned_edge=LEFT, buff=0.35).to_edge(RIGHT, buff=0.8).shift(UP * 0.2)
        self.go(s, 1, FadeIn(mt[0], shift=RIGHT * 0.2))
        self.go(s, 2, FadeIn(mt[1], shift=RIGHT * 0.2))
        self.go(s, 3, FadeIn(mt[2], shift=RIGHT * 0.2))
        gone = T("a note left out: that visit never happened", 32, RED).to_edge(DOWN, buff=0.7)
        self.go(s, 4, Write(gone), Indicate(folder, color=RED))
        self.close(s)

        # 6 · Count the messages
        s = "count"; self.title(6, "Count the messages")
        q = T("Turn 10: how many messages in one call?", 42).to_edge(UP, buff=1.2)
        self.go(s, 0, Write(q))
        turns = VGroup(*[T(f"turn {k}", 24, DIM) for k in (1, 2, 3, 10)]).arrange(DOWN, aligned_edge=LEFT, buff=0.42).shift(LEFT * 4.6 + DOWN * 0.4)
        vals = (1, 3, 5, 19)
        bars = VGroup(*[Rectangle(width=0.32 * v, height=0.32, stroke_width=0, fill_color=GOLD if v < 19 else RED, fill_opacity=0.85) for v in vals])
        for b, t in zip(bars, turns):
            b.next_to(t, RIGHT, buff=0.4).align_to(turns, LEFT).shift(RIGHT * 1.3)
            b.set_y(t.get_y())
        nums = VGroup(*[T(str(v), 24, INK).next_to(b, RIGHT, buff=0.2) for v, b in zip(vals, bars)])
        self.go(s, 1, FadeIn(turns), *[GrowFromEdge(b, LEFT) for b in bars], FadeIn(nums), rt=1.2)
        eq = T("19 = 18 earlier messages + the new one", 32, VIOLET).next_to(VGroup(turns, bars), DOWN, buff=0.6)
        self.play(Write(eq), run_time=0.8)
        paid = T("and you pay for all of them, again", 32, RED).next_to(eq, DOWN, buff=0.3)
        self.go(s, 2, FadeIn(paid))
        cost = T("slower · more expensive · then past the context window", 30, GOLD).next_to(paid, DOWN, buff=0.3)
        self.go(s, 3, FadeIn(cost))
        self.close(s)

        # 7 · Who holds the list
        s = "control"; self.title(7, "Who holds the list")
        hd = T("Your code holds the list: you are in control.", 40, GREEN).to_edge(UP, buff=1.2)
        self.go(s, 0, Write(hd))
        ops = VGroup(*[T(w, 32, GREEN) for w in ("edit a turn", "drop a turn", "summarize a few")]).arrange(RIGHT, buff=0.9).shift(UP * 0.5)
        self.go(s, 1, LaggedStart(*[FadeIn(o, shift=UP * 0.15) for o in ops], lag_ratio=0.3), rt=1.2)
        oa = T("OpenAI can keep the history on its side: less code.", 32, VIOLET).shift(DOWN * 0.7)
        self.go(s, 2, FadeIn(oa))
        money = T("No money saved: every earlier input token is still billed.", 32, RED).next_to(oa, DOWN, buff=0.35)
        self.go(s, 3, FadeIn(money))
        days = T("Stored responses: 30 days by default.", 30, GOLD).next_to(money, DOWN, buff=0.35)
        self.go(s, 4, FadeIn(days))
        self.close(s)

        # 8 · The moral
        s = "moral"; self.title(8, "The moral")
        q = T("Where does the memory of a chat live?", 42).to_edge(UP, buff=1.2)
        self.go(s, 0, Write(q))
        m1 = T("In your code. The model remembers nothing between calls.", 36, GREEN).shift(UP * 0.5)
        self.go(s, 1, FadeIn(m1, shift=UP * 0.2))
        m2 = T("You send the whole list each time, and you pay for it.", 36, GOLD).next_to(m1, DOWN, buff=0.5)
        self.go(s, 2, FadeIn(m2, shift=UP * 0.2))
        nx = T("Next: the roles on each message, and where the rules go", 30, DIM).to_edge(DOWN, buff=0.5)
        self.go(s, 3, FadeIn(nx))
        self.close(s)
        self.until(TL["duration"])
