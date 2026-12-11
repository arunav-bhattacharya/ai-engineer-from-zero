"""3Blue1Brown-style twin of "A2A in practice: build, run, and when it is worth it" (w09d11-production), Manim CE with LaTeX.
Each scene waits for its narration lines by their start times in the timeline, and is padded to its exact length.
Card only describes security; per-caller credentials (OAuth client credentials or mTLS, HTTPS); a timeout ends only your wait (work ran twice); get task before a retry; card version, traceparent, question only; hidden remote model calls; when A2A pays.
render: TIMELINE=.../w09d11-production.timeline.json manim -r 2560,1440 --fps 30 w09d11-production.manim.py A2AProduction"""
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


class A2AProduction(Scene):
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
        # 1 · A remote service, a model inside
        s = "pickup"; self.title(1, "A remote service, a model inside")
        rm = node("remote agent = a remote service + a model", VIOLET, w=6.6).shift(UP * 1.0)
        self.go(s, 0, FadeIn(rm), rt=0.6)
        q = T("Which of your service rules need extra care?", 30, VIOLET).shift(DOWN * 0.6)
        self.mid(s, 0, 0.65, FadeIn(q), rt=0.5)
        self.close(s)

        # 2 · The card only describes
        s = "auth"; self.title(2, "The card only describes")
        sp = T("spec: the server must check credentials on every request", 28, GREEN).shift(UP * 1.6)
        self.go(s, 0, FadeIn(sp), rt=0.6)
        cd = VGroup(node("Agent Card", GOLD, w=3.0), T("security schemes: written here", 24, INK)).arrange(DOWN, buff=0.25).shift(LEFT * 3.0 + DOWN * 0.5)
        tk = VGroup(node("token check", RED, w=3.0), T("nothing, unless your code does it", 24, RED)).arrange(DOWN, buff=0.25).shift(RIGHT * 3.0 + DOWN * 0.5)
        ad = T("the ADK helper", 24, DIM).next_to(cd, UP, buff=0.25)
        self.go(s, 1, FadeIn(cd), FadeIn(ad), rt=0.5)
        self.mid(s, 1, 0.55, FadeIn(tk), rt=0.5)
        self.close(s)

        # 3 · Credentials
        s = "creds"; self.title(3, "Credentials")
        cs = VGroup(*[VGroup(node(x, BLUE, w=2.4, h=0.8, size=26), T("own credential", 22, GREEN)).arrange(DOWN, buff=0.2) for x in ["agent A", "agent B", "agent C"]]).arrange(RIGHT, buff=0.8).shift(UP * 1.2)
        pf = T("prefer OAuth client credentials or mutual TLS to one common secret", 26, GOLD).shift(DOWN * 0.3)
        self.go(s, 0, FadeIn(cs), rt=0.6)
        self.mid(s, 0, 0.5, FadeIn(pf), rt=0.5)
        bx, ar = chain(["its own ID + secret", "short-lived tokens"], [BLUE, GREEN], w=3.8, buff=1.0, size=26, h=0.8)
        VGroup(bx, ar).shift(DOWN * 1.5)
        hs = T("require HTTPS, as the spec does", 26, INK).next_to(bx, DOWN, buff=0.3)
        self.go(s, 1, FadeIn(bx), Create(ar), rt=0.7)
        self.mid(s, 1, 0.7, FadeIn(hs), rt=0.4)
        self.close(s)

        # 4 · A timeout and a retry
        s = "timeout"; self.title(4, "A timeout and a retry")
        cl = node("client", BLUE, w=2.2).shift(LEFT * 4.4 + UP * 1.2)
        sv = node("server", VIOLET, w=2.2).shift(RIGHT * 4.4 + UP * 1.2)
        a1 = Arrow(cl.get_right(), sv.get_left(), buff=0.1, color=DIM, stroke_width=3)
        to = T("waits a few seconds, gives up, retries", 26, GOLD).next_to(a1, DOWN, buff=0.3)
        self.go(s, 0, FadeIn(cl), FadeIn(sv), GrowArrow(a1), rt=0.6)
        self.mid(s, 0, 0.3, FadeIn(to), rt=0.5)
        g = T("How many times does the server do the work?", 30, VIOLET).shift(DOWN * 0.6)
        self.mid(s, 0, 0.65, FadeIn(g), rt=0.5)
        tw = VGroup(node("task 1: ran to the end", RED, w=4.2, h=0.8, size=26), node("task 2: the retry", RED, w=4.2, h=0.8, size=26)).arrange(RIGHT, buff=0.6).shift(DOWN * 1.6)
        an = T("Twice.", 40, RED).shift(DOWN * 0.6)
        self.go(s, 1, FadeOut(g), FadeIn(an), FadeIn(tw), rt=0.6)
        self.close(s)

        # 5 · A timeout ends your wait
        s = "repeat"; self.title(5, "A timeout ends your wait")
        t = T("A timeout ends only your wait.", 36, GOLD).shift(UP * 1.4)
        sp = T("spec: agents may use the message ID to spot repeats", 26, DIM).shift(UP * 0.4)
        self.go(s, 0, FadeIn(t), rt=0.5)
        self.mid(s, 0, 0.5, FadeIn(sp), rt=0.5)
        rl = rows([("retry only when a repeat is safe", GREEN), ("or check with get task first", GREEN)], 30, 0.3).shift(DOWN * 1.2)
        self.go(s, 1, FadeIn(rl), rt=0.6)
        self.close(s)

        # 6 · Two plumbers, two bills
        s = "contractor"; self.title(6, "Two plumbers, two bills")
        ld = T("the line drops", 28, RED).shift(UP * 2.0)
        bd = VGroup(node("second visit", RED, w=3.2), T("two plumbers, two bills", 24, RED)).arrange(DOWN, buff=0.25).shift(LEFT * 3.2 + UP * 0.4)
        gd = VGroup(node("ask about the job number", GREEN, w=4.4), T("call back first", 24, GREEN)).arrange(DOWN, buff=0.25).shift(RIGHT * 3.2 + UP * 0.4)
        self.go(s, 0, FadeIn(ld), rt=0.4)
        self.mid(s, 0, 0.35, FadeIn(bd), rt=0.5)
        self.mid(s, 0, 0.75, FadeIn(gd), rt=0.5)
        mp = T("second visit = a blind retry     job number question = get task", 28, VIOLET).to_edge(DOWN, buff=0.9)
        self.go(s, 1, FadeIn(mp), rt=0.6)
        self.close(s)

        # 7 · Three quick rules
        s = "quick"; self.title(7, "Three quick rules")
        it = VGroup(*[VGroup(T(f"<b>{i}</b>", 30, GOLD), T(a, 28, INK)).arrange(RIGHT, buff=0.4) for i, a in [
            (1, "raise the card version when skills or outputs change"), (2, "send a trace parent header; log its trace ID on both sides"), (3, "send the question only; return the answer and its sources")]]).arrange(DOWN, buff=0.5, aligned_edge=LEFT)
        self.go(s, 0, FadeIn(it[0], shift=RIGHT * 0.2), rt=0.5)
        self.go(s, 1, FadeIn(it[1], shift=RIGHT * 0.2), rt=0.5)
        self.mid(s, 1, 0.55, FadeIn(it[2], shift=RIGHT * 0.2), rt=0.5)
        self.close(s)

        # 8 · The hidden model calls
        s = "cost"; self.title(8, "The hidden model calls")
        co = node("coordinator: step budget", BLUE, w=4.4).shift(LEFT * 3.0 + UP * 1.0)
        ra = node("remote agent: model calls", VIOLET, w=4.4).shift(RIGHT * 3.0 + UP * 1.0)
        self.go(s, 0, FadeIn(co), FadeIn(ra), rt=0.5)
        z = T("help step after the swap: 0 model calls", 28, RED).shift(DOWN * 0.4)
        self.mid(s, 0, 0.6, FadeIn(z), rt=0.5)
        fx = T("ask the owner team for usage, or put it in the task metadata", 28, GREEN).shift(DOWN * 1.6)
        self.go(s, 1, FadeIn(fx), rt=0.6)
        self.close(s)

        # 9 · When A2A pays
        s = "worth"; self.title(9, "When A2A pays")
        it = rows([("another team or company owns the agent", GREEN), ("another language or framework", GREEN), ("the work runs long, or asks back", GOLD), ("you want to find agents through cards", GOLD)], 30, 0.35).shift(UP * 0.2)
        self.go(s, 0, FadeIn(it[0], shift=RIGHT * 0.2), rt=0.5)
        self.mid(s, 0, 0.6, FadeIn(it[1], shift=RIGHT * 0.2), rt=0.5)
        self.go(s, 1, FadeIn(it[2], shift=RIGHT * 0.2), rt=0.5)
        self.mid(s, 1, 0.5, FadeIn(it[3], shift=RIGHT * 0.2), rt=0.5)
        self.close(s)

        # 10 · Simpler tools win inside
        s = "simpler"; self.title(10, "Simpler tools win inside")
        h = T("one team, one codebase", 30, DIM).shift(UP * 1.8)
        r = VGroup(*[VGroup(node(a, c, w=4.6, h=0.8, size=26), T(b, 26, INK)).arrange(RIGHT, buff=0.5) for a, b, c in [
            ("a plain function call", "agents share a process", GREEN), ("a queue or a Temporal workflow", "work must survive restarts", BLUE)]]).arrange(DOWN, buff=0.5, aligned_edge=LEFT).shift(DOWN * 0.2)
        self.go(s, 0, FadeIn(h), rt=0.4)
        self.mid(s, 0, 0.3, FadeIn(r[0]), rt=0.5)
        self.mid(s, 0, 0.65, FadeIn(r[1]), rt=0.5)
        self.close(s)

        # 11 · The price of the hop
        s = "price"; self.title(11, "The price of the hop")
        tm = VGroup(T("direct call", 28, INK), T("A2A call", 28, INK)).arrange(DOWN, buff=0.45, aligned_edge=RIGHT).shift(LEFT * 3.0 + UP * 1.2)
        bs = VGroup(*[Rectangle(width=5.0 + d, height=0.4, stroke_width=0, fill_color=c, fill_opacity=0.8).next_to(t_, RIGHT, buff=0.4) for t_, d, c in zip(tm, [0, 0.15], [GREEN, VIOLET])])
        self.go(s, 0, FadeIn(tm), *[GrowFromEdge(b_, LEFT) for b_ in bs], rt=0.8)
        ml = T("model calls take most of the time", 24, DIM).next_to(bs, DOWN, buff=0.25)
        self.mid(s, 0, 0.6, FadeIn(ml), rt=0.4)
        pt = VGroup(*[node(x, GOLD, w=2.2, h=0.75, size=24) for x in ["a server", "a token", "a card", "two logs"]]).arrange(RIGHT, buff=0.35).shift(DOWN * 1.5)
        self.go(s, 1, LaggedStart(*[FadeIn(p_) for p_ in pt], lag_ratio=0.4), rt=1.4)
        self.close(s)

        # 12 · The moral
        s = "moral"; self.title(12, "The moral")
        it = rows([("check every token in your own code", GREEN), ("a timeout ends only your wait", GOLD), ("count the cost of the remote model", RED), ("use A2A where another team owns the agent", BLUE)], 30, 0.3).shift(UP * 0.6)
        self.go(s, 0, LaggedStart(*[FadeIn(x_, shift=RIGHT * 0.2) for x_ in it], lag_ratio=0.6), rt=2.8)
        n = T("Next: Review", 30, GOLD).to_edge(DOWN, buff=0.6)
        self.go(s, 1, FadeIn(n), rt=0.5)
        self.close(s)
