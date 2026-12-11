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


class Recap(Scene):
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

    def pic(self, s, n, lesson, top, bottom, k1_wait=1.2):
        """One picture scene: the lesson it comes from, a top idea on line 0 and a bottom idea on line 1."""
        self.title(n + 1, f"Picture {n}")
        h = T(f"Picture {n}", 32, DIM).to_edge(UP, buff=1.4)
        ln = T(lesson if lesson.startswith("Prompt") else (f"from {lesson}" if lesson.startswith("the ") else f"from “{lesson}”"), 40, INK).next_to(h, DOWN, buff=0.2)
        self.go(s, 0, FadeIn(h), Write(ln))
        a = VGroup(*[node(t, c, w=w * 1.1, h=1.1, size=30) for t, c, w in top]).arrange(RIGHT, buff=0.5).next_to(ln, DOWN, buff=1.0)
        if len(top) > 1:
            ar = VGroup(*[self.arrow(a[i], a[i + 1]) for i in range(len(top) - 1)])
            self.wait(k1_wait); self.play(LaggedStart(*[FadeIn(x) for x in a], *[GrowArrow(x) for x in ar], lag_ratio=0.4), run_time=1.6)
        else:
            self.wait(k1_wait); self.play(FadeIn(a), run_time=0.6)
        b = self.rows(bottom, 34, 0.35).next_to(a, DOWN, buff=1.1)
        self.go(s, 1, FadeIn(b[0]))
        if len(b) > 1:
            self.mid(s, 1, 0.4, FadeIn(b[1]), rt=0.4)
        self.close(s)

    def construct(self):
        # 1 · Eight pictures
        s = "ask"; self.title(1, "Eight pictures")
        h = T("Before the quiz: can you draw each idea as one picture?", 34, INK).to_edge(UP, buff=1.3)
        self.go(s, 0, Write(h))
        g = VGroup(*[Square(0.9, stroke_color=BLUE, stroke_width=3, fill_color=BLUE, fill_opacity=0.12) for _ in range(8)]).arrange(RIGHT, buff=0.25).next_to(h, DOWN, buff=0.8)
        nums = VGroup(*[T(str(i + 1), 30, INK).move_to(q) for i, q in enumerate(g)])
        self.wait(1.4); self.play(LaggedStart(*[FadeIn(VGroup(q, n)) for q, n in zip(g, nums)], lag_ratio=0.3), run_time=2.4)
        r = self.rows([("after each picture: pause", VIOLET), ("then say it back in your own words", VIOLET)], 32, 0.25).next_to(g, DOWN, buff=0.8)
        self.go(s, 1, FadeIn(r[0])); self.wait(2.0); self.play(FadeIn(r[1]), run_time=0.5)
        self.close(s)

        self.pic("job", 1, "What an AI engineer does", [("a model someone else trained", BLUE, 4.4), ("your product", GREEN, 2.8), ("customers", GOLD, 2.4)],
                 [("AI engineer ads, January 2026: under 2% about model training", GOLD)])
        self.pic("tokens", 2, "How an LLM writes text", [("one token at a time", BLUE, 3.6), ("a random pick", GOLD, 3.0)],
                 [("temperature 0: still not fully repeatable on hosted models", RED)], k1_wait=4.0)
        self.pic("local", 3, "Calling a model from code", [("your script", BLUE, 2.6), ("Ollama: an OpenAI-style API", GREEN, 4.6), ("a local model", BLUE, 2.8)],
                 [("each call is stateless", GOLD), ("default context: 4k tokens, even on a 32 GB Mac", RED)])
        self.pic("rag", 4, "RAG in one picture", [("index ahead of time", VIOLET, 3.6)],
                 [("retrieve the closest chunks", BLUE), ("answer only from them", GREEN)], k1_wait=2.4)
        self.pic("agents", 5, "Agents in one picture", [("the model asks", BLUE, 3.0), ("your code runs the tool", GREEN, 3.8), ("a capped loop", GOLD, 2.8)],
                 [("steps known?  prefer a workflow", VIOLET)], k1_wait=1.8)
        self.pic("evals", 6, "the lesson on evals", [("realistic cases", BLUE, 3.0), ("several trials", BLUE, 2.8), ("cheap graders first", GREEN, 3.4)],
                 [("read the outputs before you measure", VIOLET)], k1_wait=1.6)
        self.pic("prod", 7, "Production", [("count tokens: cost, latency", GOLD, 4.4), ("trace every call", BLUE, 3.2)],
                 [("guard the input and the output in your own code", GREEN)], k1_wait=1.0)
        self.pic("inject", 8, "Prompt injection", [("private data", GOLD, 2.8), ("untrusted content", GOLD, 3.2), ("a way out", RED, 2.4)],
                 [("prompt injection has no clean fix", RED), ("never combine all three", GREEN)], k1_wait=0.6)

        # 10 · The moral
        s = "moral"; self.title(10, "The moral")
        h = T("Eight pictures, one per idea", 38, INK).to_edge(UP, buff=1.3)
        self.go(s, 0, Write(h))
        g = VGroup(*[Square(0.9, stroke_color=GREEN, stroke_width=3, fill_color=GREEN, fill_opacity=0.12) for _ in range(8)]).arrange(RIGHT, buff=0.25).next_to(h, DOWN, buff=0.8)
        nums = VGroup(*[T(str(i + 1), 30, INK).move_to(q) for i, q in enumerate(g)])
        bl = T("One picture blurry? Go back to its lesson.", 30, VIOLET).next_to(g, DOWN, buff=0.7)
        self.play(FadeIn(g), FadeIn(nums), run_time=0.8); self.wait(1.6); self.play(FadeIn(bl), run_time=0.5)
        qz = T("Now: the quiz in this lesson.", 36, GREEN).to_edge(DOWN, buff=1.0)
        nx = T("Next: “Tokens”, a closer look at picture two.", 28, DIM).to_edge(DOWN, buff=0.35)
        self.go(s, 1, Write(qz))
        self.mid(s, 1, 0.6, FadeIn(nx), rt=0.5)
        self.close(s)
