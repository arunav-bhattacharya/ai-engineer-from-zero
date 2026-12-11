"""3Blue1Brown-style twin of "Who holds the weights, and what the license allows" (w11d1-weights), Manim CE with LaTeX.
Each scene waits for its narration lines by their start times in the timeline, and is padded to its exact length.
Facts from the lesson: Llama 4 Community License (700 million monthly users, "Built with Llama", names start with "Llama");
Qwen 3.5 4B ships under Apache License 2.0; OSI Open Source AI Definition 1.0: four freedoms, three parts.
render: TIMELINE=.../w11d1-weights.timeline.json manim -r 2560,1440 --fps 30 w11d1-weights.manim.py WhoHoldsWeights"""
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



class WhoHoldsWeights(Scene):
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
        self.until(SC[sid]["end"] - 0.55)
        if self.mobjects:
            self.play(*[FadeOut(m) for m in self.mobjects], run_time=0.45)
        self.until(SC[sid]["end"])

    def title(self, n, text):
        self.add(T(f"<b>{n}</b>    {text}", 28, DIM).to_corner(UL, buff=0.45))

    def construct(self):
        # 1 · The question
        s = "ask"; self.title(1, "The question")
        hub = node("model hub", BLUE, w=2.8).shift(LEFT * 4.4 + UP * 1.0)
        f = T("free to download", 26, GREEN).next_to(hub, DOWN, buff=0.25)
        prod = node("your paid product", GOLD, w=3.4).shift(RIGHT * 3.6 + UP * 1.0)
        a = arrow(hub.get_right(), prod.get_left(), DIM)
        self.go(s, 0, FadeIn(hub), FadeIn(f), rt=0.6)
        self.go(s, 1, FadeIn(prod), GrowArrow(a), rt=0.7)
        q = rows([("Is it open source?", INK), ("May you sell a product built on it?", INK)], 32, 0.3).shift(DOWN * 1.0)
        self.go(s, 2, LaggedStart(*[FadeIn(r) for r in q], lag_ratio=0.6), rt=1.2)
        ys = VGroup(*[T("yes, surely", 30, GOLD).next_to(r, RIGHT, buff=0.5) for r in q])
        ch = T("we check both answers", 30, VIOLET).to_edge(DOWN, buff=0.5)
        self.go(s, 3, FadeIn(ys), rt=0.6)
        self.mid(s, 3, 0.55, FadeIn(ch), rt=0.5)
        self.close(s)

        # 2 · Two kinds of model
        s = "familiar"; self.title(2, "Two kinds of model")
        app = node("your app", INK, w=2.2).shift(LEFT * 5.0 + UP * 1.2)
        ven = node("vendor: Claude, behind an API", BLUE, w=4.6).shift(RIGHT * 0.4 + UP * 1.2)
        a1 = DoubleArrow(app.get_right(), ven.get_left(), buff=0.1, color=DIM, stroke_width=3, max_tip_length_to_length_ratio=0.12)
        self.go(s, 0, FadeIn(app), FadeIn(ven), GrowFromCenter(a1), rt=0.8)
        n1 = T("you never see the model: only the vendor holds it", 26, BLUE).next_to(ven, DOWN, buff=0.25)
        self.go(s, 1, FadeIn(n1), rt=0.5)
        lap = node("your laptop: Qwen", GREEN, w=3.4).shift(LEFT * 3.6 + DOWN * 1.4)
        hub = node("model hub", DIM, w=2.6).shift(RIGHT * 2.6 + DOWN * 1.4)
        a2 = arrow(hub.get_left(), lap.get_right(), GREEN)
        n2 = T("one file of numbers", 26, GREEN).next_to(a2, UP, buff=0.15)
        self.go(s, 2, FadeIn(lap), FadeIn(hub), GrowArrow(a2), FadeIn(n2), rt=0.8)
        n3 = rows([("the weights: about 4 billion of them", GOLD), ("whoever holds the weights can run the model", GOLD)], 26, 0.15).next_to(lap, DOWN, buff=0.3).shift(RIGHT * 2.2)
        self.go(s, 3, FadeIn(n3[0]), rt=0.5)
        self.mid(s, 3, 0.55, FadeIn(n3[1]), rt=0.5)
        n4 = T("the download feels like ownership; ``open'' feels like permission", 26, VIOLET).to_edge(DOWN, buff=0.35)
        self.go(s, 4, FadeIn(n4), rt=0.5)
        self.close(s)

        # 3 · Download it, do anything?
        s = "break"; self.title(3, "Download it, do anything?")
        h = T("The rule: download it, then do anything with it", 32, GOLD).shift(UP * 2.4)
        self.go(s, 0, Write(h), rt=0.9)
        lic = node("Llama 4 Community License", BLUE, w=4.8).shift(UP * 1.2)
        r = rows([("above 700 million monthly users: ask Meta", RED), ("show ``Built with Llama''", RED), ("model names start with ``Llama''", RED),
                  ("tagged non-commercial: no paid product", RED)], 28, 0.25).next_to(lic, DOWN, buff=0.45)
        self.go(s, 1, FadeIn(lic), rt=0.5)
        self.mid(s, 1, 0.45, FadeIn(r[0], shift=RIGHT * 0.2), rt=0.5)
        self.go(s, 2, FadeIn(r[1], shift=RIGHT * 0.2), rt=0.5)
        self.mid(s, 2, 0.5, FadeIn(r[2], shift=RIGHT * 0.2), rt=0.5)
        self.go(s, 3, FadeIn(r[3], shift=RIGHT * 0.2), rt=0.5)
        e = T("The download worked. The rule broke.", 34, VIOLET).to_edge(DOWN, buff=0.4)
        self.go(s, 4, Write(e), rt=0.8)
        self.close(s)

        # 4 · A cake from a bakery
        s = "analogy"; self.title(4, "A cake from a bakery")
        cake = node("a cake from a bakery", GOLD, w=3.8).shift(LEFT * 3.6 + UP * 1.6)
        c1 = T("eat it, share it, put it on your table", 26, GREEN).next_to(cake, DOWN, buff=0.25)
        self.go(s, 0, FadeIn(cake), FadeIn(c1), rt=0.7)
        nb = rows([("recipe: not in the box", RED), ("ingredients: not in the box", RED)], 26, 0.15).next_to(c1, DOWN, buff=0.3)
        self.go(s, 1, FadeIn(nb), rt=0.6)
        lb = T("label: home use only, not for resale", 26, GOLD).next_to(nb, DOWN, buff=0.3)
        self.go(s, 2, FadeIn(lb), rt=0.5)
        mp = rows([("1 · the cake = the weights", INK), ("2 · the recipe = the training code", INK), ("3 · the ingredients = the data information", INK),
                   ("4 · the label = the license", GOLD)], 28, 0.3).shift(RIGHT * 3.2 + UP * 0.8)
        self.go(s, 3, LaggedStart(*[FadeIn(m) for m in mp[:3]], lag_ratio=0.7), rt=2.2)
        self.go(s, 4, FadeIn(mp[3]), rt=0.5)
        br = rows([("a perfect copy: files, yes; cakes, no", RED), ("your own frosting: more training on your examples", VIOLET)], 26, 0.2).to_edge(DOWN, buff=0.5)
        self.go(s, 5, FadeIn(br[0]), rt=0.5)
        self.mid(s, 5, 0.5, FadeIn(br[1]), rt=0.5)
        self.close(s)

        # 5 · Make a guess
        s = "predict"; self.title(5, "Make a guess")
        q = node("Qwen 3.5, 4B, on your laptop", GREEN, w=5.0).shift(UP * 2.0 + LEFT * 2.6)
        self.go(s, 0, FadeIn(q), rt=0.6)
        cmd = code(["$ ollama show qwen3.5:4b --license"], 26, GOLD).next_to(q, DOWN, buff=0.4, aligned_edge=LEFT)
        g = T("Pause and guess: which license does it use?", 30, VIOLET).shift(RIGHT * 1.0 + DOWN * 0.4)
        self.go(s, 1, FadeIn(cmd), rt=0.5)
        self.mid(s, 1, 0.5, Write(g), rt=0.7)
        ans = T("Apache License, Version 2.0: permissive", 32, GREEN).move_to(g)
        self.go(s, 2, FadeOut(g), FadeIn(ans), rt=0.6)
        sc = rows([("a script scans it", INK), ("``monthly active users'': not found", GREEN), ("``built with'': not found", GREEN)], 26, 0.15).next_to(ans, DOWN, buff=0.4)
        self.go(s, 3, LaggedStart(*[FadeIn(x) for x in sc], lag_ratio=0.5), rt=1.2)
        wf = VGroup(T("Wi-Fi off", 26, RED), T("``Say hi in five words.''", 26, INK)).arrange(RIGHT, buff=0.6).to_edge(DOWN, buff=1.1)
        rp = T("The reply still arrives: the weights are a file on your Mac", 28, GREEN).to_edge(DOWN, buff=0.45)
        self.go(s, 4, FadeIn(wf), rt=0.5)
        self.mid(s, 4, 0.55, FadeIn(rp), rt=0.5)
        self.close(s)

        # 6 · Name it
        s = "name"; self.title(6, "Name it")
        ow = T("Open weights: published weights that you run yourself", 30, GOLD).shift(UP * 2.4)
        self.go(s, 0, Write(ow), rt=0.9)
        od = T("Open Source AI Definition 1.0 (OSI)", 28, INK).shift(UP * 1.5)
        fr = VGroup(*[node(t, VIOLET, w=2.4, h=0.7, size=26) for t in ["use it", "study it", "change it", "share it"]]).arrange(RIGHT, buff=0.3).shift(UP * 0.6)
        self.go(s, 1, FadeIn(od), LaggedStart(*[FadeIn(x) for x in fr], lag_ratio=0.3), rt=1.4)
        pt = VGroup(node("data information", BLUE, w=3.6, h=0.7, size=26), node("code: training and running", BLUE, w=4.4, h=0.7, size=26),
                    node("weights", GREEN, w=2.4, h=0.7, size=26)).arrange(RIGHT, buff=0.3).shift(DOWN * 0.5)
        self.go(s, 2, LaggedStart(*[FadeIn(x) for x in pt], lag_ratio=0.3), rt=1.2)
        x1 = Cross(pt[0], stroke_color=RED, stroke_width=4, scale_factor=0.5); x2 = Cross(pt[1], stroke_color=RED, stroke_width=4, scale_factor=0.5)
        wa = T("weights alone: ``open weights''", 28, GOLD).shift(DOWN * 1.5)
        self.go(s, 3, Create(x1), Create(x2), FadeIn(wa), rt=0.7)
        pm = T("permissive: Apache 2.0 or MIT · use, change and sell · keep the notices", 26, GREEN).to_edge(DOWN, buff=0.45)
        self.go(s, 4, FadeIn(pm), rt=0.5)
        self.close(s)

        # 7 · Its limits
        s = "guard"; self.title(7, "Its limits")
        h = T("Now the limits of this check", 34, GOLD).shift(UP * 2.4)
        self.go(s, 0, Write(h), rt=0.7)
        r = rows([("a script spots words; it does not understand them: you read it", INK), ("every model: licenses differ a lot", INK),
                  ("before the first line of code: a change is still cheap", INK)], 28, 0.35).shift(UP * 0.7)
        self.go(s, 1, FadeIn(r[0], shift=RIGHT * 0.2), rt=0.5)
        self.go(s, 2, FadeIn(r[1], shift=RIGHT * 0.2), rt=0.5)
        self.go(s, 3, FadeIn(r[2], shift=RIGHT * 0.2), rt=0.5)
        a = T("A license answers one question: what may you do?", 30, GOLD).shift(DOWN * 0.9)
        o = VGroup(*[T(t, 26, DIM) for t in ["quality: your own eval", "data: where it goes", "cost: per token or per hour"]]).arrange(RIGHT, buff=0.7).next_to(a, DOWN, buff=0.45)
        self.go(s, 4, FadeIn(a), rt=0.5)
        self.mid(s, 4, 0.45, FadeIn(o), rt=0.5)
        self.close(s)

        # 8 · The moral
        s = "moral"; self.title(8, "The moral")
        a1 = T("open source? only with data information and code", 30, INK).shift(UP * 2.2)
        a2 = T("may you sell? the license decides", 30, INK).next_to(a1, DOWN, buff=0.3)
        self.go(s, 0, FadeIn(a1), rt=0.5)
        self.go(s, 1, FadeIn(a2), rt=0.5)
        m = rows([("Whoever holds the weights can run the model.", GREEN), ("The license says what you may do with it.", GOLD)], 32, 0.25).shift(DOWN * 0.1)
        self.go(s, 2, FadeIn(m), rt=0.6)
        c = VGroup(T("the download: the cake", 28, GREEN), T("the label: what you may do", 28, GOLD)).arrange(RIGHT, buff=1.0).shift(DOWN * 1.5)
        self.go(s, 3, FadeIn(c), rt=0.5)
        n = T("Next: how far open models trail closed ones", 28, GOLD).to_edge(DOWN, buff=0.45)
        self.go(s, 4, FadeIn(n), rt=0.5)
        self.close(s)
