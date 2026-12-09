"""3Blue1Brown-style twin of "Score the mock like an interviewer" (w14d7-score), Manim CE with LaTeX.
Each scene waits for its narration lines by their start times in the timeline, and is padded to its exact length.
Facts: the worked example of w14d7 scores a weak support-bot answer 1 on plain code, evals, security, cost and
trade-offs, and 2 on breakdown and reliability; five of seven axes get a 1.
render: TIMELINE=.../w14d7-score.timeline.json manim -r 2560,1440 --fps 30 w14d7-score.manim.py ScoreMock"""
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


def chain(labels, colors, w=2.6, buff=0.8):
    boxes = VGroup(*[node(t, c, w=w) for t, c in zip(labels, colors)]).arrange(RIGHT, buff=buff)
    arrows = VGroup(*[Arrow(boxes[i].get_right(), boxes[i + 1].get_left(), buff=0.06, stroke_width=3, color=DIM,
                            max_tip_length_to_length_ratio=0.3) for i in range(len(boxes) - 1)])
    return boxes, arrows


def card(rows, width=6.4, size=28):
    """A score sheet: one row per axis, the axis on the left and the score on the right, both left blank until filled."""
    out = VGroup()
    for axis, score, color in rows:
        a = T(axis, size, INK); s = T(score, size, color) if score else T("fault", size, BG).set_opacity(0)
        r = VGroup(a, s); a.move_to(LEFT * (width / 2 - 0.3), aligned_edge=LEFT); s.move_to(RIGHT * (width / 2 - 0.3), aligned_edge=RIGHT)
        out.add(r)
    out.arrange(DOWN, buff=0.16)
    for r in out:
        r[0].align_to(out, LEFT); r[1].align_to(out, RIGHT)
    frame = SurroundingRectangle(out, buff=0.25, corner_radius=0.15, stroke_color=DIM, stroke_width=2)
    return VGroup(frame, out)


