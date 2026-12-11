"""3Blue1Brown-style twin of "Making data with an LLM, and distillation" (w11d9-synth), Manim CE with LaTeX.
Each scene waits for its narration lines by their start times in the timeline, and is padded to its exact length.
From the lesson: three moves (new messages, rewrites, Self-Instruct pairs); check, then filter; model collapse (Shumailov and
colleagues); distillation in three steps; as of October 2026 the OpenAI, Anthropic and Google terms forbid output for competing
models; Llama 3.1 allows training on outputs (shared models named Llama...); Qwen 3.5 uses Apache 2.0.
The rare-question counts in the collapse picture (6, then fewer) are only a picture.
render: TIMELINE=.../w11d9-synth.timeline.json manim -r 2560,1440 --fps 30 w11d9-synth.manim.py SynthData"""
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




class SynthData(Scene):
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
        # 1 · Who checks the new rows?
        s = "pickup"; self.title(1, "Who checks the new rows?")
        llm = node("an LLM", VIOLET, w=2.4).shift(LEFT * 3.6 + UP * 0.8)
        nr = node("more rows, when the logs are thin", GOLD, w=5.0).shift(RIGHT * 2.2 + UP * 0.8)
        q = T("Who checks them? Can you train on them at all?", 32, RED).shift(DOWN * 1.2)
        self.go(s, 0, FadeIn(llm), FadeIn(nr), Create(arrow(llm.get_right(), nr.get_left())), rt=0.8)
        self.mid(s, 0, 0.5, Write(q), rt=0.8)
        self.close(s)

        # 2 · Three common moves
        s = "moves"; self.title(2, "Three common moves")
        r = rows([("1. new messages: short, angry, typos", GOLD), ("2. rewrites: same meaning, new words", GREEN), ("3. whole instruction and response pairs: the Self-Instruct paper", BLUE)], 30, 0.45).shift(UP * 0.3)
        self.go(s, 0, FadeIn(r[0], shift=RIGHT * 0.2), rt=0.5)
        ex = VGroup(T("``card no work''", 24, DIM), T("``WHY was I charged TWICE''", 24, DIM), T("``refnd plz''", 24, DIM)).arrange(RIGHT, buff=0.6).next_to(r, DOWN, buff=0.6)
        self.mid(s, 0, 0.5, FadeIn(ex), rt=0.5)
        self.go(s, 1, FadeIn(r[1], shift=RIGHT * 0.2), rt=0.5)
        self.mid(s, 1, 0.55, FadeIn(r[2], shift=RIGHT * 0.2), rt=0.5)
        self.close(s)

        # 3 · Inputs and outputs
        s = "differ"; self.title(3, "Inputs and outputs")
        h = T("Building a test set: generate inputs, never expected outputs", 28, INK).shift(UP * 2.4)
        a = VGroup(node("test set: inputs only", BLUE, w=4.0), node("training rows: the label too", GOLD, w=4.0)).arrange(RIGHT, buff=1.4).shift(UP * 0.8)
        self.go(s, 0, Write(h), FadeIn(a[0]), rt=0.9)
        self.mid(s, 0, 0.6, FadeIn(a[1]), rt=0.5)
        b1 = T("a bad eval case: one wrong score", 28, GOLD).next_to(a[0], DOWN, buff=0.6)
        b2 = T("a bad training case: every later answer", 28, RED).next_to(a[1], DOWN, buff=0.6)
        self.go(s, 1, FadeIn(b1), rt=0.5)
        self.mid(s, 1, 0.5, FadeIn(b2), rt=0.5)
        self.close(s)

        # 4 · Check, then filter
        s = "checks"; self.title(4, "Check, then filter")
        g = node("generated rows", VIOLET, w=3.0).shift(LEFT * 5.0 + UP * 0.6)
        ck = VGroup(*[node(t, BLUE, w=3.8, h=0.6, size=22) for t in ["a rule: one of the six labels", "a match against your docs", "an LLM judge", "a person, on a sample"]]).arrange(DOWN, buff=0.15).shift(LEFT * 0.8 + UP * 0.6)
        cl = T("check", 26, BLUE).next_to(ck, UP, buff=0.2)
        self.go(s, 0, FadeIn(g), FadeIn(cl), Create(arrow(g.get_right(), ck.get_left())), rt=0.6)
        self.mid(s, 0, 0.2, LaggedStart(*[FadeIn(c) for c in ck], lag_ratio=0.5), rt=2.0)
        dr = rows([("drop: fails a check", RED), ("drop: near copies", RED), ("drop: close to an eval set", RED)], 24, 0.2).shift(RIGHT * 4.2 + UP * 0.9)
        out = node("checked rows", GREEN, w=2.8).next_to(dr, DOWN, buff=0.4)
        fl = T("filter", 26, RED).next_to(dr, UP, buff=0.2)
        self.go(s, 1, FadeIn(fl), Create(arrow(ck.get_right(), dr.get_left())), LaggedStart(*[FadeIn(d) for d in dr], lag_ratio=0.4), rt=1.2)
        self.play(FadeIn(out), run_time=0.4)
        self.close(s)

        # 5 · A helper writes questions
        s = "analogy"; self.title(5, "A helper writes questions")
        hp = T("a helper writes new questions", 28, VIOLET).shift(LEFT * 3.2 + UP * 2.0)
        sc = T("someone checks each answer", 28, GREEN).shift(RIGHT * 3.2 + UP * 2.0)
        self.go(s, 0, FadeIn(hp), rt=0.5)
        self.mid(s, 0, 0.6, FadeIn(sc), rt=0.5)
        decks = VGroup()
        for k, n in enumerate([6, 6, 6]):
            d = VGroup(*[Square(0.3, stroke_width=0, fill_color=BLUE, fill_opacity=0.6) for _ in range(18)] + [Square(0.3, stroke_width=0, fill_color=GOLD, fill_opacity=0.9) for _ in range(n)]).arrange_in_grid(4, 6, buff=0.05)
            decks.add(VGroup(d, T(f"deck {k + 1}", 22, INK).next_to(d, DOWN, buff=0.15)))
        decks.arrange(RIGHT, buff=1.0).shift(DOWN * 0.4)
        rl = T("gold: rare questions", 22, GOLD).next_to(decks, DOWN, buff=0.3)
        g = T("Pause and guess: what happens to the rare questions?", 28, VIOLET).to_edge(DOWN, buff=0.35)
        self.go(s, 1, FadeIn(decks[0]), FadeIn(rl), rt=0.5)
        self.mid(s, 1, 0.25, FadeIn(decks[1]), rt=0.4)
        self.mid(s, 1, 0.45, FadeIn(decks[2]), rt=0.4)
        self.mid(s, 1, 0.7, Write(g), rt=0.7)
        self.close(s)

        # 6 · Model collapse
        s = "collapse"; self.title(6, "Model collapse")
        bs = VGroup(*[Rectangle(width=1.2, height=h, stroke_width=0, fill_color=GOLD, fill_opacity=0.85) for h in [2.4, 1.2, 0.4]]).arrange(RIGHT, buff=1.0, aligned_edge=DOWN).shift(LEFT * 3.0 + DOWN * 1.0)
        bl = VGroup(*[T(f"round {i}", 22, INK).next_to(b, DOWN, buff=0.15) for i, b in enumerate(bs, 1)])
        yl = T("rare cases in the data", 22, GOLD).next_to(bs, UP, buff=0.5)
        c = T("a model writes common cases more often", 28, INK).shift(UP * 2.3)
        self.go(s, 0, FadeIn(c), FadeIn(yl), GrowFromEdge(bs[0], DOWN), FadeIn(bl[0]), rt=0.7)
        self.mid(s, 0, 0.35, GrowFromEdge(bs[1], DOWN), FadeIn(bl[1]), rt=0.6)
        self.mid(s, 0, 0.65, GrowFromEdge(bs[2], DOWN), FadeIn(bl[2]), rt=0.6)
        r = rows([("Model collapse: Shumailov and colleagues", RED), ("keep real data as the core", GREEN), ("tag the synthetic rows", GREEN)], 28, 0.3).shift(RIGHT * 3.4 + DOWN * 0.2)
        self.go(s, 1, FadeIn(r[0]), rt=0.5)
        self.mid(s, 1, 0.5, FadeIn(r[1:]), rt=0.5)
        self.close(s)

        # 7 · Distillation
        s = "distill"; self.title(7, "Distillation")
        h = T("Distillation: a small model learns to copy a big one", 32, GOLD).shift(UP * 2.4)
        st = VGroup(*[node(t, c, w=6.4, h=0.7, size=24) for t, c in [("1. big model: the prompt passes your eval", BLUE), ("2. real, scrubbed inputs: keep passing outputs", GOLD), ("3. small model: fine-tuned on the pairs", GREEN)]]).arrange(DOWN, buff=0.3).shift(LEFT * 1.2 + DOWN * 0.1)
        ev = node("the same eval", VIOLET, w=2.6, h=2.6).next_to(st, RIGHT, buff=0.6)
        self.go(s, 0, Write(h), FadeIn(st[0]), rt=0.9)
        self.go(s, 1, FadeIn(st[1]), rt=0.5)
        self.mid(s, 1, 0.5, FadeIn(st[2]), FadeIn(ev), rt=0.6)
        self.close(s)

        # 8 · Read the terms
        s = "terms"; self.title(8, "Read the terms")
        t = node("the obvious teacher: the best hosted model", BLUE, w=6.2).shift(UP * 1.6)
        y = node("your small model", GREEN, w=3.2).shift(DOWN * 1.0)
        a = arrow(t.get_bottom(), y.get_top())
        self.go(s, 0, FadeIn(t), FadeIn(y), GrowArrow(a), rt=0.7)
        rd = T("read them first", 26, GOLD).next_to(a, RIGHT, buff=0.3)
        self.mid(s, 0, 0.55, FadeIn(rd), rt=0.4)
        n = T("As of October 2026: no output to build models that compete", 28, RED).to_edge(DOWN, buff=0.8)
        self.go(s, 1, FadeIn(n), Create(Cross(a, stroke_color=RED, stroke_width=5, scale_factor=0.4)), rt=0.6)
        self.close(s)

        # 9 · Open models differ
        s = "open"; self.title(9, "Open models differ")
        h = T("Open models differ", 34, INK).shift(UP * 2.4)
        l = VGroup(node("Llama 3.1", BLUE, w=3.0), rows([("you may train on its outputs", GREEN), ("a shared model: its name starts with ``Llama''", GOLD)], 24, 0.15)).arrange(DOWN, buff=0.3).shift(LEFT * 3.4 + UP * 0.2)
        q = VGroup(node("Qwen 3.5: Apache 2.0", GREEN, w=4.0), rows([("Apache 2.0: few limits", GREEN), ("the base model in Build: small fine-tune", INK)], 24, 0.15)).arrange(DOWN, buff=0.3).shift(RIGHT * 3.4 + UP * 0.2)
        self.go(s, 0, FadeIn(h), FadeIn(l), rt=0.8)
        self.go(s, 1, FadeIn(q), rt=0.7)
        self.close(s)

        # 10 · Ask your legal team
        s = "guard"; self.title(10, "Ask your legal team")
        a = T("a small internal classifier: does it compete?", 30, GOLD).shift(UP * 1.8)
        b = T("no terms define the word", 28, RED).shift(UP * 0.7)
        c = node("your legal team", BLUE, w=3.4).shift(DOWN * 0.5)
        d = T("a lesson is not legal advice", 26, DIM).shift(DOWN * 1.7)
        self.go(s, 0, FadeIn(a), rt=0.5)
        self.mid(s, 0, 0.3, FadeIn(b), rt=0.4)
        self.mid(s, 0, 0.5, FadeIn(c), rt=0.4)
        self.mid(s, 0, 0.75, FadeIn(d), rt=0.4)
        self.close(s)

        # 11 · The moral
        s = "moral"; self.title(11, "The moral")
        r = rows([("check every label", GREEN), ("real data at the core", GREEN), ("read the terms of the teacher", GOLD)], 32, 0.35).shift(UP * 0.8)
        self.go(s, 0, LaggedStart(*[FadeIn(x, shift=RIGHT * 0.2) for x in r], lag_ratio=0.6), rt=2.0)
        n = T("Next: the pipeline, in a fixed order", 28, VIOLET).to_edge(DOWN, buff=0.7)
        self.mid(s, 0, 0.65, FadeIn(n), rt=0.5)
        self.close(s)
