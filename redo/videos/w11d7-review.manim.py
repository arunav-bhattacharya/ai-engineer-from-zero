"""3Blue1Brown-style twin of "Fine-tune it, or not?" (w11d7-review), Manim CE with LaTeX.
Each scene waits for its narration lines by their start times in the timeline, and is padded to its exact length.
Facts from the lesson: a prompt with a few examples, scored on held-out cases, is the baseline; fees change every quarter;
facts on the shelf (RAG), habits in the weights (a LoRA adapter, after the baseline); Llama 3.1 8B: 16 GB of weights,
131,072 bytes of KV cache per token, so one user at 128k tokens needs 16 GiB; OpenAI stops new fine-tuning jobs in
December 2026; an adapter fits one base model.
render: TIMELINE=.../w11d7-review.timeline.json manim -r 2560,1440 --fps 30 w11d7-review.manim.py FineTuneOrNot"""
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




class FineTuneOrNot(Scene):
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
        # 1 · The question
        s = "ask"; self.title(1, "The question")
        a = T("``What is the late fee?''", 28, INK).shift(LEFT * 3.0 + UP * 1.6)
        b = T("``The late fee is 25 dollars.''", 28, GREEN).shift(RIGHT * 2.6 + UP * 0.8)
        q = T("Do we fine-tune a model so that the bot knows our fees?", 28, GOLD).shift(DOWN * 0.6)
        self.go(s, 0, FadeIn(a), FadeIn(b), rt=0.5)
        self.mid(s, 0, 0.45, Write(q), rt=0.9)
        y = T("Many people say yes at once", 26, RED).shift(DOWN * 1.6)
        self.go(s, 1, FadeIn(y), rt=0.4)
        w = T("What is the better first answer?", 28, VIOLET).to_edge(DOWN, buff=0.5)
        self.go(s, 2, FadeIn(w), rt=0.4)
        self.close(s)

        # 2 · What you know
        s = "familiar"; self.title(2, "What you know")
        b, ar = chain(["a prompt", "a few examples", "score on held-out cases"], [BLUE, VIOLET, GOLD], w=3.4, buff=0.6, size=24)
        VGroup(b, ar).shift(UP * 0.8)
        self.go(s, 0, FadeIn(b[0]), rt=0.4)
        self.go(s, 1, FadeIn(b[1]), Create(ar[0]), rt=0.4)
        self.mid(s, 1, 0.6, FadeIn(b[2]), Create(ar[1]), rt=0.4)
        bl = T("the baseline: the score to beat, on the same cases", 28, GREEN).shift(DOWN * 1.2)
        self.go(s, 2, FadeIn(bl), rt=0.5)
        self.close(s)

        # 3 · Train the fees?
        s = "break"; self.title(3, "Train the fees?")
        h = T("The obvious fix: train the fees into the weights", 28, GOLD).shift(UP * 2.4)
        tr = node("training rows: the fees", BLUE, w=4.0).shift(LEFT * 3.6 + UP * 1.0)
        md = node("the model", VIOLET, w=2.6).shift(RIGHT * 2.0 + UP * 1.0)
        self.go(s, 0, Write(h), FadeIn(tr), FadeIn(md), Create(arrow(tr.get_right(), md.get_left())), rt=0.9)
        o = T("``The late fee is 25 dollars.''", 24, GREEN).next_to(md, DOWN, buff=0.3)
        self.go(s, 1, FadeIn(o), rt=0.4)
        ch = T("the fees change every quarter", 24, RED).next_to(tr, DOWN, buff=0.3)
        self.mid(s, 1, 0.6, FadeIn(ch), rt=0.4)
        r = rows([("new rows · a new run · a new eval", INK), ("the old fee still sits in the weights", RED)], 24, 0.2).shift(DOWN * 0.9)
        self.go(s, 2, FadeIn(r[0]), rt=0.4)
        self.mid(s, 2, 0.6, FadeIn(r[1]), rt=0.4)
        w = T("We own a retrain every quarter", 28, RED).to_edge(DOWN, buff=0.4)
        self.go(s, 3, FadeIn(w), rt=0.5)
        self.close(s)

        # 4 · A new hire
        s = "analogy"; self.title(4, "A new hire")
        hire = VGroup(person(GOLD, 0.3), T("the new hire", 22, GOLD)).arrange(DOWN, buff=0.15).shift(UP * 1.3)
        trn = T("trainer: greet, label, format", 22, BLUE).next_to(hire, LEFT, buff=1.0)
        self.go(s, 0, FadeIn(hire), FadeIn(trn), Create(arrow(trn.get_right(), hire.get_left())), rt=0.7)
        hb = node("the fee handbook", GREEN, w=3.0, size=24).next_to(hire, RIGHT, buff=1.0)
        self.go(s, 1, FadeIn(hb), Create(arrow(hire.get_right(), hb.get_left())), rt=0.5)
        mp = rows([("the hire = the model", INK), ("habit training = a LoRA adapter", INK), ("the handbook = RAG", INK), ("the contractor from an agency = a closed API", INK), ("training fits one hire, one base", INK)], 22, 0.12).shift(DOWN * 1.2)
        self.go(s, 2, FadeIn(mp[0]), FadeIn(mp[1]), FadeIn(mp[2]), rt=0.6)
        self.go(s, 3, FadeIn(mp[3]), rt=0.4)
        self.go(s, 4, FadeIn(mp[4]), rt=0.4)
        wb = T("Where it breaks: a model serves many at once", 22, DIM).to_edge(DOWN, buff=0.3)
        self.go(s, 5, FadeIn(wb), rt=0.4)
        self.close(s)

        # 5 · Make a guess
        s = "predict"; self.title(5, "Make a guess")
        h = T("Llama 3.1 8B in bf16", 28, INK).shift(UP * 2.4)
        mem = Rectangle(width=10, height=0.7, color=DIM).shift(UP * 0.9)
        w = Rectangle(width=10 * 16 / 48, height=0.7, stroke_width=0, fill_color=BLUE, fill_opacity=0.6).align_to(mem, LEFT).align_to(mem, UP)
        wl = T("weights: 16 GB", 22, INK).move_to(w)
        ml = T("GPU memory", 20, DIM).next_to(mem, UP, buff=0.12).align_to(mem, LEFT)
        self.go(s, 0, FadeIn(h), Create(mem), FadeIn(ml), FadeIn(w), FadeIn(wl), rt=0.7)
        kv = T("KV cache: 131,072 bytes a token", 26, GOLD).shift(DOWN * 0.3)
        self.go(s, 1, FadeIn(kv), rt=0.4)
        g = T("Pause and guess: 1 user at 128k tokens?", 28, VIOLET).shift(DOWN * 1.2)
        self.go(s, 2, Write(g), rt=0.7)
        u1 = Rectangle(width=10 * 16 / 48, height=0.7, stroke_width=0, fill_color=GOLD, fill_opacity=0.6).next_to(w, RIGHT, buff=0)
        u2 = Rectangle(width=10 * 16 / 48, height=0.7, stroke_width=0, fill_color=RED, fill_opacity=0.6).next_to(u1, RIGHT, buff=0)
        l1 = T("1 user: 16 GiB", 22, INK).move_to(u1); l2 = T("a second user: 16 GiB more", 20, INK).move_to(u2)
        e = MathTex(r"131{,}072 \text{ bytes} \times 131{,}072 \text{ tokens} = 16 \text{ GiB}", font_size=36, color=GOLD).shift(DOWN * 2.3)
        self.go(s, 3, FadeOut(g), FadeIn(u1), FadeIn(l1), Write(e), rt=0.7)
        self.mid(s, 3, 0.6, FadeIn(u2), FadeIn(l2), rt=0.5)
        self.close(s)

        # 6 · Name it
        s = "name"; self.title(6, "Name it")
        h = T("Facts on the shelf, habits in the weights", 34, GOLD).shift(UP * 2.3)
        self.go(s, 0, Write(h), rt=0.9)
        f = node("facts change: RAG", GREEN, w=3.8).shift(LEFT * 3.2 + UP * 0.6)
        hb = node("habits: a LoRA adapter", VIOLET, w=3.8).shift(RIGHT * 3.2 + UP * 0.6)
        ab = T("only after the baseline", 22, VIOLET).next_to(hb, DOWN, buff=0.2)
        self.go(s, 1, FadeIn(f), rt=0.4)
        self.mid(s, 1, 0.5, FadeIn(hb), FadeIn(ab), rt=0.5)
        m = T("add up memory for every user, before you serve", 26, INK).shift(DOWN * 1.5)
        self.go(s, 2, FadeIn(m), rt=0.5)
        self.close(s)

        # 7 · Three limits
        s = "guard"; self.title(7, "Three limits")
        h = T("Do we always fine-tune the habits? No.", 30, GOLD).shift(UP * 2.4)
        self.go(s, 0, Write(h), rt=0.8)
        r = rows([("1. beat the baseline on held-out rows; split by customer", INK), ("2. December 2026: no new OpenAI fine-tuning jobs", INK), ("3. one adapter, one base model", INK)], 28, 0.4).shift(DOWN * 0.2)
        for i in range(3):
            self.go(s, i + 1, FadeIn(r[i]), rt=0.5)
        self.close(s)

        # 8 · The moral
        s = "moral"; self.title(8, "The moral")
        q = T("Do we fine-tune a model so that the bot knows our fees?", 26, DIM).shift(UP * 2.3)
        self.go(s, 0, FadeIn(q), rt=0.5)
        a = T("fees are facts: on the shelf, with RAG", 28, GREEN).shift(UP * 1.2)
        self.go(s, 1, FadeIn(a), rt=0.4)
        b = rows([("a habit: only if it beats the baseline", VIOLET), ("size the memory, then serve", BLUE)], 28, 0.25).shift(UP * 0.0)
        self.go(s, 2, FadeIn(b), rt=0.5)
        m = T("Measure first, and keep facts on the shelf", 32, GOLD).to_edge(DOWN, buff=0.8)
        self.go(s, 3, Write(m), rt=0.8)
        self.close(s)
