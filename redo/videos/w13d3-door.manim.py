"""3Blue1Brown-style twin of "One HTTP front door, and settings for a container" (w13d3-door), Manim CE with LaTeX.
Each scene waits for its narration lines by their start times in the timeline, and is padded to its exact length.
render: TIMELINE=.../w13d3-door.timeline.json manim -r 2560,1440 --fps 30 w13d3-door.manim.py FrontDoor"""
import json, os
from manim import *

TL = json.load(open(os.environ["TIMELINE"]))
SC = {s["id"]: s for s in TL["scenes"]}
BG, INK, DIM = "#0f1013", "#ece6da", "#6b6f7a"
BLUE, GREEN, RED, GOLD, VIOLET = "#58c4dd", "#83c167", "#fc6255", "#f0c674", "#b294f0"
config.background_color = BG

# Scripts write plain text with a little markup; tex() turns it into LaTeX, so "#9" stays text.
TEX_ESC = {"\\": r"\textbackslash{}", "&": r"\&", "%": r"\%", "$": r"\$", "#": r"\#", "_": r"\_",
           "{": r"\{", "}": r"\}", "~": r"\textasciitilde{}", "^": r"\textasciicircum{}"}
TEX_SUB = [("<b>", r"\textbf{"), ("</b>", "}"), ("<i>", r"\emph{"), ("</i>", "}"), ("<tt>", r"\texttt{"), ("</tt>", "}"),
           ("“", "``"), ("”", "''"), ("’", "'"), ("→", r"$\rightarrow$"), ("←", r"$\leftarrow$"), ("×", r"$\times$"),
           ("≈", r"$\approx$"), ("    ", r"\quad ")]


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



