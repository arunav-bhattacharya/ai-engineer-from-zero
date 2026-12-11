"""3Blue1Brown-style twin of "Data from logs, and labelers who agree" (w11d9-kappa), Manim CE with LaTeX.
Each scene waits for its narration lines by their start times in the timeline, and is padded to its exact length.
Numbers from the lesson: 20 tickets, both yes on 7 and both no on 9: 16 of 20 agree (80%); labeler 1 says yes on 10,
labeler 2 on 8, so chance agrees 0.5 x 0.4 + 0.5 x 0.6 = 0.5; kappa = (0.8 - 0.5) / (1 - 0.5) = 0.6.
render: TIMELINE=.../w11d9-kappa.timeline.json manim -r 2560,1440 --fps 30 w11d9-kappa.manim.py LabelersAgree"""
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
           ("≈", r"$\approx$"), ("…", r"\dots{}"), ("    ", r"\quad "), ("≤", r"$\leq$"), ("≥", r"$\geq$")]


def tex(s):
    s = "".join(TEX_ESC.get(c, c) for c in s)
    for a, b in TEX_SUB:
        s = s.replace(a, b)
    return s


def T(s, size=36, color=INK):
    m = Tex(tex(s), font_size=size, color=color)
    if m.width > 13.0:  # never wider than the frame
        m.scale_to_fit_width(13.0)
    return m


def node(label, color, w=2.3, h=0.9, size=28):
    box = RoundedRectangle(corner_radius=0.18, width=w, height=h, stroke_color=color, stroke_width=3, fill_color=color, fill_opacity=0.12)
    t = T(label, size)
    if t.width > w - 0.25:
        t.scale_to_fit_width(w - 0.25)
    return VGroup(box, t).arrange(ORIGIN)


def arrow(a, b, color=DIM, buff=0.1):
    return Arrow(a, b, buff=buff, stroke_width=3, color=color, max_tip_length_to_length_ratio=0.15)


def chain(labels, colors, w=2.6, buff=0.8, h=0.9, size=28):
    boxes = VGroup(*[node(t, c, w=w, h=h, size=size) for t, c in zip(labels, colors)]).arrange(RIGHT, buff=buff)
    arrows = VGroup(*[Arrow(boxes[i].get_right(), boxes[i + 1].get_left(), buff=0.06, stroke_width=3, color=DIM,
                            max_tip_length_to_length_ratio=0.3) for i in range(len(boxes) - 1)])
    return boxes, arrows


def rows(items, size=30, buff=0.3):  # items: (text, color)
    return VGroup(*[T(t, size, c) for t, c in items]).arrange(DOWN, buff=buff, aligned_edge=LEFT)


def code(lines, size=24, color=INK):
    return VGroup(*[T("<tt>" + l + "</tt>", size, color) for l in lines]).arrange(DOWN, buff=0.14, aligned_edge=LEFT)


def bars(vals, colors, labels, unit=1.0, w=1.1, buff=0.9, size=26):  # bars standing on one base line
    bs = VGroup(*[Rectangle(width=w, height=max(0.02, v * unit), stroke_width=0, fill_color=c, fill_opacity=0.85) for v, c in zip(vals, colors)])
    bs.arrange(RIGHT, buff=buff, aligned_edge=DOWN)
    ls = VGroup(*[T(l, size, c).next_to(b, DOWN, buff=0.2) for l, c, b in zip(labels, colors, bs)])
    return bs, ls


def person(color, r=0.28):
    h = Circle(radius=r, color=color, fill_opacity=0.3, stroke_width=3)
    b = Arc(radius=r * 1.6, start_angle=PI * 0.1, angle=PI * 0.8, color=color, stroke_width=3).next_to(h, DOWN, buff=0.08)
    return VGroup(h, b)




