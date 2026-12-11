"""3Blue1Brown-style twin of "Reading benchmarks, and their limits" (w02d6-bench), Manim CE with LaTeX.
Each scene waits for its narration lines by their start times in the timeline, and is padded to its exact length.
Facts: Artificial Analysis Intelligence Index, 10 evals: agents 30%, coding 20%, knowledge and long documents 30%,
scientific reasoning 20%; mostly English. Late October 2026: Claude Opus 5.5 (max effort) 58; GPT-6.1 Sol (high effort) 50 at
$0.32 per task. MMLU: 57 subjects, top models over 90%. GSM1k: drops up to 8 points. IFEval: about 500 prompts, 25 instruction kinds.
render: TIMELINE=.../w02d6-bench.timeline.json manim -r 2560,1440 --fps 30 w02d6-bench.manim.py ReadingBenchmarks"""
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

def arr(a, b, color=DIM, buff=0.1, sw=3):
    return Arrow(a.get_right(), b.get_left(), buff=buff, stroke_width=sw, color=color, max_tip_length_to_length_ratio=0.25)


def darr(a, b, color=DIM, buff=0.1, sw=3):
    return Arrow(a.get_bottom(), b.get_top(), buff=buff, stroke_width=sw, color=color, max_tip_length_to_length_ratio=0.25)


def card(head, lines, color, w=4.2, size=26, hsize=30):
    body = VGroup(T(f"<b>{head}</b>", hsize, color), *[T(l, size, INK) for l in lines]).arrange(DOWN, buff=0.16)
    box = RoundedRectangle(corner_radius=0.18, width=max(w, body.width + 0.5), height=body.height + 0.5, stroke_color=color,
                           stroke_width=3, fill_color=color, fill_opacity=0.10)
    return VGroup(box, body.move_to(box))


def numbered(items, size=30, buff=0.45, ncolor=GOLD):
    return VGroup(*[VGroup(T(f"<b>{n + 1}</b>", size + 2, ncolor), T(t, size, c)).arrange(RIGHT, buff=0.35)
                    for n, (t, c) in enumerate(items)]).arrange(DOWN, buff=buff, aligned_edge=LEFT)


def toks(pieces, color, size=26, h=0.6, pad=0.25, buff=0.08):
    out = VGroup()
    for p in pieces:
        t = Tex(p[1:], font_size=size, color=INK) if p.startswith("!") else (T(p, size) if p else T(" ", size))
        w = max(0.45, t.width + pad)
        box = Rectangle(width=w, height=h, stroke_color=color, stroke_width=2.5, fill_color=color, fill_opacity=0.18)
        out.add(VGroup(box, t.move_to(box)))
    return out.arrange(RIGHT, buff=buff)


def barchart(vals, labels, colors, unit=1.0, w=1.1, buff=0.9, size=26):
    bars = VGroup(*[Rectangle(width=w, height=max(0.02, v * unit), stroke_width=0, fill_color=c, fill_opacity=0.85)
                    for v, c in zip(vals, colors)]).arrange(RIGHT, buff=buff, aligned_edge=DOWN)
    labs = VGroup(*[T(l, size, INK).next_to(b, DOWN, buff=0.2) for l, b in zip(labels, bars)])
    return bars, labs


def strike(m, color=RED):
    return Line(m.get_left() + LEFT * 0.1, m.get_right() + RIGHT * 0.1, color=color, stroke_width=5)

