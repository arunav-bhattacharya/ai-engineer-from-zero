"""3Blue1Brown-style twin of "Retries, then async and await on a timeline" (pyd5-async), Manim CE with LaTeX.
Each scene waits for its narration lines by their start times in the timeline, and is padded to its exact length.
Facts from the lesson: three calls of about one second each; attempt 1 and 2 get HTTP 503 with waits of 0.2 s and 0.4 s,
attempt 3 succeeds; a 422 is not retried; retry only timeouts, connection errors, 429 and 5xx; async def, await and
asyncio.gather; three one-second calls take about one second with gather; one coroutine runs at a time; a blocking sleep
freezes the loop; return_exceptions=True turns a failure into a value.
render: TIMELINE=.../pyd5-async.timeline.json manim -r 2560,1440 --fps 30 pyd5-async.manim.py RetryAsync"""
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
           ("≈", r"$\approx$"), ("…", r"\dots{}"), ("    ", r"\quad "), ("≤", r"$\leq$"), ("≥", r"$\geq$"), ("ˋ", r"\textasciigrave{}")]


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



def pycode(lines, size=24, color=INK):  # code lines that keep their indent
    g = VGroup(*[T("<tt>" + (l.lstrip() or "x") + "</tt>", size, color).set_opacity(1 if l.strip() else 0) for l in lines]).arrange(DOWN, buff=0.14, aligned_edge=LEFT)
    cw = T("<tt>mmmmmmmmmm</tt>", size).width / 10
    for l, m in zip(lines, g):
        m.shift(RIGHT * cw * (len(l) - len(l.lstrip())))
    return g

def bars(vals, colors, labels, unit=1.0, w=1.1, buff=0.9, size=26):  # bars standing on one base line
    bs = VGroup(*[Rectangle(width=w, height=max(0.02, v * unit), stroke_width=0, fill_color=c, fill_opacity=0.85) for v, c in zip(vals, colors)])
    bs.arrange(RIGHT, buff=buff, aligned_edge=DOWN)
    ls = VGroup(*[T(l, size, c).next_to(b, DOWN, buff=0.2) for l, c, b in zip(labels, colors, bs)])
    return bs, ls


def person(color, r=0.28):
    h = Circle(radius=r, color=color, fill_opacity=0.3, stroke_width=3)
    b = Arc(radius=r * 1.6, start_angle=PI * 0.1, angle=PI * 0.8, color=color, stroke_width=3).next_to(h, DOWN, buff=0.08)
    return VGroup(h, b)