class FrontDoor(Scene):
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

    def close(self, sid):
        self.until(SC[sid]["end"] - 0.55)
        if self.mobjects:
            self.play(*[FadeOut(m) for m in self.mobjects], run_time=0.45)
        self.until(SC[sid]["end"])

    def title(self, n, text):
        self.add(T(f"<b>{n}</b>    {text}", 28, DIM).to_corner(UL, buff=0.45))

    def travel(self, arrows, color=GOLD, rt=0.9):  # dots along arrows, all at once
        dots = [Dot(color=color, radius=0.1).move_to(a.get_start()) for a in arrows]
        self.add(*dots)
        self.play(*[MoveAlongPath(d, Line(a.get_start(), a.get_end())) for d, a in zip(dots, arrows)], run_time=rt)
        self.remove(*dots)

    def construct(self):
        ch = lambda a, b, c=DIM: Arrow(a.get_right(), b.get_left(), buff=0.12, stroke_width=4, color=c, max_tip_length_to_length_ratio=0.25)
        down = lambda a, b, c=DIM: Arrow(a.get_bottom(), b.get_top(), buff=0.12, stroke_width=4, color=c, max_tip_length_to_length_ratio=0.25)
        # 1 · The question
        s = "ask"; self.title(1, "The question")
        hp = node("the helper", BLUE, w=2.6).shift(UP * 1.5)
        term = T("only in your terminal", 28, DIM).next_to(hp, DOWN, buff=0.3)
        self.go(s, 0, FadeIn(hp), rt=0.5)
        self.play(FadeIn(term), run_time=0.4)
        need = T("a reviewer needs a link", 32, GOLD).next_to(term, DOWN, buff=0.6)
        self.wait(2.6); self.play(FadeIn(need, shift=UP * 0.1), run_time=0.4)
        fa = T("FastAPI: plain functions become endpoints", 32, GREEN).next_to(need, DOWN, buff=0.6)
        self.go(s, 1, rt=0)
        self.wait(2.2); self.play(Write(fa), run_time=0.8)
        q = T("What does the helper need before it lives in a container?", 34, GOLD).to_edge(DOWN, buff=0.7)
        self.go(s, 2, Write(q), rt=0.9)
        self.close(s)

        # 2 · Opening time
        s = "kitchen"; self.title(2, "Opening time")
        hd = T("A restaurant at opening time", 34, GOLD).to_edge(UP, buff=1.0)
        lights, kitchen = node("the lights: on", GREEN, w=3.4), node("the kitchen: still preps", GOLD, w=4.2)
        pair = VGroup(lights, kitchen).arrange(RIGHT, buff=1.2).next_to(hd, DOWN, buff=0.6)
        self.go(s, 0, Write(hd), rt=0.7)
        self.wait(0.8); self.play(FadeIn(lights), run_time=0.4)
        self.wait(1.4); self.play(FadeIn(kitchen), run_time=0.4)
        host = VGroup(T("the host seats nobody yet", 28, INK), T("nobody calls an electrician", 28, DIM)).arrange(DOWN, buff=0.2).next_to(pair, DOWN, buff=0.5)
        self.go(s, 1, FadeIn(host[0]), rt=0.4)
        self.wait(1.6); self.play(FadeIn(host[1]), run_time=0.4)
        maps = [("the lights", "/health: is the process alive?"), ("the kitchen", "/ready: can it serve yet?")]
        table = VGroup(*[VGroup(T(a, 30, INK), T("→", 30, DIM), T(b, 30, VIOLET)).arrange(RIGHT, buff=0.3) for a, b in maps])
        table.arrange(DOWN, aligned_edge=LEFT, buff=0.3).next_to(host, DOWN, buff=0.6)
        rule = T("dead: restart    not ready: wait", 30, GREEN).to_edge(DOWN, buff=0.6)
        self.go(s, 2, rt=0)
        self.wait(1.4); self.play(FadeIn(table[0], shift=RIGHT * 0.15), lights[0].animate.set_fill(GREEN, 0.35), run_time=0.4)
        self.wait(3.0); self.play(FadeIn(table[1], shift=RIGHT * 0.15), kitchen[0].animate.set_fill(GOLD, 0.35), run_time=0.4)
        self.wait(3.4); self.play(FadeIn(rule), run_time=0.5)
        self.close(s)

        # 3 · One front door
        s = "door"; self.title(3, "One front door")
        hd = T("Four endpoints", 34, GOLD).to_edge(UP, buff=1.0)
        eps = [("POST /chat", "one turn: the answer and a trace id", GREEN), ("POST /approve", "a tap on Approve or Deny: no model", GREEN),
               ("GET /health", "the process is up", BLUE), ("GET /ready", "the data and the docs are loaded", BLUE)]
        names = VGroup(*[T("<tt>" + a + "</tt>", 30, c) for a, b, c in eps]).arrange(DOWN, aligned_edge=LEFT, buff=0.36)
        descs = VGroup(*[T(b, 28, INK) for a, b, c in eps])
        x0 = max(n.get_right()[0] for n in names) + 0.6
        for dsc, n in zip(descs, names):
            dsc.match_y(n); dsc.shift(RIGHT * (x0 - dsc.get_left()[0]))
        rows = VGroup(*[VGroup(n, dsc) for n, dsc in zip(names, descs)])
        rows.next_to(hd, DOWN, buff=0.7)
        self.go(s, 0, Write(hd), rt=0.6)
        self.wait(1.0); self.play(FadeIn(rows[0], shift=RIGHT * 0.15), run_time=0.4)
        self.go(s, 1, FadeIn(rows[1], shift=RIGHT * 0.15), rt=0.4)
        self.go(s, 2, FadeIn(rows[2], shift=RIGHT * 0.15), FadeIn(rows[3], shift=RIGHT * 0.15), rt=0.5)
        key = T("<tt>X-Demo-Key</tt>: a shared passcode keeps strangers out", 30, VIOLET).to_edge(DOWN, buff=0.8)
        self.wait(2.8); self.play(FadeIn(key), run_time=0.5)
        self.close(s)

        # 4 · Make a guess
        s = "predict"; self.title(4, "Make a guess")
        box = node("a container on Cloud Run", BLUE, w=4.6).shift(UP * 1.6 + LEFT * 2.6)
        mac = node("Ollama on your Mac", DIM, w=3.6).shift(UP * 1.6 + RIGHT * 3.0)
        call = T("<tt>llm.py</tt> → <tt>localhost:11434</tt>", 30, INK).next_to(box, DOWN, buff=0.35)
        self.go(s, 0, FadeIn(box), FadeIn(mac), rt=0.6)
        self.wait(1.6); self.play(FadeIn(call), run_time=0.4)
        q = T("What does it reach? Make a guess.", 34, GOLD).to_edge(DOWN, buff=0.8)
        self.wait(3.2); self.play(Write(q), run_time=0.8)
        loop = CurvedArrow(box.get_top() + RIGHT * 0.9 + UP * 0.08, box.get_top() + LEFT * 0.9 + UP * 0.08, angle=TAU / 3, color=RED, stroke_width=4)
        no = Cross(mac, stroke_color=RED, stroke_width=4).set_opacity(0.7)
        ans = T("Nothing. Inside a container, localhost is the container itself.", 30, RED).next_to(call, DOWN, buff=0.5).set_x(0)
        self.go(s, 1, FadeOut(q), Create(loop), Create(no), rt=0.6)
        self.play(FadeIn(ans), run_time=0.4)
        hosted = VGroup(T("router and answers: gpt-6-luna", 30, GREEN), T("agent and screen: Claude Haiku", 30, GREEN)).arrange(DOWN, buff=0.25).to_edge(DOWN, buff=0.8)
        self.go(s, 2, rt=0)
        self.wait(1.8); self.play(FadeIn(hosted[0]), run_time=0.4)
        self.wait(2.4); self.play(FadeIn(hosted[1]), run_time=0.4)
        self.close(s)

        # 5 · Keep the old threshold?
        s = "break"; self.title(5, "Keep the old threshold?")
        hd = T("Keep the old threshold of 0.5?", 34, GOLD).to_edge(UP, buff=1.0)
        nl = NumberLine(x_range=[0, 1, 0.1], length=10, color=DIM, include_numbers=True, decimal_number_config={"num_decimal_places": 1, "color": DIM}, font_size=24).shift(DOWN * 0.2)
        cut = DashedLine(nl.n2p(0.5) + UP * 1.4, nl.n2p(0.5) + DOWN * 0.3, color=RED, stroke_width=4)
        cutl = T("min score 0.5", 26, RED).next_to(cut, UP, buff=0.12)
        old = [0.62, 0.7, 0.76]; new = [0.41, 0.45, 0.48]
        dots = VGroup(*[Dot(nl.n2p(v) + UP * 0.45, radius=0.12, color=GREEN) for v in old])
        lab = T("good chunks, nomic-embed-text", 26, GREEN).next_to(dots, RIGHT, buff=0.35)
        self.go(s, 0, Write(hd), rt=0.6)
        self.wait(0.6); self.play(Create(nl), Create(cut), FadeIn(cutl), run_time=0.7)
        self.wait(1.2); self.play(FadeIn(dots), FadeIn(lab), run_time=0.5)
        made = T("made-up numbers", 24, DIM).to_corner(UR, buff=0.5)
        lab2 = T("good chunks, the new model", 26, RED).next_to(nl.n2p(0.41) + UP * 0.45, LEFT, buff=0.35)
        self.go(s, 1, FadeIn(made), rt=0.3)
        self.wait(1.8)
        self.play(*[d.animate.move_to(nl.n2p(v) + UP * 0.45).set_color(RED) for d, v in zip(dots, new)], ReplacementTransform(lab, lab2), run_time=1.2)
        ref = T("every fair question falls below the line: refused", 30, RED).to_edge(DOWN, buff=1.4)
        self.wait(3.2); self.play(FadeIn(ref), run_time=0.4)
        moral = T("Each embedding model has its own score scale.", 32, VIOLET).to_edge(DOWN, buff=0.6)
        self.go(s, 2, Write(moral), rt=0.8)
        self.close(s)

        # 6 · A new index
        s = "index"; self.title(6, "A new index")
        steps = [("search with the model that built the index", INK), ("the image builds its index: text-embedding-3-small", GREEN),
                 ("<tt>HELPER_MIN_SCORE</tt>: read from the environment", GREEN), ("set it from an eval run on the hosted setup", GOLD)]
        rows = VGroup(*[T(a, 32, c) for a, c in steps]).arrange(DOWN, buff=0.5).shift(UP * 0.4)
        self.go(s, 0, FadeIn(rows[0], shift=UP * 0.1), rt=0.4)
        self.wait(4.6); self.play(FadeIn(rows[1], shift=UP * 0.1), run_time=0.4)
        self.go(s, 1, FadeIn(rows[2], shift=UP * 0.1), rt=0.4)
        self.go(s, 2, FadeIn(rows[3], shift=UP * 0.1), rt=0.4)
        rule = T("Evaluate the configuration that you ship.", 32, VIOLET).to_edge(DOWN, buff=0.8)
        self.wait(3.0); self.play(Write(rule), run_time=0.8)
        self.close(s)

        # 7 · The limits
        s = "guard"; self.title(7, "The limits")
        hd = T("Two limits", 34, GOLD).to_edge(UP, buff=1.0)
        l1 = VGroup(T("a real app: the user comes from login", 30, INK), T("the demo: one fake user, never from the request body", 28, GOLD)).arrange(DOWN, buff=0.25).next_to(hd, DOWN, buff=0.6)
        self.go(s, 0, Write(hd), rt=0.6)
        self.wait(0.8); self.play(FadeIn(l1[0]), run_time=0.4)
        self.wait(2.8); self.play(FadeIn(l1[1]), run_time=0.4)
        l2 = VGroup(T("the passcode is shared: a speed bump", 30, RED), T("keep a spend limit with each model provider", 30, GREEN)).arrange(DOWN, buff=0.25).next_to(l1, DOWN, buff=0.7)
        self.go(s, 1, FadeIn(l2[0]), rt=0.4)
        self.wait(2.8); self.play(FadeIn(l2[1]), run_time=0.4)
        self.close(s)

        # 8 · The moral
        s = "moral"; self.title(8, "The moral")
        q1 = T("What does the helper need before it lives in a container?", 32).to_edge(UP, buff=1.2)
        a1 = T("One front door, with health, readiness and a passcode.", 30, GREEN).next_to(q1, DOWN, buff=0.5)
        self.go(s, 0, Write(q1), rt=0.8)
        self.wait(2.4); self.play(FadeIn(a1), run_time=0.5)
        a2 = VGroup(T("Inside a container, localhost is the container.", 30, VIOLET), T("So: hosted models, evaluated as you ship them.", 30, GOLD)).arrange(DOWN, buff=0.25).next_to(a1, DOWN, buff=0.6)
        self.go(s, 1, FadeIn(a2[0]), rt=0.4)
        self.wait(3.2); self.play(FadeIn(a2[1]), run_time=0.4)
        nx = T("Next: a small image with no secrets in it", 28, DIM).to_edge(DOWN, buff=0.45)
        self.go(s, 2, FadeIn(nx), rt=0.5)
        self.close(s)
        self.until(TL["duration"])
