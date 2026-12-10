"""3Blue1Brown-style twin of "From hits to a cited answer" (w05d7-answer), Manim CE with LaTeX.
Each scene waits for its narration lines by their start times in the timeline, and is padded to its exact length.
render: TIMELINE=.../w05d7-answer.timeline.json manim -r 2560,1440 --fps 30 w05d7-answer.manim.py Answer"""
import json, os
from manim import *

TL = json.load(open(os.environ["TIMELINE"]))
SC = {s["id"]: s for s in TL["scenes"]}
BG, INK, DIM = "#0f1013", "#ece6da", "#6b6f7a"
BLUE, GREEN, RED, GOLD, VIOLET = "#58c4dd", "#83c167", "#fc6255", "#f0c674", "#b294f0"
config.background_color = BG

# Scripts write plain text with a little markup; tex() turns it into LaTeX, so "$3" stays a price, not math.
TEX_ESC = {"\\": r"\textbackslash{}", "&": r"\&", "%": r"\%", "$": r"\$", "#": r"\#", "_": r"\_",
           "{": r"\{", "}": r"\}", "~": r"\textasciitilde{}", "^": r"\textasciicircum{}"}
TEX_SUB = [("<b>", r"\textbf{"), ("</b>", "}"), ("<i>", r"\emph{"), ("</i>", "}"), ("<tt>", r"\texttt{"), ("</tt>", "}"),
           ("“", "``"), ("”", "''"), ("’", "'"), ("→", r"$\rightarrow$"), ("⇒", r"$\Rightarrow$"), ("≈", r"$\approx$"), ("×", r"$\times$"), ("    ", r"\quad ")]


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


def page(color, label, w=1.5, h=1.9, size=24):
    """A document as a page with a few text lines in its section colour."""
    sheet = RoundedRectangle(corner_radius=0.08, width=w, height=h, stroke_color=color, stroke_width=3, fill_color=color, fill_opacity=0.08)
    lines = VGroup(*[Line(LEFT * (w / 2 - 0.22), RIGHT * (w / 2 - 0.22 - (0.35 if i % 2 else 0)), stroke_width=4, color=color, stroke_opacity=0.6) for i in range(4)]).arrange(DOWN, buff=0.22)
    lines.move_to(sheet).shift(UP * 0.1)
    return VGroup(sheet, lines, T(label, size).next_to(sheet, DOWN, buff=0.18))


def bar(value, unit, color, label, h=0.5):
    """A horizontal bar of length value * unit with its label to the left and the number to the right."""
    r = Rectangle(width=max(0.05, value * unit), height=h, stroke_color=color, stroke_width=3, fill_color=color, fill_opacity=0.25)
    return r, T(label, 28).next_to(r, LEFT, buff=0.3)