class LabelersAgree(Scene):
    def until(self, t):
        dt = t - self.renderer.time
        if dt > 1e-3:
            self.wait(dt)

    def line(self, sid, k):
        return SC[sid]["lines"][k]["start"]

    def go(self, sid, k, *anims, rt=0.8):
        t = min(self.line(sid, k), SC[sid]["end"] - 1.75 - rt)  # every line fully drawn by the scene end minus 1.6 s
        self.until(t)
        if anims:
            self.play(*anims, run_time=rt)

    def mid(self, sid, k, frac, *anims, rt=0.5):  # an animation part way through line k
        ln = SC[sid]["lines"][k]
        self.until(min(ln["start"] + frac * (ln["end"] - ln["start"]), SC[sid]["end"] - 1.75 - rt))
        self.play(*anims, run_time=rt)

    def close(self, sid):
        self.until(SC[sid]["end"] - 1.9)  # a new movie part here: no forced keyframe in the last still seconds
        self.until(SC[sid]["end"] - 0.55)
        if self.mobjects:
            self.play(*[FadeOut(m) for m in self.mobjects], run_time=0.45)
        self.until(SC[sid]["end"])

    def title(self, n, text):
        self.add(T(f"<b>{n}</b>    {text}", 28, DIM).to_corner(UL, buff=0.45))

    def construct(self):
        # 1 · Who decides a label?
        s = "pickup"; self.title(1, "Who decides a label?")
        a = T("Count the right labels before you count the rows.", 32, GOLD).shift(UP * 1.4)
        b = T("Where do good rows come from? Who says a label is right?", 30, VIOLET).shift(DOWN * 0.4)
        self.go(s, 0, Write(a), rt=0.9)
        self.mid(s, 0, 0.45, Write(b), rt=0.9)
        self.close(s)

        # 2 · Your own logs, scrubbed
        s = "logs"; self.title(2, "Your own logs, scrubbed")
        lg = node("your logs: real messages, real words", BLUE, w=5.6).shift(UP * 2.0)
        self.go(s, 0, FadeIn(lg), rt=0.6)
        p = T("personal data: scrub it first", 30, RED).shift(UP * 0.8)
        st = T("over 1% of some output: word for word training data", 26, GOLD).next_to(p, DOWN, buff=0.3)
        self.go(s, 1, FadeIn(p), rt=0.5)
        self.mid(s, 1, 0.5, FadeIn(st), rt=0.5)
        before = T("``my card 1234 5678 9012 3456 was charged twice''", 26, INK)
        after = T("``my card [CARD] was charged twice''", 26, GREEN)
        VGroup(before, after).arrange(DOWN, buff=0.9).shift(DOWN * 1.6)
        ar = Arrow(before.get_bottom(), after.get_top(), buff=0.08, color=DIM, stroke_width=3)
        lab = T("the same placeholder as the live app", 24, GREEN).next_to(ar, RIGHT, buff=0.3)
        self.go(s, 2, FadeIn(before), rt=0.4)
        self.play(GrowArrow(ar), FadeIn(after), FadeIn(lab), run_time=0.7)
        self.close(s)

        # 3 · The answer key
        s = "analogy"; self.title(3, "The answer key")
        pap = VGroup(*[VGroup(Rectangle(width=1.4, height=1.8, color=BLUE, fill_opacity=0.12), Rectangle(width=0.9, height=0.18, stroke_width=0, fill_color=INK, fill_opacity=0.9).shift(UP * 0.6)) for _ in range(3)]).arrange(RIGHT, buff=0.2).shift(LEFT * 3.6 + UP * 0.8)
        pl = T("practice papers: names blacked out", 24, BLUE).next_to(pap, DOWN, buff=0.2)
        key = node("the answer key: checked", GREEN, w=3.8).shift(RIGHT * 3.2 + UP * 0.8)
        self.go(s, 0, FadeIn(pap), FadeIn(pl), rt=0.6)
        self.mid(s, 0, 0.65, FadeIn(key), rt=0.5)
        mp = rows([("the names = the personal data", INK), ("the answer key = the labels", INK), ("the markers = the agents who tag tickets", INK)], 28, 0.2).shift(DOWN * 1.6)
        self.go(s, 1, LaggedStart(*[FadeIn(x) for x in mp], lag_ratio=0.6), rt=1.8)
        self.close(s)

        # 4 · Use the agent tags?
        s = "break"; self.title(4, "Use the agent tags?")
        h = T("The obvious source: the tags that agents put on tickets", 30, GOLD).shift(UP * 2.4)
        m = node("the same message", INK, w=3.2).shift(LEFT * 3.6 + DOWN * 0.2)
        a1 = node("agent 1: late fee", GOLD, w=3.2, h=0.7, size=24).shift(RIGHT * 2.4 + UP * 0.6)
        a2 = node("agent 2: autopay", VIOLET, w=3.2, h=0.7, size=24).shift(RIGHT * 2.4 + DOWN * 1.0)
        self.go(s, 0, Write(h), FadeIn(m), rt=0.8)
        self.mid(s, 0, 0.5, FadeIn(a1), FadeIn(a2), Create(arrow(m.get_right(), a1.get_left())), Create(arrow(m.get_right(), a2.get_left())), rt=0.7)
        n = T("Agents rush, and they disagree: the tags are a start, and nothing more", 26, RED).to_edge(DOWN, buff=0.5)
        self.go(s, 1, FadeIn(n), rt=0.5)
        self.close(s)

        # 5 · A labeling workflow
        s = "flow"; self.title(5, "A labeling workflow")
        g = node("a guideline: a definition per label", GOLD, w=5.2).shift(UP * 2.0)
        e = T("autopay fee question: the late fee label", 26, GOLD).next_to(g, DOWN, buff=0.25)
        self.go(s, 0, FadeIn(g), rt=0.6)
        msgs = node("the same 50 to 100 messages", INK, w=4.4).shift(LEFT * 3.6 + DOWN * 1.0)
        l1 = node("labeler 1", BLUE, w=2.4).shift(RIGHT * 2.0 + DOWN * 0.3)
        l2 = node("labeler 2", VIOLET, w=2.4).shift(RIGHT * 2.0 + DOWN * 1.8)
        wall = DashedLine(l1.get_right() + RIGHT * 0.3 + UP * 0.4, l2.get_right() + RIGHT * 0.3 + DOWN * 0.4, color=RED)
        nt = T("no talk between them", 24, RED).next_to(wall, RIGHT, buff=0.2)
        self.go(s, 1, FadeIn(e), rt=0.5)
        self.mid(s, 1, 0.45, FadeIn(msgs), FadeIn(l1), FadeIn(l2), Create(arrow(msgs.get_right(), l1.get_left())), Create(arrow(msgs.get_right(), l2.get_left())), rt=0.8)
        self.mid(s, 1, 0.75, Create(wall), FadeIn(nt), rt=0.5)
        self.close(s)

        # 6 · Make a guess
        s = "predict"; self.title(6, "Make a guess")
        h = T("20 tickets, one question: a late fee?", 30, INK).shift(UP * 2.4)
        # labeler 1 yes on 10, labeler 2 yes on 8; both yes 7, both no 9
        l1 = [1] * 7 + [1] * 3 + [0] * 1 + [0] * 9
        l2 = [1] * 7 + [0] * 3 + [1] * 1 + [0] * 9
        def row(v, c):
            return VGroup(*[Square(0.42, color=c, fill_color=c if x else BG, fill_opacity=0.75 if x else 1, stroke_width=2) for x in v]).arrange(RIGHT, buff=0.08)
        r1 = row(l1, BLUE); r2 = row(l2, VIOLET)
        VGroup(r1, r2).arrange(DOWN, buff=0.25).shift(UP * 0.6 + RIGHT * 0.8)
        t1 = T("labeler 1", 24, BLUE).next_to(r1, LEFT, buff=0.3); t2 = T("labeler 2", 24, VIOLET).next_to(r2, LEFT, buff=0.3)
        self.go(s, 0, FadeIn(h), FadeIn(r1), FadeIn(r2), FadeIn(t1), FadeIn(t2), rt=0.9)
        agree = VGroup(*[SurroundingRectangle(VGroup(r1[i], r2[i]), color=GREEN, buff=0.04, stroke_width=2) for i in range(20) if l1[i] == l2[i]])
        a = T("they agree on 16 of 20: 80%", 30, GREEN).shift(DOWN * 0.9)
        self.go(s, 1, LaggedStart(*[Create(x) for x in agree], lag_ratio=0.05), rt=1.4)
        self.mid(s, 1, 0.45, FadeIn(a), rt=0.5)
        g = T("Pause and guess: is 80% good?", 30, VIOLET).shift(DOWN * 2.0)
        self.mid(s, 1, 0.75, Write(g), rt=0.7)
        self.close(s)

        # 7 · Some of it is luck
        s = "chance"; self.title(7, "Some of it is luck")
        h = T("Some of it is luck", 34, GOLD).shift(UP * 2.4)
        y1 = T("labeler 1: yes on 10 of 20", 28, BLUE).shift(LEFT * 3.2 + UP * 1.2)
        y2 = T("labeler 2: yes on 8 of 20", 28, VIOLET).shift(RIGHT * 3.2 + UP * 1.2)
        self.go(s, 0, Write(h), FadeIn(y1), FadeIn(y2), rt=0.8)
        e = MathTex(r"p_{\text{chance}} = 0.5\times0.4 + 0.5\times0.6 = 0.5", font_size=40, color=INK).shift(UP * 0.1)
        self.mid(s, 0, 0.5, Write(e), rt=1.0)
        nl = NumberLine(x_range=[0, 100, 10], length=10, color=DIM, include_numbers=True, font_size=22).shift(DOWN * 1.4)
        b1 = Line(nl.n2p(50), nl.n2p(80), color=GREEN, stroke_width=10)
        b2 = DashedLine(nl.n2p(80), nl.n2p(100), color=DIM, stroke_width=6)
        lb = T("the real gain: 30 points of a possible 50", 28, GREEN).next_to(nl, DOWN, buff=0.6)
        ch = T("chance: 50", 22, DIM).next_to(nl.n2p(50), UP, buff=0.35)
        self.go(s, 1, Create(nl), FadeIn(ch), Create(b1), Create(b2), FadeIn(lb), rt=1.0)
        self.close(s)

        # 8 · Cohen's kappa
        s = "name"; self.title(8, "Cohen's kappa")
        k = MathTex(r"\kappa = \frac{0.8 - 0.5}{1 - 0.5} = 0.6", font_size=56, color=GOLD).shift(UP * 1.4)
        n = T("Cohen's kappa: it corrects for agreement by chance", 28, INK).next_to(k, DOWN, buff=0.4)
        self.go(s, 0, Write(k), rt=1.0)
        self.mid(s, 0, 0.55, FadeIn(n), rt=0.5)
        r = rows([("kappa 1: full agreement", GREEN), ("kappa 0: no better than chance", RED), ("80% agreement here: a kappa of only 0.6", GOLD)], 28, 0.25).shift(DOWN * 1.4)
        self.go(s, 1, LaggedStart(*[FadeIn(x) for x in r], lag_ratio=0.6), rt=1.6)
        self.close(s)

        # 9 · Fix the guideline
        s = "guard"; self.title(9, "Fix the guideline")
        steps = ["read every disagreement", "fix the guideline", "a fresh batch"]
        b, ar = chain(steps, [RED, GOLD, BLUE], w=3.6, buff=0.6)
        VGroup(b, ar).shift(UP * 1.2)
        back = CurvedArrow(b[2].get_bottom() + DOWN * 0.05, b[0].get_bottom() + DOWN * 0.05, angle=-PI / 4, color=DIM, stroke_width=3)
        self.go(s, 0, LaggedStart(*[FadeIn(x) for x in b], lag_ratio=0.4), Create(ar), rt=1.4)
        self.play(Create(back), run_time=0.5)
        h = T("high agreement: split the rest, check a sample each week", 26, GREEN).shift(DOWN * 0.7)
        self.mid(s, 0, 0.6, FadeIn(h), rt=0.5)
        w = T("Labelers cannot agree: the model cannot learn it either", 30, RED).to_edge(DOWN, buff=0.6)
        self.go(s, 1, Write(w), rt=0.9)
        self.close(s)

        # 10 · The moral
        s = "moral"; self.title(10, "The moral")
        b, ar = chain(["your logs", "1. scrub", "2. check the key: kappa"], [BLUE, GREEN, GOLD], w=3.6, buff=0.6)
        VGroup(b, ar).shift(UP * 1.4)
        self.go(s, 0, LaggedStart(*[FadeIn(x) for x in b], lag_ratio=0.4), Create(ar), rt=1.2)
        f = T("Fix the definitions before you add rows", 32, INK).shift(DOWN * 0.3)
        self.mid(s, 0, 0.6, FadeIn(f), rt=0.5)
        n = T("Next: when the logs are thin, an LLM writes more", 28, VIOLET).to_edge(DOWN, buff=0.6)
        self.go(s, 1, FadeIn(n), rt=0.5)
        self.close(s)
