"""3Blue1Brown-style twin of "Tools, resources, prompts, and two transports" (w09d1-features), Manim CE with LaTeX.
Each scene waits for its narration lines by their start times in the timeline, and is padded to its exact length.
MCP server features: tools (model), resources (app), prompts (user); host features: elicitation; deprecated roots, sampling, logging; transports stdio and Streamable HTTP.
render: TIMELINE=.../w09d1-features.timeline.json manim -r 2560,1440 --fps 30 w09d1-features.manim.py McpFeatures"""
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


class McpFeatures(Scene):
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
        # 1 · What can a server offer?
        s = "pickup"; self.title(1, "What can a server offer?")
        sv = node("MCP server", GREEN, w=3.0).shift(LEFT * 4.0 + UP * 0.4)
        k = VGroup(node("tools", BLUE, w=2.4), node("resources", GOLD, w=2.4), node("prompts", VIOLET, w=2.4)).arrange(DOWN, buff=0.35).shift(RIGHT * 1.0 + UP * 0.4)
        self.go(s, 0, FadeIn(sv), rt=0.5)
        self.mid(s, 0, 0.5, LaggedStart(*[AnimationGroup(GrowArrow(Arrow(sv.get_right(), k_.get_left(), buff=0.1, color=DIM, stroke_width=3, max_tip_length_to_length_ratio=0.12)), FadeIn(k_)) for k_ in k], lag_ratio=0.3), rt=1.2)
        q = T("Who decides when each one is used?", 32, GOLD).to_edge(DOWN, buff=0.7)
        self.go(s, 1, FadeIn(q), rt=0.6)
        self.close(s)

        def who(sid, n, label, color, ex, title):
            self.title(n, title)
            h = VGroup(T(label[0], 36, color), T(label[1], 36, INK)).arrange(RIGHT, buff=0.3).shift(UP * 1.6)
            self.go(sid, 0, FadeIn(h), rt=0.6)
            e = VGroup(*[T(x, 28, INK) for x in ex]).arrange(DOWN, buff=0.3).shift(DOWN * 0.4)
            self.mid(sid, 0, 0.35, FadeIn(e[0]), rt=0.5)
            self.mid(sid, 0, 0.7, FadeIn(e[1]), rt=0.5)
            self.close(sid)

        # 2 · The model controls tools
        who("tools", 2, ("the model", "controls tools"), BLUE, ["a tool is an action: an API call that schedules a payment", "the model reads the list, and asks the host for a call"], "The model controls tools")
        # 3 · The app controls resources
        who("resources", 3, ("the app", "controls resources"), GOLD, ["a resource is data the host can attach: a refund policy", "attached when a user opens a refunds chat"], "The app controls resources")
        # 4 · The user controls prompts
        who("prompts", 4, ("the user", "controls prompts"), VIOLET, ["a prompt is a ready template that the user picks", "type a slash in the chat box: the list appears"], "The user controls prompts")

        # 5 · Who presses the button
        s = "button"; self.title(5, "Who presses the button")
        q = T("“A resource is only a tool that reads”: misses the point", 28, DIM).shift(UP * 2.2)
        self.go(s, 0, FadeIn(q), rt=0.6)
        hd = VGroup(T("tools", 30, BLUE), T("resources", 30, GOLD), T("prompts", 30, VIOLET))
        hp = VGroup(T("POST the model calls", 26, INK), T("GET data the app attaches", 26, INK), T("request templates you keep", 26, INK))
        g = VGroup(*hd, *hp).arrange_in_grid(rows=2, cols=3, buff=(0.9, 0.4)).shift(DOWN * 0.2)
        bt = T("the difference: who presses the button", 30, GREEN).to_edge(DOWN, buff=0.7)
        self.mid(s, 0, 0.6, FadeIn(hd), FadeIn(bt), rt=0.6)
        self.go(s, 1, LaggedStart(*[FadeIn(x) for x in hp], lag_ratio=0.6), rt=2.0)
        self.close(s)

        # 6 · The host offers features too
        s = "host"; self.title(6, "The host offers features too")
        sv = node("server", GREEN, w=2.2).shift(LEFT * 4.2 + UP * 1.2); hs = node("host", BLUE, w=2.0).shift(UP * 1.2); us = node("user", GOLD, w=2.0).shift(RIGHT * 4.2 + UP * 1.2)
        el = T("elicitation: “Pay $84.20?”", 28, INK).next_to(hs, DOWN, buff=0.35)
        self.go(s, 0, FadeIn(sv), FadeIn(hs), FadeIn(us), GrowArrow(arr(sv, hs)), GrowArrow(arr(hs, us)), rt=0.8)
        self.mid(s, 0, 0.6, FadeIn(el), rt=0.5)
        dep = VGroup(*[VGroup(T(a_, 32, RED), T(b_, 24, INK)).arrange(DOWN, buff=0.15) for a_, b_ in
                       [("roots", "file paths as tool arguments"), ("sampling", "call the model provider directly"), ("logging", "logs to standard error")]]).arrange(RIGHT, buff=0.8).shift(DOWN * 1.4)
        dl = T("deprecated", 26, DIM).next_to(dep, UP, buff=0.3)
        self.go(s, 1, FadeIn(dl), FadeIn(VGroup(*[d_[0] for d_ in dep])), rt=0.5)
        self.mid(s, 1, 0.45, FadeIn(VGroup(*[d_[1] for d_ in dep])), *[Create(strike(d_[0]).set_stroke(width=2)) for d_ in dep], rt=0.7)
        self.close(s)

        # 7 · Two transports
        s = "roads"; self.title(7, "Two transports")
        j = T("the same JSON-RPC messages, two transports", 30, INK).shift(UP * 2.2)
        self.go(s, 0, FadeIn(j), rt=0.6)
        a = VGroup(T("stdio", 34, GREEN), T("host starts the server as a child process", 24, INK), T("one message per line: stdin in, stdout out", 24, INK)).arrange(DOWN, buff=0.2).shift(LEFT * 3.4 + DOWN * 0.3)
        b = VGroup(T("Streamable HTTP", 34, BLUE), T("a web service at one URL", 24, INK), T("each message a POST; reply whole, or a stream", 24, INK)).arrange(DOWN, buff=0.2).shift(RIGHT * 3.4 + DOWN * 0.3)
        self.go(s, 1, FadeIn(a), rt=0.6)
        self.go(s, 2, FadeIn(b), rt=0.6)
        self.close(s)

        # 8 · A strip, or a lobby station
        s = "strip"; self.title(8, "A strip, or a lobby station")
        a = VGroup(node("power strip under your desk", GREEN, w=4.6), T("one cord, one user", 26, INK), T("= stdio", 26, VIOLET)).arrange(DOWN, buff=0.25).shift(LEFT * 3.3 + UP * 0.2)
        b = VGroup(node("charging station in the lobby", BLUE, w=4.8), T("the whole team, behind a badge reader", 26, INK), T("= Streamable HTTP, the badge = OAuth", 26, VIOLET)).arrange(DOWN, buff=0.25).shift(RIGHT * 3.2 + UP * 0.2)
        self.go(s, 0, FadeIn(a), rt=0.6)
        self.go(s, 1, FadeIn(b[0]), FadeIn(b[1]), rt=0.6)
        self.mid(s, 1, 0.7, FadeIn(b[2]), rt=0.5)
        self.close(s)

        # 9 · On stdio, stdout is the protocol
        s = "stdout"; self.title(9, "On stdio, stdout is the protocol")
        r = T("standard output is the protocol", 34, GOLD).shift(UP * 2.0)
        self.go(s, 0, FadeIn(r), rt=0.6)
        st = code(['{"jsonrpc": "2.0", ...}', "got here", '{"jsonrpc": "2.0", ...}'], 28).shift(UP * 0.1)
        self.go(s, 1, FadeIn(st), st[1][1].animate.set_color(RED), rt=0.7)
        fl = T("the host fails with an unclear error: log to standard error", 28, RED).shift(DOWN * 1.6)
        self.mid(s, 1, 0.6, FadeIn(fl), rt=0.5)
        self.close(s)

        # 10 · Pick by audience
        s = "pick"; self.title(10, "Pick by audience")
        a = VGroup(T("your own laptop", 30, INK), node("stdio", GREEN, w=2.4)).arrange(DOWN, buff=0.3).shift(LEFT * 3.0 + UP * 0.8)
        b = VGroup(T("anything a team shares", 30, INK), node("HTTP", BLUE, w=2.4)).arrange(DOWN, buff=0.3).shift(RIGHT * 3.0 + UP * 0.8)
        self.go(s, 0, FadeIn(a), rt=0.5)
        self.mid(s, 0, 0.6, FadeIn(b), rt=0.5)
        g = rows([("security guidance: stdio for a local server, no open port", GOLD), ("a local HTTP server: a token at the very least", GOLD)], 28, 0.25).shift(DOWN * 1.5)
        self.go(s, 1, FadeIn(g), rt=0.6)
        self.close(s)

        # 11 · The moral
        s = "moral"; self.title(11, "The moral")
        it = VGroup(*[VGroup(T(a_, 30, c_), T(b_, 30, INK)).arrange(RIGHT, buff=0.3) for a_, b_, c_ in
                      [("the model", "picks a tool", BLUE), ("the app", "attaches a resource", GOLD), ("the user", "picks a prompt", VIOLET)]]).arrange(DOWN, buff=0.35, aligned_edge=LEFT).shift(UP * 0.8)
        self.go(s, 0, LaggedStart(*[FadeIn(x_, shift=RIGHT * 0.2) for x_ in it], lag_ratio=0.5), rt=2.0)
        rd = T("one message, two roads: a person, or a team", 30, GREEN).shift(DOWN * 1.0)
        self.mid(s, 0, 0.65, FadeIn(rd), rt=0.5)
        n = T("Next: a protocol with no sessions", 28, GOLD).to_edge(DOWN, buff=0.6)
        self.go(s, 1, FadeIn(n), rt=0.5)
        self.close(s)
