"""3Blue1Brown-style twin of "Latency, goodput, and pricing a GPU" (w11d8-goodput), Manim CE with LaTeX.
Each scene waits for its narration lines by their start times in the timeline, and is padded to its exact length.
Facts from the lesson: TTFT = queue + prefill; TPOT = gap between later tokens; total latency; throughput across all users;
goodput (DistServe): requests per second that meet both targets; MFU = math / peak math, prefill near 76% in one study;
MBU = bytes read / peak bandwidth, a 7B model about 1 TB/s, half the peak (Databricks); cost per million = $ per hour /
millions of good tokens per hour: $3 / 9 = about 33 cents.
render: TIMELINE=.../w11d8-goodput.timeline.json manim -r 2560,1440 --fps 30 w11d8-goodput.manim.py Goodput"""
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




class Goodput(Scene):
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
        # 1 · How fast, and at what cost?
        s = "pickup"; self.title(1, "How fast, and at what cost?")
        g = node("your own GPU", BLUE, w=3.2).shift(UP * 1.4)
        c = T("count the bytes", 26, DIM).next_to(g, DOWN, buff=0.3)
        self.go(s, 0, FadeIn(g), FadeIn(c), rt=0.6)
        q = T("How do you measure speed? What does a token cost?", 30, GOLD).shift(DOWN * 1.2)
        self.mid(s, 0, 0.45, Write(q), rt=0.9)
        self.close(s)

        # 2 · Four numbers
        s = "four"; self.title(2, "Four numbers")
        x0 = -5.6
        qu = Rectangle(width=2.0, height=0.6, color=DIM, fill_opacity=0.3).move_to([x0 + 1.0, 1.2, 0])
        pf = Rectangle(width=1.6, height=0.6, color=BLUE, fill_opacity=0.4).next_to(qu, RIGHT, buff=0)
        tk = VGroup(*[Rectangle(width=0.5, height=0.6, color=GREEN, fill_opacity=0.4) for _ in range(8)]).arrange(RIGHT, buff=0.25).next_to(pf, RIGHT, buff=0.25)
        lq = T("the queue", 22, DIM).next_to(qu, UP, buff=0.15); lp = T("prefill", 22, BLUE).next_to(pf, UP, buff=0.15); lt = T("tokens, one by one", 22, GREEN).next_to(tk, UP, buff=0.15)
        self.go(s, 0, FadeIn(qu), FadeIn(lq), rt=0.4)
        self.mid(s, 0, 0.35, FadeIn(pf), FadeIn(lp), rt=0.4)
        self.mid(s, 0, 0.55, LaggedStart(*[FadeIn(t) for t in tk], lag_ratio=0.2), FadeIn(lt), rt=1.0)
        b1 = BraceBetweenPoints(qu.get_corner(DL), tk[0].get_corner(DR), direction=DOWN, color=GOLD)
        t1 = T("time to first token: the queue plus prefill", 22, GOLD).next_to(b1, DOWN, buff=0.12)
        gp = BraceBetweenPoints(tk[3].get_top(), tk[4].get_top(), direction=UP, color=VIOLET).shift(UP * 0.1)
        t2 = T("time per output token: the gap", 22, VIOLET).next_to(gp, UP, buff=0.1)
        self.go(s, 1, Create(b1), FadeIn(t1), rt=0.6)
        self.mid(s, 1, 0.55, FadeOut(lt), Create(gp), FadeIn(t2), rt=0.6)
        b3 = BraceBetweenPoints(qu.get_corner(DL) + DOWN * 1.2, tk[-1].get_corner(DR) + DOWN * 1.2, direction=DOWN, color=RED)
        t3 = T("total latency: both, added up", 22, RED).next_to(b3, DOWN, buff=0.12)
        th = T("throughput: tokens per second, all users", 26, GREEN).to_edge(DOWN, buff=0.45)
        self.go(s, 2, Create(b3), FadeIn(t3), rt=0.6)
        self.mid(s, 2, 0.5, FadeIn(th), rt=0.5)
        self.close(s)

        # 3 · More throughput?
        s = "break"; self.title(3, "More throughput?")
        h = T("The obvious goal: more throughput", 30, GOLD).shift(UP * 2.4)
        ax = Axes(x_range=[0, 10, 2], y_range=[0, 10, 2], x_length=6, y_length=3.4, axis_config={"color": DIM, "include_tip": False}).shift(LEFT * 2.6 + DOWN * 0.5)
        xl = T("users on the server", 22, DIM).next_to(ax, DOWN, buff=0.2)
        self.go(s, 0, Write(h), Create(ax), FadeIn(xl), rt=0.8)
        tp = ax.plot(lambda x: 6 + 1.6 * (1 - np.exp(-x / 3)), x_range=[0, 10], color=GREEN)
        wt = ax.plot(lambda x: 0.6 + 0.09 * x ** 2, x_range=[0, 10], color=RED)
        l1 = T("throughput: a little up", 22, GREEN).next_to(ax.c2p(10, 7.6), RIGHT, buff=0.15)
        l2 = T("the wait of each user", 22, RED).next_to(ax.c2p(10, 9.6), RIGHT, buff=0.15)
        self.go(s, 1, Create(tp), FadeIn(l1), rt=0.7)
        self.mid(s, 1, 0.3, Create(wt), FadeIn(l2), rt=0.7)
        n = T("Some replies arrive too late to use", 26, RED).to_edge(DOWN, buff=0.4).shift(RIGHT * 2.6)
        self.mid(s, 1, 0.55, FadeIn(n), rt=0.5)
        self.close(s)

        # 4 · Hot plates only
        s = "analogy"; self.title(4, "Hot plates only")
        ck = VGroup(person(GOLD, 0.3), T("a packed kitchen", 22, GOLD)).arrange(DOWN, buff=0.15).shift(LEFT * 4.8 + UP * 0.8)
        hot = [1, 1, 0, 1, 0, 1, 1, 0]
        pl = VGroup(*[Circle(radius=0.32, color=GREEN if h else BLUE, fill_opacity=0.35) for h in hot]).arrange(RIGHT, buff=0.22).shift(RIGHT * 1.0 + UP * 0.8)
        self.go(s, 0, FadeIn(ck), LaggedStart(*[FadeIn(p) for p in pl], lag_ratio=0.2), rt=1.2)
        mp = rows([("a plate = a request", INK), ("a cold plate counts for nothing", BLUE), ("hot, on time: these count", GREEN)], 26, 0.25).shift(DOWN * 1.4)
        ticks = VGroup(*[MathTex(r"\checkmark" if h else r"\times", color=GREEN if h else BLUE, font_size=34).next_to(pl[i], DOWN, buff=0.15) for i, h in enumerate(hot)])
        self.go(s, 1, FadeIn(mp[0]), rt=0.4)
        self.mid(s, 1, 0.35, FadeIn(mp[1]), rt=0.4)
        self.mid(s, 1, 0.6, FadeIn(mp[2]), FadeIn(ticks), rt=0.5)
        self.close(s)

        # 5 · Goodput
        s = "name"; self.title(5, "Goodput")
        h = T("Goodput: the DistServe paper", 32, GOLD).shift(UP * 2.3)
        e = MathTex(r"\text{goodput} = \text{requests per second that meet both targets}", font_size=34, color=INK).shift(UP * 0.9)
        self.go(s, 0, Write(h), rt=0.7)
        self.mid(s, 0, 0.25, Write(e), rt=0.8)
        r = rows([("target 1: time to first token", BLUE), ("target 2: time per output token", VIOLET)], 28, 0.3).shift(DOWN * 0.8)
        self.mid(s, 0, 0.55, FadeIn(r[0]), rt=0.4)
        self.mid(s, 0, 0.75, FadeIn(r[1]), rt=0.4)
        self.close(s)

        # 6 · How much of the chip?
        s = "util"; self.title(6, "How much of the chip?")
        m1 = MathTex(r"\text{MFU} = \frac{\text{math done per second}}{\text{peak math}}", font_size=36, color=GOLD).shift(LEFT * 3.4 + UP * 1.3)
        m2 = MathTex(r"\text{MBU} = \frac{\text{bytes read per second}}{\text{peak bandwidth}}", font_size=36, color=BLUE).shift(RIGHT * 3.4 + UP * 1.3)
        self.go(s, 0, Write(m1), rt=0.8)
        def gauge(p, c):
            bg = Rectangle(width=4.0, height=0.4, color=DIM)
            fg = Rectangle(width=4.0 * p, height=0.4, stroke_width=0, fill_color=c, fill_opacity=0.7).align_to(bg, LEFT)
            return VGroup(bg, fg)
        g1 = gauge(0.76, GOLD).shift(LEFT * 3.4 + DOWN * 0.4); t1 = T("prefill: near 76% in one study", 22, GOLD).next_to(g1, DOWN, buff=0.2)
        self.mid(s, 0, 0.6, FadeIn(g1), FadeIn(t1), rt=0.6)
        g2 = gauge(0.5, BLUE).shift(RIGHT * 3.4 + DOWN * 0.4); t2 = T("a 7B model: about 1 TB/s, half the peak", 22, BLUE).next_to(g2, DOWN, buff=0.2)
        self.go(s, 1, Write(m2), rt=0.8)
        self.mid(s, 1, 0.6, FadeIn(g2), FadeIn(t2), rt=0.6)
        self.close(s)

        # 7 · Make a guess
        s = "predict"; self.title(7, "Make a guess")
        e = MathTex(r"\text{cost per million} = \frac{\$ \text{ per hour}}{\text{millions of good tokens per hour}}", font_size=38, color=INK).shift(UP * 1.8)
        self.go(s, 0, Write(e), rt=0.9)
        a = T("$3 an hour", 30, GOLD).shift(LEFT * 3.0 + UP * 0.2); b = T("9 million good tokens an hour", 30, GREEN).shift(RIGHT * 2.6 + UP * 0.2)
        self.go(s, 1, FadeIn(a), rt=0.4)
        self.mid(s, 1, 0.25, FadeIn(b), rt=0.4)
        g = T("Pause and guess: what does a million cost?", 28, VIOLET).shift(DOWN * 1.1)
        self.mid(s, 1, 0.65, Write(g), rt=0.7)
        r = MathTex(r"\frac{\$3}{9} \approx 33 \text{ cents per million}", font_size=44, color=GREEN).shift(DOWN * 2.3)
        self.go(s, 2, Write(r), rt=0.8)
        self.close(s)

        # 8 · Busy or idle
        s = "guard"; self.title(8, "Busy or idle")
        hrs = VGroup(*[VGroup(Rectangle(width=0.9, height=1.2, color=GOLD, fill_opacity=0.15 + 0.55 * f), T("$3", 22, INK)) for f in [1, 1, 0.6, 0.2, 0, 0, 0.3, 1]]).arrange(RIGHT, buff=0.15).shift(UP * 1.2)
        hl = T("the same $3 every hour, busy or idle", 26, GOLD).next_to(hrs, DOWN, buff=0.3)
        self.go(s, 0, LaggedStart(*[FadeIn(x) for x in hrs], lag_ratio=0.2), FadeIn(hl), rt=1.2)
        w = T("a late answer: wasted work", 28, RED).shift(DOWN * 1.0)
        p = T("price with goodput, not throughput", 30, GREEN).shift(DOWN * 2.0)
        self.go(s, 1, FadeIn(w), rt=0.5)
        self.mid(s, 1, 0.5, FadeIn(p), rt=0.5)
        self.close(s)

        # 9 · The moral
        s = "moral"; self.title(9, "The moral")
        r = rows([("1. four numbers", BLUE), ("2. goodput against your targets", GREEN), ("3. $ per hour / good tokens", GOLD)], 32, 0.4).shift(UP * 0.8)
        self.go(s, 0, LaggedStart(*[FadeIn(x) for x in r], lag_ratio=0.6), rt=2.0)
        n = T("Next: two ways to make each token cheaper", 28, VIOLET).to_edge(DOWN, buff=0.9)
        self.go(s, 1, FadeIn(n), rt=0.5)
        self.close(s)
