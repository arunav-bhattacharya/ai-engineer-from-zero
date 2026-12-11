"""3Blue1Brown-style twin of "Batching, parallelism, load tests, and engines" (w11d8-service), Manim CE with LaTeX.
Each scene waits for its narration lines by their start times in the timeline, and is padded to its exact length.
Facts from the lesson: static, dynamic and continuous batching; disaggregated prefill helps tail latency, not throughput
(vLLM docs); replicas, tensor and pipeline parallelism; ramp 1, 2, 4, 8, 16, 32 users and record p95 latency, tokens per
second, errors; the knee; HTTP 429 with retry-after; a separate project and key; vLLM, SGLang, Ollama, llama.cpp all speak
the OpenAI API.
render: TIMELINE=.../w11d8-service.timeline.json manim -r 2560,1440 --fps 30 w11d8-service.manim.py ServeMany"""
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




class ServeMany(Scene):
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
        # 1 · One read, many users
        s = "pickup"; self.title(1, "One read, many users")
        g = node("GPU memory", BLUE, w=3.0).shift(LEFT * 4.0 + UP * 0.8)
        us = VGroup(*[person(c, 0.2) for c in [BLUE, GREEN, GOLD, VIOLET, RED]]).arrange(DOWN, buff=0.15).scale(0.8).shift(RIGHT * 3.6 + UP * 0.8)
        self.go(s, 0, FadeIn(g), FadeIn(us), *[Create(arrow(g.get_right(), u.get_left())) for u in us], rt=0.8)
        q = T("How do you group them? How many does it hold?", 30, GOLD).shift(DOWN * 2.0)
        self.mid(s, 0, 0.5, Write(q), rt=0.8)
        self.close(s)

        # 2 · Three batch styles
        s = "styles"; self.title(2, "Three batch styles")
        lens = [3, 8, 2, 5]
        def lanes(y, col, fill_after=False):
            g = VGroup()
            for i, L in enumerate(lens):
                for k in range(8):
                    on = k < L
                    c = col if on else (GREEN if fill_after else BG)
                    g.add(Square(0.28, stroke_color=DIM if not on else col, stroke_width=1, fill_color=c, fill_opacity=0.6 if (on or fill_after) else 0).move_to([k * 0.32, -i * 0.32, 0]))
            return g.move_to([0, y, 0])
        a = lanes(0.9, BLUE).shift(LEFT * 4.2); at = T("static: run until the longest reply ends", 22, BLUE).next_to(a, DOWN, buff=0.2)
        self.go(s, 0, FadeIn(a), FadeIn(at), rt=0.6)
        w = T("short replies wait", 20, RED).next_to(a, UP, buff=0.15)
        self.mid(s, 0, 0.7, FadeIn(w), rt=0.4)
        bq = VGroup(*[Square(0.28, color=GOLD, fill_opacity=0.4) for _ in range(4)]).arrange(DOWN, buff=0.04).move_to([0, 0.9, 0])
        bt = T("dynamic: a full batch or a time limit", 22, GOLD).next_to(bq, DOWN, buff=0.35).shift(DOWN * 0.0)
        self.go(s, 1, FadeIn(bq), FadeIn(bt), rt=0.5)
        c = lanes(0.9, VIOLET, True).shift(RIGHT * 4.2); ct = T("continuous: leave and join after every step", 22, VIOLET).next_to(c, DOWN, buff=0.2)
        self.mid(s, 1, 0.55, FadeIn(c), FadeIn(ct), rt=0.6)
        n = T("Some posts say dynamic and mean continuous", 26, RED).to_edge(DOWN, buff=0.7)
        self.go(s, 2, FadeIn(n), rt=0.5)
        self.close(s)

        # 3 · Salads and a roast
        s = "analogy"; self.title(3, "Salads and a roast")
        tb = RoundedRectangle(corner_radius=0.2, width=5.6, height=1.2, color=GOLD).shift(UP * 0.9)
        sal = VGroup(*[Circle(radius=0.3, color=GREEN, fill_opacity=0.4) for _ in range(4)])
        ro = Circle(radius=0.3, color=RED, fill_opacity=0.6)
        pl = VGroup(*sal, ro).arrange(RIGHT, buff=0.4).move_to(tb)
        l1 = T("salads wait for one slow roast", 24, RED).next_to(tb, UP, buff=0.25)
        self.go(s, 0, FadeIn(tb), FadeIn(pl), FadeIn(l1), rt=0.6)
        self.mid(s, 0, 0.6, *[s_.animate.shift(DOWN * 1.6) for s_ in sal[:2]], rt=0.6)
        l2 = T("each plate leaves when ready", 24, GREEN).shift(DOWN * 1.4 + LEFT * 2.0)
        self.mid(s, 0, 0.7, FadeIn(l2), rt=0.4)
        mp = rows([("the table = the batch", INK), ("the slow roast = the longest reply", INK)], 26, 0.2).shift(DOWN * 2.0 + RIGHT * 3.0)
        self.go(s, 1, LaggedStart(*[FadeIn(x) for x in mp], lag_ratio=0.6), rt=1.2)
        self.close(s)

        # 4 · More levers
        s = "levers"; self.title(4, "More levers")
        pm = node("prefill machine", BLUE, w=3.2).shift(LEFT * 3.4 + UP * 1.6)
        dm = node("decode machine", GREEN, w=3.2).shift(RIGHT * 1.0 + UP * 1.6)
        self.go(s, 0, FadeIn(pm), FadeIn(dm), Create(arrow(pm.get_right(), dm.get_left())), rt=0.7)
        h = T("helps tail latency, not throughput", 24, GOLD).next_to(VGroup(pm, dm), DOWN, buff=0.25)
        self.mid(s, 0, 0.7, FadeIn(h), rt=0.4)
        r = rows([("replicas: more users", INK), ("tensor: split each layer, one machine", INK), ("pipeline: layers on different machines", INK)], 26, 0.25).shift(DOWN * 1.4)
        self.go(s, 1, FadeIn(r[0]), rt=0.4)
        self.mid(s, 1, 0.4, FadeIn(r[1]), rt=0.4)
        self.mid(s, 1, 0.7, FadeIn(r[2]), rt=0.4)
        self.close(s)

        # 5 · Time one request?
        s = "break"; self.title(5, "Time one request?")
        p = person(BLUE, 0.3).shift(LEFT * 3.0 + UP * 0.6)
        sv = node("the server", GREEN, w=2.8).shift(RIGHT * 2.0 + UP * 0.6)
        self.go(s, 0, FadeIn(p), FadeIn(sv), Create(arrow(p.get_right() + RIGHT * 0.2, sv.get_left())), rt=0.7)
        n = T("one request, no queue: it says nothing about capacity", 26, RED).shift(DOWN * 1.4)
        self.mid(s, 0, 0.5, FadeIn(n), rt=0.5)
        self.close(s)

        # 6 · Make a guess
        s = "predict"; self.title(6, "Make a guess")
        ax = Axes(x_range=[0, 6, 1], y_range=[0, 10, 2], x_length=7, y_length=3.6, axis_config={"color": DIM, "include_tip": False}).shift(LEFT * 2.2 + DOWN * 0.6)
        xl = VGroup(*[T(str(2 ** i), 20, DIM).next_to(ax.c2p(i, 0), DOWN, buff=0.15) for i in range(6)])
        xn = T("users", 20, DIM).next_to(ax.x_axis, RIGHT, buff=0.2)
        rec = T("Record p95 latency, tokens per second, errors", 26, INK).shift(UP * 2.4)
        self.go(s, 0, Create(ax), FadeIn(xl), FadeIn(xn), rt=0.7)
        self.mid(s, 0, 0.6, FadeIn(rec), rt=0.5)
        g = T("Pause and guess: what happens as users grow?", 24, VIOLET).shift(RIGHT * 3.6 + UP * 1.4)
        g.scale_to_fit_width(min(g.width, 5.8))
        self.go(s, 1, FadeIn(g), rt=0.5)
        tp = ax.plot(lambda x: 8 * (1 - np.exp(-x / 1.4)), x_range=[0, 5.3], color=GREEN)
        lt = ax.plot(lambda x: 0.8 + 0.05 * np.exp(1.3 * (x - 1.5)) if x < 5.3 else 10, x_range=[0, 5.3], color=RED)
        self.mid(s, 1, 0.35, Create(tp), Create(lt), rt=1.0)
        kn = DashedLine(ax.c2p(4.4, 0), ax.c2p(4.4, 10), color=GOLD)
        r = rows([("tokens per second: climb, then flatten", GREEN), ("the knee: p95 first token jumps", RED), ("plan to run below it", GOLD)], 22, 0.15).shift(RIGHT * 4.0 + DOWN * 0.4)
        self.mid(s, 1, 0.55, Create(kn), FadeIn(r[0]), FadeIn(r[1]), rt=0.6)
        self.mid(s, 1, 0.8, FadeIn(r[2]), rt=0.4)
        self.close(s)

        # 7 · Rate limits
        s = "limits"; self.title(7, "Rate limits")
        lt = node("your load test", BLUE, w=3.2).shift(LEFT * 4.4 + UP * 1.2)
        wall = Line(UP * 2.2, DOWN * 0.2, color=RED, stroke_width=8).shift(LEFT * 1.4)
        wl = T("the rate limit", 22, RED).next_to(wall, DOWN, buff=0.15)
        pv = node("the provider", VIOLET, w=3.0).shift(RIGHT * 2.0 + UP * 1.2)
        c = code(["HTTP 429", "retry-after: 20"], 26, RED).shift(RIGHT * 2.0 + DOWN * 0.4)
        self.go(s, 0, FadeIn(lt), Create(wall), FadeIn(wl), FadeIn(pv), rt=0.7)
        self.mid(s, 0, 0.6, FadeIn(c), rt=0.5)
        r = rows([("a separate project, its own key", GREEN), ("count every 429 as an error", GOLD)], 26, 0.25).shift(DOWN * 2.0)
        self.go(s, 1, FadeIn(r[0]), rt=0.4)
        self.mid(s, 1, 0.6, FadeIn(r[1]), rt=0.4)
        self.close(s)

        # 8 · Engines
        s = "engines"; self.title(8, "Engines")
        a = node("vLLM, SGLang", GREEN, w=3.4).shift(LEFT * 3.4 + UP * 1.4)
        al = T("batch, cache and draft for you", 22, GREEN).next_to(a, DOWN, buff=0.2)
        b = node("Ollama, llama.cpp", BLUE, w=3.4).shift(RIGHT * 3.4 + UP * 1.4)
        bl = T("one machine, few users", 22, BLUE).next_to(b, DOWN, buff=0.2)
        self.go(s, 0, FadeIn(a), FadeIn(al), rt=0.5)
        self.mid(s, 0, 0.65, FadeIn(b), FadeIn(bl), rt=0.5)
        o = T("All speak the OpenAI API: same client code", 28, GOLD).shift(DOWN * 1.4)
        self.go(s, 1, FadeIn(o), rt=0.5)
        self.close(s)

        # 9 · The moral
        s = "moral"; self.title(9, "The moral")
        r = rows([("1. batch continuously", VIOLET), ("2. ramp users, find the knee", GOLD), ("3. count goodput", GREEN)], 32, 0.4).shift(UP * 0.8)
        self.go(s, 0, LaggedStart(*[FadeIn(x) for x in r], lag_ratio=0.6), rt=2.0)
        n = T("Next: KV cache blocks and FlashAttention by hand", 28, BLUE).to_edge(DOWN, buff=0.9)
        self.go(s, 1, FadeIn(n), rt=0.5)
        self.close(s)