class RetryAsync(Scene):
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
        # 1 · The question
        s = "ask"; self.title(1, "The question")
        sc = node("a support screen", BLUE, w=3.2).shift(LEFT * 4.2 + UP * 1.2)
        ap = node("a partner API", VIOLET, w=3.0).shift(RIGHT * 4.2 + UP * 1.2)
        ars = VGroup(*[Arrow(sc.get_right() + UP * (0.25 - 0.25 * i), ap.get_left() + UP * (0.25 - 0.25 * i), buff=0.15, color=DIM, stroke_width=3, tip_length=0.18, max_tip_length_to_length_ratio=0.1) for i in range(3)])
        self.go(s, 0, FadeIn(sc), FadeIn(ap), LaggedStart(*[Create(a) for a in ars], lag_ratio=0.3), rt=0.9)
        a = T("each call: about one second; on a busy day: 503", 26, RED).shift(DOWN * 0.3)
        self.go(s, 1, FadeIn(a), rt=0.4)
        b = T("the screen: one second, at most", 26, GOLD).shift(DOWN * 1.1)
        self.go(s, 2, FadeIn(b), rt=0.4)
        q = T("Three answers in one second, through the failures?", 30, VIOLET).to_edge(DOWN, buff=0.6)
        self.go(s, 3, Write(q), rt=0.7)
        self.close(s)

        # 2 · With Kotlin eyes
        s = "familiar"; self.title(2, "With Kotlin eyes")
        k = T("Kotlin: coroutines · @Retry in Quarkus", 28, VIOLET).shift(UP * 2.0)
        self.go(s, 0, FadeIn(k), rt=0.4)
        ax = NumberLine(x_range=[0, 3, 1], length=9, include_numbers=True, font_size=22, color=DIM).shift(DOWN * 0.6)
        bs = VGroup(*[Rectangle(width=3.0, height=0.4, stroke_width=0, fill_color=BLUE, fill_opacity=0.6).move_to(ax.n2p(i + 0.5) + UP * 0.6) for i in range(3)])
        pl = T("Python: a plain loop · 3 seconds", 24, BLUE).next_to(bs, UP, buff=0.25)
        self.go(s, 1, Create(ax), LaggedStart(*[GrowFromEdge(b, LEFT) for b in bs], lag_ratio=0.8), FadeIn(pl), rt=1.6)
        f = T("one 503: the whole screen fails", 26, RED).shift(DOWN * 1.9)
        self.go(s, 2, FadeIn(f), rt=0.4)
        self.close(s)

        # 3 · Make a guess
        s = "retry"; self.title(3, "Make a guess")
        r = rows([("attempt 1: HTTP 503 · wait 0.2 s", RED), ("attempt 2: HTTP 503 · wait 0.4 s", RED), ("attempt 3: HTTP 200 · success", GREEN)], 26, 0.25).shift(UP * 1.4 + LEFT * 2.6)
        self.go(s, 0, FadeIn(r[0]), rt=0.4)
        self.go(s, 1, FadeIn(r[1]), rt=0.4)
        self.mid(s, 1, 0.6, FadeIn(r[2]), rt=0.4)
        g = T("A 422 comes back. Retry it?", 28, VIOLET).shift(RIGHT * 3.4 + UP * 1.4)
        self.go(s, 2, Write(g), rt=0.6)
        n = T("No: a bad request stays bad; raise at once", 26, RED).shift(DOWN * 0.6)
        y = T("Retry: timeouts, connection errors, 429, 5xx", 28, GREEN).shift(DOWN * 1.6)
        self.go(s, 3, FadeIn(n), rt=0.4)
        self.mid(s, 3, 0.5, FadeIn(y), rt=0.4)
        self.close(s)

        # 4 · Map it
        s = "cashier"; self.title(4, "Map it")
        ca = VGroup(person(GOLD, 0.3), T("the cashier", 22, GOLD)).arrange(DOWN, buff=0.12).shift(LEFT * 4.6 + UP * 1.0)
        self.go(s, 0, FadeIn(ca), rt=0.4)
        cs = VGroup(*[VGroup(person(c, 0.22), T(t, 18, c)) .arrange(DOWN, buff=0.1) for c, t in [(BLUE, "served"), (RED, "searching..."), (BLUE, "served")]]).arrange(RIGHT, buff=0.8).shift(RIGHT * 1.4 + UP * 1.0)
        self.go(s, 1, FadeIn(cs), rt=0.6)
        mp = rows([("the cashier = the event loop, on one thread", INK), ("a customer = a coroutine · the search for a card = a network wait", INK), ("the turn to the next customer = await", GREEN)], 24, 0.22).shift(DOWN * 1.2)
        self.go(s, 2, FadeIn(mp[0]), rt=0.4)
        self.go(s, 3, FadeIn(mp[1]), rt=0.4)
        self.go(s, 4, FadeIn(mp[2]), rt=0.4)
        self.close(s)

        # 5 · Name it
        s = "name"; self.title(5, "Name it")
        c = pycode(["async def fetch(client, pid):", "    r = await client.get(f\"/payments/{pid}\")", "    return r.json()", "", "results = await asyncio.gather(*(fetch(c, p) for p in ids))"], 24, BLUE).shift(UP * 0.6)
        self.go(s, 0, FadeIn(c), rt=0.5)
        l1 = T("async def: a function that can pause, like suspend fun", 24, INK).shift(DOWN * 1.2)
        self.go(s, 1, FadeIn(l1), Indicate(c[0], color=GOLD), rt=0.6)
        l2 = T("await: a pause point, where the loop runs something else", 24, INK).next_to(l1, DOWN, buff=0.2)
        self.go(s, 2, FadeIn(l2), Indicate(c[1], color=GOLD), rt=0.6)
        l3 = T("gather: start several calls, wait for all, like awaitAll", 24, INK).next_to(l2, DOWN, buff=0.2)
        self.go(s, 3, FadeIn(l3), Indicate(c[4], color=GOLD), rt=0.6)
        self.close(s)

        # 6 · Make a guess
        s = "gather"; self.title(6, "Make a guess")
        ax = NumberLine(x_range=[0, 3, 1], length=9, include_numbers=True, font_size=22, color=DIM).shift(DOWN * 1.6)
        un = T("seconds", 20, DIM).next_to(ax, RIGHT, buff=0.2)
        self.go(s, 0, Create(ax), FadeIn(un), rt=0.5)
        seq = VGroup(*[Rectangle(width=3.0, height=0.35, stroke_width=0, fill_color=RED, fill_opacity=0.6).move_to(ax.n2p(i + 0.5) + UP * (2.6)) for i in range(3)])
        sl = T("one by one", 22, RED).next_to(seq, UP, buff=0.15)
        self.go(s, 1, LaggedStart(*[GrowFromEdge(b, LEFT) for b in seq], lag_ratio=0.8), FadeIn(sl), rt=1.2)
        g = T("With gather: how long?", 28, VIOLET).shift(UP * 0.6 + RIGHT * 3.0)
        self.go(s, 2, Write(g), rt=0.6)
        par = VGroup(*[Rectangle(width=3.0, height=0.3, stroke_width=0, fill_color=GREEN, fill_opacity=0.6).move_to(ax.n2p(0.5) + UP * (1.4 - 0.4 * i)) for i in range(3)])
        pl = T("about one second: the waits overlap", 24, GREEN).next_to(par, RIGHT, buff=0.4)
        self.go(s, 3, FadeOut(g), LaggedStart(*[GrowFromEdge(b, LEFT) for b in par], lag_ratio=0.1), FadeIn(pl), rt=0.8)
        self.close(s)

        # 7 · Where it breaks
        s = "limits"; self.title(7, "Where it breaks")
        h = T("Where does the picture break?", 30, GOLD).shift(UP * 2.4)
        self.go(s, 0, Write(h), rt=0.6)
        a = T("Only one coroutine runs at a time", 28, INK).shift(UP * 1.0)
        self.go(s, 1, FadeIn(a), rt=0.4)
        b = code(["time.sleep(1)  # freezes the whole shop"], 26, RED).shift(DOWN * 0.1)
        self.go(s, 2, FadeIn(b), rt=0.4)
        c = code(["fetch(c, p)   # no await: runs nothing, only a warning"], 26, GOLD).shift(DOWN * 1.2)
        self.go(s, 3, FadeIn(c), rt=0.4)
        self.close(s)

        # 8 · The moral
        s = "moral"; self.title(8, "The moral")
        q = T("Three answers in one second, through the failures?", 28, GOLD).shift(UP * 2.3)
        self.go(s, 0, FadeIn(q), rt=0.4)
        r = rows([("a timeout · retry only what can clear, with backoff and a limit", RED), ("gather: the waits overlap, about one second", GREEN), ("return_exceptions=True: one failure comes back as a value", BLUE)], 24, 0.35).shift(UP * 0.4)
        for i in range(3):
            self.go(s, i + 1, FadeIn(r[i]), rt=0.4)
        n = T("Next: Drills day", 26, VIOLET).to_edge(DOWN, buff=0.7)
        self.go(s, 4, FadeIn(n), rt=0.4)
        self.close(s)
