"""3Blue1Brown-style twin of "One retry layer, and the right errors" (w09d5-retries), Manim CE with LaTeX.
Each scene waits for its narration lines by their start times in the timeline, and is padded to its exact length.
SDK max_retries=0, non-retryable 400/401/403/404/422, Temporal retries 429 and 5xx with backoff, start-to-close 60 s, schedule-to-close 10 min, idempotent activities, live retries in the lab.
render: TIMELINE=.../w09d5-retries.timeline.json manim -r 2560,1440 --fps 30 w09d5-retries.manim.py OneRetryLayer"""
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


def arr(a, b, color=DIM, buff=0.1):  # left to right, a box edge to a box edge
    return Arrow(a.get_right(), b.get_left(), buff=buff, stroke_width=3, color=color, max_tip_length_to_length_ratio=0.25)


def chain(labels, colors, w=2.6, buff=0.8, h=0.9, size=28):
    boxes = VGroup(*[node(t, c, w=w, h=h, size=size) for t, c in zip(labels, colors)]).arrange(RIGHT, buff=buff)
    arrows = VGroup(*[arr(boxes[i], boxes[i + 1]) for i in range(len(boxes) - 1)])
    return boxes, arrows


def code(lines, size=24, color=INK, w=None):  # a code card: <tt> lines in a dark box, leading spaces kept as indents
    cw = T("<tt>mmmmmmmmmm</tt>", size).width / 10
    body = VGroup(*[T(f"<tt>{l.strip()}</tt>" if l.strip() else "<tt>.</tt>", size, color) for l in lines]).arrange(DOWN, buff=0.14, aligned_edge=LEFT)
    for m, l in zip(body, lines):
        if not l.strip():
            m.set_opacity(0)
        m.shift(RIGHT * cw * (len(l) - len(l.lstrip())))
    box = RoundedRectangle(corner_radius=0.15, width=(w or body.width + 0.6), height=body.height + 0.5, stroke_color=DIM, stroke_width=2, fill_color="#1a1c22", fill_opacity=1)
    return VGroup(box, body.move_to(box))


def rows(items, size=30, buff=0.35):  # [(text, color)] as a left aligned list
    return VGroup(*[T(t, size, c) for t, c in items]).arrange(DOWN, buff=buff, aligned_edge=LEFT)


def bar_chart(vals, labels, colors, unit=0.22, w=1.1, buff=0.9, size=26):  # bars grow from one base line
    bars = VGroup(*[Rectangle(width=w, height=max(0.02, unit * v), stroke_width=0, fill_color=c, fill_opacity=0.85) for v, c in zip(vals, colors)])
    bars.arrange(RIGHT, buff=buff, aligned_edge=DOWN)
    labs = VGroup(*[T(l, size, c).next_to(b, DOWN, buff=0.2) for l, b, c in zip(labels, bars, colors)])
    return bars, labs


def strike(m, color=RED):  # a line through a word: it stays readable
    return Line(m.get_left() + LEFT * 0.1, m.get_right() + RIGHT * 0.1, color=color, stroke_width=2.5)