class ScoreMock(Scene):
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
        # 1 · The question
        s = "ask"; self.title(1, "The question")
        h = T("A mock design round: done", 38, INK).shift(UP * 2.3)
        self.go(s, 0, Write(h), rt=0.8)
        boxes, arrows = chain(["read the model answer", "score yourself"], [BLUE, GOLD], w=4.2, buff=0.9)
        VGroup(boxes, arrows).shift(UP * 0.9)
        self.go(s, 1, FadeIn(boxes[0]), rt=0.5)
        self.play(Create(arrows), FadeIn(boxes[1]), run_time=0.7)
        three = T("3 of 4 on every axis", 34, GOLD).next_to(VGroup(boxes, arrows), DOWN, buff=0.45)
        self.play(FadeIn(three), run_time=0.5)
        gap = T("The real interviewer: “How do you test it? What does it cost?”", 30, RED).shift(DOWN * 1.2)
        self.go(s, 2, FadeIn(gap), rt=0.6)
        q = T("How does an interviewer score the same round?", 34, VIOLET).to_edge(DOWN, buff=0.7)
        self.go(s, 3, FadeIn(q), rt=0.6)
        self.close(s)

        # 2 · What you know
        s = "familiar"; self.title(2, "What you know")
        h = T("a code review at work", 36, DIM).shift(UP * 2.4)
        self.go(s, 0, FadeIn(h), rt=0.5)
        a = T("The author first: “It only renames a field.”", 32, GOLD).shift(UP * 1.2)
        ok = T("the code looks right", 28, DIM).next_to(a, DOWN, buff=0.25)
        self.go(s, 1, FadeIn(a), rt=0.6)
        self.mid(s, 1, 0.6, FadeIn(ok), rt=0.4)
        boxes, arrows = chain(["read the diff alone", "write a note"], [GREEN, GREEN], w=3.8, buff=0.9)
        VGroup(boxes, arrows).shift(DOWN * 0.6)
        note = T("note: the null check is gone", 28, GREEN).next_to(VGroup(boxes, arrows), DOWN, buff=0.3)
        self.go(s, 2, FadeIn(boxes[0]), rt=0.5)
        self.play(Create(arrows), FadeIn(boxes[1]), run_time=0.6)
        self.play(FadeIn(note), run_time=0.4)
        m = T("In a mock, the model answer plays the author.", 32, VIOLET).to_edge(DOWN, buff=0.5)
        self.go(s, 3, FadeIn(m), rt=0.5)
        self.close(s)

        # 3 · A gut score
        s = "break"; self.title(3, "A gut score")
        h = T("The obvious fix: score from your gut", 36, GOLD).shift(UP * 2.4)
        self.go(s, 0, FadeIn(h), rt=0.6)
        g1 = card([("design", "3", GOLD), ("coding", "3", GOLD), ("story", "4", GOLD)], width=3.6).shift(LEFT * 2.6 + UP * 0.3)
        l1 = T("this mock", 26, DIM).next_to(g1, DOWN, buff=0.2)
        self.go(s, 1, FadeIn(g1), FadeIn(l1), rt=0.6)
        g2 = card([("design", "3", GOLD), ("coding", "3", GOLD), ("story", "4", GOLD)], width=3.6).shift(RIGHT * 2.6 + UP * 0.3)
        l2 = T("the next mock", 26, DIM).next_to(g2, DOWN, buff=0.2)
        eq = T("=", 60, DIM).move_to(UP * 0.3)
        self.go(s, 2, FadeIn(g2), FadeIn(l2), FadeIn(eq), rt=0.6)
        lo = T("No notes, so nothing to practice", 32, RED).to_edge(DOWN, buff=0.7)
        self.mid(s, 3, 0.55, FadeIn(lo), rt=0.5)
        self.close(s)

        # 4 · A driving test
        s = "analogy"; self.title(4, "A driving test")
        h = T("A driving test", 40, INK).shift(UP * 2.5)
        self.go(s, 0, Write(h), rt=0.7)
        sheet = card([("mirrors", "", GREEN), ("speed", "", GREEN), ("signals", "", RED), ("parking", "", GREEN)], width=3.8, size=28).shift(LEFT * 3.3 + UP * 0.2)
        self.go(s, 1, FadeIn(sheet), rt=0.6)
        marks = VGroup(*[T(m, 30, c).move_to(sheet[1][i][1], aligned_edge=RIGHT) for i, (m, c) in enumerate([("ok", GREEN), ("ok", GREEN), ("fault", RED), ("ok", GREEN)])])
        nt = T("note: rolled through the stop sign", 26, RED).next_to(sheet, DOWN, buff=0.3)
        self.go(s, 2, LaggedStart(*[FadeIn(m) for m in marks], lag_ratio=0.4), rt=1.4)
        self.play(FadeIn(nt), run_time=0.4)
        mp = VGroup(T("the drive = your answer", 28, VIOLET), T("the sheet = the rubric", 28, VIOLET),
                    T("the note = the evidence", 28, VIOLET), T("written during the drive", 28, VIOLET)).arrange(DOWN, buff=0.16, aligned_edge=LEFT).shift(RIGHT * 2.9 + UP * 0.3)
        self.go(s, 3, LaggedStart(*[FadeIn(x) for x in mp], lag_ratio=0.6), rt=2.6)
        br = T("Where it breaks: a test happens once. A mock is practice: you take many.", 26, RED).to_edge(DOWN, buff=0.35)
        self.go(s, 4, FadeIn(br), rt=0.5)
        self.close(s)

        # 5 · Make a guess
        s = "predict"; self.title(5, "Make a guess")
        h = T("One short answer, seven design axes", 36, INK).shift(UP * 2.5)
        self.go(s, 0, Write(h), rt=0.8)
        ans = T("vector store · Kubernetes · autoscaling · guardrails", 28, BLUE).shift(UP * 1.75)
        no = T("no numbers · no eval plan", 28, GOLD).next_to(ans, DOWN, buff=0.18)
        self.go(s, 1, FadeIn(ans), rt=0.5)
        self.mid(s, 1, 0.6, FadeIn(no), rt=0.4)
        g = T("Pause and guess: how many axes get a 1?", 32, VIOLET).shift(DOWN * 0.2)
        self.go(s, 2, FadeIn(g), rt=0.5)
        rows = [("breakdown", "2", GOLD), ("plain code", "1", RED), ("reliability", "2", GOLD), ("evals", "1", RED),
                ("security", "1", RED), ("cost", "1", RED), ("trade-offs", "1", RED)]
        sc = card(rows, width=4.4, size=24).shift(DOWN * 1.35 + LEFT * 2.6)
        five = T("five of seven", 36, RED)
        ev = T("evidence: no numbers at all", 28, GREEN)
        pr = T("practice: open with the numbers", 28, GREEN)
        VGroup(five, ev, pr).arrange(DOWN, buff=0.3, aligned_edge=LEFT).next_to(sc, RIGHT, buff=0.8)
        self.go(s, 3, FadeOut(g), FadeIn(sc[0]), LaggedStart(*[FadeIn(r) for r in sc[1]], lag_ratio=0.3), rt=1.8)
        self.play(FadeIn(five), run_time=0.4)
        self.go(s, 4, FadeIn(ev), rt=0.5)
        self.mid(s, 4, 0.6, FadeIn(pr), rt=0.4)
        self.close(s)

        # 6 · Name it
        s = "name"; self.title(6, "Name it")
        h = T("Score with evidence", 48, INK).shift(UP * 2.2)
        self.go(s, 0, Write(h), rt=0.8)
        boxes, arrows = chain(["a number, 1 to 4", "one line a stranger can check"], [GOLD, GREEN], w=5.0, buff=0.7)
        VGroup(boxes, arrows).shift(UP * 0.5)
        self.go(s, 1, FadeIn(boxes[0]), rt=0.5)
        self.play(Create(arrows), FadeIn(boxes[1]), run_time=0.7)
        b = T("both before any model answer", 34, VIOLET).shift(DOWN * 1.0)
        self.go(s, 2, Write(b), rt=0.9)
        self.close(s)

        # 7 · Where it fails
        s = "guard"; self.title(7, "Where it fails")
        q = T("When does score with evidence go wrong?", 36, GOLD).shift(UP * 2.4)
        self.go(s, 0, Write(q), rt=0.8)
        hl = VGroup(T("<b>a feeling</b>", 32, RED), T("weak on evals", 28, INK), T("<b>evidence</b>", 32, GREEN),
                    T("no offline metric named", 28, INK)).arrange(DOWN, buff=0.2).shift(LEFT * 3.3 + UP * 0.4)
        hr = VGroup(T("<b>one mock</b>", 32, RED), T("a noisy signal", 28, INK), T("<b>many mocks</b>", 32, GREEN),
                    T("the axis that stays low", 28, INK)).arrange(DOWN, buff=0.2).shift(RIGHT * 3.3 + UP * 0.4)
        self.go(s, 1, FadeIn(hl[:2]), rt=0.6)
        self.mid(s, 1, 0.55, FadeIn(hl[2:]), rt=0.5)
        self.go(s, 2, FadeIn(hr[:2]), rt=0.6)
        self.mid(s, 2, 0.55, FadeIn(hr[2:]), rt=0.5)
        rule = T("A stranger cannot check it? Rewrite the line.", 32, VIOLET).to_edge(DOWN, buff=0.8)
        self.go(s, 3, Write(rule), rt=1.0)
        self.close(s)

        # 8 · The moral
        s = "moral"; self.title(8, "The moral")
        q = T("Score like the examiner: the sheet first, the model answer last.", 34, INK).shift(UP * 2.3)
        self.go(s, 0, Write(q), rt=1.0)
        boxes, arrows = chain(["a number", "a line of evidence", "the model answer"], [GOLD, GREEN, BLUE], w=3.4, buff=0.6)
        VGroup(boxes, arrows).shift(UP * 0.4)
        self.go(s, 1, LaggedStart(*[FadeIn(b) for b in boxes], lag_ratio=0.5), Create(arrows), rt=1.6)
        n = T("Next: an AI interviewer, and how far to trust its scores", 28, GOLD).to_edge(DOWN, buff=0.6)
        self.go(s, 2, FadeIn(n), rt=0.5)
        self.close(s)
