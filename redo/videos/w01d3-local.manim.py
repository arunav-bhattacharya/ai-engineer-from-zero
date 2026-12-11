"""3Blue1Brown-style twin of "A model on your laptop" (w01d3-local), Manim CE with LaTeX.
Each scene waits for its narration lines by their start times in the timeline, and is padded to its exact length.
Ollama serves at localhost:11434; the course default model is qwen3.5:4b (about 4 billion weights); a model stays in
memory for 5 minutes after the last call.
render: TIMELINE=.../w01d3-local.timeline.json manim -r 2560,1440 --fps 30 w01d3-local.manim.py LocalModel"""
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


def tag(label, color, size=18):
    t = T(label, size, color)
    box = RoundedRectangle(corner_radius=0.1, width=t.width + 0.24, height=t.height + 0.16, stroke_color=color, stroke_width=2, fill_color=BG, fill_opacity=1)
    return VGroup(box, t.move_to(box))


def arrow(a, b, color=DIM, buff=0.08):
    return Arrow(a, b, buff=buff, stroke_width=3, color=color, max_tip_length_to_length_ratio=0.15)


def chain(labels, colors, w=2.6, buff=0.8, h=0.9, size=28):
    boxes = VGroup(*[node(t, c, w=w, h=h, size=size) for t, c in zip(labels, colors)]).arrange(RIGHT, buff=buff)
    arrows = VGroup(*[Arrow(boxes[i].get_right(), boxes[i + 1].get_left(), buff=0.06, stroke_width=3, color=DIM,
                            max_tip_length_to_length_ratio=0.3) for i in range(len(boxes) - 1)])
    return boxes, arrows


def rows(items, size=30, buff=0.4):
    """Numbered rows: [(n, text, color)], left aligned."""
    return VGroup(*[VGroup(T(f"<b>{n}</b>", size + 4, GOLD), T(t, size, c)).arrange(RIGHT, buff=0.4) for n, t, c in items]).arrange(DOWN, buff=buff, aligned_edge=LEFT)


