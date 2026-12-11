"""3Blue1Brown-style twin of "Save chat threads in a database" (w08d6-threads), Manim CE with LaTeX.
Each scene waits for its narration lines by their start times in the timeline, and is padded to its exact length.
threads.py: tables threads (owner, summary, updated) and messages; fold over 10 messages, keep the newest 6; GDPR Article 17.
render: TIMELINE=.../w08d6-threads.timeline.json manim -r 2560,1440 --fps 30 w08d6-threads.manim.py ChatThreads"""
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


class ChatThreads(Scene):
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
        # 1 · A list forgets on restart
        s = "pickup"; self.title(1, "A list forgets on restart")
        ls = code(["history = []   # memory.py"], 28).shift(LEFT * 3.0 + UP * 1.2)
        msgs = VGroup(*[Rectangle(width=2.6, height=0.3, stroke_width=0, fill_color=BLUE, fill_opacity=0.6) for _ in range(4)]).arrange(DOWN, buff=0.1).next_to(ls, DOWN, buff=0.4)
        self.go(s, 0, FadeIn(ls), FadeIn(msgs), rt=0.6)
        rs = T("restart", 30, RED).next_to(msgs, RIGHT, buff=0.6)
        self.mid(s, 0, 0.7, FadeIn(rs), FadeOut(msgs), rt=0.6)
        th = VGroup(T("thread", 30, GREEN), T("one ID, messages in order", 26, INK)).arrange(DOWN, buff=0.15).shift(RIGHT * 3.2 + UP * 1.0)
        tm = VGroup(*[Rectangle(width=2.6, height=0.3, stroke_width=0, fill_color=GREEN, fill_opacity=0.6) for _ in range(4)]).arrange(DOWN, buff=0.1).next_to(th, DOWN, buff=0.3)
        self.go(s, 1, FadeIn(th), LaggedStart(*[FadeIn(m) for m in tm], lag_ratio=0.2), rt=0.9)
        self.close(s)

        # 2 · Charts in a cabinet
        s = "cabinet"; self.title(2, "Charts in a cabinet")
        cab = VGroup(*[Rectangle(width=3.0, height=0.8, stroke_color=GOLD, stroke_width=3) for _ in range(3)]).arrange(DOWN, buff=0.05).shift(LEFT * 3.6 + UP * 0.5)
        hs = VGroup(*[Line(LEFT * 0.3, RIGHT * 0.3, color=GOLD, stroke_width=4).move_to(d) for d in cab])
        cl = T("filing cabinet", 26, GOLD).next_to(cab, DOWN, buff=0.2)
        ch = VGroup(*[Rectangle(width=1.6, height=2.0, stroke_color=INK, stroke_width=2, fill_color=BG, fill_opacity=1).shift(RIGHT * 0.12 * i + DOWN * 0.12 * i) for i in range(3)]).shift(RIGHT * 1.0 + UP * 0.6)
        chl = T("a chart: pages added each visit", 26, INK).next_to(ch, DOWN, buff=0.3)
        self.go(s, 0, FadeIn(cab), FadeIn(hs), FadeIn(cl), rt=0.6)
        self.mid(s, 0, 0.45, LaggedStart(*[FadeIn(p) for p in ch], lag_ratio=0.3), FadeIn(chl), rt=1.0)
        mp = rows([("cabinet = your database", VIOLET), ("chart = a thread", VIOLET), ("pages = the messages", VIOLET)], 28, 0.2).shift(RIGHT * 4.6 + UP * 0.5)
        self.go(s, 1, LaggedStart(*[FadeIn(x) for x in mp], lag_ratio=0.6), rt=1.6)
        self.close(s)

        # 3 · Two tables
        s = "tables"; self.title(3, "Two tables")
        f = T("<tt>threads.py</tt>", 28, DIM).shift(UP * 2.3)
        def table(name, cols, color):
            hd = VGroup(*[T(c, 24, color) for c in cols]).arrange(RIGHT, buff=0.5)
            box = SurroundingRectangle(hd, buff=0.25, color=color, corner_radius=0.08)
            nm = T(f"<tt>{name}</tt>", 28, color).next_to(box, UP, buff=0.15)
            rws = VGroup(*[Line(box.get_left(), box.get_right(), color=DIM, stroke_width=1).shift(DOWN * 0.45 * (k + 1)) for k in range(3)])
            return VGroup(nm, box, hd, rws)
        t1 = table("threads", ["id", "owner", "summary", "updated"], GOLD).shift(LEFT * 3.4 + UP * 0.6)
        t2 = table("messages", ["thread_id", "role", "text", "order"], BLUE).shift(RIGHT * 3.3 + UP * 0.6)
        self.go(s, 0, FadeIn(f), FadeIn(t1), rt=0.7)
        self.go(s, 1, FadeIn(t2), rt=0.6)
        pg = T("the same two tables work in Postgres", 28, GREEN).to_edge(DOWN, buff=0.9)
        self.mid(s, 1, 0.6, FadeIn(pg), rt=0.5)
        self.close(s)

        # 4 · Four steps per turn
        s = "steps"; self.title(4, "Four steps per turn")
        st = VGroup(*[VGroup(T(f"<b>{i}</b>", 30, GOLD), T(x, 28, INK)).arrange(RIGHT, buff=0.4) for i, x in enumerate(
            ["load the summary and the messages after it", "call the model", "save question and reply in one transaction", "over 10 messages: fold the oldest, keep the newest 6"], 1)]).arrange(DOWN, buff=0.45, aligned_edge=LEFT).shift(UP * 0.2)
        self.go(s, 0, FadeIn(st[0], shift=RIGHT * 0.2), rt=0.5)
        self.mid(s, 0, 0.75, FadeIn(st[1], shift=RIGHT * 0.2), rt=0.5)
        self.go(s, 1, FadeIn(st[2], shift=RIGHT * 0.2), rt=0.5)
        hf = T("a crash never leaves half a turn", 26, GREEN).next_to(st[2], DOWN, buff=0.12).align_to(st[2][1], LEFT)
        self.mid(s, 1, 0.55, FadeIn(hf), st[3].animate.shift(DOWN * 0.35), rt=0.5)
        self.go(s, 2, FadeIn(st[3], shift=RIGHT * 0.2), rt=0.5)
        self.close(s)

        # 5 · Rule one: check the owner
        s = "owner"; self.title(5, "Rule one: check the owner")
        h = T("three rules from your payment services", 28, DIM).shift(UP * 2.2)
        self.go(s, 0, FadeIn(h), rt=0.5)
        ss = node("login session: user u-17", BLUE, w=4.4).shift(LEFT * 3.0 + UP * 0.4)
        t = node("thread t-9, owner u-42", GOLD, w=4.4).shift(RIGHT * 3.0 + UP * 0.4)
        self.go(s, 1, FadeIn(ss), FadeIn(t), rt=0.6)
        rf = T("refused: someone else's thread", 32, RED).shift(DOWN * 1.2)
        self.mid(s, 1, 0.55, FadeIn(rf), t[0].animate.set_stroke(RED), rt=0.6)
        self.close(s)

        # 6 · Rule two: retention
        s = "retain"; self.title(6, "Rule two: retention")
        r = code(["DELETE threads idle for 90 days"], 30).shift(UP * 0.8)
        sc = T("run on a schedule", 30, GREEN).next_to(r, DOWN, buff=0.5)
        self.go(s, 0, FadeIn(r), rt=0.6)
        self.mid(s, 0, 0.6, FadeIn(sc), rt=0.5)
        self.close(s)

        # 7 · Rule three: complete deletion
        s = "delete"; self.title(7, "Rule three: complete deletion")
        q = T("“Delete this chat”", 34, INK).shift(UP * 2.0)
        self.go(s, 0, FadeIn(q), rt=0.5)
        parts = VGroup(*[node(x, RED, w=2.4, h=0.75, size=24) for x in ["thread", "summary", "messages", "logs", "saved facts"]]).arrange(RIGHT, buff=0.25).shift(UP * 0.5)
        self.mid(s, 0, 0.3, LaggedStart(*[FadeIn(p) for p in parts], lag_ratio=0.3), rt=1.4)
        self.mid(s, 0, 0.8, LaggedStart(*[p.animate.set_opacity(0.25) for p in parts], lag_ratio=0.15), rt=0.8)
        g = T("GDPR Article 17: erasure without undue delay", 30, GOLD).shift(DOWN * 1.2)
        self.go(s, 1, FadeIn(g), rt=0.6)
        self.close(s)

        # 8 · Frameworks do this too
        s = "frameworks"; self.title(8, "Frameworks do this too")
        a = VGroup(T("OpenAI Agents SDK sessions", 30, BLUE), T("history by session ID, in SQLite or Postgres", 26, INK)).arrange(DOWN, buff=0.15).shift(UP * 0.9)
        b = VGroup(T("LangGraph checkpointers", 30, GREEN), T("state by thread ID", 26, INK)).arrange(DOWN, buff=0.15).shift(DOWN * 0.9)
        self.go(s, 0, FadeIn(a), rt=0.6)
        self.go(s, 1, FadeIn(b), rt=0.6)
        self.close(s)

        # 9 · The moral
        s = "moral"; self.title(9, "The moral")
        it = rows([("each chat: a thread in a database", GREEN), ("check the owner on every load", GOLD), ("one transaction per turn", GOLD), ("complete deletion", GOLD)], 32, 0.35).shift(UP * 0.5)
        self.go(s, 0, LaggedStart(*[FadeIn(x, shift=RIGHT * 0.2) for x in it], lag_ratio=0.6), rt=2.8)
        n = T("Next: long-term memory, and what to keep out", 28, GOLD).to_edge(DOWN, buff=0.6)
        self.go(s, 1, FadeIn(n), rt=0.5)
        self.close(s)
