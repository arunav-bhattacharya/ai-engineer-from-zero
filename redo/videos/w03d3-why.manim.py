"""3Blue1Brown-style twin of "Why stream: time to first token" (w03d3-why), Manim CE with LaTeX.
Each scene waits for its narration lines by their start times in the timeline, and is padded to its exact length.
render: TIMELINE=.../w03d3-why.timeline.json manim -r 2560,1440 --fps 30 w03d3-why.manim.py WhyStream"""
import json, os
from manim import *

TL = json.load(open(os.environ["TIMELINE"]))
SC = {s["id"]: s for s in TL["scenes"]}
BG, INK, DIM = "#0f1013", "#ece6da", "#6b6f7a"
BLUE, GREEN, RED, GOLD, VIOLET = "#58c4dd", "#83c167", "#fc6255", "#f0c674", "#b294f0"
config.background_color = BG

# Scripts write plain text with a little markup; tex() turns it into LaTeX, so "$5" stays a price, not math.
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


def person(color, r=0.3):
    return VGroup(Circle(r, color=color, fill_opacity=0.3), RoundedRectangle(corner_radius=0.2, width=r * 2.8, height=r * 2.6, color=color, fill_opacity=0.15)).arrange(DOWN, buff=0.08)


class WhyStream(Scene):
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

    def bubble(self, text, color, size=30):
        t = T(text, size, color)
        box = RoundedRectangle(corner_radius=0.2, width=t.width + 0.5, height=t.height + 0.4, stroke_color=color, stroke_width=2.5, fill_color=color, fill_opacity=0.1)
        return VGroup(box, t)

    def track(self, label, color, y):  # a time axis from 0 to 8 seconds
        ax = NumberLine(x_range=[0, 8, 1], length=8, include_numbers=True, font_size=22, color=DIM).shift(RIGHT * 1.2 + UP * y)
        tag = T(label, 28, color).next_to(ax, LEFT, buff=0.5)
        return ax, tag

    def construct(self):
        # 1 · The question
        s = "ask"; self.title(1, "The question")
        sam, code, model = person(GOLD), node("Your code", GREEN, w=2.6), node("The model", BLUE, w=2.8)
        VGroup(sam, code, model).arrange(RIGHT, buff=2.2).shift(DOWN * 0.4)
        a1, a2 = arrow(sam, code, GOLD), arrow(code, model)
        q = self.bubble("“How do idempotency keys work?”", GOLD, 28).next_to(VGroup(sam, code), UP, buff=0.7)
        blank = T("blank screen", 30, RED).next_to(code, DOWN, buff=0.5)
        self.go(s, 0, FadeIn(sam), FadeIn(code), FadeIn(model), GrowArrow(a1), GrowArrow(a2), FadeIn(q), FadeIn(blank))
        clock = DecimalNumber(0, num_decimal_places=1, font_size=34, color=RED).next_to(blank, RIGHT, buff=0.3)
        unit = T("s", 30, RED).next_to(clock, RIGHT, buff=0.1)
        self.add(clock, unit)
        self.play(ChangeDecimalToValue(clock, 8), run_time=2.2, rate_func=linear)
        ans = self.bubble("“An idempotency key lets a server ignore repeats.”", BLUE, 26).next_to(model, UP, buff=0.7).shift(LEFT * 1.2)
        self.play(FadeIn(ans, shift=DOWN * 0.2), run_time=0.5)
        hd = T("Who is slow: the model, or your code?", 40).to_edge(UP, buff=1.2)
        self.go(s, 1, FadeOut(q), Write(hd))
        self.close(s)

        # 2 · The call you know
        s = "blocking"; self.title(2, "The call you know")
        ax, tag = self.track("blocking", RED, 0.3)
        self.go(s, 0, Create(ax), FadeIn(tag))
        exist = T("the first words exist after 1 s", 28, GREEN).next_to(ax.n2p(1), UP, buff=0.6)
        dot = Dot(ax.n2p(1), color=GREEN, radius=0.09)
        self.go(s, 1, FadeIn(exist), FadeIn(dot))
        wait = Line(ax.n2p(0), ax.n2p(8), color=RED, stroke_width=10).set_opacity(0.6)
        shown = T("shown at 8 s", 28, RED).next_to(ax.n2p(8), UP, buff=0.6)
        self.go(s, 2, Create(wait, rate_func=linear), rt=1.6)
        self.play(FadeIn(shown), run_time=0.5)
        frozen = T("Eight seconds of a blank screen. It only looks frozen.", 32, INK).to_edge(DOWN, buff=0.8)
        self.go(s, 3, Write(frozen))
        self.close(s)

        # 3 · Now stream it
        s = "stream"; self.title(3, "Now stream it")
        ax1, tg1 = self.track("blocking", RED, 1.0)
        ax2, tg2 = self.track("streaming", GREEN, -1.0)
        self.go(s, 0, Create(ax1), FadeIn(tg1), Create(ax2), FadeIn(tg2))
        pieces = VGroup(*[RoundedRectangle(corner_radius=0.05, width=0.42, height=0.3, stroke_width=0, fill_color=GREEN, fill_opacity=0.85).move_to(ax2.n2p(k + 0.6) + UP * 0.45) for k in range(8)])
        self.go(s, 1, LaggedStart(*[FadeIn(p, shift=DOWN * 0.15) for p in pieces], lag_ratio=0.5), rt=2.4)
        first = T("first words: about 1 s", 28, GREEN).next_to(ax2, DOWN, buff=0.5).align_to(ax2, LEFT)
        self.go(s, 2, FadeIn(first))
        whole = RoundedRectangle(corner_radius=0.05, width=0.5, height=0.3, stroke_width=0, fill_color=RED, fill_opacity=0.85).move_to(ax1.n2p(7.8) + UP * 0.45)
        both = T("both finish at about 8 s", 30, VIOLET).to_edge(DOWN, buff=0.5)
        self.go(s, 3, FadeIn(whole, shift=DOWN * 0.15), Write(both))
        self.close(s)

        # 4 · Time to first token
        s = "name"; self.title(4, "Time to first token")
        q = T("Does streaming make the reply cheaper?", 42).to_edge(UP, buff=1.2)
        self.go(s, 0, Write(q))
        same = T("No. Same tokens, same bill, same total time.", 36, GOLD).shift(UP * 0.8)
        self.go(s, 1, FadeIn(same, shift=UP * 0.2))
        ttft = Tex(r"\textbf{TTFT}: time to first token", font_size=44, color=VIOLET).next_to(same, DOWN, buff=0.7)
        self.go(s, 2, Write(ttft))
        nums = VGroup(T("blocking: about 8 s", 34, RED), T("streaming: about 1 s", 34, GREEN)).arrange(RIGHT, buff=1.4).next_to(ttft, DOWN, buff=0.7)
        self.go(s, 3, FadeIn(nums[0], shift=UP * 0.15))
        self.play(FadeIn(nums[1], shift=UP * 0.15), run_time=0.6)
        self.close(s)

        # 5 · A fax and a phone call
        s = "fax"; self.title(5, "A fax and a phone call")
        hd = T("A fax and a phone call", 42).to_edge(UP, buff=1.2)
        self.go(s, 0, Write(hd))
        fax = node("Fax", RED, w=2.0).shift(LEFT * 3.8 + UP * 0.4)
        page = T("the whole page, at the end", 30, RED).next_to(fax, DOWN, buff=0.4)
        self.go(s, 1, FadeIn(fax), FadeIn(page))
        phone = node("Phone call", GREEN, w=2.6).shift(RIGHT * 3.2 + UP * 0.4)
        talk = T("words as they think", 30, GREEN).next_to(phone, DOWN, buff=0.4)
        self.go(s, 2, FadeIn(phone), FadeIn(talk))
        m = VGroup(T("blocking call  =  fax", 30, VIOLET), T("stream  =  phone call", 30, VIOLET)).arrange(DOWN, buff=0.25).to_edge(DOWN, buff=1.4)
        tail = T("Same time to say it all. Only the start differs.", 32, INK).to_edge(DOWN, buff=0.6)
        self.go(s, 3, FadeIn(m), Write(tail))
        self.close(s)

        # 6 · Models that think
        s = "thinking"; self.title(6, "Models that think")
        hd = T("Models that think", 42).to_edge(UP, buff=1.2)
        self.go(s, 0, Write(hd))
        ax, tag = self.track("streaming", GREEN, -0.2)
        think = Rectangle(width=ax.n2p(3)[0] - ax.n2p(0)[0], height=0.3, stroke_width=0, fill_color=GOLD, fill_opacity=0.5).move_to((ax.n2p(0) + ax.n2p(3)) / 2 + UP * 0.45)
        lab = T("hidden thinking", 26, GOLD).next_to(think, UP, buff=0.2)
        self.go(s, 1, Create(ax), FadeIn(tag), FadeIn(think), FadeIn(lab))
        up = T("TTFT goes up", 30, RED).next_to(ax.n2p(3), DOWN, buff=0.7)
        self.play(FadeIn(up), run_time=0.5)
        pieces = VGroup(*[RoundedRectangle(corner_radius=0.05, width=0.42, height=0.3, stroke_width=0, fill_color=GREEN, fill_opacity=0.85).move_to(ax.n2p(k + 3.4) + UP * 0.45) for k in range(5)])
        self.go(s, 2, LaggedStart(*[FadeIn(p, shift=DOWN * 0.15) for p in pieces], lag_ratio=0.35), rt=1.6)
        self.close(s)

        # 7 · When to stream
        s = "when"; self.title(7, "When to stream")
        hd = T("When to stream", 42).to_edge(UP, buff=1.2)
        items = VGroup(T("1.  A person waits and watches the reply.", 32, GREEN), T("2.  A long output: a blocking call can time out.", 32, GREEN),
                       T("3.  A huge request: the SDK refuses past 10 minutes.", 32, GREEN), T("A batch job that nobody watches: blocking is simpler.", 32, GOLD)).arrange(DOWN, aligned_edge=LEFT, buff=0.35).shift(UP * 0.1)
        self.go(s, 0, Write(hd), FadeIn(items[0], shift=RIGHT * 0.2))
        self.go(s, 1, FadeIn(items[1], shift=RIGHT * 0.2))
        self.go(s, 2, FadeIn(items[2], shift=RIGHT * 0.2))
        self.go(s, 3, FadeIn(items[3], shift=RIGHT * 0.2))
        log = T("Log two numbers: TTFT and total time.", 32, VIOLET).to_edge(DOWN, buff=0.6)
        self.go(s, 4, Write(log))
        self.close(s)

        # 8 · The moral
        s = "moral"; self.title(8, "The moral")
        q = T("Who was slow? Your code waited for the last word.", 38).to_edge(UP, buff=1.2)
        self.go(s, 0, Write(q))
        m1 = T("Streaming cuts the wait for the first word.", 38, GREEN).shift(UP * 0.4)
        self.go(s, 1, FadeIn(m1, shift=UP * 0.2))
        m2 = T("The total time and the bill stay the same.", 38, GOLD).next_to(m1, DOWN, buff=0.5)
        self.go(s, 2, FadeIn(m2, shift=UP * 0.2))
        nx = T("Next: what travels down the wire", 30, DIM).to_edge(DOWN, buff=0.5)
        self.go(s, 3, FadeIn(nx))
        self.close(s)
        self.until(TL["duration"])