class LocalModel(Scene):
    def until(self, t):
        dt = t - self.renderer.time
        if dt > 1e-3:
            self.wait(dt)

    def line(self, sid, k):
        return SC[sid]["lines"][k]["start"]

    def go(self, sid, k, *anims, rt=0.8):
        t, lim = self.line(sid, k), SC[sid]["end"] - 1.65  # every line fully drawn by the scene end minus 1.6 s
        if anims:
            rt = min(rt, max(0.4, lim - t)); t = min(t, lim - rt)
        self.until(t)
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
        me = node("Your code", BLUE, w=2.8).shift(LEFT * 4.0 + UP * 1.2)
        self.go(s, 0, FadeIn(me), rt=0.5)
        tr = T("1,000 tries, 1,000 mistakes", 30, GOLD).next_to(me, DOWN, buff=0.3)
        self.go(s, 1, FadeIn(tr), rt=0.5)
        api = node("A paid API", RED, w=3.0).shift(RIGHT * 3.6 + UP * 1.2)
        al = arrow(me.get_right(), api.get_left())
        cost = VGroup(T("each call: money", 26, RED), T("each call: an API key", 26, RED)).arrange(DOWN, buff=0.12).next_to(api, DOWN, buff=0.3)
        self.go(s, 2, FadeIn(api), GrowArrow(al), FadeIn(cost), rt=0.7)
        q = T("Can the model run on your own laptop?", 38, VIOLET).to_edge(DOWN, buff=0.7)
        self.go(s, 3, Write(q), rt=0.8)
        self.close(s)

        # 2 · A habit you know
        s = "why"; self.title(2, "A habit you know")
        h = T("what you already know", 28, DIM).shift(UP * 2.5)
        self.go(s, 0, FadeIn(h), rt=0.4)
        pg = VGroup(node("Production database", RED, w=4.0, h=0.7, size=24), node("Postgres in a container", GREEN, w=4.0, h=0.7, size=24)).arrange(DOWN, buff=0.3).shift(LEFT * 3.4 + UP * 0.8)
        x = Cross(pg[0], stroke_color=RED, stroke_width=4, scale_factor=0.6)
        dv = T("your laptop: dev and tests", 22, GREEN).next_to(pg, DOWN, buff=0.2)
        self.go(s, 1, FadeIn(pg), rt=0.6)
        self.mid(s, 1, 0.5, Create(x), FadeIn(dv), rt=0.5)
        ml = VGroup(T("no local model", 26, RED), T("every small test: a paid call", 26, RED)).arrange(DOWN, buff=0.12).shift(RIGHT * 3.4 + UP * 0.8)
        self.go(s, 2, FadeIn(ml), rt=0.6)
        w = T("the wish: a real model on your Mac, no bill, no key", 30, GREEN).to_edge(DOWN, buff=0.7)
        self.go(s, 3, Write(w), rt=0.9)
        self.close(s)

        # 3 · The obvious fear
        s = "rewrite"; self.title(3, "The obvious fear")
        f = T("a new client library? new code?", 32, RED).shift(UP * 2.4)
        self.go(s, 0, FadeIn(f), rt=0.6)
        code = VGroup(Text("from openai import OpenAI", font="Menlo", font_size=22, color=INK),
                      Text("client = OpenAI(", font="Menlo", font_size=22, color=INK),
                      Text("    base_url='http://localhost:11434/v1',", font="Menlo", font_size=22, color=GOLD),
                      Text("    api_key='ollama')", font="Menlo", font_size=22, color=INK),
                      Text("model = 'qwen3.5:4b'", font="Menlo", font_size=22, color=GOLD)).arrange(DOWN, buff=0.14, aligned_edge=LEFT).shift(UP * 0.1 + LEFT * 0.6)
        code[2].shift(RIGHT * 0.5); code[3].shift(RIGHT * 0.5)
        self.go(s, 1, FadeIn(code[0:2]), FadeIn(code[3]), rt=0.6)
        sm = T("the same API format as OpenAI", 28, GREEN).next_to(f, DOWN, buff=0.3)
        self.go(s, 2, FadeIn(sm), rt=0.5)
        ch = T("change: the address and the model name · every other line: unchanged", 24, GOLD).next_to(code, DOWN, buff=0.4)
        self.go(s, 3, FadeIn(code[2]), FadeIn(code[4]), rt=0.6)
        self.mid(s, 3, 0.45, FadeIn(ch), rt=0.5)
        wl = T("Well. Much less work than we feared.", 32, VIOLET).to_edge(DOWN, buff=0.4)
        self.go(s, 4, FadeIn(wl), rt=0.5)
        self.close(s)

        # 4 · Map it
        s = "postgres"; self.title(4, "Map it")
        L = VGroup(node("Your code · one driver", BLUE, w=4.2, h=0.7, size=24), node("connection string", GOLD, w=4.2, h=0.7, size=24),
                   VGroup(node("Postgres in a container", GREEN, w=4.2, h=0.7, size=22), node("Managed Postgres", VIOLET, w=4.2, h=0.7, size=22)).arrange(RIGHT, buff=0.3)).arrange(DOWN, buff=0.3).shift(UP * 1.2)
        self.go(s, 0, FadeIn(L[2][0]), rt=0.5)
        self.go(s, 1, FadeIn(L[0]), FadeIn(L[1]), rt=0.6)
        self.go(s, 2, FadeIn(L[2][1]), rt=0.5)
        mp = [("container → Ollama", 4, GREEN), ("connection string → base URL", 5, GOLD), ("managed service → hosted API, such as Claude", 6, VIOLET), ("driver → openai client", 7, BLUE)]
        mv = VGroup(*[T(t, 26, c) for t, _, c in mp]).arrange(DOWN, buff=0.15, aligned_edge=LEFT).shift(DOWN * 1.6)
        mh = T("map it, part by part", 24, DIM).next_to(mv, UP, buff=0.2)
        self.go(s, 3, FadeIn(mh), rt=0.4)
        for k, (_, li, _c) in enumerate(mp):
            self.go(s, li, FadeIn(mv[k], shift=RIGHT * 0.2), rt=0.5)
        self.close(s)

        # 5 · Make a guess
        s = "guess"; self.title(5, "Make a guess")
        h = T("the first call of the day", 32, INK).shift(UP * 2.5)
        self.go(s, 0, FadeIn(h), rt=0.5)
        q = T("Fast or slow? Make a guess.", 34, VIOLET).shift(UP * 1.6)
        self.go(s, 1, FadeIn(q), rt=0.5)
        b1 = Rectangle(width=7.0, height=0.5, stroke_width=0, fill_color=RED, fill_opacity=0.8).move_to([-3.6, 0.3, 0], aligned_edge=LEFT)
        l1 = T("first call: slow, the model loads first", 26, RED).next_to(b1, UP, buff=0.12).align_to(b1, LEFT)
        self.go(s, 2, GrowFromEdge(b1, LEFT), FadeIn(l1), rt=1.0)
        b2 = Rectangle(width=1.2, height=0.5, stroke_width=0, fill_color=GREEN, fill_opacity=0.8).move_to([-3.6, -1.0, 0], aligned_edge=LEFT)
        l2 = T("second call: fast, already loaded", 26, GREEN).next_to(b2, UP, buff=0.12).align_to(b2, LEFT)
        self.go(s, 3, GrowFromEdge(b2, LEFT), FadeIn(l2), rt=0.6)
        k5 = T("kept in memory: 5 minutes after the last call", 28, GOLD).to_edge(DOWN, buff=0.6)
        self.go(s, 4, FadeIn(k5), rt=0.5)
        self.close(s)

        # 6 · Name it
        s = "name"; self.title(6, "Name it")
        h = T("These parts have names", 32, INK).shift(UP * 2.6)
        self.go(s, 0, FadeIn(h), rt=0.4)
        ol = VGroup(node("Ollama", GREEN, w=2.6), T("a free app · open-weight models · anyone can download the weights", 24, GREEN)).arrange(RIGHT, buff=0.3).shift(UP * 1.4)
        self.go(s, 1, FadeIn(ol), rt=0.6)
        qw = VGroup(node("qwen3.5:4b", GOLD, w=2.6), T("the course default · about 4 billion weights", 24, GOLD)).arrange(RIGHT, buff=0.3).next_to(ol, DOWN, buff=0.35).align_to(ol, LEFT)
        self.go(s, 2, FadeIn(qw), rt=0.6)
        bg = VGroup(node("bigger models", BLUE, w=2.6), T("a 32 GB Mac: two more run well, and answer better", 24, BLUE)).arrange(RIGHT, buff=0.3).next_to(qw, DOWN, buff=0.35).align_to(ol, LEFT)
        self.go(s, 3, FadeIn(bg), rt=0.6)
        port = T("Ollama serves at localhost:11434", 32, VIOLET).to_edge(DOWN, buff=0.7)
        self.go(s, 4, Write(port), rt=0.8)
        self.close(s)

        # 7 · Where it breaks
        s = "limits"; self.title(7, "Where it breaks")
        h = T("Where does the picture break?", 32, INK).shift(UP * 2.6)
        self.go(s, 0, FadeIn(h), rt=0.5)
        e1 = T("local Postgres = managed Postgres", 26, GREEN).shift(UP * 1.7 + LEFT * 3.2)
        e2 = T("a small model: not a big model", 26, RED).shift(UP * 1.7 + RIGHT * 3.2)
        self.go(s, 1, FadeIn(e1), rt=0.5)
        self.mid(s, 1, 0.5, FadeIn(e2), rt=0.5)
        wk = T("weaker answers · for now: learn the request and the reply", 24, GOLD).shift(UP * 1.1)
        self.go(s, 2, FadeIn(wk), rt=0.5)
        ck = VGroup(*[Text(t, font="Menlo", font_size=20, color=c) for t, c in [("1 · ollama --version", INK), ("2 · ollama ls: the model names", INK),
                                                                         ("3 · /v1/models: the list from the server", INK), ("4 · ollama ps: the share on the GPU", INK)]]).arrange(DOWN, buff=0.15, aligned_edge=LEFT).shift(DOWN * 0.3)
        cl = T("Before the first call: four checks", 26, BLUE).next_to(ck, UP, buff=0.2)
        self.go(s, 3, FadeIn(cl), rt=0.4)
        for k in range(4):
            self.mid(s, 4, 0.05 + 0.22 * k, FadeIn(ck[k], shift=RIGHT * 0.2), rt=0.4)
        er = VGroup(T("Connection refused → the app is not running", 24, RED), T("model not found → the name does not match", 24, RED)).arrange(DOWN, buff=0.12).to_edge(DOWN, buff=0.35)
        self.go(s, 5, FadeIn(er[0]), rt=0.5)
        self.mid(s, 5, 0.5, FadeIn(er[1]), rt=0.5)
        self.close(s)

        # 8 · The moral
        s = "moral"; self.title(8, "The moral")
        h = T("Can the model run on your laptop?", 34, INK).shift(UP * 2.5)
        self.go(s, 0, Write(h), rt=0.7)
        y = T("Yes. The same API format.", 36, GREEN).shift(UP * 1.4)
        self.go(s, 1, FadeIn(y), rt=0.5)
        bu = T("Only the base URL says where the model lives", 30, GOLD).shift(UP * 0.3)
        self.go(s, 2, FadeIn(bu), rt=0.5)
        two = VGroup(node("Ollama: your laptop now", GREEN, w=4.6, h=0.7, size=24), node("Hosted API: a later lesson", VIOLET, w=4.6, h=0.7, size=24)).arrange(RIGHT, buff=0.5).shift(DOWN * 0.9)
        sl = T("“Setup and first API call”", 22, VIOLET).next_to(two[1], DOWN, buff=0.12)
        self.go(s, 3, FadeIn(two), FadeIn(sl), rt=0.6)
        nx = T("Next: the first real call from Python", 28, DIM).to_edge(DOWN, buff=0.4)
        self.go(s, 4, FadeIn(nx), rt=0.5)
        self.close(s)
