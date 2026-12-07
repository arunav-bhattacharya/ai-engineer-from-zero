"""3Blue1Brown-style twin of "What the model sees" (w01d8-context), Manim CE with LaTeX.
Each scene waits for its narration lines by their start times in the timeline, and is padded to its exact length.
render: TIMELINE=.../w01d8-context.timeline.json manim -r 2560,1440 --fps 30 w01d8-context.manim.py Context"""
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


# The context window as one bar: each part is a block whose width is its share of the window.
WIN_W, WIN_H = 9.0, 0.8


def window_frame():
    return Rectangle(width=WIN_W, height=WIN_H, stroke_color=DIM, stroke_width=3).set_fill(BG, 0)


def block(frame, start, width, color, label="", size=24):
    r = Rectangle(width=max(width, 0.04), height=WIN_H - 0.12, stroke_width=0, fill_color=color, fill_opacity=0.55)
    r.move_to(frame.get_left() + RIGHT * (start + width / 2))
    g = VGroup(r)
    if label:
        t = T(label, size, INK).move_to(r)
        if t.width < r.width - 0.15:
            g.add(t)
    return g


def blocks(frame, parts):  # parts: [(width, color, label)], laid out from the left
    x, out = 0.0, VGroup()
    for w, c, lab in parts:
        out.add(block(frame, x, w, c, lab))
        x += w
    return out


