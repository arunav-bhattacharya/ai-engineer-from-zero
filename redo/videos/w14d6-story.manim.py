"""3Blue1Brown-style twin of "Problem first: your two-minute story" (w14d6-story), Manim CE with LaTeX.
Each scene waits for its narration lines by their start times in the timeline, and is padded to its exact length.
Facts: the sample story card says pass^3 91% on 23 tasks x 3 trials; one task is 1/23 of the score, about 4 points;
the two failing sample tasks are max-payment and cutoff-9pm.
render: TIMELINE=.../w14d6-story.timeline.json manim -r 2560,1440 --fps 30 w14d6-story.manim.py ProjectStory"""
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


class ProjectStory(Scene):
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
        q = T("“Tell me about a project that you built.”", 40, INK).shift(UP * 2.0)
        self.go(s, 0, Write(q), rt=0.9)
        tools = VGroup(*[node(x, GOLD, w=2.3, h=0.75, size=28) for x in ["Claude", "pgvector", "Temporal", "Docker"]]).arrange(RIGHT, buff=0.3).shift(UP * 0.5)
        self.go(s, 1, LaggedStart(*[FadeIn(x) for x in tools], lag_ratio=0.4), rt=1.6)
        n = T("the notes of the interviewer: nothing written down", 30, RED).shift(DOWN * 0.8)
        self.go(s, 2, FadeIn(n), rt=0.6)
        d = T("What went wrong in that opening?", 34, VIOLET).to_edge(DOWN, buff=0.8)
        self.go(s, 3, FadeIn(d), rt=0.6)
        self.close(s)

        # 2 · What you know
        s = "familiar"; self.title(2, "What you know")
        h = T("a design review at work", 36, DIM).shift(UP * 2.4)
        self.go(s, 0, FadeIn(h), rt=0.5)
        doc = node("design doc: Kafka, Redis, gRPC, Helm", BLUE, w=6.6, h=0.8, size=28).shift(UP * 1.2)
        self.go(s, 1, FadeIn(doc), rt=0.6)
        a = T("“What problem do we solve, and for whom?”", 36, GREEN).shift(DOWN * 0.2)
        self.go(s, 2, Write(a), rt=1.0)
        no = T("Until you hear the problem, the list means nothing.", 32, GOLD).to_edge(DOWN, buff=0.8)
        self.go(s, 3, FadeIn(no), rt=0.5)
        self.close(s)

        # 3 · More detail
        s = "break"; self.title(3, "More detail")
        h = T("The obvious fix: keep the list, and add detail", 36, GOLD).shift(UP * 2.4)
        self.go(s, 0, FadeIn(h), rt=0.6)
        more = VGroup(*[node(x, GOLD, w=w, h=0.65, size=24) for x, w in [("hybrid search", 2.6), ("a reranker", 2.2), ("guardrails", 2.2),
                                                                        ("tracing", 1.8), ("3 trials for each eval task", 4.4)]])
        VGroup(*more[:3]).arrange(RIGHT, buff=0.25); VGroup(*more[3:]).arrange(RIGHT, buff=0.25)
        VGroup(VGroup(*more[:3]), VGroup(*more[3:])).arrange(DOWN, buff=0.25).shift(UP * 1.0)
        self.go(s, 1, LaggedStart(*[FadeIn(x) for x in more], lag_ratio=0.5), rt=2.2)
        bar_bg = Rectangle(width=8.0, height=0.3, stroke_color=DIM, stroke_width=2).shift(DOWN * 0.6)
        mark = Line(bar_bg.get_left() + RIGHT * 5.6 + UP * 0.3, bar_bg.get_left() + RIGHT * 5.6 + DOWN * 0.3, color=INK, stroke_width=3)
        ml = T("2 minutes", 22, DIM).next_to(mark, DOWN, buff=0.12)
        fill = Rectangle(width=8.0, height=0.3, stroke_width=0, fill_color=RED, fill_opacity=0.8).move_to(bar_bg)
        self.go(s, 2, FadeIn(bar_bg), FadeIn(mark), FadeIn(ml), rt=0.4)
        self.play(GrowFromEdge(fill, LEFT), run_time=2.0)
        w = T("“But who has the problem?”", 32, RED).next_to(bar_bg, DOWN, buff=0.7)
        self.play(FadeIn(w), run_time=0.5)
        lo = T("More tools: a longer story, no more clarity", 30, RED).to_edge(DOWN, buff=0.5)
        self.go(s, 3, FadeIn(lo), rt=0.5)
        self.close(s)

        # 4 · A movie trailer
        s = "analogy"; self.title(4, "A movie trailer")
        h = T("A movie trailer", 40, INK).shift(UP * 2.5)
        self.go(s, 0, Write(h), rt=0.7)
        boxes, arrows = chain(["the conflict", "a few scenes", "the reviews"], [GOLD, BLUE, GREEN], w=2.8, buff=0.7)
        VGroup(boxes, arrows).shift(UP * 1.2)
        cam = T("the list of cameras", 30, INK).next_to(VGroup(boxes, arrows), DOWN, buff=0.35)
        cx = Line(cam.get_left(), cam.get_right(), color=RED, stroke_width=4)
        self.go(s, 1, FadeIn(boxes[0]), FadeIn(cam), rt=0.6)
        self.play(Create(cx), run_time=0.4)
        self.go(s, 2, Create(arrows), FadeIn(boxes[1]), FadeIn(boxes[2]), rt=0.9)
        mp = VGroup(T("the conflict = your problem", 28, VIOLET), T("the hero = the user", 28, VIOLET),
                    T("the cameras = your tools", 28, VIOLET), T("the reviews = your eval numbers", 28, VIOLET)).arrange(DOWN, buff=0.13).shift(DOWN * 0.85)
        self.go(s, 3, LaggedStart(*[FadeIn(m) for m in mp], lag_ratio=0.6), rt=2.6)
        br = T("Where it breaks: a trailer can exaggerate. Your numbers come from your files.", 26, RED).to_edge(DOWN, buff=0.3)
        self.go(s, 4, FadeIn(br), rt=0.5)
        self.close(s)

        # 5 · Make a guess
        s = "predict"; self.title(5, "Make a guess")
        h = T("One line of numbers from the story card", 36, INK).shift(UP * 2.4)
        self.go(s, 0, Write(h), rt=0.8)
        big = Tex(r"pass\textsuperscript{3} = 91\% on 23 tasks", font_size=48, color=BLUE).shift(UP * 1.3)
        self.go(s, 1, FadeIn(big, shift=UP * 0.2), rt=0.6)
        g = T("Pause and guess: how much does one failed task move it?", 32, GOLD).shift(UP * 0.2)
        self.go(s, 2, FadeIn(g), rt=0.5)
        m = T("one task = 1 / 23 of the score ≈ 4 points", 38, GREEN).shift(DOWN * 0.8)
        self.go(s, 3, FadeOut(g), FadeIn(m), rt=0.6)
        st = VGroup(*[node(x, c, w=w, h=0.6, size=22) for x, c, w in [("say: 23 tasks, 3 trials each", GREEN, 4.6),
                                                                    ("still failing: max-payment, cutoff-9pm", RED, 6.0)]])
        st.arrange(RIGHT, buff=0.3).to_edge(DOWN, buff=0.6)
        self.go(s, 4, LaggedStart(*[FadeIn(x) for x in st], lag_ratio=0.6), rt=1.6)
        self.close(s)

        # 6 · Name it
        s = "name"; self.title(6, "Name it")
        h = T("Problem first", 48, INK).shift(UP * 2.3)
        self.go(s, 0, Write(h), rt=0.8)
        r1, a1 = chain(["the problem", "the user", "what you built", "the key decision"], [GOLD, GOLD, BLUE, BLUE], w=2.9, buff=0.4)
        r2, a2 = chain(["what broke", "the numbers", "what comes next"], [RED, GREEN, VIOLET], w=2.9, buff=0.4)
        VGroup(VGroup(r1, a1), VGroup(r2, a2)).arrange(DOWN, buff=0.45).shift(UP * 0.4)
        self.go(s, 1, LaggedStart(*[FadeIn(b) for b in list(r1) + list(r2)], lag_ratio=0.35), Create(a1), Create(a2), rt=2.6)
        e = T("Every number: one command away", 34, GREEN).to_edge(DOWN, buff=0.9)
        self.go(s, 2, Write(e), rt=0.9)
        self.close(s)

        # 7 · Where it fails
        s = "guard"; self.title(7, "Where it fails")
        q = T("When does problem first go wrong?", 36, GOLD).shift(UP * 2.4)
        self.go(s, 0, Write(q), rt=0.8)
        hl = VGroup(T("<b>vague</b>", 32, RED), T("customers struggle with bills", 28, INK), T("<b>clear</b>", 32, GREEN),
                    T("who asks what, and what they do today", 28, INK)).arrange(DOWN, buff=0.2).shift(LEFT * 3.3 + UP * 0.4)
        hr = VGroup(T("<b>too much</b>", 32, RED), T("we built it all", 28, INK), T("<b>honest</b>", 32, GREEN),
                    T("I for your part, a small sample", 28, INK)).arrange(DOWN, buff=0.2).shift(RIGHT * 3.3 + UP * 0.4)
        self.go(s, 1, FadeIn(hl[:2]), rt=0.6)
        self.mid(s, 1, 0.55, FadeIn(hl[2:]), rt=0.5)
        self.go(s, 2, FadeIn(hr[:2]), rt=0.6)
        self.mid(s, 2, 0.5, FadeIn(hr[2:]), rt=0.5)
        rule = T("No file behind a sentence? Cut the sentence.", 32, VIOLET).to_edge(DOWN, buff=0.8)
        self.go(s, 3, Write(rule), rt=1.0)
        self.close(s)

        # 8 · The moral
        s = "moral"; self.title(8, "The moral")
        q = T("Open with the conflict, never with the cameras.", 36, INK).shift(UP * 2.3)
        self.go(s, 0, Write(q), rt=0.9)
        m = T("problem first · your own numbers · I for your part", 32, GREEN).shift(UP * 0.9)
        self.go(s, 1, Write(m), rt=1.0)
        c = T("two minutes · out loud · three times", 34, VIOLET).shift(DOWN * 0.3)
        self.go(s, 2, FadeIn(c), rt=0.6)
        n = T("Next: the probes, and one honest line for each", 28, GOLD).to_edge(DOWN, buff=0.5)
        self.go(s, 3, FadeIn(n), rt=0.5)
        self.close(s)
