"""3Blue1Brown-style twin of "The record is part of the product" (w09d4-record), Manim CE with LaTeX.
Each scene waits for its narration lines by their start times in the timeline, and is padded to its exact length.
MCP input required with a hidden answer parameter; "Who said buy?" paper: four records; Agent Payments Protocol (AP2): intent and cart mandates, 60+ companies; audit log of 5 lines per request.
render: TIMELINE=.../w09d4-record.timeline.json manim -r 2560,1440 --fps 30 w09d4-record.manim.py ApprovalRecord"""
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


class ApprovalRecord(Scene):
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
        # 1 · One level down
        s = "pickup"; self.title(1, "One level down")
        lp = node("framework gate: in the loop", BLUE, w=5.0).shift(UP * 1.6)
        sv = node("MCP server", GREEN, w=3.0).shift(DOWN * 0.1)
        self.go(s, 0, FadeIn(lp), rt=0.5)
        self.mid(s, 0, 0.6, FadeIn(sv), GrowArrow(Arrow(lp.get_bottom(), sv.get_top(), buff=0.1, color=DIM, stroke_width=3)), rt=0.6)
        aa = VGroup(T("spec: hosts ask before any tool runs", 28, INK), T("but “always allow”: your server never sees that click", 28, RED)).arrange(DOWN, buff=0.25).shift(DOWN * 1.6)
        self.go(s, 1, FadeIn(aa[0]), rt=0.5)
        self.mid(s, 1, 0.55, FadeIn(aa[1]), rt=0.5)
        self.close(s)

        # 2 · The server asks for itself
        s = "ask"; self.title(2, "The server asks for itself")
        sv = node("tool", GREEN, w=2.0); hs = node("host", BLUE, w=2.0); us = node("user", GOLD, w=2.0)
        VGroup(sv, hs, us).arrange(RIGHT, buff=2.0).shift(UP * 1.2)
        self.go(s, 0, FadeIn(sv), FadeIn(hs), FadeIn(us), rt=0.5)
        a1 = Arrow(sv.get_right(), hs.get_left(), buff=0.1, color=GREEN, stroke_width=3); l1 = T("input required", 22, GREEN).next_to(a1, UP, buff=0.08)
        self.mid(s, 0, 0.3, GrowArrow(a1), FadeIn(l1), rt=0.5)
        self.mid(s, 0, 0.55, GrowArrow(arr(hs, us)), rt=0.5)
        ag = T("then the call again, with the answer", 26, INK).next_to(VGroup(sv, us), DOWN, buff=0.35)
        self.mid(s, 0, 0.8, FadeIn(ag), rt=0.4)
        q = code(['"Pay $84.20 for this bill?"'], 30).shift(DOWN * 1.4)
        ql = T("built by code from the real arguments", 24, DIM).next_to(q, DOWN, buff=0.2)
        self.go(s, 1, FadeIn(q), FadeIn(ql), rt=0.6)
        self.close(s)

        # 3 · Hidden from the model
        s = "hidden"; self.title(3, "Hidden from the model")
        sc = code(["schema: bill_id, amount", "answer: (hidden)"], 28).shift(LEFT * 3.0 + UP * 0.8)
        nm = T("the model cannot fill in the user's yes", 28, GREEN).shift(RIGHT * 2.8 + UP * 0.8)
        self.go(s, 0, FadeIn(sc), rt=0.5)
        self.mid(s, 0, 0.5, FadeIn(nm), rt=0.5)
        tr = T("this layer still trusts the host to show a real person", 28, GOLD).shift(DOWN * 0.9)
        ow = T("so the platform keeps its own approval record too", 28, INK).shift(DOWN * 1.8)
        self.go(s, 1, FadeIn(tr), rt=0.5)
        self.mid(s, 1, 0.55, FadeIn(ow), rt=0.5)
        self.close(s)

        # 4 · A dispute
        s = "dispute"; self.title(4, "A dispute")
        c = T("“I did not approve that payment.”", 36, RED).shift(UP * 0.8)
        w = T("three months later. What do you show?", 30, GOLD).shift(DOWN * 0.6)
        self.go(s, 0, FadeIn(c), rt=0.6)
        self.mid(s, 0, 0.55, FadeIn(w), rt=0.5)
        self.close(s)

        # 5 · Who said buy?
        s = "proof"; self.title(5, "Who said buy?")
        h = T("a law firm paper: “Who said buy?”", 28, DIM).shift(UP * 2.0)
        self.go(s, 0, FadeIn(h), rt=0.5)
        o = VGroup(T("old question", 26, DIM), T("Was the payment authorized?", 30, INK)).arrange(DOWN, buff=0.2).shift(LEFT * 3.3 + UP * 0.0)
        n = VGroup(T("new question", 26, GOLD), T("Can anyone prove what the user", 30, GREEN), T("let the agent do?", 30, GREEN)).arrange(DOWN, buff=0.2).shift(RIGHT * 3.3 + UP * 0.0)
        self.go(s, 1, FadeIn(o), rt=0.5)
        self.mid(s, 1, 0.5, GrowArrow(arr(o, n)), FadeIn(n), rt=0.6)
        self.close(s)

        # 6 · The records to keep
        s = "records"; self.title(6, "The records to keep")
        r = VGroup(*[VGroup(T(f"<b>{i}</b>", 30, GOLD), T(x, 28, INK)).arrange(RIGHT, buff=0.4) for i, x in enumerate(
            ["the user's request, and the exact payment approved", "the agent's scope of authority", "the agent's identity credentials", "the transaction, with the agent's activity log"], 1)]).arrange(DOWN, buff=0.45, aligned_edge=LEFT)
        self.go(s, 0, FadeIn(r[0], shift=RIGHT * 0.2), rt=0.5)
        self.mid(s, 0, 0.7, FadeIn(r[1], shift=RIGHT * 0.2), rt=0.5)
        self.go(s, 1, FadeIn(r[2], shift=RIGHT * 0.2), rt=0.5)
        self.mid(s, 1, 0.5, FadeIn(r[3], shift=RIGHT * 0.2), rt=0.5)
        self.close(s)

        # 7 · The bill at check-out
        s = "folio"; self.title(7, "The bill at check-out")
        bl = VGroup(*[T(x, 26, INK) for x in ["hold", "capture", "your signature", "each charge, with its time"]]).arrange(DOWN, buff=0.2, aligned_edge=LEFT)
        blb = VGroup(SurroundingRectangle(bl, buff=0.35, color=GOLD, corner_radius=0.1), bl).shift(LEFT * 3.0 + UP * 0.4)
        self.go(s, 0, FadeIn(blb[0]), LaggedStart(*[FadeIn(x) for x in bl], lag_ratio=0.4), rt=1.6)
        ev = T("a dispute: this bill is the evidence", 26, GOLD).next_to(blb, DOWN, buff=0.3)
        self.mid(s, 0, 0.8, FadeIn(ev), rt=0.4)
        mp = rows([("hotel bill = the audit log", VIOLET), ("each line = one step of the request", VIOLET)], 28, 0.2).shift(RIGHT * 3.4 + UP * 0.4)
        self.go(s, 1, FadeIn(mp), rt=0.6)
        self.close(s)

        # 8 · Signed mandates
        s = "mandate"; self.title(8, "Signed mandates")
        h = T("Agent Payments Protocol: backed by 60+ payments and technology companies", 26, DIM).shift(UP * 2.2)
        self.go(s, 0, FadeIn(h), rt=0.6)
        md = VGroup(T("mandate", 34, GOLD), T("what the user allows, signed with a key", 28, INK)).arrange(DOWN, buff=0.2).shift(UP * 0.9)
        self.go(s, 1, FadeIn(md), rt=0.6)
        im = VGroup(node("intent mandate", BLUE, w=3.4), T("the user's rules: a price limit", 24, INK)).arrange(DOWN, buff=0.2).shift(LEFT * 3.2 + DOWN * 1.1)
        cm = VGroup(node("cart mandate", GREEN, w=3.4), T("the exact cart, signed: what you see is what you pay", 24, INK)).arrange(DOWN, buff=0.2).shift(RIGHT * 3.0 + DOWN * 1.1)
        self.go(s, 2, FadeIn(im), rt=0.5)
        self.mid(s, 2, 0.5, FadeIn(cm), rt=0.5)
        self.close(s)

        # 9 · One request, five lines
        s = "log"; self.title(9, "One request, five lines")
        h = T("audit log: one line per step, linked by request ID", 28, DIM).shift(UP * 2.2)
        self.go(s, 0, FadeIn(h), rt=0.5)
        sc = T("a wrong approver, then a new amount, then a real yes", 28, INK).shift(UP * 1.3)
        g = T("How many lines?", 30, VIOLET).shift(UP * 0.4)
        self.go(s, 1, FadeIn(sc), rt=0.5)
        self.mid(s, 1, 0.75, FadeIn(g), rt=0.4)
        ln = code(["req-7  proposed", "req-7  refused: wrong approver", "req-7  refused: request changed", "req-7  approved", "req-7  executed"], 26).shift(DOWN * 1.2)
        self.go(s, 2, FadeOut(g), FadeIn(ln[0]), rt=0.4)
        self.mid(s, 2, 0.1, LaggedStart(*[FadeIn(x) for x in ln[1]], lag_ratio=0.7), rt=3.6)
        self.close(s)

        # 10 · Append-only storage
        s = "store"; self.title(10, "Append-only storage")
        st = VGroup(*[Rectangle(width=4.0, height=0.35, stroke_color=GREEN, stroke_width=2) for _ in range(5)]).arrange(DOWN, buff=0.08).shift(LEFT * 2.6 + UP * 0.4)
        nw = Rectangle(width=4.0, height=0.35, stroke_width=0, fill_color=GREEN, fill_opacity=0.6).next_to(st, DOWN, buff=0.08)
        self.go(s, 0, FadeIn(st), rt=0.5)
        self.mid(s, 0, 0.4, FadeIn(nw, shift=UP * 0.2), rt=0.5)
        rl = VGroup(T("add: yes", 28, GREEN), T("change or delete: never", 28, RED)).arrange(DOWN, buff=0.25).shift(RIGHT * 3.2 + UP * 0.4)
        self.mid(s, 0, 0.6, FadeIn(rl), rt=0.5)
        lk = T("each record linked to its payment, kept per your retention rules", 26, GOLD).shift(DOWN * 1.8)
        self.go(s, 1, FadeIn(lk), rt=0.6)
        self.close(s)

        # 11 · The moral
        s = "moral"; self.title(11, "The moral")
        a = T("from a prompt rule that a model can ignore", 28, DIM).shift(UP * 2.0)
        it = rows([("code pauses the call", GREEN), ("the yes binds to one exact request", GREEN), ("silence means no", RED), ("every step is logged", GOLD)], 30, 0.3).shift(UP * 0.0)
        self.go(s, 0, FadeIn(a), rt=0.5)
        self.mid(s, 0, 0.35, LaggedStart(*[FadeIn(x_, shift=RIGHT * 0.2) for x_ in it], lag_ratio=0.5), rt=2.4)
        n = T("Next: Durable agents with Temporal", 30, GOLD).to_edge(DOWN, buff=0.6)
        self.go(s, 1, FadeIn(n), rt=0.5)
        self.close(s)