class Context(Scene):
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

    def rows(self, items, size=32, buff=0.28):
        return VGroup(*[T(t, size, c) for t, c in items]).arrange(DOWN, aligned_edge=LEFT, buff=buff)

    def construct(self):
        # 1 · The question
        s = "ask"; self.title(1, "The question")
        q = T("“Why was I charged a late fee?”", 40, BLUE).to_edge(UP, buff=1.3)
        self.go(s, 0, Write(q))
        frame = window_frame().shift(DOWN * 0.2)
        lab = T("what the model reads", 28, DIM).next_to(frame, DOWN, buff=0.3)
        self.go(s, 1, Create(frame), FadeIn(lab))
        fill = blocks(frame, [(2.0, BLUE, "system"), (5.0, VIOLET, "policy"), (1.9, VIOLET, "chat"), (0.1, GOLD, "")])
        self.go(s, 2, LaggedStart(*[FadeIn(b) for b in fill], lag_ratio=0.35), rt=1.6)
        h = T("How much of it is the question?", 36, INK).next_to(lab, DOWN, buff=0.6)
        self.play(Write(h), run_time=0.8)
        g = T("Make a guess: half? a tenth?", 36, GOLD).to_edge(DOWN, buff=0.7)
        self.go(s, 3, Write(g))
        self.close(s)

        # 2 · A call you know
        s = "why"; self.title(2, "A call you know")
        f = T("<tt>late_fee(amount, days)</tt>", 40, INK).to_edge(UP, buff=1.3)
        self.go(s, 0, Write(f))
        sees = T("The function sees its arguments, and nothing else.", 32, GREEN).next_to(f, DOWN, buff=0.5)
        self.go(s, 1, FadeIn(sees))
        code, model = node("your code", BLUE), node("the model", GOLD)
        VGroup(code, model).arrange(RIGHT, buff=4.4).shift(DOWN * 0.6)
        a = arrow(code, model)
        carry = T("one call: only what it carries", 28, VIOLET).next_to(a, UP, buff=0.15)
        self.go(s, 2, FadeIn(code), FadeIn(model), GrowArrow(a), FadeIn(carry))
        self.travel(a)
        p = T("system prompt: “Answer customer questions.”", 30, DIM).next_to(VGroup(code, model), DOWN, buff=0.6)
        self.go(s, 3, FadeIn(p))
        bad = T("“Sorry! We will refund the fee.”", 34, RED).to_edge(DOWN, buff=1.0)
        guess = T("no such rule: the model guessed", 28, RED).next_to(bad, DOWN, buff=0.2)
        self.go(s, 4, FadeIn(bad, shift=UP * 0.2), model[0].animate.set_stroke(RED))
        self.play(FadeIn(guess), run_time=0.6)
        self.close(s)

        # 3 · Send more?
        s = "again"; self.title(3, "Send more?")
        idea = T("The obvious fix: send more.", 38, INK).to_edge(UP, buff=1.3)
        self.go(s, 0, Write(idea))
        frame = window_frame().shift(UP * 0.4)
        more = blocks(frame, [(1.2, BLUE, "system"), (5.8, VIOLET, "all 40 sections"), (1.6, VIOLET, "full chat"), (0.3, GOLD, "")])
        self.go(s, 1, Create(frame), LaggedStart(*[FadeIn(b) for b in more], lag_ratio=0.3), rt=1.4)
        cost = T("slower · costlier", 32, GOLD).next_to(frame, DOWN, buff=0.4)
        self.go(s, 2, FadeIn(cost))
        old = block(frame, 6.3, 0.5, RED)
        fees = VGroup(T("Section 40: $25", 32, GREEN), T("an old copy: $35", 32, RED)).arrange(RIGHT, buff=1.2).next_to(cost, DOWN, buff=0.5)
        self.go(s, 3, FadeIn(old), FadeIn(fees[0]))
        self.play(FadeIn(fees[1]), run_time=0.6)
        two = T("“The late fee is $25, or $35.”", 32, RED).next_to(fees, DOWN, buff=0.4)
        self.play(FadeIn(two), run_time=0.6)
        well = T("Well. More did not help.", 34, INK).to_edge(DOWN, buff=0.4)
        self.go(s, 4, Write(well))
        self.close(s)

        # 4 · A new hire
        s = "brief"; self.title(4, "A new hire")
        t = T("A smart new hire joins your team for one task.", 36, INK).to_edge(UP, buff=1.2)
        self.go(s, 0, Write(t))
        b = T("the briefing: role, task, rules with reasons, a folder of papers", 30, GOLD).next_to(t, DOWN, buff=0.5)
        self.go(s, 1, FadeIn(b))
        hd = T("Map it, part by part", 30, DIM).next_to(b, DOWN, buff=0.5)
        pairs = [("the new hire", "the model"), ("the briefing", "the system prompt"), ("the folder", "the rest of the context window")]
        L = VGroup(*[T(a, 32) for a, _ in pairs]).arrange(DOWN, aligned_edge=LEFT, buff=0.35).shift(LEFT * 3.6 + DOWN * 0.9)
        R = VGroup(*[T(c, 32, GOLD) for _, c in pairs]).arrange(DOWN, aligned_edge=LEFT, buff=0.35).shift(RIGHT * 1.6 + DOWN * 0.9)
        x0, x1 = L.get_right()[0] + 0.3, R.get_left()[0] - 0.3
        arrows = []
        for i in range(3):
            R[i].set_y(L[i].get_y())
            arrows.append(Arrow([x0, L[i].get_y(), 0], [x1, L[i].get_y(), 0], buff=0, stroke_width=4, color=VIOLET, max_tip_length_to_length_ratio=0.15))
        self.go(s, 2, FadeIn(hd), FadeIn(L[0]), GrowArrow(arrows[0]), FadeIn(R[0], shift=RIGHT * 0.2))
        self.play(FadeIn(L[1]), GrowArrow(arrows[1]), FadeIn(R[1], shift=RIGHT * 0.2), run_time=0.7)
        self.go(s, 3, FadeIn(L[2]), GrowArrow(arrows[2]), FadeIn(R[2], shift=RIGHT * 0.2))
        thick = T("a thick folder slows the hire down · an old fee sheet misleads", 28, RED).to_edge(DOWN, buff=1.1)
        self.go(s, 4, FadeIn(thick))
        brk = T("It breaks here: a colleague remembers. The model forgets after each call.", 28, RED).to_edge(DOWN, buff=0.5)
        self.go(s, 5, Write(brk))
        again = T("So: the full briefing, every call.", 34, GREEN)
        self.go(s, 6, FadeOut(thick), FadeOut(brk), FadeIn(again.to_edge(DOWN, buff=0.7)))
        self.close(s)

        # 5 · Make a guess
        s = "predict"; self.title(5, "Make a guess")
        hd = T("One call, in tokens (example sizes)", 34, INK).to_edge(UP, buff=1.3)
        self.go(s, 0, Write(hd))
        frame = window_frame().shift(UP * 0.4)
        self.add(frame)
        total = 2710
        w = lambda n: WIN_W * n / total
        sysb = block(frame, 0, w(600), BLUE, "system")
        polb = block(frame, w(600), w(1500), VIOLET, "3 policy sections")
        chb = block(frame, w(2100), w(600), VIOLET, "chat")
        qb = block(frame, w(2700), w(10), GOLD)
        nums = VGroup(T("system rules: 600", 30), T("3 policy sections: 1,500", 30), T("chat: 200 + 400", 30), T("question: about 10", 30, GOLD))
        nums.arrange(DOWN, aligned_edge=LEFT, buff=0.22).next_to(frame, DOWN, buff=0.45)
        self.go(s, 1, FadeIn(sysb), FadeIn(nums[0]))
        self.until(self.line(s, 1) + 2.6)
        self.play(FadeIn(polb), FadeIn(nums[1]), run_time=0.7)
        self.go(s, 2, FadeIn(chb), FadeIn(nums[2]))
        qq = T("And the question?", 34, GOLD).to_edge(DOWN, buff=0.5)
        self.play(FadeIn(qq), run_time=0.6)
        ring = SurroundingRectangle(qb, color=GOLD, buff=0.08)
        under = T("under 1%", 34, GOLD).next_to(ring, UP, buff=0.2)
        self.go(s, 3, FadeOut(qq), FadeIn(qb), FadeIn(nums[3]), Create(ring), FadeIn(under))
        chose = T("Your code chose the other 99%.", 38, GREEN).to_edge(DOWN, buff=0.5)
        self.go(s, 4, Write(chose))
        self.close(s)

        # 6 · Name it
        s = "name"; self.title(6, "Name it")
        hd = T("<b>context engineering</b>", 44, BLUE).to_edge(UP, buff=1.2)
        self.go(s, 0, Write(hd))
        d1 = T("the choice of what goes into each call, and in what order", 30).next_to(hd, DOWN, buff=0.35)
        self.go(s, 1, FadeIn(d1))
        frame = window_frame().scale(0.8).next_to(d1, DOWN, buff=0.5)
        ord_ = VGroup(T("stable parts first", 28, GREEN).next_to(frame, LEFT, buff=0.2).shift(DOWN * 0.6),
                      T("the question last", 28, GOLD).next_to(frame, RIGHT, buff=0.2).shift(DOWN * 0.6))
        fill = VGroup(*[Rectangle(width=w * 0.8, height=WIN_H * 0.8 - 0.1, stroke_width=0, fill_color=c, fill_opacity=0.55) for w, c in
                        [(2.0, BLUE), (4.4, VIOLET), (2.2, VIOLET), (0.4, GOLD)]]).arrange(RIGHT, buff=0).move_to(frame)
        self.go(s, 2, Create(frame), FadeIn(fill), FadeIn(ord_))
        hd2 = T("<b>structured output</b>", 44, GREEN).shift(DOWN * 1.3)
        self.go(s, 3, Write(hd2))
        d2 = T("a JSON schema: the provider allows only the tokens that fit it", 30).next_to(hd2, DOWN, buff=0.35)
        self.go(s, 4, FadeIn(d2))
        d3 = T("the schema is the contract between the model and your code", 32, VIOLET).to_edge(DOWN, buff=0.5)
        self.go(s, 5, Write(d3))
        self.close(s)

        # 7 · The limits
        s = "limits"; self.title(7, "The limits")
        hd = T("Now the limits.", 38, GOLD).to_edge(UP, buff=1.2)
        self.go(s, 0, Write(hd))
        shape = T("<tt>{\"bill_id\": \"B-9999\"}</tt>", 34, INK).shift(UP * 1.2 + LEFT * 2.6)
        ok = T("shape: pass", 30, GREEN).next_to(shape, RIGHT, buff=0.7)
        val = T("value: no such bill", 30, RED).next_to(ok, RIGHT, buff=0.6)
        self.go(s, 1, FadeIn(shape), FadeIn(ok))
        self.play(FadeIn(val), run_time=0.6)
        rule = self.rows([("your code checks every value that it acts on", GREEN), ("3 tries at most, then a person", GOLD)], 30).next_to(shape, DOWN, buff=0.6).align_to(shape, LEFT)
        self.go(s, 2, FadeIn(rule[0]))
        self.play(FadeIn(rule[1]), run_time=0.6)
        size = T("the window has a size: on your Mac, about 4,000 tokens by default", 30, RED).next_to(rule, DOWN, buff=0.6).align_to(shape, LEFT)
        self.go(s, 3, FadeIn(size))
        rag = T("4,000 pages of policy → pick the few that matter: RAG", 32, VIOLET).to_edge(DOWN, buff=0.6)
        self.go(s, 4, Write(rag))
        self.close(s)

        # 8 · The moral
        s = "moral"; self.title(8, "The moral")
        q = T("The model knows only what one call tells it.", 38, INK).to_edge(UP, buff=1.3)
        self.go(s, 0)
        self.go(s, 1, Write(q))
        steps = self.rows([("brief it like a new hire", BLUE), ("send what bears on the question, and put the question last", VIOLET),
                           ("the shape: a schema · the values: your code", GREEN)], 32, 0.35).next_to(q, DOWN, buff=0.7)
        self.go(s, 2, FadeIn(steps[0]))
        self.play(FadeIn(steps[1]), run_time=0.6)
        self.go(s, 3, FadeIn(steps[2]))
        last = T("A small question. The context decides the answer.", 36, GOLD).to_edge(DOWN, buff=0.7)
        self.go(s, 4, Write(last))
        self.close(s)