class OneRetryLayer(Scene):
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
        # x264 puts a keyframe every 8.33 s inside one long wait, and latelines sees it as a change.
        # A wait that ends 4.3 s before the fade starts a new segment before the 4 s check window.
        if SC[sid]["end"] - 0.55 - self.renderer.time > 4.5:
            self.until(SC[sid]["end"] - 4.85)
        self.until(SC[sid]["end"] - 0.55)
        if self.mobjects:
            self.play(*[FadeOut(m) for m in self.mobjects], run_time=0.45)
        self.until(SC[sid]["end"])

    def title(self, n, text):
        self.add(T(f"<b>{n}</b>    {text}", 28, DIM).to_corner(UL, buff=0.45))

    def travel(self, a, color=GOLD, rt=0.9):  # a dot along an arrow
        d = Dot(a.get_start(), radius=0.09, color=color)
        self.add(d)
        self.play(MoveAlongPath(d, Line(a.get_start(), a.get_end())), run_time=rt)
        self.remove(d)

    def construct(self):
        # 1 · One bad minute
        s = "pickup"; self.title(1, "One bad minute")
        bx, ar = chain(["workflow decides", "activities act"], [BLUE, GREEN], w=3.6, buff=1.0)
        VGroup(bx, ar).shift(UP * 1.3)
        self.go(s, 0, FadeIn(bx), Create(ar), rt=0.7)
        ov = T("model provider: overload errors", 28, RED).shift(UP * 0.0)
        self.mid(s, 0, 0.6, FadeIn(ov), rt=0.5)
        q = T("Two layers want to retry. Which one gets the job?", 30, VIOLET).shift(DOWN * 1.4)
        self.go(s, 1, FadeIn(q), rt=0.6)
        self.close(s)

        # 2 · Two layers retry
        s = "both"; self.title(2, "Two layers retry")
        tp = node("Temporal: retries the activity", BLUE, w=5.2).shift(UP * 0.9)
        sd = node("Anthropic SDK: retries the call", GOLD, w=5.2).shift(DOWN * 0.5)
        self.go(s, 0, FadeIn(tp), rt=0.5)
        self.mid(s, 0, 0.2, FadeIn(sd), rt=0.5)
        nk = T("neither knows about the other; each one waits longer between its tries", 26, DIM).shift(DOWN * 1.9)
        self.mid(s, 0, 0.5, FadeIn(nk), rt=0.6)
        self.close(s)

        # 3 · The layers multiply
        s = "guess"; self.title(3, "The layers multiply")
        a = VGroup(T("SDK: 3 attempts", 32, GOLD), T("Temporal: 10 attempts", 32, BLUE)).arrange(RIGHT, buff=1.6).shift(UP * 1.4)
        self.go(s, 0, FadeIn(a[0]), rt=0.5)
        self.mid(s, 0, 0.3, FadeIn(a[1]), rt=0.5)
        g = T("How many calls does one bad minute become?", 30, VIOLET).shift(UP * 0.2)
        self.mid(s, 0, 0.6, FadeIn(g), rt=0.5)
        grid = VGroup(*[Dot(radius=0.09, color=RED) for _ in range(30)]).arrange_in_grid(rows=3, cols=10, buff=0.35).shift(DOWN * 1.4)
        an = T("3 x 10 = 30", 40, RED).next_to(grid, RIGHT, buff=0.8)
        self.go(s, 1, FadeOut(g), LaggedStart(*[FadeIn(d_) for d_ in grid], lag_ratio=0.05), FadeIn(an), rt=1.1)
        self.close(s)

        # 4 · A busy phone line
        s = "phone"; self.title(4, "A busy phone line")
        bx, ar = chain(["assistant", "intern", "bank"], [BLUE, GOLD, DIM], w=2.6, buff=1.4)
        VGroup(bx, ar).shift(UP * 1.2)
        self.go(s, 0, FadeIn(bx), Create(ar), rt=0.8)
        r3 = T("redials 3 times", 24, GOLD).next_to(bx[1], DOWN, buff=0.25)
        self.mid(s, 0, 0.75, FadeIn(r3), rt=0.4)
        r10 = T("sends the intern 10 times", 24, BLUE).next_to(bx[0], DOWN, buff=0.25)
        self.go(s, 1, FadeIn(r10), rt=0.5)
        mp = T("intern = the SDK     assistant = Temporal", 28, VIOLET).shift(DOWN * 0.9)
        self.mid(s, 1, 0.6, FadeIn(mp), rt=0.5)
        fx = T("the intern reports the first failure; the assistant decides", 28, GREEN).shift(DOWN * 2.0)
        self.go(s, 2, FadeIn(fx), rt=0.6)
        self.close(s)

        # 5 · Retries belong to Temporal
        s = "zero"; self.title(5, "Retries belong to Temporal")
        h = T("the Temporal Claude loop recipe: two rules", 28, DIM).shift(UP * 2.2)
        c = code(["client = Anthropic(max_retries=0)"], 30).shift(UP * 1.1)
        self.go(s, 0, FadeIn(h), rt=0.5)
        self.mid(s, 0, 0.45, FadeIn(c), rt=0.6)
        cs = VGroup(*[node(x, RED, w=1.4, h=0.75, size=28) for x in ["400", "401", "403", "404", "422"]]).arrange(RIGHT, buff=0.3).shift(DOWN * 0.4)
        nl = T("non-retryable: the request itself is wrong, such as a bad key", 26, RED).next_to(cs, DOWN, buff=0.35)
        self.go(s, 1, LaggedStart(*[FadeIn(x) for x in cs], lag_ratio=0.3), rt=1.4)
        self.mid(s, 1, 0.6, FadeIn(nl), rt=0.5)
        self.close(s)

        # 6 · What Temporal retries
        s = "let"; self.title(6, "What Temporal retries")
        cs = VGroup(node("429  rate limit", GOLD, w=3.2), node("5xx  server errors, overloads", GOLD, w=5.0)).arrange(RIGHT, buff=0.6).shift(UP * 1.2)
        self.go(s, 0, FadeIn(cs[0]), rt=0.5)
        self.mid(s, 0, 0.4, FadeIn(cs[1]), rt=0.5)
        ws = VGroup(*[Rectangle(width=0.35 * 2 ** i, height=0.4, stroke_width=0, fill_color=BLUE, fill_opacity=0.6) for i in range(4)]).arrange(RIGHT, buff=0.25).shift(DOWN * 0.6)
        bl = T("backoff: the wait grows after each try", 28, BLUE).next_to(ws, DOWN, buff=0.35)
        self.go(s, 1, LaggedStart(*[GrowFromEdge(w_, LEFT) for w_ in ws], lag_ratio=0.4), FadeIn(bl), rt=1.4)
        self.close(s)

        # 7 · Timeouts on purpose
        s = "timeouts"; self.title(7, "Timeouts on purpose")
        dp = T("default policy: 1 s, doubles up to 100 s, never stops", 30, RED).shift(UP * 1.8)
        self.go(s, 0, FadeIn(dp), rt=0.6)
        a1 = VGroup(*[Rectangle(width=1.1, height=0.45, stroke_color=GOLD, stroke_width=2, fill_color=GOLD, fill_opacity=0.2) for _ in range(5)]).arrange(RIGHT, buff=0.3).shift(UP * 0.3)
        al = T("start to close: 60 s per attempt", 26, GOLD).next_to(a1, DOWN, buff=0.2)
        al_b = Brace(a1, DOWN, color=GREEN, buff=0.8)
        tl = T("schedule to close: 10 min for all attempts", 26, GREEN).next_to(al_b, DOWN, buff=0.15)
        self.go(s, 1, FadeIn(a1), FadeIn(al), rt=0.6)
        self.mid(s, 1, 0.4, GrowFromCenter(al_b), FadeIn(tl), rt=0.6)
        self.close(s)

        # 8 · Idempotent activities
        s = "idem"; self.title(8, "Idempotent activities")
        e = T("two runs = the same effect as one run", 32, GREEN).shift(UP * 1.4)
        self.go(s, 0, FadeIn(e), rt=0.6)
        k1 = node("payment tool: idempotency key", GOLD, w=5.0).shift(UP * 0.0)
        k2 = code(["key = workflow_id + approval request_id"], 26).shift(DOWN * 1.4)
        self.go(s, 1, FadeIn(k1), rt=0.5)
        self.mid(s, 1, 0.5, FadeIn(k2), rt=0.6)
        self.close(s)

        # 9 · Watch it live
        s = "live"; self.title(9, "Watch it live")
        wk = node("worker", BLUE, w=2.4).shift(LEFT * 3.6 + UP * 1.6)
        md = node("model address: nothing listens", RED, w=5.0).shift(RIGHT * 2.2 + UP * 1.6)
        self.go(s, 0, FadeIn(wk), FadeIn(md), GrowArrow(arr(wk, md)), rt=0.6)
        lg = code(["attempt 1", "attempt 2   (wait 2 s)", "attempt 3   (wait 4 s)", "attempt 4   (wait 8 s)"], 26).shift(LEFT * 2.6 + DOWN * 0.6)
        ui = T("UI: attempt count + connection error", 26, DIM).next_to(lg, RIGHT, buff=0.6)
        self.go(s, 1, FadeIn(lg[0]), LaggedStart(*[FadeIn(x) for x in lg[1]], lag_ratio=0.7), rt=3.0)
        self.mid(s, 1, 0.75, FadeIn(ui), rt=0.4)
        fx = T("restart with the normal address: the same run asks for approval", 26, GREEN).to_edge(DOWN, buff=0.6)
        self.go(s, 2, FadeOut(md), FadeIn(fx), rt=0.6)
        self.close(s)

        # 10 · The moral
        s = "moral"; self.title(10, "The moral")
        it = rows([("one retry layer: Temporal", GREEN), ("client errors fail fast", RED), ("timeouts cap each attempt and the whole run", GOLD), ("every write is idempotent", BLUE)], 30, 0.35).shift(UP * 0.5)
        self.go(s, 0, LaggedStart(*[FadeIn(x_, shift=RIGHT * 0.2) for x_ in it], lag_ratio=0.6), rt=2.8)
        n = T("Next: how a yes reaches a run that waits inside Temporal", 28, GOLD).to_edge(DOWN, buff=0.6)
        self.go(s, 1, FadeIn(n), rt=0.5)
        self.close(s)
