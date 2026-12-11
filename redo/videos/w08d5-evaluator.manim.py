"""3Blue1Brown-style twin of "Evaluator-optimizer: write, grade, repeat" (w08d5-evaluator), Manim CE with LaTeX.
Each scene waits for its narration lines by their start times in the timeline, and is padded to its exact length.
evaluator_optimizer.py: code check fails a draft over 80 words; judge rubric (amount, date, nothing extra); 3 rounds, then a person with a flag.
render: TIMELINE=.../w08d5-evaluator.timeline.json manim -r 2560,1440 --fps 30 w08d5-evaluator.manim.py EvaluatorOptimizer"""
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


def arr(a, b, color=DIM, buff=0.1):  # left to right, a box edge to a box edge
    return Arrow(a.get_right(), b.get_left(), buff=buff, stroke_width=3, color=color, max_tip_length_to_length_ratio=0.25)


def chain(labels, colors, w=2.6, buff=0.8, h=0.9, size=28):
    boxes = VGroup(*[node(t, c, w=w, h=h, size=size) for t, c in zip(labels, colors)]).arrange(RIGHT, buff=buff)
    arrows = VGroup(*[arr(boxes[i], boxes[i + 1]) for i in range(len(boxes) - 1)])
    return boxes, arrows


def code(lines, size=24, color=INK, w=None):  # a code card: <tt> lines in a dark box, leading spaces kept as indents
    cw = T("<tt>mmmmmmmmmm</tt>", size).width / 10
    body = VGroup(*[T(f"<tt>{l.strip()}</tt>" if l.strip() else "<tt>.</tt>", size, color) for l in lines]).arrange(DOWN, buff=0.14, aligned_edge=LEFT)
    for m, l in zip(body, lines):
        if not l.strip():
            m.set_opacity(0)
        m.shift(RIGHT * cw * (len(l) - len(l.lstrip())))
    box = RoundedRectangle(corner_radius=0.15, width=(w or body.width + 0.6), height=body.height + 0.5, stroke_color=DIM, stroke_width=2, fill_color="#1a1c22", fill_opacity=1)
    return VGroup(box, body.move_to(box))


def rows(items, size=30, buff=0.35):  # [(text, color)] as a left aligned list
    return VGroup(*[T(t, size, c) for t, c in items]).arrange(DOWN, buff=buff, aligned_edge=LEFT)


def bar_chart(vals, labels, colors, unit=0.22, w=1.1, buff=0.9, size=26):  # bars grow from one base line
    bars = VGroup(*[Rectangle(width=w, height=max(0.02, unit * v), stroke_width=0, fill_color=c, fill_opacity=0.85) for v, c in zip(vals, colors)])
    bars.arrange(RIGHT, buff=buff, aligned_edge=DOWN)
    labs = VGroup(*[T(l, size, c).next_to(b, DOWN, buff=0.2) for l, b, c in zip(labels, bars, colors)])
    return bars, labs


def strike(m, color=RED):  # a line through a word: it stays readable
    return Line(m.get_left() + LEFT * 0.1, m.get_right() + RIGHT * 0.1, color=color, stroke_width=5)


