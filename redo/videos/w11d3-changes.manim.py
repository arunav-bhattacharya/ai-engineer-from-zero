"""3Blue1Brown-style twin of "What fine-tuning changes" (w11d3-changes), Manim CE with LaTeX.
Each scene waits for its narration lines by their start times in the timeline, and is padded to its exact length.
From the lesson: the label pattern is in all 200 examples, the fee in only 3; fine-tune for habits, RAG for facts;
SFT copies examples, DPO learns from better and worse pairs, RFT learns from a grader. The fees ($15 policy, $35 answer) are made up.
render: TIMELINE=.../w11d3-changes.timeline.json manim -r 2560,1440 --fps 30 w11d3-changes.manim.py WhatTuningChanges"""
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




class WhatTuningChanges(Scene):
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
        bot = VGroup(person(BLUE, 0.35), T("the support bot", 26, BLUE)).arrange(DOWN, buff=0.15).shift(LEFT * 4.8 + UP * 0.8)
        p1 = node("wrong label", RED, w=3.0, h=0.7, size=26).shift(LEFT * 1.4 + UP * 1.4)
        p2 = node("new late fee: unknown", RED, w=3.6, h=0.7, size=26).shift(LEFT * 1.1 + UP * 0.2)
        self.go(s, 0, FadeIn(bot), FadeIn(p1), rt=0.6)
        self.mid(s, 0, 0.55, FadeIn(p2), rt=0.5)
        f = T("Fine-tune it, and fix both!", 32, GOLD).shift(RIGHT * 3.6 + UP * 0.8).to_edge(RIGHT, buff=0.6)
        f.next_to(VGroup(p1, p2), RIGHT, buff=0.6)
        self.go(s, 1, FadeIn(f), rt=0.5)
        q = T("Will one fine-tune fix both problems?", 34, INK).shift(DOWN * 1.4)
        self.go(s, 2, Write(q), rt=0.8)
        a = T("one yes, one no", 34, VIOLET).next_to(q, DOWN, buff=0.4)
        self.go(s, 3, FadeIn(a), rt=0.5)
        self.close(s)

        # 2 · Three ways to change a model
        s = "familiar"; self.title(2, "Three ways to change a model")
        app = node("your app", INK, w=2.2).shift(LEFT * 5.0)
        m = node("the model", BLUE, w=2.6, h=1.4).shift(RIGHT * 0.8)
        self.go(s, 0, FadeIn(app), FadeIn(m), rt=0.6)
        a1 = arrow(app.get_right() + UP * 0.3, m.get_left() + UP * 0.3); a2 = arrow(app.get_right() + DOWN * 0.3, m.get_left() + DOWN * 0.3)
        l1 = T("prompting: what you send", 26, GOLD).next_to(a1, UP, buff=0.15)
        l2 = T("RAG: what the model reads", 26, GREEN).next_to(a2, DOWN, buff=0.15)
        self.go(s, 1, GrowArrow(a1), FadeIn(l1), rt=0.6)
        self.mid(s, 1, 0.5, GrowArrow(a2), FadeIn(l2), rt=0.6)
        ex = node("your examples", VIOLET, w=3.0).next_to(m, UP, buff=1.0)
        a3 = arrow(ex.get_bottom(), m.get_top(), VIOLET)
        l3 = T("fine-tuning: the weights move", 24, VIOLET).next_to(m, RIGHT, buff=0.3)
        self.go(s, 2, FadeIn(ex), GrowArrow(a3), rt=0.6)
        self.mid(s, 2, 0.55, FadeIn(l3), Wiggle(m), rt=0.8)
        q = T("What exactly does training keep?", 32, INK).to_edge(DOWN, buff=0.5)
        self.go(s, 3, Write(q), rt=0.7)
        self.close(s)

        # 3 · One training set for both?
        s = "break"; self.title(3, "One training set for both?")
        h = T("The plan: one training set for both", 32, GOLD).shift(UP * 2.4)
        lm = node("labeled messages", BLUE, w=3.2).shift(LEFT * 4.2 + UP * 0.8)
        fp = node("the fee policy", GOLD, w=3.2).shift(LEFT * 4.2 + DOWN * 0.6)
        m = node("the model", INK, w=2.6, h=1.2).shift(LEFT * 0.2 + UP * 0.1)
        self.go(s, 0, Write(h), FadeIn(lm), FadeIn(fp), FadeIn(m), Create(arrow(lm.get_right(), m.get_left())), Create(arrow(fp.get_right(), m.get_left())), rt=1.0)
        ok = T("labels: right almost every time", 28, GREEN).shift(RIGHT * 3.6 + UP * 0.8)
        ck = MathTex(r"\checkmark", color=GREEN, font_size=50).next_to(ok, LEFT, buff=0.2)
        self.go(s, 1, FadeIn(ok), FadeIn(ck), rt=0.6)
        ans = T("``The late fee is $35.''", 28, RED).shift(RIGHT * 3.6 + DOWN * 0.6)
        xx = MathTex(r"\times", color=RED, font_size=50).next_to(ans, LEFT, buff=0.2)
        self.go(s, 2, FadeIn(ans), FadeIn(xx), rt=0.6)
        e = T("One fix worked, and one fix broke.", 32, VIOLET).to_edge(DOWN, buff=0.5)
        self.go(s, 3, Write(e), rt=0.7)
        self.close(s)

        # 4 · A new support agent
        s = "analogy"; self.title(4, "A new support agent")
        ag = VGroup(person(VIOLET, 0.35), T("a new support agent", 26, VIOLET)).arrange(DOWN, buff=0.15).shift(UP * 1.2)
        tk = VGroup(*[Rectangle(width=0.4, height=0.5, color=BLUE, fill_opacity=0.25) for _ in range(8)]).arrange(RIGHT, buff=0.06).next_to(ag, LEFT, buff=0.8)
        tl = T("past tickets", 24, BLUE).next_to(tk, DOWN, buff=0.15)
        self.go(s, 0, FadeIn(ag), LaggedStart(*[FadeIn(t) for t in tk], lag_ratio=0.1), FadeIn(tl), rt=1.0)
        rl = T("the right label", 26, GREEN).next_to(ag, RIGHT, buff=1.0).shift(UP * 0.3)
        self.go(s, 1, FadeIn(rl), Create(arrow(ag.get_right(), rl.get_left(), GREEN)), rt=0.6)
        hf = T("a fee from three tickets: half remembered", 26, GOLD).next_to(rl, DOWN, buff=0.4).align_to(rl, LEFT)
        hf.shift(LEFT * 0.4)
        self.go(s, 2, FadeIn(hf), rt=0.5)
        mp = rows([("the practice = fine-tuning", INK), ("the tickets = your examples", INK), ("the habit = the label set", INK), ("the binder = RAG", GREEN)], 26, 0.15).shift(DOWN * 1.3 + LEFT * 2.6)
        self.go(s, 3, LaggedStart(*[FadeIn(x) for x in mp], lag_ratio=0.6), rt=2.4)
        br = VGroup(T("Where it breaks: a person learns a new fee from one email.", 24, RED), T("A model needs another training run.", 24, RED)).arrange(DOWN, buff=0.12, aligned_edge=LEFT).next_to(mp, RIGHT, buff=0.8, aligned_edge=UP)
        self.go(s, 4, FadeIn(br), rt=0.5)
        self.close(s)

        # 5 · Make a guess
        s = "predict"; self.title(5, "Make a guess")
        nl = NumberLine(x_range=[0, 1, 0.1], length=10, color=DIM).shift(DOWN * 0.3)
        w = Dot(nl.n2p(0.1), color=GOLD, radius=0.15); wl = T("one weight", 26, GOLD).next_to(w, UP, buff=0.3)
        self.go(s, 0, Create(nl), FadeIn(w), FadeIn(wl), rt=0.7)
        lp = T("the label pattern: in all 200 examples", 28, BLUE).shift(UP * 2.0 + LEFT * 2.6)
        fe = T("the fee: in only 3 examples", 28, RED).next_to(lp, DOWN, buff=0.25).align_to(lp, LEFT)
        self.go(s, 1, FadeIn(lp), rt=0.5)
        self.mid(s, 1, 0.6, FadeIn(fe), rt=0.5)
        g = T("Pause: which one moves the weight more?", 30, VIOLET).to_edge(DOWN, buff=1.0)
        self.go(s, 2, Write(g), rt=0.7)
        pushes = VGroup(*[Arrow(nl.n2p(0.1 + 0.035 * i) + DOWN * 0.5, nl.n2p(0.1 + 0.035 * (i + 1)) + DOWN * 0.5, buff=0, color=BLUE, stroke_width=3, max_tip_length_to_length_ratio=0.5) for i in range(22)])
        h1 = T("200 tiny pushes: a habit", 28, BLUE).to_edge(DOWN, buff=1.0)
        self.go(s, 3, FadeOut(g), LaggedStart(*[GrowArrow(p) for p in pushes], lag_ratio=0.1), w.animate.move_to(nl.n2p(0.87)), wl.animate.next_to(nl.n2p(0.87), UP, buff=0.45), rt=1.6)
        self.play(FadeIn(h1), run_time=0.4)
        fd = Dot(nl.n2p(0.1), color=RED, radius=0.12)
        fp = VGroup(*[Arrow(nl.n2p(0.1 + 0.035 * i) + DOWN * 1.0, nl.n2p(0.1 + 0.035 * (i + 1)) + DOWN * 1.0, buff=0, color=RED, stroke_width=3, max_tip_length_to_length_ratio=0.5) for i in range(3)])
        h2 = T("3 pushes: a blur, no source", 28, RED).to_edge(DOWN, buff=0.4)
        self.go(s, 4, LaggedStart(*[GrowArrow(p) for p in fp], lag_ratio=0.3), FadeIn(h2), rt=0.8)
        self.close(s)

        # 6 · Name it
        s = "name"; self.title(6, "Name it")
        r = T("Fine-tune for habits, and use RAG for facts.", 36, GOLD).shift(UP * 2.3)
        self.go(s, 0, Write(r), rt=1.0)
        hb = VGroup(node("fine-tune: habits", VIOLET, w=3.8), T("syntax, style, rules", 26, VIOLET)).arrange(DOWN, buff=0.2)
        fc = VGroup(node("RAG: facts", GREEN, w=3.8), T("fees, cutoff times", 26, GREEN)).arrange(DOWN, buff=0.2)
        VGroup(hb, fc).arrange(RIGHT, buff=1.6).shift(UP * 0.6)
        self.go(s, 1, FadeIn(hb), FadeIn(fc), rt=0.7)
        kinds = VGroup(*[node(t, BLUE, w=3.8, h=0.7, size=24) for t in ["SFT: copies examples", "DPO: better and worse pairs", "RFT: learns from a grader"]]).arrange(RIGHT, buff=0.3).shift(DOWN * 1.5)
        self.go(s, 2, FadeIn(kinds[0]), rt=0.5)
        self.mid(s, 2, 0.4, FadeIn(kinds[1]), rt=0.5)
        self.mid(s, 2, 0.75, FadeIn(kinds[2]), rt=0.5)
        self.close(s)

        # 7 · Its limits
        s = "guard"; self.title(7, "Its limits")
        h = T("Fine-tune every habit? Not always.", 34, GOLD).shift(UP * 2.4)
        steps = VGroup(*[node(t, c, w=2.6, h=0.7, size=24) for t, c in [("1. eval set", GREEN), ("2. prompting", BLUE), ("3. RAG for facts", BLUE), ("4. fine-tune", VIOLET)]]).arrange(RIGHT, buff=0.35).shift(UP * 1.2)
        self.go(s, 0, Write(h), FadeIn(steps), rt=0.8)
        r = rows([("no evals: no way to tell", RED), ("documents are not input and output pairs", RED), ("a new base model: train again", RED)], 28, 0.35).shift(DOWN * 0.8)
        self.go(s, 1, FadeIn(r[0], shift=RIGHT * 0.2), Indicate(steps[0], color=GREEN), rt=0.7)
        self.go(s, 2, FadeIn(r[1], shift=RIGHT * 0.2), rt=0.5)
        self.go(s, 3, FadeIn(r[2], shift=RIGHT * 0.2), rt=0.5)
        self.close(s)

        # 8 · The moral
        s = "moral"; self.title(8, "The moral")
        a = T("labels: a habit, so fine-tune", 30, VIOLET).shift(LEFT * 3.2 + UP * 2.0)
        b = T("the fee: a fact, so RAG", 30, GREEN).shift(RIGHT * 3.2 + UP * 2.0)
        self.go(s, 0, FadeIn(a), rt=0.5)
        fee = T("``The late fee is $15.''", 28, GREEN).next_to(b, DOWN, buff=0.3)
        self.go(s, 1, FadeIn(b), FadeIn(fee), rt=0.6)
        m = VGroup(T("Training shapes how the model acts.", 34, INK), T("Retrieval supplies what it knows.", 34, INK)).arrange(DOWN, buff=0.2).shift(DOWN * 0.2)
        self.go(s, 2, Write(m), rt=1.0)
        f = T("Measure first, and train only for the gap that you found.", 28, GOLD).next_to(m, DOWN, buff=0.45)
        self.go(s, 3, FadeIn(f), rt=0.5)
        n = T("Next: when a gap is worth a fine-tune", 28, VIOLET).to_edge(DOWN, buff=0.4)
        self.go(s, 4, FadeIn(n), rt=0.5)
        self.close(s)
