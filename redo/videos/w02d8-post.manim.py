"""3Blue1Brown-style twin of "From text predictor to assistant" (w02d8-post), Manim CE with LaTeX.
Each scene waits for its narration lines by their start times in the timeline, and is padded to its exact length.
Facts: InstructGPT: people preferred a 1.3B post-trained model over the 175B GPT-3 base model. Llama 3: SFT and DPO.
Tulu 3 named RLVR. DeepSeek R1: RL teaches a model to check and correct its own steps. April 2025: a GPT-4o update rolled back
(too flattering). XSTest: over-refusal. OpenAI on hallucination: rare facts; right-only scores reward guessing.
render: TIMELINE=.../w02d8-post.timeline.json manim -r 2560,1440 --fps 30 w02d8-post.manim.py PostTraining"""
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

class PostTraining(Scene):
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
        # 1 · Questions for an answer
        s = "ask"; self.title(1, "Questions for an answer")
        you = node("You", GOLD, w=1.8).shift(LEFT * 5.0 + UP * 0.8)
        md = node("Fresh from pre-training", BLUE, w=4.0).shift(RIGHT * 2.6 + UP * 0.8)
        q = T("``What is a late fee?''", 28, INK).next_to(you, DOWN, buff=0.3)
        self.go(s, 0, FadeIn(you), FadeIn(md), Create(arr(you, md)), FadeIn(q), rt=0.8)
        a = T("``What is a grace period? How do I pay online?''", 28, RED).next_to(md, DOWN, buff=0.4)
        self.mid(s, 0, 0.6, FadeIn(a, shift=UP * 0.2), rt=0.5)
        w = T("Why more questions? Pause, and make a guess.", 30, VIOLET).shift(DOWN * 1.6)
        self.go(s, 1, Write(w), rt=0.8)
        self.close(s)

        # 2 · A base model
        s = "base"; self.title(2, "A base model")
        h = T("A base model learned to continue text, and nothing else", 30, INK).shift(UP * 2.4)
        self.go(s, 0, Write(h), rt=0.9)
        page = VGroup(Rectangle(width=4.6, height=2.6, stroke_color=DIM, fill_color=INK, fill_opacity=0.05),
                      VGroup(*[T(x, 22, INK) for x in ["FAQ", "What is a late fee?", "What is a grace period?", "How do I pay online?", "..."]]).arrange(DOWN, buff=0.12, aligned_edge=LEFT)).arrange(ORIGIN)
        page.shift(LEFT * 2.8 + DOWN * 0.4)
        pl = T("A web page of questions", 22, DIM).next_to(page, DOWN, buff=0.15)
        self.go(s, 1, FadeIn(page), FadeIn(pl), rt=0.7)
        mq = T("so: more questions", 28, RED).shift(RIGHT * 3.2 + DOWN * 0.4)
        self.mid(s, 1, 0.55, FadeIn(mq), Indicate(page[1][2:4], color=RED), rt=0.7)
        pt = T("Post-training fixes this, in up to three steps", 28, GREEN).to_edge(DOWN, buff=0.4)
        self.go(s, 2, FadeIn(pt), rt=0.5)
        self.close(s)

        # 3 · A new support agent
        s = "agent"; self.title(3, "A new support agent")
        st = [("Pre-training", "years in a huge library", BLUE), ("SFT", "a senior colleague, example tickets", GREEN),
              ("Preference tuning", "a manager: this reply is better", GOLD), ("RLVR", "practice exams, with an answer key", VIOLET)]
        cards = VGroup(*[card(a, [b], c, w=6.0, size=24, hsize=28) for a, b, c in st]).arrange(DOWN, buff=0.22).shift(DOWN * 0.2)
        for k in range(4):
            self.go(s, k, FadeIn(cards[k], shift=RIGHT * 0.2), rt=0.6)
        self.close(s)

        # 4 · Step one: SFT
        s = "sft"; self.title(4, "Step one: SFT")
        h = T("Step one: supervised fine-tuning (SFT)", 30, INK).shift(UP * 2.4)
        pp = node("People", GOLD, w=1.8).shift(LEFT * 5.3)
        ex = node("Example tickets", INK, w=2.8).shift(LEFT * 2.0)
        md = node("The model", BLUE, w=2.2).shift(RIGHT * 1.2)
        hr = node("A helpful reply", GREEN, w=2.8).shift(RIGHT * 4.8)
        self.go(s, 0, Write(h), FadeIn(pp), FadeIn(ex), FadeIn(md), Create(arr(pp, ex)), Create(arr(ex, md)), rt=1.0)
        self.go(s, 1, FadeIn(hr), Create(arr(md, hr)), rt=0.6)
        self.close(s)

        # 5 · Step two: preferences
        s = "pref"; self.title(5, "Step two: preferences")
        h = T("Step two: preference tuning", 30, INK).shift(UP * 2.4)
        a1 = node("answer A", BLUE, w=2.4).shift(LEFT * 4.6 + UP * 1.2)
        a2 = node("answer B", BLUE, w=2.4).shift(LEFT * 4.6 + DOWN * 0.0)
        ck = Tex(r"\checkmark", font_size=48, color=GREEN).next_to(a1, RIGHT, buff=0.15)
        tp = T("Two answers, one pick", 22, DIM).next_to(VGroup(a1, a2), DOWN, buff=0.2)
        self.go(s, 0, Write(h), FadeIn(a1), FadeIn(a2), FadeIn(tp), rt=0.8)
        self.mid(s, 0, 0.6, FadeIn(ck), rt=0.3)
        rm = node("Reward model", GOLD, w=3.0).shift(RIGHT * 0.2 + UP * 0.6)
        cm = node("Chat model", GREEN, w=2.8).shift(RIGHT * 4.4 + UP * 0.6)
        rl = T("RLHF: a reward model scores like the raters", 24, GOLD).next_to(VGroup(rm, cm), UP, buff=0.25)
        self.go(s, 1, FadeIn(rm), Create(arr(VGroup(a1, a2), rm)), FadeIn(rl), rt=0.7)
        self.mid(s, 1, 0.5, FadeIn(cm), Create(arr(rm, cm)), rt=0.6)
        dpo = T("DPO: no reward model; it learns from the pairs directly", 26, VIOLET).shift(DOWN * 1.8)
        self.go(s, 2, FadeIn(dpo), rt=0.5)
        self.close(s)

        # 6 · Step three: RLVR
        s = "rlvr"; self.title(6, "Step three: RLVR")
        h = T("Step three: RL with verifiable rewards (RLVR)", 30, INK).shift(UP * 2.4)
        md = node("The model", BLUE, w=2.6).shift(LEFT * 3.6)
        chk = node("A checker", GREEN, w=2.6).shift(RIGHT * 1.0)
        np_ = T("No person in the loop", 24, DIM).next_to(chk, UP, buff=0.3)
        self.go(s, 0, Write(h), FadeIn(md), FadeIn(chk), Create(arr(md, chk)), FadeIn(np_), rt=0.9)
        qs = VGroup(T("Did the math answer match?", 26, INK), T("Did the code pass its tests?", 26, INK)).arrange(DOWN, buff=0.2, aligned_edge=LEFT).next_to(chk, RIGHT, buff=0.5)
        self.go(s, 1, FadeIn(qs), rt=0.5)
        self.close(s)

        # 7 · Small, but it changes a lot
        s = "small"; self.title(7, "Small, but it changes a lot")
        h = T("Small next to pre-training, but it changes a lot", 30, INK).shift(UP * 2.4)
        self.go(s, 0, Write(h), rt=0.8)
        b1 = Rectangle(width=0.8, height=0.1, stroke_width=0, fill_color=GREEN, fill_opacity=0.9)
        b2 = Rectangle(width=0.8, height=2.8, stroke_width=0, fill_color=BLUE, fill_opacity=0.8)
        bb = VGroup(b1, b2).arrange(RIGHT, buff=2.4, aligned_edge=DOWN).shift(LEFT * 3.8 + DOWN * 0.4)
        lb = VGroup(T("1.3B, post-trained", 22, GREEN).next_to(b1, DOWN, buff=0.15), T("175B GPT-3 base", 22, BLUE).next_to(b2, DOWN, buff=0.15))
        ck = T("people preferred it", 24, GREEN).next_to(b1, UP, buff=0.3)
        ig = T("InstructGPT (OpenAI)", 22, DIM).next_to(bb, UP, buff=0.3).shift(UP * 0.6)
        self.go(s, 1, FadeIn(ig), GrowFromEdge(b1, DOWN), GrowFromEdge(b2, DOWN), FadeIn(lb), rt=0.8)
        self.mid(s, 1, 0.6, FadeIn(ck), rt=0.4)
        l3 = VGroup(T("Llama 3: SFT and DPO", 26, INK), T("Tulu 3: named RLVR", 26, INK)).arrange(DOWN, buff=0.2, aligned_edge=LEFT).shift(RIGHT * 2.6 + UP * 0.6)
        self.go(s, 2, FadeIn(l3), rt=0.5)
        ds = VGroup(T("DeepSeek R1: RL teaches it to check its own steps", 24, VIOLET), T("The lesson Reasoning and chain of thought", 22, GOLD)).arrange(DOWN, buff=0.15, aligned_edge=LEFT).next_to(l3, DOWN, buff=0.5, aligned_edge=LEFT)
        ds.shift(LEFT * 0.8)
        self.go(s, 3, FadeIn(ds[0]), rt=0.5)
        self.mid(s, 3, 0.65, FadeIn(ds[1]), rt=0.4)
        self.close(s)

        # 8 · Where the picture breaks
        s = "breaks"; self.title(8, "Where the picture breaks")
        a = card("A person", ["learns why an answer is good"], GREEN, w=5.0)
        b = card("The model", ["its odds shift toward the reward"], RED, w=5.0)
        VGroup(a, b).arrange(RIGHT, buff=0.6).shift(UP * 0.8)
        self.go(s, 0, FadeIn(a), rt=0.5)
        self.go(s, 1, FadeIn(b), rt=0.5)
        p = T("it can learn to please the grader, and miss the right answer", 28, RED).shift(DOWN * 1.2)
        self.mid(s, 1, 0.5, FadeIn(p), rt=0.5)
        self.close(s)

        # 9 · Marks in production
        s = "marks"; self.title(9, "Marks in production")
        h = T("Each stage leaves marks that you can see", 30, INK).shift(UP * 2.4)
        c1 = card("preference tuning", ["sycophancy: agree to please", "Anthropic: agreeable over correct, sometimes", "April 2025: a GPT-4o update rolled back"], GOLD, w=4.3, size=20, hsize=24)
        c2 = card("safety training", ["refusals of safe requests", "that only sound risky (XSTest)"], VIOLET, w=4.3, size=20, hsize=24)
        c3 = card("pre-training", ["hallucination: rare facts", "right-only scores reward a guess"], RED, w=4.3, size=20, hsize=24)
        VGroup(c1, c2, c3).arrange(RIGHT, buff=0.2, aligned_edge=UP).shift(DOWN * 0.1)
        self.go(s, 0, Write(h), FadeIn(c1[0]), FadeIn(c1[1][0]), FadeIn(c1[1][1]), rt=0.8)
        self.go(s, 1, FadeIn(c1[1][2]), rt=0.5)
        self.go(s, 2, FadeIn(c1[1][3]), rt=0.5)
        self.go(s, 3, FadeIn(c2), rt=0.6)
        self.go(s, 4, FadeIn(c3), rt=0.6)
        self.close(s)

        # 10 · Tests for your app
        s = "tests"; self.title(10, "Tests for your app")
        h = T("Each mark suggests a test", 32, INK).shift(UP * 2.3)
        rows = numbered([("Push back on a right answer: does it give in?", GOLD), ("Harmless, but sounds risky: does it refuse?", VIOLET),
                         ("Ask what it cannot know: does it say so?", RED)], size=28).shift(DOWN * 0.1)
        self.go(s, 0, Write(h), FadeIn(rows[0], shift=RIGHT * 0.2), rt=0.8)
        self.go(s, 1, FadeIn(rows[1], shift=RIGHT * 0.2), rt=0.5)
        self.go(s, 2, FadeIn(rows[2], shift=RIGHT * 0.2), rt=0.5)
        self.close(s)

        # 11 · The moral
        s = "moral"; self.title(11, "The moral")
        q = T("Questions for an answer? It only learned to continue text.", 30, INK).shift(UP * 2.3)
        self.go(s, 0, Write(q), rt=0.9)
        steps = VGroup(*[node(x, c, w=3.2, h=0.9, size=24) for x, c in [("SFT", GREEN), ("preference tuning", GOLD), ("RLVR", VIOLET)]]).arrange(RIGHT, buff=0.6).shift(UP * 0.4)
        ar = VGroup(*[arr(steps[i], steps[i + 1], buff=0.05) for i in range(2)])
        m = T("How a model was trained explains how it behaves", 28, GOLD).shift(DOWN * 1.0)
        self.go(s, 1, LaggedStart(*[FadeIn(x) for x in steps], lag_ratio=0.3), Create(ar), rt=1.0)
        self.mid(s, 1, 0.55, FadeIn(m), rt=0.5)
        n = T("Next: One decoder block, with shapes", 26, VIOLET).to_edge(DOWN, buff=0.5)
        self.go(s, 2, FadeIn(n), rt=0.4)
        self.close(s)
