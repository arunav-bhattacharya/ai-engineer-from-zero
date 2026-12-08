"""3Blue1Brown-style twin of "Tools for a new kind of client" (w08d2-shape), Manim CE with LaTeX.
Each scene waits for its narration lines by their start times in the timeline, and is padded to its exact length.
render: TIMELINE=.../w08d2-shape.timeline.json manim -r 2560,1440 --fps 30 w08d2-shape.manim.py ToolShape"""
import json, os
from manim import *

TL = json.load(open(os.environ["TIMELINE"]))
SC = {s["id"]: s for s in TL["scenes"]}
BG, INK, DIM = "#0f1013", "#ece6da", "#6b6f7a"
BLUE, GREEN, RED, GOLD, VIOLET = "#58c4dd", "#83c167", "#fc6255", "#f0c674", "#b294f0"
config.background_color = BG

# Scripts write plain text with a little markup; tex() turns it into LaTeX, so "$84.20" stays a price, not math.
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


class ToolShape(Scene):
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
        q = T(r"Why does a smart model pick the wrong tool?", 42).to_edge(UP, buff=1.1)
        self.go(s, 0, Write(q), rt=1.2)
        mate, page = node("New teammate", BLUE, w=3.0), node("Page of API docs", GOLD, w=3.4)
        VGroup(mate, page).arrange(RIGHT, buff=2.0).shift(UP * 0.4)
        a = arrow(page, mate)
        self.go(s, 1, FadeIn(mate), FadeIn(page), GrowArrow(a))
        self.travel(a, GOLD)
        traits = VGroup(T("does what the page says", 34, GREEN), T("guesses when it is vague", 34, GOLD), T("never asks", 34, RED)).arrange(DOWN, buff=0.35).shift(DOWN * 1.6)
        self.go(s, 2, FadeIn(traits[0], shift=UP * 0.15), rt=0.6)
        self.play(FadeIn(traits[1], shift=UP * 0.15), run_time=0.6)
        self.play(FadeIn(traits[2], shift=UP * 0.15), run_time=0.6)
        m2, p2 = node("The model", BLUE, w=3.0).move_to(mate), node("Your tool", VIOLET, w=3.4).move_to(page)
        self.go(s, 3, ReplacementTransform(mate, m2), ReplacementTransform(page, p2), rt=1.0)
        self.close(s)

        # 2 · One tool per endpoint
        s = "endpoints"; self.title(2, "One tool per endpoint")
        q = T("“What do I owe on my power bill?”", 36).to_edge(UP, buff=1.1)
        self.go(s, 0, Write(q))
        model = node("Model", BLUE).shift(LEFT * 4 + UP * 0.6)
        t1, t2 = node("<tt>list_bills</tt>", VIOLET, w=2.6), node("<tt>get_bill</tt>", VIOLET, w=2.6)
        VGroup(t1, t2).arrange(DOWN, buff=0.5).shift(RIGHT * 0.2 + UP * 0.6)
        a1, a2 = arrow(model, t1), arrow(model, t2)
        self.go(s, 1, FadeIn(model), FadeIn(t1), FadeIn(t2), GrowArrow(a1), GrowArrow(a2))
        calls = VGroup(*[T(f"<tt>{c}</tt>", 28, VIOLET) for c in ["list_bills()", "get_bill(BILL-1001)", "get_bill(BILL-1002)", "get_bill(BILL-1003)"]]).arrange(DOWN, aligned_edge=LEFT, buff=0.2).shift(RIGHT * 4.6 + UP * 0.6)
        self.go(s, 2, FadeIn(calls[0]), rt=0.5)
        self.travel(a1, VIOLET, 0.7)
        for k in range(1, 4):
            self.play(FadeIn(calls[k], shift=DOWN * 0.1), run_time=0.35)
            self.travel(a2, VIOLET, 0.5)
        bar = Rectangle(width=0.6, height=0.45, stroke_color=RED, fill_color=RED, fill_opacity=0.3).to_edge(DOWN, buff=1.3).to_edge(LEFT, buff=1.2)
        lab = T("the prompt", 28, DIM).next_to(bar, UP, buff=0.15, aligned_edge=LEFT)
        self.go(s, 3, FadeIn(bar), FadeIn(lab), rt=0.4)
        rows = T("every row, long IDs, internal columns", 28, RED).next_to(bar, DOWN, buff=0.2, aligned_edge=LEFT)
        self.play(bar.animate.stretch_to_fit_width(11.5, about_edge=LEFT), FadeIn(rows), run_time=2.0)
        wish = T("What we want: one call that does the whole job.", 36, GREEN).next_to(q, DOWN, buff=0.25)
        self.go(s, 4, Write(wish), rt=1.0)
        self.close(s)

        # 3 · Tools in the shape of the task
        s = "shape"; self.title(3, "Tools in the shape of the task")
        hd = T(r"Build tools in the shape of the task.", 42).to_edge(UP, buff=1.1)
        self.go(s, 0, Write(hd))
        model = node("Model", BLUE).shift(LEFT * 4 + UP * 0.4)
        tool = node("<tt>billpay_find_bills(payee, status)</tt>", GREEN, w=6.4).shift(RIGHT * 2.2 + UP * 0.4)
        a = arrow(model, tool)
        self.go(s, 1, FadeIn(model), FadeIn(tool), GrowArrow(a))
        call = T("<tt>find_bills(power, UNPAID)</tt>", 30, VIOLET).next_to(tool, UP, buff=0.35)
        res = T("BILL-1001, City Power, $84.20", 32, GREEN).next_to(tool, DOWN, buff=0.4)
        self.go(s, 2, FadeIn(call))
        self.travel(a, VIOLET, 0.8)
        self.play(FadeIn(res, shift=DOWN * 0.1), run_time=0.6)
        c1 = T("Anthropic: more tools do not always give better results.", 32, GOLD).to_edge(DOWN, buff=1.4)
        self.go(s, 3, FadeIn(c1, shift=UP * 0.15))
        c2 = T("OpenAI: combine functions that always run in sequence.", 32, GOLD).next_to(c1, DOWN, buff=0.3)
        self.go(s, 4, FadeIn(c2, shift=UP * 0.15))
        self.close(s)

        # 4 · The intern test
        s = "intern"; self.title(4, "The intern test")
        hd = T(r"The intern test", 44).to_edge(UP, buff=1.1)
        self.go(s, 0, Write(hd))
        code = VGroup(T("<tt>{\"name\": \"bills\",</tt>", 30, VIOLET), T("<tt> \"description\": \"Gets bills.\",</tt>", 30, VIOLET),
                      T("<tt> \"user\": string, \"q\": string}</tt>", 30, VIOLET)).arrange(DOWN, aligned_edge=LEFT, buff=0.15)
        box = SurroundingRectangle(code, color=DIM, buff=0.3, corner_radius=0.15)
        card = VGroup(box, code).shift(LEFT * 2.6 + UP * 0.3)
        self.go(s, 1, FadeIn(card), rt=0.8)
        ask = T(r"Can a new hire use it from this alone?", 36).next_to(card, DOWN, buff=0.6).shift(RIGHT * 2.6)
        self.go(s, 2, Write(ask), rt=1.0)
        qs = VGroup(*[T(t, 34, RED) for t in ["Which user?", "Which bills?", "When to use it?", "What comes back?"]]).arrange(DOWN, aligned_edge=LEFT, buff=0.28).next_to(card, RIGHT, buff=1.2)
        self.go(s, 3, FadeIn(qs[0]), rt=0.4)
        for k in range(1, 4):
            self.play(FadeIn(qs[k], shift=DOWN * 0.1), run_time=0.45)
        ans = T(r"The answer goes into the tool.", 38, GREEN).move_to(ask)
        self.go(s, 4, ReplacementTransform(ask, ans))
        self.close(s)

        # 5 · The description
        s = "describe"; self.title(5, "The description")
        hd = T(r"The description: where you fix most tool problems", 40).to_edge(UP, buff=1.1)
        self.go(s, 0, Write(hd), rt=1.2)
        quote = T("“by far the most important factor in tool performance”", 34, GOLD).next_to(hd, DOWN, buff=0.35)
        self.go(s, 1, FadeIn(quote))
        items = ["what it does", "when to use it", "when not to use it, and what instead", "each parameter, with an example", "limits: at most 10 bills"]
        lst = VGroup(*[VGroup(Tex(r"$\checkmark$", font_size=34, color=GREEN), T(t, 34)).arrange(RIGHT, buff=0.3) for t in items]).arrange(DOWN, aligned_edge=LEFT, buff=0.25).shift(DOWN * 0.6 + LEFT * 2.5)
        self.go(s, 2, FadeIn(lst[0], shift=RIGHT * 0.15), rt=0.5)
        self.wait(0.9); self.play(FadeIn(lst[1], shift=RIGHT * 0.15), run_time=0.5)
        self.wait(0.7); self.play(FadeIn(lst[2], shift=RIGHT * 0.15), run_time=0.5)
        self.go(s, 3, FadeIn(lst[3], shift=RIGHT * 0.15), rt=0.5)
        self.wait(1.2); self.play(FadeIn(lst[4], shift=RIGHT * 0.15), run_time=0.5)
        bug = T("search query + “2025”", 34, RED).next_to(lst, RIGHT, buff=1.0)
        self.go(s, 4, FadeIn(bug))
        self.wait(2.2)
        fix = T("fixed by one sentence", 34, GREEN).move_to(bug)
        self.play(ReplacementTransform(bug, fix), run_time=0.7)
        self.close(s)

        # 6 · Names, and one trap
        s = "names"; self.title(6, "Names, and one trap")
        a1, a2 = node("<tt>send_message</tt>", RED, w=3.6), node("<tt>send_message</tt>", RED, w=3.6)
        VGroup(a1, a2).arrange(RIGHT, buff=1.2).shift(UP * 1.6)
        l1, l2 = T("Slack", 28, DIM).next_to(a1, UP, buff=0.2), T("Bill pay", 28, DIM).next_to(a2, UP, buff=0.2)
        self.go(s, 0, FadeIn(a1), FadeIn(a2), FadeIn(l1), FadeIn(l2))
        b1, b2 = node("<tt>slack_send_message</tt>", GREEN, w=4.4).move_to(a1), node("<tt>billpay_send_message</tt>", GREEN, w=4.4).move_to(a2)
        VGroup(b1, b2).arrange(RIGHT, buff=0.6).move_to(VGroup(a1, a2))
        self.go(s, 1, ReplacementTransform(a1, b1), ReplacementTransform(a2, b2), l1.animate.next_to(b1, UP, buff=0.2), l2.animate.next_to(b2, UP, buff=0.2), rt=1.0)
        p = T("<tt>user_id</tt>, never <tt>user</tt>", 36, VIOLET).shift(UP * 0.1)
        self.go(s, 2, FadeIn(p, shift=UP * 0.15))
        r1 = T("<tt>reasoning: string</tt>", 34, RED).shift(DOWN * 1.3)
        self.go(s, 3, FadeIn(r1))
        why = T("can cause a refusal", 30, RED).next_to(r1, RIGHT, buff=0.5)
        r2 = T("<tt>explanation: string</tt>", 34, GREEN).next_to(r1, DOWN, buff=0.4)
        self.go(s, 4, FadeIn(why))
        self.wait(1.0)
        self.play(FadeIn(r2, shift=DOWN * 0.1), r1.animate.set_opacity(0.4), run_time=0.6)
        self.close(s)

        # 7 · The moral
        s = "moral"; self.title(7, "The moral")
        q = T(r"Why does the model pick the wrong tool?", 42).to_edge(UP, buff=1.2)
        self.go(s, 0, Write(q))
        m1 = T(r"Because the page was vague, and it guessed.", 38, GOLD).next_to(q, DOWN, buff=0.5)
        self.go(s, 1, FadeIn(m1, shift=UP * 0.2))
        m = VGroup(T(r"Tools in the shape of the task.", 36, GREEN), T(r"Clear names.", 36, GREEN), T(r"A description for a new hire who never asks.", 36, GREEN)).arrange(DOWN, buff=0.35).shift(DOWN * 0.8)
        self.go(s, 2, FadeIn(m[0], shift=UP * 0.15), rt=0.6)
        self.wait(1.4); self.play(FadeIn(m[1], shift=UP * 0.15), run_time=0.5)
        self.wait(0.6); self.play(FadeIn(m[2], shift=UP * 0.15), run_time=0.6)
        nx = T(r"Next: make wrong calls hard to write", 30, DIM).to_edge(DOWN, buff=0.5)
        self.go(s, 3, FadeIn(nx))
        self.close(s)
        self.until(TL["duration"])
