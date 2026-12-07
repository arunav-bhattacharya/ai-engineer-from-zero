"""3Blue1Brown-style twin of "A model on your laptop" (w01d3-local), Manim CE with LaTeX.
Each scene waits for its narration lines by their start times in the timeline, and is padded to its exact length.
render: TIMELINE=.../w01d3-local.timeline.json manim -r 2560,1440 --fps 30 w01d3-local.manim.py Local"""
import json, os
from manim import *

TL = json.load(open(os.environ["TIMELINE"]))
SC = {s["id"]: s for s in TL["scenes"]}
BG, INK, DIM = "#0f1013", "#ece6da", "#6b6f7a"
BLUE, GREEN, RED, GOLD, VIOLET = "#58c4dd", "#83c167", "#fc6255", "#f0c674", "#b294f0"
config.background_color = BG

# Scripts write plain text with a little markup; tex() turns it into LaTeX, so "$5,000" stays a price, not math.
TEX_ESC = {"\\": r"\textbackslash{}", "&": r"\&", "%": r"\%", "$": r"\$", "#": r"\#", "_": r"\_",
           "{": r"\{", "}": r"\}", "~": r"\textasciitilde{}", "^": r"\textasciicircum{}"}
TEX_SUB = [("<b>", r"\textbf{"), ("</b>", "}"), ("<i>", r"\emph{"), ("</i>", "}"), ("<tt>", r"\texttt{"), ("</tt>", "}"),
           ("“", "``"), ("”", "''"), ("’", "'"), ("→", r"$\rightarrow$"), ("←", r"$\leftarrow$"), ("⇒", r"$\Rightarrow$"), ("    ", r"\quad ")]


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


def arrow(a, b, color=INK, buff=0.12):
    return Arrow(a.get_right() if a.get_x() < b.get_x() else a.get_left(), b.get_left() if a.get_x() < b.get_x() else b.get_right(),
                 buff=buff, stroke_width=4, color=color, max_tip_length_to_length_ratio=0.12)


def varrow(a, b, color=INK, buff=0.12):  # top to bottom, or bottom to top
    down = a.get_y() > b.get_y()
    return Arrow(a.get_bottom() if down else a.get_top(), b.get_top() if down else b.get_bottom(), buff=buff, stroke_width=4, color=color,
                 max_tip_length_to_length_ratio=0.15)


def person(color, r=0.3):
    return VGroup(Circle(r, color=color, fill_opacity=0.3), RoundedRectangle(corner_radius=0.2, width=r * 2.8, height=r * 2.6, color=color, fill_opacity=0.15)).arrange(DOWN, buff=0.08)


