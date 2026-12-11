"""3Blue1Brown-style twin of "Streaming, step limits, and what is hidden" (w08d9-stream), Manim CE with LaTeX.
Each scene waits for its narration lines by their start times in the timeline, and is padded to its exact length.
graph.stream with stream_mode updates and messages; recursion_limit 14 (about 6 model calls), default 10,007 since 1.1.4; remaining_steps at 3 returns the sorry message; Ollama default context about 4,000 tokens on a 32 GB Mac.
render: TIMELINE=.../w08d9-stream.timeline.json manim -r 2560,1440 --fps 30 w08d9-stream.manim.py StreamLimits"""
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
    return Line(m.get_left() + LEFT * 0.1, m.get_right() + RIGHT * 0.1, color=color, stroke_width=5)


class StreamLimits(Scene):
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
        # 1 · Two kinds of events
        s = "pickup"; self.title(1, "Two kinds of events")
        c = code(['graph.stream(..., stream_mode=["updates", "messages"])'], 26).shift(UP * 1.8)
        self.go(s, 0, FadeIn(c), rt=0.7)
        u = VGroup(T("updates", 32, BLUE), T("what each node returned, after it ran", 26, INK)).arrange(DOWN, buff=0.2).shift(LEFT * 3.3 + DOWN * 0.3)
        m = VGroup(T("messages", 32, VIOLET), T("model tokens as they arrive, with their node", 26, INK)).arrange(DOWN, buff=0.2).shift(RIGHT * 3.3 + DOWN * 0.3)
        self.go(s, 1, FadeIn(u), rt=0.5)
        self.mid(s, 1, 0.5, FadeIn(m), rt=0.5)
        self.close(s)

        # 2 · What the runner prints
        s = "trace"; self.title(2, "What the runner prints")
        o = code(["[agent]", "[tools]", "[agent] Your bill 1001 is ...", "[check]"], 28).shift(LEFT * 3.0 + UP * 0.4)
        tf = node("trace file: every update", GOLD, w=4.2).shift(RIGHT * 3.4 + UP * 0.4)
        tk = T("tokens: only from the agent node", 28, VIOLET).shift(DOWN * 1.6)
        self.go(s, 0, FadeIn(o), FadeIn(tf), rt=0.7)
        self.mid(s, 0, 0.65, FadeIn(tk), rt=0.5)
        self.close(s)

        # 3 · Drafts can be replaced
        s = "catch"; self.title(3, "Drafts can be replaced")
        d = node("draft tokens", VIOLET, w=3.0); ck = node("check node", GOLD, w=2.6); r = node("the refusal", RED, w=2.6)
        VGroup(d, ck, r).arrange(RIGHT, buff=1.0).shift(UP * 1.2)
        self.go(s, 0, FadeIn(d), GrowArrow(arr(d, ck)), FadeIn(ck), rt=0.6)
        self.mid(s, 0, 0.5, GrowArrow(arr(ck, r)), FadeIn(r), rt=0.6)
        cu = T("a customer can read an answer that never passed the gates", 28, RED).shift(DOWN * 0.4)
        lb = T("so the runner labels them: draft", 30, GOLD).shift(DOWN * 1.5)
        self.go(s, 1, FadeIn(cu), rt=0.6)
        self.mid(s, 1, 0.65, FadeIn(lb), rt=0.5)
        self.close(s)

        # 4 · Status lines, not drafts
        s = "office"; self.title(4, "Status lines, not drafts")
        sl = VGroup(*[node(x, GREEN, w=2.6, h=0.7, size=24) for x in ["received", "checked", "approved"]]).arrange(RIGHT, buff=0.5).shift(UP * 1.4)
        dl = node("draft letter", VIOLET, w=2.8).shift(DOWN * 0.1 + LEFT * 2.0)
        sv = node("supervisor signs", GOLD, w=3.2).shift(DOWN * 0.1 + RIGHT * 2.6)
        self.go(s, 0, LaggedStart(*[FadeIn(x) for x in sl], lag_ratio=0.4), rt=1.2)
        self.mid(s, 0, 0.7, FadeIn(dl), FadeIn(sv), GrowArrow(arr(dl, sv)), rt=0.6)
        mp = T("status lines = progress    draft letter = draft tokens    supervisor = check", 26, VIOLET).to_edge(DOWN, buff=0.6)
        self.go(s, 1, FadeIn(mp), rt=0.6)
        self.close(s)

        # 5 · Stream progress
        s = "progress"; self.title(5, "Stream progress")
        p = code(["searching the docs ..."], 30).shift(UP * 0.8)
        f = T("then the final text, after the check", 30, GREEN).shift(DOWN * 0.6)
        self.go(s, 0, FadeIn(p), rt=0.6)
        self.mid(s, 0, 0.55, FadeIn(f), rt=0.5)
        self.close(s)

        # 6 · recursion_limit
        s = "limit"; self.title(6, "recursion_limit")
        c = code(['config = {"recursion_limit": 14}'], 30).shift(UP * 1.8)
        self.go(s, 0, FadeIn(c), rt=0.6)
        st = T("one step = one node run: 14 steps, about 6 model calls", 28, INK).next_to(c, DOWN, buff=0.35)
        self.mid(s, 0, 0.45, FadeIn(st), rt=0.6)
        df = VGroup(T("default since 1.1.4:", 30, DIM), T("10,007 steps", 40, RED)).arrange(RIGHT, buff=0.4).shift(DOWN * 0.6)
        own = T("far too many for a paid model: set your own on every run", 28, GOLD).shift(DOWN * 1.7)
        self.go(s, 1, FadeIn(df), rt=0.6)
        self.mid(s, 1, 0.55, FadeIn(own), rt=0.5)
        self.close(s)

        # 7 · Stop politely
        s = "polite"; self.title(7, "Stop politely")
        e = VGroup(T("limit runs out:", 28, DIM), T("<tt>GraphRecursionError</tt>", 30, RED)).arrange(RIGHT, buff=0.4).shift(UP * 1.4)
        self.go(s, 0, FadeIn(e), rt=0.6)
        rs = T("the state has <tt>remaining_steps</tt>", 30, INK).shift(UP * 0.1)
        self.mid(s, 0, 0.6, FadeIn(rs), rt=0.5)
        so = T("at 3: the agent node returns the sorry message", 30, GREEN).shift(DOWN * 1.2)
        self.go(s, 1, FadeIn(so), rt=0.6)
        self.close(s)

        # 8 · What you gained
        s = "gained"; self.title(8, "What you gained")
        g = VGroup(*[node(x, GREEN, w=3.8, h=1.0, size=26) for x in ["threads that survive a restart", "a pause that waits", "steps and tokens streamed"]]).arrange(RIGHT, buff=0.3).shift(UP * 0.2)
        self.go(s, 0, FadeIn(g[0]), rt=0.4)
        self.mid(s, 0, 0.45, FadeIn(g[1]), rt=0.4)
        self.mid(s, 0, 0.7, FadeIn(g[2]), rt=0.4)
        self.close(s)

        # 9 · What is now hidden
        s = "hidden"; self.title(9, "What is now hidden")
        h = VGroup(*[node(x, DIM, w=4.6, h=0.8, size=24) for x in ["the provider format of your messages", "the search budget", "the size of what goes to the model"]]).arrange(DOWN, buff=0.35).shift(LEFT * 1.6)
        nt = VGroup(T("wrapper classes convert them", 24, GOLD), T("the limit counts node runs", 24, GOLD), T("the whole thread, each turn", 24, GOLD))
        for a_, b_ in zip(nt, h): a_.next_to(b_, RIGHT, buff=0.5)
        self.go(s, 0, FadeIn(h[0]), FadeIn(nt[0]), rt=0.6)
        self.go(s, 1, FadeIn(h[1]), FadeIn(nt[1]), rt=0.5)
        self.mid(s, 1, 0.6, FadeIn(h[2]), FadeIn(nt[2]), rt=0.5)
        self.close(s)

        # 10 · Local context runs out
        s = "local"; self.title(10, "Local context runs out")
        win = Rectangle(width=4.0, height=0.7, stroke_color=GOLD, stroke_width=3).shift(LEFT * 1.6 + UP * 0.8)
        wl = T("Ollama default context: about 4,000 tokens (32 GB Mac)", 26, GOLD).next_to(win, UP, buff=0.25).shift(RIGHT * 1.6)
        th = Rectangle(width=7.0, height=0.5, stroke_width=0, fill_color=BLUE, fill_opacity=0.6).move_to(win, aligned_edge=LEFT)
        cut = T("cut, with no error", 28, RED).next_to(win, RIGHT, buff=0.3).shift(DOWN * 0.8)
        self.go(s, 0, Create(win), FadeIn(wl), rt=0.6)
        self.mid(s, 0, 0.5, FadeIn(th), rt=0.6)
        self.mid(s, 0, 0.75, th.animate.set_opacity(0.15), FadeIn(cut), rt=0.5)
        fx = T("Raise the context length in the Ollama app first.", 30, GREEN).shift(DOWN * 1.5)
        self.go(s, 1, FadeIn(fx), rt=0.5)
        self.close(s)

        # 11 · Trace what is hidden
        s = "tracing"; self.title(11, "Trace what is hidden")
        nd = VGroup(*[Dot(radius=0.12, color=BLUE) for _ in range(4)]).arrange(RIGHT, buff=0.8).shift(LEFT * 3.2 + UP * 1.0)
        ls = node("LangSmith, hosted tracing", VIOLET, w=4.4).shift(RIGHT * 3.0 + UP * 1.0)
        self.go(s, 0, FadeIn(nd), FadeIn(ls), *[GrowArrow(Arrow(d_.get_center(), ls.get_left(), buff=0.15, color=DIM, stroke_width=2, max_tip_length_to_length_ratio=0.06)) for d_ in nd], rt=0.9)
        w = T("your prompts go to a hosted service: fake data, or an anonymizer", 28, GOLD).shift(DOWN * 0.6)
        of = T("offline: your trace file and the state history", 28, GREEN).shift(DOWN * 1.6)
        self.go(s, 1, FadeIn(w), rt=0.6)
        self.mid(s, 1, 0.65, FadeIn(of), rt=0.5)
        self.close(s)

        # 12 · The moral
        s = "moral"; self.title(12, "The moral")
        it = rows([("stream progress, not drafts", GREEN), ("set your own step limit on every run", GOLD), ("know what the framework hides, and trace it", BLUE)], 32, 0.4).shift(UP * 0.5)
        self.go(s, 0, LaggedStart(*[FadeIn(x_, shift=RIGHT * 0.2) for x_ in it], lag_ratio=0.7), rt=2.4)
        n = T("Next: What MCP is", 30, GOLD).to_edge(DOWN, buff=0.6)
        self.go(s, 1, FadeIn(n), rt=0.5)
        self.close(s)
