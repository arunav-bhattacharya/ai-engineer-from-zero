"""3Blue1Brown-style twin of "The 2026 spec has no sessions" (w09d1-stateless), Manim CE with LaTeX.
Each scene waits for its narration lines by their start times in the timeline, and is padded to its exact length.
Current MCP spec: no initialize handshake, no MCP-Session-Id; _meta carries version and client features; server/discover; input required; MCP-Name header (error -32020); old version error -32022.
render: TIMELINE=.../w09d1-stateless.timeline.json manim -r 2560,1440 --fps 30 w09d1-stateless.manim.py StatelessMcp"""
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


class StatelessMcp(Scene):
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
        # 1 · Three copies, one balancer
        s = "pickup"; self.title(1, "Three copies, one balancer")
        lb = node("load balancer", GOLD, w=3.0).shift(LEFT * 2.6 + UP * 0.4)
        cps = VGroup(*[node("late fee server", GREEN, w=3.2, h=0.7, size=24) for _ in range(3)]).arrange(DOWN, buff=0.3).shift(RIGHT * 3.0 + UP * 0.4)
        ag = node("agents", BLUE, w=1.8).shift(LEFT * 5.6 + UP * 0.4)
        self.go(s, 0, FadeIn(ag), FadeIn(lb), GrowArrow(arr(ag, lb)), rt=0.6)
        self.mid(s, 0, 0.6, FadeIn(cps), *[GrowArrow(Arrow(lb.get_right(), c_.get_left(), buff=0.1, color=DIM, stroke_width=3, max_tip_length_to_length_ratio=0.12)) for c_ in cps], rt=0.8)
        q = VGroup(T("old spec: awkward", 30, RED), T("current spec: easy", 30, GREEN)).arrange(RIGHT, buff=1.4).shift(DOWN * 1.8)
        self.go(s, 1, FadeIn(q[0]), rt=0.4)
        self.mid(s, 1, 0.45, FadeIn(q[1]), rt=0.4)
        self.close(s)

        # 2 · The old handshake
        s = "old"; self.title(2, "The old handshake")
        cl = node("client", BLUE, w=2.2).shift(LEFT * 3.6 + UP * 1.0); sv = node("server copy 1", GREEN, w=3.0).shift(RIGHT * 3.4 + UP * 1.0)
        i1 = Arrow(cl.get_right() + UP * 0.15, sv.get_left() + UP * 0.15, buff=0.1, color=BLUE, stroke_width=3)
        i2 = DashedLine(sv.get_left() + DOWN * 0.15, cl.get_right() + DOWN * 0.15, buff=0.1, color=GREEN)
        il = T("<tt>initialize</tt>", 24, BLUE).next_to(i1, UP, buff=0.1)
        self.go(s, 0, FadeIn(cl), FadeIn(sv), GrowArrow(i1), FadeIn(il), rt=0.7)
        self.mid(s, 0, 0.3, Create(i2), rt=0.5)
        hd = code(["Mcp-Session-Id: 7f3a..."], 26).shift(DOWN * 0.3)
        self.mid(s, 0, 0.7, FadeIn(hd), rt=0.5)
        aw = T("every request must reach the same copy: awkward behind a load balancer", 26, RED).shift(DOWN * 1.6)
        self.go(s, 1, FadeIn(aw), rt=0.6)
        self.close(s)

        # 3 · Same teller, or any counter
        s = "socket"; self.title(3, "Same teller, or any counter")
        cs = VGroup(*[node(f"counter {k}", GREEN, w=2.4, h=0.75, size=24) for k in (1, 2, 3)]).arrange(RIGHT, buff=0.5).shift(UP * 1.4)
        tl = VGroup(T("old: a teller who remembers you", 26, DIM), T("queue at the same counter", 26, DIM)).arrange(DOWN, buff=0.12).shift(LEFT * 3.2 + DOWN * 0.3)
        self.go(s, 0, FadeIn(cs), FadeIn(tl), cs[0][0].animate.set_fill(GREEN, 0.4), rt=0.7)
        fm = VGroup(T("new: a form that carries everything", 26, GOLD), T("any counter can take it", 26, GOLD)).arrange(DOWN, buff=0.12).shift(RIGHT * 3.2 + DOWN * 0.3)
        self.go(s, 1, FadeIn(fm), cs[0][0].animate.set_fill(GREEN, 0.12), rt=0.6)
        mp = T("counter = one copy of the server    form = one request", 26, VIOLET).to_edge(DOWN, buff=0.6)
        self.mid(s, 1, 0.6, FadeIn(mp), rt=0.5)
        self.close(s)

        # 4 · No handshake, no session
        s = "removed"; self.title(4, "No handshake, no session")
        rm = VGroup(T("<tt>initialize</tt>", 30, DIM), T("<tt>Mcp-Session-Id</tt>", 30, DIM)).arrange(RIGHT, buff=1.4).shift(UP * 1.8)
        self.go(s, 0, FadeIn(rm), rt=0.5)
        self.mid(s, 0, 0.5, *[Create(strike(x).set_stroke(width=2)) for x in rm], rt=0.6)
        rq = code(['{"method": "tools/call",', '  "_meta": {version, client features}, ...}'], 26).shift(DOWN * 0.1)
        self.go(s, 1, FadeIn(rq), rt=0.6)
        sd = T("servers answer <tt>server/discover</tt>: their versions and features", 28, GREEN).shift(DOWN * 1.6)
        self.mid(s, 1, 0.6, FadeIn(sd), rt=0.5)
        self.close(s)

        # 5 · Any request, any instance
        s = "quote"; self.title(5, "Any request, any instance")
        rs = VGroup(*[Dot(radius=0.1, color=GOLD) for _ in range(6)]).arrange(DOWN, buff=0.25).shift(LEFT * 4.6)
        cps = VGroup(*[node(f"instance {k}", GREEN, w=2.6, h=0.7, size=24) for k in (1, 2, 3)]).arrange(DOWN, buff=0.35).shift(RIGHT * 2.4)
        rr = node("round robin", GOLD, w=2.4).shift(LEFT * 1.4)
        self.go(s, 0, FadeIn(rs), FadeIn(rr), FadeIn(cps), rt=0.6)
        self.mid(s, 0, 0.3, *[GrowArrow(Arrow(rr.get_right(), c_.get_left(), buff=0.1, color=DIM, stroke_width=3, max_tip_length_to_length_ratio=0.12)) for c_ in cps], rt=0.7)
        q = T("“Any request can now land on any server instance.”", 30, GREEN).to_edge(DOWN, buff=0.6)
        self.mid(s, 0, 0.5, FadeIn(q), rt=0.6)
        self.close(s)

        # 6 · Input required
        s = "input"; self.title(6, "Input required")
        sv = node("server", GREEN, w=2.0); cl = node("client", BLUE, w=2.0); us = node("user", GOLD, w=2.0)
        VGroup(sv, cl, us).arrange(RIGHT, buff=1.8).shift(UP * 0.8)
        ir = T("input required", 24, GREEN).next_to(VGroup(sv, cl), UP, buff=0.3)
        self.go(s, 0, FadeIn(sv), FadeIn(cl), FadeIn(us), rt=0.5)
        self.mid(s, 0, 0.25, GrowArrow(Arrow(sv.get_right(), cl.get_left(), buff=0.1, color=GREEN, stroke_width=3)), FadeIn(ir), rt=0.6)
        self.mid(s, 0, 0.5, GrowArrow(arr(cl, us)), rt=0.5)
        ag = T("the call again, with the answer", 28, INK).shift(DOWN * 1.0)
        self.mid(s, 0, 0.75, FadeIn(ag), rt=0.5)
        self.close(s)

        # 7 · State travels in handles
        s = "state"; self.title(7, "State travels in handles")
        q = T("“My server needs state across calls, so it needs a session.”  It does not.", 26, DIM).shift(UP * 2.2)
        self.go(s, 0, FadeIn(q), rt=0.6)
        sv = node("server", GREEN, w=2.0).shift(LEFT * 3.6 + UP * 0.6); h = node("payment ID: PAY-0043", GOLD, w=4.0).shift(RIGHT * 1.6 + UP * 0.6)
        self.mid(s, 0, 0.65, FadeIn(sv), GrowArrow(arr(sv, h)), FadeIn(h), rt=0.6)
        m = T("the model passes it back as an ordinary tool argument", 28, INK).shift(DOWN * 0.8)
        rest = T("as in REST: an order ID in place of a sticky session", 28, GREEN).shift(DOWN * 1.8)
        self.go(s, 1, FadeIn(m), rt=0.6)
        self.mid(s, 1, 0.6, FadeIn(rest), rt=0.5)
        self.close(s)

        # 8 · Two new errors
        s = "headers"; self.title(8, "Two new errors")
        h = code(["Mcp-Name: ..."], 28).shift(UP * 1.6 + LEFT * 3.0)
        e1 = T("missing: error <tt>-32020</tt>", 30, RED).next_to(h, RIGHT, buff=1.0)
        self.go(s, 0, FadeIn(h), rt=0.5)
        self.mid(s, 0, 0.6, FadeIn(e1), rt=0.5)
        e2 = VGroup(T("an old client version: error <tt>-32022</tt>", 30, RED), T("with the list of versions the server supports", 26, INK)).arrange(DOWN, buff=0.2).shift(DOWN * 0.6)
        self.go(s, 1, FadeIn(e2), rt=0.6)
        self.close(s)

        # 9 · Older tutorials
        s = "old_docs"; self.title(9, "Older tutorials")
        m = T("the maintainers: the most important release since remote MCP launched", 26, DIM).shift(UP * 1.8)
        self.go(s, 0, FadeIn(m), rt=0.6)
        g = VGroup(T("a guide that starts with <tt>initialize</tt>,", 30, INK), T("or a session header:", 30, INK), T("the old spec", 32, RED)).arrange(DOWN, buff=0.2).shift(DOWN * 0.1)
        self.go(s, 1, FadeIn(g), rt=0.6)
        ck = T("Check the version string before you copy.", 30, GOLD).to_edge(DOWN, buff=0.7)
        self.mid(s, 1, 0.6, FadeIn(ck), rt=0.5)
        self.close(s)

        # 10 · The moral
        s = "moral"; self.title(10, "The moral")
        it = rows([("every request stands alone, with its version", GREEN), ("any copy of the server can answer it", GREEN), ("state: in handles, or a shared database", GOLD)], 32, 0.4).shift(UP * 0.6)
        self.go(s, 0, LaggedStart(*[FadeIn(x_, shift=RIGHT * 0.2) for x_ in it], lag_ratio=0.7), rt=2.4)
        b = T("easy to share a server, and easy to share a bad one", 28, RED).shift(DOWN * 1.2)
        n = T("Next: who keeps the tools safe", 28, GOLD).to_edge(DOWN, buff=0.6)
        self.go(s, 1, FadeIn(b), rt=0.5)
        self.mid(s, 1, 0.6, FadeIn(n), rt=0.5)
        self.close(s)
