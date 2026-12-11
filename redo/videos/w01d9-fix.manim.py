"""3Blue1Brown-style twin of "The cheapest fix first" (w01d9-fix), Manim CE with LaTeX.
Each scene waits for its narration lines by their start times in the timeline, and is padded to its exact length.
The story: one in five refund tickets gets the wrong label; which fix first?
render: TIMELINE=.../w01d9-fix.timeline.json manim -r 2560,1440 --fps 30 w01d9-fix.manim.py CheapestFix"""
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


class CheapestFix(Scene):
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
        a = node("Support assistant · ticket labels", GREEN, w=5.6).shift(UP * 2.3)
        self.go(s, 0, FadeIn(a), rt=0.5)
        tk = VGroup(*[node("refund", RED if k == 2 else GREEN, w=1.6, h=0.6, size=22) for k in range(5)]).arrange(RIGHT, buff=0.25).shift(UP * 1.0)
        wl = T("1 in 5: wrong label", 26, RED).next_to(tk, DOWN, buff=0.2)
        self.go(s, 1, LaggedStart(*[FadeIn(t) for t in tk], lag_ratio=0.15), FadeIn(wl), rt=0.8)
        fx = VGroup(*[node(t, c, w=3.0, h=0.7, size=26) for t, c in [("change the prompt", BLUE), ("add RAG", GREEN), ("fine-tune", GOLD)]]).arrange(RIGHT, buff=0.5).shift(DOWN * 0.7)
        self.go(s, 2, LaggedStart(*[FadeIn(f) for f in fx], lag_ratio=0.3), rt=0.9)
        q = T("Which fix first? The biggest? The cheapest?", 34, VIOLET).to_edge(DOWN, buff=0.7)
        self.go(s, 3, Write(q), rt=0.8)
        self.close(s)

        # 2 · A bug you know
        s = "why"; self.title(2, "A bug you know")
        h = T("Start with what you already know: a bug in your code", 28, DIM).shift(UP * 2.6)
        self.go(s, 0, FadeIn(h), rt=0.5)
        sv = Rectangle(width=4.2, height=2.2, color=BLUE, stroke_width=3).shift(LEFT * 3.4 + UP * 0.6)
        sl = T("the whole service", 24, BLUE).next_to(sv, UP, buff=0.12)
        br = Rectangle(width=1.2, height=0.36, stroke_width=0, fill_color=RED, fill_opacity=0.8).move_to(sv).shift(RIGHT * 0.8 + DOWN * 0.4)
        bl = T("one wrong branch", 22, RED).next_to(br, UP, buff=0.12)
        fx = T("fix the smallest thing that can work", 28, GREEN).shift(RIGHT * 3.0 + UP * 0.9)
        self.go(s, 1, Create(sv), FadeIn(sl), FadeIn(br), FadeIn(bl), rt=0.6)
        self.mid(s, 1, 0.55, FadeIn(fx), rt=0.5)
        ts = T("a test says if the fix worked", 26, GREEN).next_to(fx, DOWN, buff=0.3)
        self.go(s, 2, FadeIn(ts), br.animate.set_fill(GREEN), rt=0.6)
        ur = T("with a model: fine-tuning sounds real · a prompt edit sounds too simple", 26, GOLD).to_edge(DOWN, buff=0.6)
        self.go(s, 3, FadeIn(ur), rt=0.6)
        self.close(s)

        # 3 · Fine-tune it?
        s = "again"; self.title(3, "Fine-tune it?")
        h = T("The obvious fix: fine-tune on your tickets", 32, GOLD).shift(UP * 2.5)
        self.go(s, 0, Write(h), rt=0.8)
        b, ar = chain(["1,000 labeled tickets", "a paid training run", "a new model"], [BLUE, GOLD, VIOLET], w=3.4, buff=0.6, h=0.8, size=24)
        VGroup(b, ar).shift(UP * 1.1)
        self.go(s, 1, LaggedStart(*[FadeIn(x) for x in b], lag_ratio=0.3), FadeIn(ar), rt=1.2)
        nb = T("Better? Nobody knows: no eval, no score", 28, RED).shift(DOWN * 0.2)
        self.go(s, 2, FadeIn(nb), rt=0.5)
        lf = T("next month: late fee $35 → $25 · the tuned model still says $35", 26, RED).next_to(nb, DOWN, buff=0.35)
        self.go(s, 3, FadeIn(lf), rt=0.5)
        wl = T("Well. A lot of work for a guess.", 30, VIOLET).to_edge(DOWN, buff=0.4)
        self.go(s, 4, FadeIn(wl), rt=0.5)
        self.close(s)

        # 4 · A new colleague
        s = "analogy"; self.title(4, "A new colleague")
        h = T("A new colleague does a job the wrong way", 30, INK).shift(UP * 2.6)
        self.go(s, 0, FadeIn(h), rt=0.5)
        st = VGroup(*[node(t, c, w=3.4, h=0.8, size=26) for t, c in [("1 · a clearer briefing", BLUE), ("2 · the current handbook", GREEN), ("3 · a training course", GOLD)]]).arrange(RIGHT, buff=0.5).shift(UP * 1.3)
        self.go(s, 1, FadeIn(st[0]), rt=0.5)
        self.mid(s, 1, 0.55, FadeIn(st[1]), rt=0.5)
        self.go(s, 2, FadeIn(st[2]), rt=0.5)
        mp = VGroup(T("briefing = the prompt", 26, BLUE), T("handbook = the context RAG fills", 26, GREEN), T("course = fine-tuning: it changes the colleague", 26, GOLD)).arrange(DOWN, buff=0.25).shift(DOWN * 0.4)
        self.go(s, 3, FadeIn(mp[0]), rt=0.4)
        self.mid(s, 3, 0.55, FadeIn(mp[1]), rt=0.4)
        self.go(s, 4, FadeIn(mp[2]), rt=0.4)
        bk = VGroup(T("the break: a course does not teach next month’s fee", 26, RED), T("so facts stay in the handbook", 26, GREEN)).arrange(DOWN, buff=0.15).to_edge(DOWN, buff=0.5)
        self.go(s, 5, FadeIn(bk), rt=0.5)
        self.close(s)

        # 5 · Make a guess
        s = "predict"; self.title(5, "Make a guess")
        h = T("Try the cheap fix first, and score it", 32, INK).shift(UP * 2.6)
        ex = T("example numbers", 22, DIM).next_to(h, DOWN, buff=0.12)
        self.go(s, 0, FadeIn(h), FadeIn(ex), rt=0.5)
        def grid(nbad, x):
            g = VGroup(*[Square(0.18, stroke_width=0, fill_color=RED if k < nbad else GREEN, fill_opacity=0.85) for k in range(100)]).arrange_in_grid(10, 10, buff=0.06)
            return g.move_to([x, -0.45, 0])
        g1 = grid(20, -3.6)
        l1 = T("before: 20 of 100 wrong", 26, RED).next_to(g1, DOWN, buff=0.25)
        self.go(s, 1, FadeIn(g1), FadeIn(l1), rt=0.7)
        pr = node("one rule per label, with its reason · two solved examples", BLUE, w=8.6, h=0.6, size=22).shift(UP * 1.45)
        self.go(s, 2, FadeIn(pr), rt=0.5)
        q = T("New score?", 34, VIOLET).move_to([3.6, -0.45, 0])
        self.go(s, 3, FadeIn(q), rt=0.4)
        g2 = grid(5, 3.6)
        l2 = T("after: 5 of 100 wrong", 26, GREEN).next_to(g2, DOWN, buff=0.25)
        mn = T("minutes of work · the eval proved it", 28, GOLD).to_edge(DOWN, buff=0.4)
        self.go(s, 4, FadeOut(q), FadeIn(g2), FadeIn(l2), FadeIn(mn), rt=0.7)
        self.close(s)

        # 6 · Name it
        s = "name"; self.title(6, "Name it")
        nm = T("Fix it in the cheapest place first", 40, VIOLET).shift(UP * 2.4)
        self.go(s, 0, Write(nm), rt=0.8)
        b, ar = chain(["prompt", "RAG", "fine-tuning"], [BLUE, GREEN, GOLD], w=2.8, buff=1.0, h=0.8, size=28)
        VGroup(b, ar).shift(UP * 0.9)
        cs = VGroup(T("what you send", 24, BLUE), T("what it can read", 24, GREEN), T("the weights", 24, GOLD))
        for c_, b_ in zip(cs, b):
            c_.next_to(b_, DOWN, buff=0.2)
        self.go(s, 1, FadeIn(b[0]), FadeIn(cs[0]), rt=0.4)
        self.mid(s, 1, 0.5, GrowArrow(ar[0]), FadeIn(b[1]), FadeIn(cs[1]), rt=0.5)
        self.go(s, 2, GrowArrow(ar[1]), FadeIn(b[2]), FadeIn(cs[2]), rt=0.5)
        r1 = T("RAG changes what the model knows", 30, GREEN).shift(DOWN * 1.2)
        r2 = T("fine-tuning changes how it behaves", 30, GOLD).next_to(r1, DOWN, buff=0.25)
        self.go(s, 3, FadeIn(r1), rt=0.4)
        self.mid(s, 3, 0.6, FadeIn(r2), rt=0.4)
        self.close(s)

        # 7 · The limits
        s = "limits"; self.title(7, "The limits")
        h = T("Fine-tuning still has a place", 32, INK).shift(UP * 2.5)
        self.go(s, 0, FadeIn(h), rt=0.5)
        r = rows([("1", "need 1 in 100, the prompt stops at 5: a measured gap", GOLD), ("2", "long rules repeat every call · a small tuned model learns the habit", GREEN),
                  ("3", "every new base model: train again", RED), ("4", "same eval on both · ship the tuned one only if it wins", BLUE)], size=25, buff=0.45).shift(DOWN * 0.2)
        for k in range(3):
            self.go(s, k + 1, FadeIn(r[k], shift=RIGHT * 0.2), rt=0.5)
        fb = T("keep the prompted model as the fallback", 24, BLUE).next_to(r, DOWN, buff=0.35)
        self.go(s, 4, FadeIn(r[3], shift=RIGHT * 0.2), rt=0.5)
        self.mid(s, 4, 0.6, FadeIn(fb), rt=0.4)
        self.close(s)

        # 8 · The moral
        s = "moral"; self.title(8, "The moral")
        h = T("The moral", 36, INK).shift(UP * 2.5)
        self.go(s, 0, FadeIn(h), rt=0.4)
        a = T("every fix gets a score from the same eval", 28, VIOLET).shift(UP * 1.4)
        self.go(s, 1, FadeIn(a), rt=0.5)
        b = T("prompt → RAG → fine-tuning", 30, BLUE).next_to(a, DOWN, buff=0.35)
        self.go(s, 2, FadeIn(b), rt=0.5)
        c = T("RAG for facts · fine-tuning for habits", 30, GREEN).next_to(b, DOWN, buff=0.35)
        self.go(s, 3, FadeIn(c), rt=0.5)
        d = T("The most powerful fix is rarely the first to try.", 32, GOLD).shift(DOWN * 1.4)
        nx = T("Next: “Production, plus section quiz”", 28, DIM).to_edge(DOWN, buff=0.5)
        self.go(s, 4, Write(d), rt=0.8)
        self.mid(s, 4, 0.55, FadeIn(nx), rt=0.5)
        self.close(s)