class Local(Scene):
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

    def travel(self, a, color=GOLD, rt=0.9):  # a dot along an arrow
        d = Dot(color=color, radius=0.1).move_to(a.get_start())
        self.add(d)
        self.play(MoveAlongPath(d, Line(a.get_start(), a.get_end())), run_time=rt)
        self.remove(d)


    def rows(self, items, size=32, buff=0.28):
        return VGroup(*[T(t, size, c) for t, c in items]).arrange(DOWN, aligned_edge=LEFT, buff=buff)

    def construct(self):
        # 1 · The question
        s = "ask"; self.title(1, "The question")
        you, api = node("You", BLUE), node("A paid API", GOLD, w=2.8)
        VGroup(you, api).arrange(RIGHT, buff=4.2).shift(UP * 0.4)
        a = arrow(you, api)
        self.go(s, 0, FadeIn(you), FadeIn(api), GrowArrow(a))
        tries = T("1,000 tries today, and 1,000 mistakes", 34).next_to(VGroup(you, api), DOWN, buff=0.9)
        self.go(s, 1, Write(tries))
        for _ in range(3):
            self.travel(a, rt=0.45)
        cost = VGroup(T("each call: money", 34, RED), T("each call: an API key", 34, RED)).arrange(RIGHT, buff=1.2).next_to(tries, DOWN, buff=0.5)
        self.go(s, 2, FadeIn(cost[0], shift=UP * 0.2))
        self.play(FadeIn(cost[1], shift=UP * 0.2), run_time=0.6)
        q = T("Can the model run on your own laptop?", 40, GOLD).to_edge(UP, buff=1.2)
        self.go(s, 3, Write(q))
        self.close(s)

        # 2 · A habit you know
        s = "why"; self.title(2, "A habit you know")
        hd = T("What you already know", 36, DIM).to_edge(UP, buff=1.2)
        code = node("Your code", BLUE).shift(LEFT * 3.6)
        db = node("Postgres, in a container", GREEN, w=4.4).shift(RIGHT * 2.6 + DOWN * 0.9)
        prod = node("Production database", DIM, w=3.8).shift(RIGHT * 2.6 + UP * 1.1)
        a1, a2 = arrow(code, db, GREEN), arrow(code, prod, DIM)
        self.go(s, 0, Write(hd), FadeIn(code))
        lap = T("your laptop: dev and tests", 28, GREEN).next_to(db, DOWN, buff=0.3)
        self.go(s, 1, FadeIn(db), GrowArrow(a1), FadeIn(prod), Create(DashedVMobject(a2)), FadeIn(lap))
        self.travel(a1, GREEN)
        api = node("A paid API", GOLD, w=2.8).move_to(prod)
        none = node("no local model", RED, w=3.2).move_to(db)
        pay = T("every small test: a paid call over the network", 32, RED).to_edge(DOWN, buff=0.8)
        self.go(s, 2, FadeOut(hd), ReplacementTransform(prod, api), ReplacementTransform(db, none), FadeOut(lap), a2.animate.set_color(GOLD), a1.animate.set_opacity(0.25))
        self.play(Write(pay), run_time=0.8)
        self.travel(a2, GOLD, rt=0.6)
        wish = node("A real model on your Mac", GREEN, w=4.4).move_to(none)
        nb = T("The wish: no bill, and no key.", 36, GREEN).to_edge(DOWN, buff=0.8)
        self.go(s, 3, ReplacementTransform(none, wish), a1.animate.set_opacity(1), ReplacementTransform(pay, nb))
        self.close(s)

        # 3 · The obvious fear
        s = "rewrite"; self.title(3, "The obvious fear")
        fear = VGroup(T("a new client library?", 36, RED), T("new code?", 36, RED)).arrange(DOWN, buff=0.35)
        self.go(s, 0, FadeIn(fear[0], shift=UP * 0.2))
        self.play(FadeIn(fear[1], shift=UP * 0.2), run_time=0.6)
        code, ol = node("Your code", BLUE), node("Ollama", GREEN)
        VGroup(code, ol).arrange(RIGHT, buff=5.6).shift(UP * 1.6)
        a = arrow(code, ol)
        self.go(s, 1, FadeOut(fear), FadeIn(code), FadeIn(ol))
        same = T("the same API format as OpenAI", 28, VIOLET).next_to(a, DOWN, buff=0.3)
        self.go(s, 2, GrowArrow(a), Write(same))
        self.travel(a)
        lines = self.rows([("<tt>from openai import OpenAI</tt>", DIM), ("<tt>base_url=\"http://localhost:11434/v1\"</tt>", GREEN),
                           ("<tt>model=\"qwen3.5:4b\"</tt>", GREEN), ("every other line: unchanged", DIM)], 30).shift(DOWN * 1.2)
        self.go(s, 3, FadeIn(lines[0]))
        self.play(FadeIn(lines[1], shift=RIGHT * 0.2), run_time=0.6)
        self.play(FadeIn(lines[2], shift=RIGHT * 0.2), FadeIn(lines[3]), run_time=0.6)
        well = T("Well. That is much less work than we feared.", 34, GOLD).to_edge(DOWN, buff=0.5)
        self.go(s, 4, Write(well))
        self.close(s)

        # 4 · Map it
        s = "postgres"; self.title(4, "Map it")
        hl, hr = T("Postgres", 36, BLUE), T("A model", 36, GOLD)
        left = [T(t, 32) for t in ["the local container", "the connection string", "the managed service", "the driver"]]
        right = [T(t, 32, GOLD) for t in ["Ollama", "the base URL", "a hosted API, such as Claude", "the openai client"]]
        L = VGroup(hl, *left).arrange(DOWN, aligned_edge=LEFT, buff=0.45).shift(LEFT * 4.2 + DOWN * 0.2)
        R = VGroup(hr, *right).arrange(DOWN, aligned_edge=LEFT, buff=0.45).shift(RIGHT * 2.4 + DOWN * 0.2)
        for i in range(1, 5):
            R[i].set_y(L[i].get_y())
        hr.set_y(hl.get_y())
        self.go(s, 0, FadeIn(hl), FadeIn(left[0]))
        self.go(s, 1, FadeIn(left[3]), FadeIn(left[1]))
        self.go(s, 2, FadeIn(left[2]))
        self.go(s, 3, FadeIn(hr))
        x0, x1 = max(m.get_right()[0] for m in left) + 0.3, R.get_left()[0] - 0.3
        for k, i in [(4, 0), (5, 1), (6, 2), (7, 3)]:
            y = left[i].get_y()
            ar = Arrow([x0, y, 0], [x1, y, 0], buff=0, stroke_width=4, color=VIOLET, max_tip_length_to_length_ratio=0.15)
            self.go(s, k, GrowArrow(ar), FadeIn(right[i], shift=RIGHT * 0.2))
        self.close(s)

        # 5 · Make a guess
        s = "guess"; self.title(5, "Make a guess")
        code, ol = node("Your code", BLUE), node("Ollama", GREEN)
        VGroup(code, ol).arrange(RIGHT, buff=4.4).shift(UP * 1.2)
        a = arrow(code, ol)
        first = T("the first call of the day", 32, DIM).next_to(a, UP, buff=0.25)
        self.go(s, 0, FadeIn(code), FadeIn(ol), GrowArrow(a), FadeIn(first))
        self.travel(a, rt=1.2)
        g = T("Fast or slow? Pause, and make a guess.", 38, GOLD).shift(DOWN * 0.6)
        self.go(s, 1, Write(g))
        bar = Rectangle(width=6, height=0.35, stroke_color=INK, stroke_width=2).shift(DOWN * 1.1)
        fill = Rectangle(width=6, height=0.35, stroke_width=0, fill_color=RED, fill_opacity=0.7).move_to(bar)
        slow = T("Slow: Ollama loads the model into memory first", 32, RED).next_to(bar, DOWN, buff=0.35)
        self.go(s, 2, FadeOut(g), Create(bar), Write(slow))
        fill.stretch_to_fit_width(0.01).align_to(bar, LEFT)
        self.add(fill)
        self.play(fill.animate.stretch_to_fit_width(6).align_to(bar, LEFT), run_time=2.2, rate_func=linear)
        fast = T("Second call: fast, the model is already loaded", 32, GREEN).next_to(slow, DOWN, buff=0.4)
        self.go(s, 3, Write(fast))
        self.travel(a, GREEN, rt=0.35)
        self.travel(a, GREEN, rt=0.35)
        keep = T("kept in memory for 5 minutes after the last call", 32, VIOLET).to_edge(DOWN, buff=0.5)
        self.go(s, 4, FadeIn(keep, shift=UP * 0.2))
        self.close(s)

        # 6 · Name it
        s = "name"; self.title(6, "Name it")
        big = T("Ollama", 64, GREEN).to_edge(UP, buff=1.0)
        self.go(s, 0, Write(big))
        what = self.rows([("a free app that runs open-weight models", INK), ("anyone can download their weights", DIM)], 32).next_to(big, DOWN, buff=0.45)
        self.go(s, 1, FadeIn(what[0]))
        self.play(FadeIn(what[1]), run_time=0.6)
        m4 = node("<tt>qwen3.5:4b</tt>", GOLD, w=3.0).shift(DOWN * 0.9)
        w4 = T("the course default: about 4 billion weights", 30, GOLD).next_to(m4, DOWN, buff=0.3)
        self.go(s, 2, FadeIn(m4), Write(w4))
        m9, me = node("<tt>qwen3.5:9b</tt>", VIOLET, w=3.0), node("<tt>gemma4:e4b</tt>", VIOLET, w=3.0)
        m9.next_to(m4, LEFT, buff=1.0); me.next_to(m4, RIGHT, buff=1.0)
        mac = T("a 32 GB Mac: they also run well, and answer better", 30, VIOLET).to_edge(DOWN, buff=0.5)
        self.go(s, 3, FadeIn(m9, shift=RIGHT * 0.2), FadeIn(me, shift=LEFT * 0.2), Write(mac))
        port = T("served at <tt>localhost:11434</tt>", 34, BLUE).move_to(what)
        self.go(s, 4, FadeOut(what), FadeIn(port))
        self.close(s)

        # 7 · Where it breaks
        s = "limits"; self.title(7, "Where it breaks")
        q = T("Where does the picture break?", 38, GOLD).to_edge(UP, buff=1.2)
        self.go(s, 0, Write(q))
        cmp = self.rows([("a local Postgres behaves like the managed one", GREEN), ("a small local model is not a big hosted model", RED)], 34).next_to(q, DOWN, buff=0.6)
        self.go(s, 1, FadeIn(cmp[0]))
        self.play(FadeIn(cmp[1]), run_time=0.6)
        ok = self.rows([("weaker answers", RED), ("fine for this week: learn the shape of a request and a reply", INK)], 32).next_to(cmp, DOWN, buff=0.5)
        self.go(s, 2, FadeIn(ok[0]))
        self.play(FadeIn(ok[1]), run_time=0.6)
        hd = T("Before the first call: four checks", 38, GOLD).to_edge(UP, buff=1.2)
        self.go(s, 3, FadeOut(cmp), FadeOut(ok), ReplacementTransform(q, hd))
        checks = self.rows([("1  <tt>ollama --version</tt>", INK), ("2  <tt>ollama ls</tt>: the model names", INK),
                            ("3  <tt>/v1/models</tt>: the list from the server", INK), ("4  <tt>ollama ps</tt>: the share on the GPU", INK)], 32).next_to(hd, DOWN, buff=0.55)
        self.go(s, 4, *[FadeIn(c, shift=RIGHT * 0.2) for c in checks], rt=1.4)
        errs = self.rows([("Connection refused → the app is not running", RED), ("model not found → the name does not match exactly", RED)], 32).to_edge(DOWN, buff=0.6)
        self.go(s, 5, FadeIn(errs[0]))
        self.play(FadeIn(errs[1]), run_time=0.6)
        self.close(s)

        # 8 · The moral
        s = "moral"; self.title(8, "The moral")
        q = T("Can the model run on your laptop?", 38, DIM).to_edge(UP, buff=1.2)
        self.go(s, 0, Write(q))
        yes = T("Yes. Ollama runs it, and serves the same API format.", 34, GREEN).next_to(q, DOWN, buff=0.45)
        self.go(s, 1, Write(yes))
        rule = T("Only the base URL says where the model lives.", 42, GOLD).shift(UP * 0.2)
        self.go(s, 2, FadeOut(q), yes.animate.to_edge(UP, buff=1.2), Write(rule))
        code = node("Your code", BLUE).shift(DOWN * 1.6)
        lap, host = node("your laptop, today", GREEN, w=3.4), node("a hosted API, Week 3", GOLD, w=3.6)
        lap.next_to(code, LEFT, buff=1.6); host.next_to(code, RIGHT, buff=1.6)
        a1, a2 = arrow(code, lap, GREEN), arrow(code, host, GOLD)
        self.go(s, 3, FadeIn(code), FadeIn(lap), GrowArrow(a1))
        self.play(FadeIn(host), GrowArrow(a2), run_time=0.7)
        nxt = T("Next: the first real call from Python", 30, DIM).to_edge(DOWN, buff=0.45)
        self.go(s, 4, FadeIn(nxt))
        self.close(s)
