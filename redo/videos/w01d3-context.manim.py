"""3Blue1Brown-style twin of "The 4k context trap" (w01d3-context), Manim CE with LaTeX.
Each scene waits for its narration lines by their start times in the timeline, and is padded to its exact length.
render: TIMELINE=.../w01d3-context.timeline.json manim -r 2560,1440 --fps 30 w01d3-context.manim.py Context"""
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


def hbar(label, p, color, unit=9.0, size=28, val=None):
    """One labelled horizontal bar: label | bar of length p * unit | value."""
    lab = T(label, size, INK)
    bar = Rectangle(width=max(0.04, p * unit), height=0.34, stroke_width=0, fill_color=color, fill_opacity=0.85)
    v = T(val if val is not None else f"{round(p * 100, 1)}%", size - 2, color)
    return lab, bar, v


class Context(Scene):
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

    def rows(self, items, size=32, buff=0.28):
        return VGroup(*[T(t, size, c) for t, c in items]).arrange(DOWN, aligned_edge=LEFT, buff=buff)

    def chart(self, data, unit, x0=-2.2, top=1.6, step=0.62, size=28):
        """Bars that start at x0, one row per item: (label, p, color, shown value)."""
        labs, bars, vals = VGroup(), VGroup(), VGroup()
        for i, (label, p, col, val) in enumerate(data):
            lab, bar, v = hbar(label, p, col, unit, size, val)
            y = top - i * step
            lab.move_to([x0 - 0.3, y, 0], aligned_edge=RIGHT)
            bar.move_to([x0, y, 0], aligned_edge=LEFT)
            v.next_to(bar, RIGHT, buff=0.2)
            labs.add(lab); bars.add(bar); vals.add(v)
        return labs, bars, vals


    def arrow(self, a, b, color=INK):
        return Arrow(a.get_right(), b.get_left(), buff=0.12, color=color, stroke_width=3)
    def code(self, lines, size=28, color=INK):
        rows = VGroup(*[T(f"<tt>{l.lstrip()}</tt>", size, color) for l in lines]).arrange(DOWN, aligned_edge=LEFT, buff=0.16)
        for r, l in zip(rows, lines):
            r.shift(RIGHT * 0.12 * (len(l) - len(l.lstrip())))
        return rows

    def pages(self, n, w=0.42, h=0.3, color=BLUE):
        return VGroup(*[Rectangle(width=w, height=h, stroke_color=color, stroke_width=2, fill_color=color, fill_opacity=0.25) for _ in range(n)]).arrange(RIGHT, buff=0.04)

    def construct(self):
        # 1 · Where did page 1 go?
        s = "ask"; self.title(1, "Where did page 1 go?")
        doc = node("fee schedule: 30 pages", DIM, w=4.2).shift(LEFT * 3.6 + UP * 1.8)
        q = T("“What is the fee on page 1?”", 34, GOLD).next_to(doc, RIGHT, buff=0.6)
        self.go(s, 0, FadeIn(doc), FadeIn(q))
        llm = node("Ollama", VIOLET, w=2.2).shift(LEFT * 3.6 + DOWN * 0.1)
        a = T("a sure answer about page 1", 34, BLUE).next_to(llm, RIGHT, buff=0.6)
        wr = T("sure, and wrong", 32, RED).next_to(a, DOWN, buff=0.3)
        self.go(s, 1, FadeIn(llm), FadeIn(a, shift=RIGHT * 0.2))
        self.wait(1.6); self.play(FadeIn(wr), run_time=0.6)
        where = T("So where did page 1 go?", 40, VIOLET).to_edge(DOWN, buff=0.9)
        self.go(s, 2, Write(where))
        self.close(s)

        # 2 · The context window
        s = "window"; self.title(2, "The context window")
        d = self.rows([("context window: all the text that one call can hold", INK), ("context length: its size, counted in tokens", VIOLET)], 32, 0.25).to_edge(UP, buff=1.3)
        self.go(s, 0, FadeIn(d))
        dflt = T("below 24 GB of GPU memory, the Ollama default: 4k (4,096 tokens)", 30, GOLD).next_to(d, DOWN, buff=0.55)
        self.go(s, 1, FadeIn(dflt))
        mac = T("a 32 GB Mac is below that line: its GPU gets only part of the memory", 26, DIM).next_to(dflt, DOWN, buff=0.3)
        self.go(s, 2, FadeIn(mac))
        pg = self.pages(30).next_to(mac, DOWN, buff=0.8)
        pl = T("30 pages", 26, BLUE).next_to(pg, LEFT, buff=0.3)
        win = SurroundingRectangle(pg[-4:], color=GOLD, buff=0.1)
        wl = T("4,096 tokens", 26, GOLD).next_to(win, DOWN, buff=0.2)
        no = T("30 pages do not fit in 4,096 tokens", 32, RED).to_edge(DOWN, buff=0.7)
        self.go(s, 3, FadeIn(pg), FadeIn(pl), rt=0.6)
        self.play(Create(win), FadeIn(wl), FadeIn(no), run_time=0.7)
        self.close(s)

        # 3 · A small whiteboard
        s = "board"; self.title(3, "A small whiteboard")
        board = RoundedRectangle(corner_radius=0.12, width=3.6, height=3.4, stroke_color=INK, stroke_width=3, fill_color=INK, fill_opacity=0.06).shift(LEFT * 4.2 + UP * 0.3)
        notes = VGroup(*[T(f"page {i}", 28, BLUE) for i in range(1, 6)]).arrange(DOWN, aligned_edge=LEFT, buff=0.16).move_to(board)
        self.go(s, 0, Create(board), FadeIn(notes))
        new = VGroup(T("page 6", 28, BLUE), T("question", 28, GOLD))
        self.wait(2.2)
        keep = notes[2:]
        new.arrange(DOWN, aligned_edge=LEFT, buff=0.16)
        self.play(FadeOut(notes[:2], shift=LEFT * 0.3), run_time=0.6)
        self.play(keep.animate.move_to(board.get_center() + UP * 0.45), run_time=0.5)
        new.next_to(keep, DOWN, buff=0.16, aligned_edge=LEFT)
        self.play(FadeIn(new), run_time=0.5)
        quiet = T("nobody says a word; the meeting goes on", 30, RED).next_to(board, DOWN, buff=0.35)
        self.go(s, 1, FadeIn(quiet))
        mp = self.rows([("the board = the context window", VIOLET), ("the oldest notes = page 1", VIOLET), ("the silent wipe = the cut by Ollama", VIOLET)], 32, 0.3).shift(RIGHT * 2.0 + UP * 0.6)
        self.go(s, 2, FadeIn(mp[0])); self.wait(1.6); self.play(FadeIn(mp[1]), run_time=0.5); self.wait(1.6); self.play(FadeIn(mp[2]), run_time=0.5)
        sure = T("the model answers from what is left, just as sure", 30, GOLD).next_to(mp, DOWN, buff=0.6).align_to(mp, LEFT)
        self.go(s, 3, FadeIn(sure))
        self.close(s)

        # 4 · Make a guess
        s = "test"; self.title(4, "Make a guess")
        col = VGroup(*[Rectangle(width=4.4, height=0.42, stroke_color=BLUE, stroke_width=2, fill_color=BLUE, fill_opacity=0.18) for _ in range(7)]).arrange(DOWN, buff=0.06).shift(LEFT * 3.2 + DOWN * 0.2)
        col[0].set_style(stroke_color=GREEN, fill_color=GREEN, fill_opacity=0.35)
        col[-1].set_style(stroke_color=GOLD, fill_color=GOLD, fill_opacity=0.3)
        fl = T("the fact, at the very top", 28, GREEN).move_to(col[0])
        ql = T("the question, at the end", 28, GOLD).move_to(col[-1])
        self.go(s, 0, FadeIn(col), FadeIn(fl), FadeIn(ql), rt=0.8)
        g = T("On the default 4k, what does the model say?", 32, VIOLET).to_edge(UP, buff=1.2).shift(RIGHT * 1.0)
        g2 = T("Pause, and make a guess.", 32, VIOLET).next_to(g, DOWN, buff=0.2)
        self.go(s, 1, FadeIn(g), FadeIn(g2))
        win = SurroundingRectangle(col[3:], color=GOLD, buff=0.08)
        wl = T("the 4k window", 26, GOLD).next_to(win, DOWN, buff=0.15)
        x = Cross(VGroup(col[0], fl), stroke_color=RED, stroke_width=5)
        cut = self.rows([("It cannot find the fact.", RED), ("The top was cut, with no error.", RED)], 32, 0.2).next_to(col, RIGHT, buff=0.9).shift(UP * 0.5)
        self.go(s, 2, Create(win), FadeIn(wl), Create(x), VGroup(*col[:3], fl).animate.set_opacity(0.3), FadeIn(cut))
        pr = self.code(["context_check.py", "tokens sent: far more than 4k", "tokens the model read: 4k"], 28, INK).next_to(cut, DOWN, buff=0.6).align_to(cut, LEFT)
        pr[1].set_color(GOLD); pr[2].set_color(RED)
        self.go(s, 3, FadeIn(pr, shift=UP * 0.2))
        self.close(s)

        # 5 · Raise the limit
        s = "raise"; self.title(5, "Raise the limit")
        h = T("Raise the limit, best first.", 38, INK).to_edge(UP, buff=1.2)
        self.go(s, 0, Write(h))
        r1 = T("1 · the Ollama app: Settings, the context length slider", 30, GREEN)
        r2 = T("2 · <tt>OLLAMA_CONTEXT_LENGTH=32768</tt>, then quit and open Ollama again", 30, BLUE)
        r3 = T("3 · <tt>num_ctx</tt> in each request, on the own API of Ollama (<tt>/api/chat</tt>)", 30, VIOLET)
        rs = VGroup(r1, r2, r3).arrange(DOWN, aligned_edge=LEFT, buff=0.32).next_to(h, DOWN, buff=0.6)
        self.go(s, 1, FadeIn(r1, shift=RIGHT * 0.2))
        self.go(s, 2, FadeIn(r2, shift=RIGHT * 0.2))
        nf = T("the OpenAI-style API has no such field", 28, RED).next_to(rs, DOWN, buff=0.3).align_to(rs, LEFT).shift(RIGHT * 0.6)
        self.go(s, 3, FadeIn(r3, shift=RIGHT * 0.2))
        self.wait(2.6); self.play(FadeIn(nf), run_time=0.5)
        col = VGroup(*[Rectangle(width=0.5, height=0.32, stroke_color=BLUE, stroke_width=2, fill_color=BLUE, fill_opacity=0.18) for _ in range(12)]).arrange(RIGHT, buff=0.05).to_edge(DOWN, buff=1.3)
        col[0].set_style(stroke_color=GREEN, fill_color=GREEN, fill_opacity=0.45)
        win = SurroundingRectangle(col, color=GREEN, buff=0.08)
        back = T("run the test again: with 32k, the fact comes back", 30, GREEN).next_to(win, DOWN, buff=0.3)
        self.go(s, 4, FadeIn(col), Create(win), FadeIn(back))
        self.close(s)

        # 6 · Why not huge?
        s = "cost"; self.title(6, "Why not huge?")
        h = T("So why not set it huge?", 38, INK).to_edge(UP, buff=1.2)
        self.until(self.line(s, 0)); self.play(Write(h), run_time=0.8)
        def mem(label, k):
            w = Rectangle(width=3.0, height=0.5, stroke_width=0, fill_color=VIOLET, fill_opacity=0.8)
            d = Rectangle(width=0.5 * k, height=0.5, stroke_width=0, fill_color=GOLD, fill_opacity=0.8)
            bar = VGroup(w, d).arrange(RIGHT, buff=0)
            return VGroup(T(label, 28, INK), bar).arrange(RIGHT, buff=0.35)
        m1, m2 = mem("4k", 1), mem("32k", 6)
        ms = VGroup(m1, m2).arrange(DOWN, aligned_edge=RIGHT, buff=0.3)
        m1[1].align_to(m2[1], LEFT); m1[0].next_to(m1[1], LEFT, buff=0.35)
        ms.next_to(h, DOWN, buff=0.6)
        key = T("violet: the weights    gold: working data for each token", 26, DIM).next_to(ms, DOWN, buff=0.25)
        self.play(FadeIn(m1), run_time=0.5); self.play(FadeIn(m2), FadeIn(key), run_time=0.7)
        sz = self.rows([("32k: this course", GREEN), ("agents and coding tools: at least 64k", VIOLET)], 30, 0.22).next_to(key, DOWN, buff=0.5)
        self.go(s, 1, FadeIn(sz))
        ps = T("check: the <tt>CONTEXT</tt> column of <tt>ollama ps</tt>", 30, BLUE).next_to(sz, DOWN, buff=0.45)
        self.go(s, 2, FadeIn(ps))
        rule = T("Check the context size before you trust an answer about long text.", 30, RED).to_edge(DOWN, buff=0.6)
        self.go(s, 3, Write(rule))
        self.close(s)

        # 7 · The moral
        s = "moral"; self.title(7, "The moral")
        h = T("Where did page 1 go?", 40, INK).to_edge(UP, buff=1.3)
        a = T("Ollama cut it, in silence, to fit 4k tokens.", 36, RED).next_to(h, DOWN, buff=0.35)
        self.go(s, 0, Write(h)); self.play(FadeIn(a), run_time=0.6)
        r = self.rows([("check the <tt>CONTEXT</tt> column of <tt>ollama ps</tt>", BLUE), ("raise the limit before you send long text", GREEN)], 32, 0.25).next_to(a, DOWN, buff=0.6)
        self.go(s, 1, FadeIn(r))
        p = T("In your own scripts, print the input tokens next to the context size.", 30, VIOLET).next_to(r, DOWN, buff=0.6)
        self.go(s, 2, FadeIn(p))
        nx = T("Next: “Prompts and context in one picture” fills the window.", 28, DIM).to_edge(DOWN, buff=0.6)
        self.go(s, 3, FadeIn(nx))
        self.close(s)