class EvaluatorOptimizer(Scene):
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

    def travel(self, a, color=GOLD, rt=0.9):  # a dot along an arrow
        d = Dot(a.get_start(), radius=0.09, color=color)
        self.add(d)
        self.play(MoveAlongPath(d, Line(a.get_start(), a.get_end())), run_time=rt)
        self.remove(d)

    def construct(self):
        # 1 · Shape five: a taster
        s = "pickup"; self.title(1, "Shape five: a taster")
        nm = T("evaluator-optimizer", 44, GOLD).shift(UP * 2.0)
        sub = T("a loop of two roles", 28, DIM).next_to(nm, DOWN, buff=0.2)
        self.go(s, 0, Write(nm), FadeIn(sub), rt=0.9)
        w = node("writer", BLUE, w=2.6).shift(LEFT * 3.0 + DOWN * 0.6)
        e = node("evaluator", GOLD, w=2.6).shift(RIGHT * 3.0 + DOWN * 0.6)
        top = CurvedArrow(w.get_top(), e.get_top(), angle=-PI / 3, color=BLUE)
        bot = CurvedArrow(e.get_bottom(), w.get_bottom(), angle=-PI / 3, color=GOLD)
        tl = T("draft", 26, BLUE).next_to(top, UP, buff=0.1)
        bl = T("grade + what to fix", 26, GOLD).next_to(bot, DOWN, buff=0.1)
        self.go(s, 1, FadeIn(w), Create(top), FadeIn(tl), FadeIn(e), rt=0.9)
        self.mid(s, 1, 0.45, Create(bot), FadeIn(bl), rt=0.8)
        self.close(s)

        # 2 · When it fits
        s = "fits"; self.title(2, "When it fits")
        a = T("Anthropic: it fits when", 30, DIM).shift(UP * 1.6)
        c = rows([("the criteria are clear", GREEN), ("feedback measurably improves the result", GREEN)], 34, 0.45).shift(DOWN * 0.1)
        self.go(s, 0, FadeIn(a), FadeIn(c[0]), rt=0.6)
        self.mid(s, 0, 0.55, FadeIn(c[1]), rt=0.6)
        self.close(s)

        # 3 · Maker-checker
        s = "maker"; self.title(3, "Maker-checker")
        mk = node("maker clerk", BLUE, w=2.8); ck = node("checker clerk", GOLD, w=2.8); out = node("payment goes out", GREEN, w=3.4)
        VGroup(mk, ck, out).arrange(RIGHT, buff=1.0).shift(UP * 0.9)
        self.go(s, 0, FadeIn(mk), rt=0.5)
        self.mid(s, 0, 0.5, GrowArrow(arr(mk, ck)), FadeIn(ck), rt=0.6)
        self.mid(s, 0, 0.8, GrowArrow(arr(ck, out)), FadeIn(out), rt=0.6)
        mp = rows([("maker = writer", VIOLET), ("checker = evaluator", VIOLET), ("sent back with a note = FAIL + one line on what to fix", VIOLET)], 28, 0.2).shift(DOWN * 1.4)
        self.go(s, 1, LaggedStart(*[FadeIn(x) for x in mp], lag_ratio=0.6), rt=2.0)
        self.close(s)

        # 4 · Draft, then a code check
        s = "file"; self.title(4, "Draft, then a code check")
        f = T("<tt>evaluator_optimizer.py</tt>: a short reply about a scheduled payment", 28, DIM).shift(UP * 2.2)
        self.go(s, 0, FadeIn(f), rt=0.5)
        fc = node("facts", INK, w=1.8); wr = node("writer", BLUE, w=2.2); dr = node("draft", BLUE, w=2.0); cc = node("code check", GOLD, w=2.6)
        VGroup(fc, wr, dr, cc).arrange(RIGHT, buff=0.7).shift(UP * 0.4)
        self.mid(s, 0, 0.55, FadeIn(fc), GrowArrow(arr(fc, wr)), FadeIn(wr), GrowArrow(arr(wr, dr)), FadeIn(dr), rt=0.9)
        self.go(s, 1, GrowArrow(arr(dr, cc)), FadeIn(cc), rt=0.6)
        ov = T("over 80 words: FAIL at once, for free", 30, RED).next_to(cc, DOWN, buff=0.5).shift(LEFT * 1.5)
        self.mid(s, 1, 0.5, FadeIn(ov), rt=0.5)
        self.close(s)

        # 5 · The judge and its rubric
        s = "judge"; self.title(5, "The judge and its rubric")
        jd = node("judge", GOLD, w=2.4).shift(LEFT * 4.0 + UP * 0.6)
        rb = VGroup(T("rubric", 28, DIM), T("states the amount?", 28, INK), T("states the date?", 28, INK), T("promises nothing extra?", 28, INK)).arrange(DOWN, buff=0.2, aligned_edge=LEFT).shift(RIGHT * 0.4 + UP * 0.6)
        self.go(s, 0, FadeIn(jd), FadeIn(rb[0]), rt=0.5)
        self.mid(s, 0, 0.35, LaggedStart(*[FadeIn(x) for x in rb[1:]], lag_ratio=0.6), rt=1.8)
        fl = T("FAIL: one line on what to fix, back to the writer", 30, RED).to_edge(DOWN, buff=0.9)
        self.go(s, 1, FadeIn(fl), rt=0.6)
        self.close(s)

        # 6 · Three rounds
        s = "rounds"; self.title(6, "Three rounds")
        hd = VGroup(T("", 26), T("code check", 26, DIM), T("judge", 26, DIM))
        r1 = VGroup(T("round 1", 28, INK), T("FAIL: too long", 28, RED), T("not called", 28, DIM))
        r2 = VGroup(T("round 2", 28, INK), T("PASS", 28, GREEN), T("FAIL: state the date", 28, RED))
        r3 = VGroup(T("round 3", 28, INK), T("PASS", 28, GREEN), T("PASS: the reply goes out", 28, GREEN))
        tb = VGroup(*hd, *r1, *r2, *r3).arrange_in_grid(rows=4, cols=3, buff=(0.9, 0.5), col_alignments="lcl").shift(DOWN * 0.1)
        self.go(s, 0, FadeIn(hd), FadeIn(r1), rt=0.6)
        self.mid(s, 0, 0.55, FadeIn(r2[:2]), rt=0.5)
        self.mid(s, 0, 0.8, FadeIn(r2[2]), rt=0.5)
        self.go(s, 1, FadeIn(r3), rt=0.6)
        self.close(s)

        # 7 · No pass: a person
        s = "flag"; self.title(7, "No pass: a person")
        rs = VGroup(*[node(f"round {k}: FAIL", RED, w=2.8, h=0.7, size=24) for k in (1, 2, 3)]).arrange(RIGHT, buff=0.4).shift(UP * 0.8)
        p = node("a person, with a flag", GOLD, w=4.0).shift(DOWN * 1.0)
        pa = Arrow(rs[2].get_bottom(), p.get_right() + UP * 0.1, buff=0.1, color=DIM, stroke_width=3)
        self.go(s, 0, FadeIn(rs), rt=0.6)
        self.mid(s, 0, 0.5, GrowArrow(pa), FadeIn(p), rt=0.6)
        self.close(s)

        # 8 · Risk one: shared mistakes
        s = "agree"; self.title(8, "Risk one: shared mistakes")
        w = node("writer: small model", BLUE, w=3.6); j = node("judge: same small model", GOLD, w=4.2)
        VGroup(w, j).arrange(RIGHT, buff=1.4).shift(UP * 1.0)
        ag = T("both agree on something wrong", 30, RED).shift(UP * 0.0)
        self.go(s, 0, FadeIn(w), FadeIn(j), rt=0.6)
        self.mid(s, 0, 0.5, FadeIn(ag), rt=0.5)
        c = code(['JUDGE_PROVIDER = "claude"'], 30).shift(DOWN * 1.2)
        cl = T("calibrate on drafts that you labeled yourself", 28, GREEN).next_to(c, DOWN, buff=0.35)
        self.go(s, 1, FadeIn(c), j[0].animate.set_stroke(GREEN), rt=0.6)
        self.mid(s, 1, 0.6, FadeIn(cl), rt=0.5)
        self.close(s)

        # 9 · Calibrate the judge
        s = "rates"; self.title(9, "Calibrate the judge")
        g = VGroup(T("", 26), T("judge: FAIL", 28, RED), T("judge: PASS", 28, GREEN),
                   T("bad drafts", 28, INK), T("true positive", 28, GREEN), T("missed", 28, DIM),
                   T("good drafts", 28, INK), T("wrongly failed", 28, DIM), T("true negative", 28, GREEN)).arrange_in_grid(rows=3, cols=3, buff=(1.0, 0.6))
        self.go(s, 0, FadeIn(g[:3]), FadeIn(g[3]), FadeIn(g[6]), rt=0.6)
        self.mid(s, 0, 0.4, FadeIn(g[4]), FadeIn(g[5]), rt=0.5)
        self.mid(s, 0, 0.6, FadeIn(g[7]), FadeIn(g[8]), rt=0.5)
        self.close(s)

        # 10 · Risk two: no round cap
        s = "cap"; self.title(10, "Risk two: no round cap")
        w = node("writer", BLUE, w=2.2).shift(LEFT * 2.4); j = node("judge: never PASS", RED, w=3.4).shift(RIGHT * 2.4)
        top = CurvedArrow(w.get_top(), j.get_top(), angle=-PI / 3, color=DIM); bot = CurvedArrow(j.get_bottom(), w.get_bottom(), angle=-PI / 3, color=DIM)
        self.go(s, 0, FadeIn(w), FadeIn(j), Create(top), Create(bot), rt=0.8)
        fv = T("no cap: the loop runs forever", 30, RED).to_edge(DOWN, buff=0.9)
        self.mid(s, 0, 0.5, FadeIn(fv), rt=0.5)
        self.close(s)

        # 11 · The moral
        s = "moral"; self.title(11, "The moral")
        it = VGroup(*[node(x, GREEN, w=3.6, h=0.8, size=26) for x in ["clear criteria", "a calibrated judge", "a round cap"]]).arrange(RIGHT, buff=0.4).shift(UP * 0.8)
        h = T("write, grade, repeat, with", 32, INK).next_to(it, UP, buff=0.4)
        self.go(s, 0, FadeIn(h), LaggedStart(*[FadeIn(x) for x in it], lag_ratio=0.4), rt=1.4)
        p = T("No pass after the cap: a person.", 30, GOLD).shift(DOWN * 0.8)
        self.mid(s, 0, 0.7, FadeIn(p), rt=0.5)
        n = T("Next: plan first, check the plan, then run", 28, GOLD).to_edge(DOWN, buff=0.6)
        self.go(s, 1, FadeIn(n), rt=0.5)
        self.close(s)