class Answer(Scene):
    def until(self, t):
        dt = t - self.renderer.time
        if dt > 1e-3:
            self.wait(dt)

    def line(self, sid, k):
        return SC[sid]["lines"][k]["start"]

    def go(self, sid, k, *anims, rt=0.8):
        # Late-lines rule: everything is drawn by the scene end minus 1.6 s. A draw due later starts early enough,
        # and runs no longer than the room left (at least 0.3 s).
        last = SC[sid]["end"] - 1.65
        self.until(min(self.line(sid, k), last - rt))
        if anims:
            self.play(*anims, run_time=max(0.3, min(rt, last - self.renderer.time)))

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
        q = T("“Can I pay with a credit card?”", 40, GOLD).shift(UP * 2.0)
        self.go(s, 0, Write(q))
        idx = node("index", VIOLET, w=2.0).shift(LEFT * 4.0 + DOWN * 0.2)
        hits = VGroup(*[page([VIOLET, BLUE, GREEN, GOLD][i], "", w=0.7, h=0.9) for i in range(4)]).arrange(RIGHT, buff=0.18).shift(LEFT * 0.4 + DOWN * 0.2)
        a1 = arrow(idx, hits)
        hl = T("4 hits", 26, GREEN).next_to(hits, DOWN, buff=0.3)
        self.go(s, 1, FadeIn(idx), GrowArrow(a1), FadeIn(hits), FadeIn(hl))
        ans = node("an answer?", GOLD, w=2.6).shift(RIGHT * 4.0 + DOWN * 0.2)
        a2 = DashedLine(hits.get_right() + RIGHT * 0.2, ans.get_left() + LEFT * 0.2, color=DIM)
        need = T("words, and a source to check", 28, GOLD).next_to(ans, DOWN, buff=0.3)
        self.go(s, 2, Create(a2), FadeIn(ans), FadeIn(need))
        hq = T("four chunks → one honest answer?", 34, INK).to_edge(DOWN, buff=1.0)
        self.go(s, 3, Write(hq))
        self.close(s)

        # 2 · The binder
        s = "binder"; self.title(2, "The binder")
        agent = T("a new support agent, with a binder", 34, INK).to_edge(UP, buff=1.1)
        self.go(s, 0, Write(agent))
        rows = [("colleague opens the right tabs", "the search"), ("three rules from the team lead", "the system prompt"), ("the open pages", "the numbered blocks"), ("the agent who reads them", "the model")]
        left = VGroup(*[T(a, 30, INK) for a, _ in rows]).arrange(DOWN, aligned_edge=RIGHT, buff=0.45).shift(LEFT * 1.6 + DOWN * 0.4)
        arrs = VGroup(*[T("→", 30, DIM).next_to(l, RIGHT, buff=0.35) for l in left])
        right = VGroup(*[T("<b>" + b + "</b>", 30, GREEN).next_to(arrs[i], RIGHT, buff=0.35) for i, (_, b) in enumerate(rows)])
        self.go(s, 1, FadeIn(left[0]), FadeIn(arrs[0]), FadeIn(right[0]))
        rules = T("only these pages · name the page · or say so", 28, VIOLET).next_to(agent, DOWN, buff=0.3)
        self.go(s, 2, FadeIn(rules), FadeIn(left[1]))
        self.go(s, 3, FadeIn(arrs[1]), FadeIn(right[1]), FadeIn(left[2]), FadeIn(arrs[2]), FadeIn(right[2]))
        self.go(s, 4, FadeIn(left[3]), FadeIn(arrs[3]), FadeIn(right[3]))
        self.close(s)

        # 3 · The prompt
        s = "prompt"; self.title(3, "The prompt")
        sysb = VGroup(T("<b>system prompt</b>", 28, VIOLET), T("the rules: the same every time", 24, DIM)).arrange(DOWN, buff=0.15)
        sysbox = SurroundingRectangle(sysb, buff=0.3, color=VIOLET, corner_radius=0.12)
        top = VGroup(sysbox, sysb).shift(UP * 1.6 + LEFT * 2.6)
        self.go(s, 0, FadeIn(top))
        lines = ["[1] (payment-methods.md > Not accepted)", "Payment methods > Not accepted", "You cannot pay with another credit card, ...", "Question: Can I pay with a credit card?"]
        user = VGroup(*[T("<tt>" + l + "</tt>", 24, GOLD if i == 3 else (BLUE if i == 0 else INK)) for i, l in enumerate(lines)]).arrange(DOWN, aligned_edge=LEFT, buff=0.16).shift(DOWN * 0.9)
        user[3].shift(DOWN * 0.22)
        ubox = SurroundingRectangle(user, buff=0.3, color=BLUE, corner_radius=0.12)
        ul = T("user message", 24, BLUE).next_to(ubox, LEFT, buff=0.3)
        self.go(s, 1, Create(ubox), FadeIn(ul), FadeIn(user[0]))
        self.go(s, 2, FadeIn(user[1]), FadeIn(user[2]), FadeIn(user[3]))
        r3 = T("only the blocks · cite [n] · under 80 words", 26, VIOLET).next_to(top, RIGHT, buff=0.4)
        self.go(s, 3, FadeIn(r3))
        r4 = T("+ one exact refusal sentence", 26, GREEN).next_to(r3, DOWN, buff=0.2).align_to(r3, LEFT)
        self.go(s, 4, FadeIn(r4))
        self.close(s)

        # 4 · Trace one question
        s = "trace"; self.title(4, "Trace one question")
        steps = [("question", GOLD), ("retrieve", VIOLET), ("build prompt", BLUE), ("chat", GREEN), ("answer", GOLD)]
        boxes = VGroup(*[node(t, c, w=2.0, h=0.8, size=24) for t, c in steps]).arrange(RIGHT, buff=0.55).shift(UP * 0.8)
        ar = VGroup(*[arrow(boxes[i], boxes[i + 1], buff=0.05) for i in range(4)])
        self.go(s, 0, FadeIn(boxes[0]))
        up4 = T("up to 4 hits above <tt>MIN_SCORE</tt>", 26, VIOLET).next_to(boxes[1], DOWN, buff=0.5)
        self.go(s, 1, GrowArrow(ar[0]), FadeIn(boxes[1]), FadeIn(up4))
        best = T("best: <tt>payment-methods.md > Not accepted</tt>", 26, DIM).next_to(up4, DOWN, buff=0.25).shift(RIGHT * 1.0)
        self.go(s, 2, FadeIn(best))
        b1 = T("block [1]", 26, BLUE).next_to(boxes[2], DOWN, buff=0.5)
        self.go(s, 3, GrowArrow(ar[1]), FadeIn(boxes[2]), FadeIn(b1))
        rep = T("“You cannot pay with another credit card. [1]”", 32, GREEN).to_edge(DOWN, buff=1.0)
        self.go(s, 4, GrowArrow(ar[2]), FadeIn(boxes[3]), GrowArrow(ar[3]), FadeIn(boxes[4]), Write(rep))
        self.close(s)

        # 5 · Make a guess
        s = "guess"; self.title(5, "Make a guess")
        sent = node("sent: [1] [2]", BLUE, w=3.0).shift(LEFT * 5.0 + UP * 0.4)
        reply = node("reply", GREEN, w=2.0).shift(LEFT * 1.2 + UP * 0.4)
        src = node("sources", GOLD, w=2.4).shift(RIGHT * 4.2 + UP * 0.4)
        self.go(s, 0, FadeIn(sent), FadeIn(reply), FadeIn(src))
        p1 = arrow(reply, src, GOLD)
        how = T("read the [n] in the reply", 24, GOLD).next_to(p1, UP, buff=0.2)
        self.go(s, 1, GrowArrow(p1), FadeIn(how))
        cites = T("cites [1] and [3]", 30, GREEN).next_to(reply, DOWN, buff=0.9)
        self.go(s, 2, FadeIn(cites))
        wq = T("What does the list of sources show?", 36, INK).to_edge(DOWN, buff=1.2)
        self.go(s, 3, Write(wq))
        self.go(s, 4, Indicate(wq))
        self.close(s)

        # 6 · The made-up block
        s = "bug"; self.title(6, "The made-up block")
        sl = VGroup(T("Sources:", 30, INK), T("<tt>[1] payment-methods.md > Not accepted</tt>", 26, GREEN), T("<tt>[3] ???</tt>", 26, RED)).arrange(DOWN, aligned_edge=LEFT, buff=0.25).shift(UP * 0.8)
        self.go(s, 0, FadeIn(sl), Indicate(sl[2], color=RED))
        why = T("the model writes [n] like any other words", 30, GOLD).next_to(sl, DOWN, buff=0.6)
        self.go(s, 1, FadeIn(why))
        inv = T("it invents one · the reply still looks fine", 30, DIM).next_to(why, DOWN, buff=0.3)
        self.go(s, 2, FadeIn(inv))
        bad = T("a source that points to no page", 32, RED).to_edge(DOWN, buff=1.0)
        self.go(s, 3, Write(bad))
        self.close(s)

        # 7 · Name it
        s = "name"; self.title(7, "Name it")
        rule = T("<b>Print the sources from your own hit list, never from the text of the model.</b>", 30, GREEN).to_edge(UP, buff=1.2)
        self.go(s, 0, Write(rule))
        hl2 = node("hit list = what the model saw", VIOLET, w=5.4).shift(UP * 0.4)
        self.go(s, 1, FadeIn(hl2))
        line = T("<tt>[1] payment-methods.md > Not accepted  (score 0.74)</tt>", 26, INK).next_to(hl2, DOWN, buff=0.5)
        self.go(s, 2, FadeIn(line))
        warn = T("a citation that matches no hit: a warning sign", 28, GOLD).next_to(line, DOWN, buff=0.45)
        self.go(s, 3, FadeIn(warn))
        err = T("the refusal sentence: an error code that code can match", 28, VIOLET).next_to(warn, DOWN, buff=0.3)
        self.go(s, 4, FadeIn(err))
        self.close(s)

        # 8 · The moral
        s = "moral"; self.title(8, "The moral")
        bk = T("the new agent with the binder", 32, VIOLET).to_edge(UP, buff=1.1)
        self.go(s, 0, Write(bk))
        m1 = T("rules → system prompt", 32, INK)
        m2 = T("numbered pages → user message", 32, INK)
        m3 = T("sources → the pages you handed over", 32, GREEN)
        ms = VGroup(m1, m2, m3).arrange(DOWN, aligned_edge=LEFT, buff=0.35).shift(DOWN * 0.1)
        self.go(s, 1, FadeIn(m1), FadeIn(m2))
        self.go(s, 2, FadeIn(m3))
        last = T("<b>four chunks, one honest answer</b>", 36, GOLD).to_edge(DOWN, buff=1.0)
        self.go(s, 3, Write(last))
        self.close(s)