class ReadingBenchmarks(Scene):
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
        # 1 · Fifty-eight against fifty
        s = "ask"; self.title(1, "Fifty-eight against fifty")
        bars, labs = barchart([0.58, 0.50], ["model 1: 58", "model 2: 50"], [BLUE, VIOLET], unit=5.0, w=1.2, buff=1.0, size=26)
        VGroup(bars, labs).shift(LEFT * 3.0 + DOWN * 0.6)
        lb = T("Leaderboard scores", 24, DIM).next_to(bars, UP, buff=0.3)
        self.go(s, 0, FadeIn(lb), GrowFromEdge(bars[0], DOWN), GrowFromEdge(bars[1], DOWN), FadeIn(labs), rt=0.8)
        tk = node("Your support tickets", GOLD, w=4.0).shift(RIGHT * 3.4 + UP * 0.6)
        q = T("A higher score: better for you?", 28, INK).next_to(tk, DOWN, buff=0.4)
        g = T("Pause, and make a guess.", 28, VIOLET).next_to(q, DOWN, buff=0.25)
        self.go(s, 1, FadeIn(tk), FadeIn(q), rt=0.6)
        self.mid(s, 1, 0.55, FadeIn(g), rt=0.4)
        self.close(s)

        # 2 · A fixed public test
        s = "what"; self.title(2, "A fixed public test")
        h = T("A benchmark: a fixed public test, with a score", 32, INK).shift(UP * 2.4)
        self.go(s, 0, Write(h), rt=0.8)
        ix = T("Artificial Analysis Intelligence Index: 10 evals, 4 areas", 26, GOLD).shift(UP * 1.5)
        self.go(s, 1, FadeIn(ix), rt=0.5)
        parts = [(30, "agents 30%", BLUE), (20, "coding 20%", GREEN), (30, "knowledge, long documents 30%", GOLD), (20, "science 20%", VIOLET)]
        segs = VGroup(*[Rectangle(width=11.0 * p / 100, height=0.8, stroke_color=BG, stroke_width=2, fill_color=c, fill_opacity=0.75) for p, _, c in parts]).arrange(RIGHT, buff=0).shift(UP * 0.3)
        sl = VGroup(*[T(n, 22, c).next_to(sg, DOWN, buff=0.2) for (_, n, c), sg in zip(parts, segs)])
        self.go(s, 2, GrowFromEdge(segs[0], LEFT), FadeIn(sl[0]), rt=0.5)
        self.mid(s, 2, 0.5, GrowFromEdge(segs[1], LEFT), FadeIn(sl[1]), rt=0.5)
        self.go(s, 3, GrowFromEdge(segs[2], LEFT), FadeIn(sl[2]), rt=0.5)
        self.mid(s, 3, 0.55, GrowFromEdge(segs[3], LEFT), FadeIn(sl[3]), rt=0.5)
        en = T("mostly English text", 28, RED).shift(DOWN * 1.6)
        self.go(s, 4, FadeIn(en), rt=0.5)
        self.close(s)

        # 3 · The top score
        s = "top"; self.title(3, "The top score")
        h = T("Late October 2026", 28, DIM).shift(UP * 2.4)
        r1 = VGroup(T("Claude Opus 5.5, max effort", 28, INK), T("score: 58", 28, GREEN)).arrange(RIGHT, buff=0.5)
        r2 = VGroup(T("GPT-6.1 Sol, high effort: 50", 28, INK), T("only $0.32 per task", 28, GOLD)).arrange(RIGHT, buff=0.5)
        VGroup(r1, r2).arrange(DOWN, buff=0.4, aligned_edge=LEFT).shift(UP * 1.0)
        self.go(s, 0, FadeIn(h), FadeIn(r1[0]), rt=0.5)
        self.mid(s, 0, 0.6, FadeIn(r1[1]), rt=0.4)
        self.go(s, 1, FadeIn(r2[0]), rt=0.5)
        self.mid(s, 1, 0.6, FadeIn(r2[1]), rt=0.4)
        sh = T("ship the top score?", 30, VIOLET).shift(DOWN * 0.6)
        a = T("A general test knows nothing about your tickets", 28, RED).next_to(sh, DOWN, buff=0.35)
        b = T("And every test gets old", 28, RED).next_to(a, DOWN, buff=0.2)
        self.go(s, 2, FadeIn(sh), rt=0.4)
        self.mid(s, 2, 0.35, FadeIn(a), rt=0.5)
        self.mid(s, 2, 0.7, FadeIn(b), rt=0.4)
        self.close(s)

        # 4 · An exam that never changes
        s = "exam"; self.title(4, "An exam that never changes")
        h = T("The same exam, every year", 32, INK).shift(UP * 2.4)
        papers = VGroup(*[VGroup(Rectangle(width=1.2, height=1.5, stroke_color=INK, fill_color=INK, fill_opacity=0.08),
                                 T("exam", 20, DIM)).arrange(ORIGIN) for _ in range(5)]).arrange(RIGHT, buff=0.3).shift(UP * 0.9)
        self.go(s, 0, Write(h), LaggedStart(*[FadeIn(p) for p in papers], lag_ratio=0.2), rt=1.0)
        tm = VGroup(*[T("A+", 30, GREEN).next_to(p, DOWN, buff=0.15) for p in papers])
        t1 = T("1: every good student gets top marks", 26, GOLD).shift(DOWN * 0.9)
        self.go(s, 1, FadeIn(tm), FadeIn(t1), rt=0.6)
        t2 = T("2: old papers leak: a good memory, not real skill", 26, RED).next_to(t1, DOWN, buff=0.2)
        self.go(s, 2, FadeIn(t2), papers[2].animate.shift(DOWN * 0.2).rotate(0.2), rt=0.6)
        pairs = [("the exam", "the benchmark"), ("top marks for all", "saturation"), ("a leaked paper", "contamination")]
        rows = VGroup(*[VGroup(T(x, 24, GOLD), MathTex(r"\rightarrow", color=DIM), T(y, 24, BLUE)).arrange(RIGHT, buff=0.25) for x, y in pairs]).arrange(RIGHT, buff=0.6).to_edge(DOWN, buff=0.4)
        for i in range(3):
            self.mid(s, 3, 0.12 + 0.25 * i, FadeIn(rows[i], shift=UP * 0.15), rt=0.45)
        self.close(s)

        # 5 · Saturation
        s = "sat"; self.title(5, "Saturation")
        h = T("Top models score near the ceiling", 32, INK).shift(UP * 2.4)
        ceil = DashedLine(LEFT * 3.5, RIGHT * 1.5, color=RED).shift(UP * 1.3)
        cl = T("100%", 22, RED).next_to(ceil, LEFT, buff=0.15)
        bars = VGroup(*[Rectangle(width=0.7, height=v, stroke_width=0, fill_color=BLUE, fill_opacity=0.8) for v in [2.95, 3.0, 2.92, 2.98, 3.02]]).arrange(RIGHT, buff=0.3, aligned_edge=DOWN)
        bars.move_to(LEFT * 1.0 + DOWN * 0.3).align_to(ceil, UP).shift(DOWN * 0.2)
        il = T("illustrative heights", 20, DIM).next_to(bars, DOWN, buff=0.2)
        self.go(s, 0, Write(h), Create(ceil), FadeIn(cl), LaggedStart(*[GrowFromEdge(b, DOWN) for b in bars], lag_ratio=0.1), FadeIn(il), rt=1.1)
        m = VGroup(T("top models on MMLU:", 26, GOLD), T("over 90%", 30, GOLD), T("multiple choice, 57 subjects", 22, DIM)).arrange(DOWN, buff=0.12, aligned_edge=LEFT).shift(RIGHT * 4.2 + UP * 0.6)
        self.go(s, 1, FadeIn(m), rt=0.6)
        lg = T("MMLU Pro, AIME 2025: filed under legacy evals", 26, VIOLET).to_edge(DOWN, buff=0.5)
        self.go(s, 2, FadeIn(lg), rt=0.5)
        self.close(s)

        # 6 · Contamination
        s = "leak"; self.title(6, "Contamination")
        tq = node("Test questions", GOLD, w=3.2).shift(LEFT * 3.6 + UP * 1.2)
        tr = node("Training a model", BLUE, w=3.4).shift(RIGHT * 3.4 + UP * 1.2)
        la = DashedLine(tq.get_right() + RIGHT * 0.1, tr.get_left() + LEFT * 0.1, color=RED, stroke_width=3).add_tip(tip_length=0.25)
        lt = T("leak into training data: memory, not skill", 24, RED).next_to(VGroup(tq, tr), DOWN, buff=0.3)
        self.go(s, 0, FadeIn(tq), FadeIn(tr), Create(la), FadeIn(lt), rt=0.9)
        bars = VGroup(Rectangle(width=1.0, height=2.4, stroke_width=0, fill_color=BLUE, fill_opacity=0.8),
                      Rectangle(width=1.0, height=1.9, stroke_width=0, fill_color=RED, fill_opacity=0.8)).arrange(RIGHT, buff=0.6, aligned_edge=DOWN).shift(DOWN * 1.4 + LEFT * 2.0)
        bl = VGroup(T("old test", 22, BLUE).next_to(bars[0], DOWN, buff=0.1), T("GSM1k", 22, RED).next_to(bars[1], DOWN, buff=0.1))
        dr = T("fresh look-alike math: down by up to 8 points", 26, RED).next_to(bars, RIGHT, buff=0.6)
        self.go(s, 1, GrowFromEdge(bars[0], DOWN), FadeIn(bl[0]), rt=0.5)
        self.mid(s, 1, 0.5, GrowFromEdge(bars[1], DOWN), FadeIn(bl[1]), FadeIn(dr), rt=0.6)
        nw = T("new questions, the same kind, lower marks", 24, GOLD).next_to(dr, DOWN, buff=0.25, aligned_edge=LEFT)
        self.go(s, 2, FadeIn(nw), rt=0.5)
        self.close(s)

        # 7 · Tests for instructions
        s = "follow"; self.title(7, "Tests for instructions")
        h = T("IFEval: checks that code can verify", 32, INK).shift(UP * 2.4)
        n = T("about 500 prompts, 25 kinds of instruction", 26, DIM).next_to(h, DOWN, buff=0.2)
        self.go(s, 0, Write(h), FadeIn(n), rt=0.8)
        rp = node("One reply", INK, w=2.6).shift(LEFT * 4.0 + DOWN * 0.1)
        cc = node("Code checks the reply", GREEN, w=4.0).shift(RIGHT * 0.2 + DOWN * 0.1)
        rl = T("more than 400 words?", 26, GOLD).next_to(cc, RIGHT, buff=0.4)
        self.go(s, 1, FadeIn(rp), FadeIn(cc), Create(arr(rp, cc)), FadeIn(rl), rt=0.7)
        sm = T("the same reply, always the same score", 24, GREEN).next_to(cc, DOWN, buff=0.3)
        self.mid(s, 1, 0.55, FadeIn(sm), rt=0.4)
        ib = T("IFBench: most models overfit to common instructions; worse on new kinds", 26, RED).to_edge(DOWN, buff=0.5)
        self.go(s, 2, Write(ib), rt=0.9)
        self.close(s)

        # 8 · A shortlist, not a pick
        s = "guard"; self.title(8, "A shortlist, not a pick")
        a = card("Benchmarks", ["build a shortlist"], BLUE, w=4.4)
        b = card("Your own tests", ["make the final pick"], GREEN, w=4.4)
        VGroup(a, b).arrange(RIGHT, buff=1.2).shift(UP * 0.8)
        ab = arr(a, b, buff=0.15)
        self.go(s, 0, FadeIn(a), FadeIn(b), GrowArrow(ab), rt=0.7)
        k = T("Start with checks that code can verify: the lesson Code checks", 28, GOLD).shift(DOWN * 1.2)
        self.go(s, 1, FadeIn(k), rt=0.6)
        self.wait(3)  # no keyframe in the last 1.6 s
        self.close(s)

        # 9 · The moral
        s = "moral"; self.title(9, "The moral")
        q = T("Fifty-eight against fifty, on your tickets? The score cannot tell you.", 30, INK).shift(UP * 2.3)
        self.go(s, 0, Write(q), rt=0.9)
        rows = numbered([("a general test that gets old", INK), ("good for a shortlist", GREEN), ("saturation and leaks limit it", RED)], size=30).shift(UP * 0.1)
        self.go(s, 1, LaggedStart(*[FadeIn(x, shift=RIGHT * 0.2) for x in rows], lag_ratio=0.5), rt=1.4)
        n = T("Next: what arena votes can tell you", 26, VIOLET).to_edge(DOWN, buff=0.5)
        self.go(s, 2, FadeIn(n), rt=0.4)
        self.close(s)
