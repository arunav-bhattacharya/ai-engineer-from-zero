"""3Blue1Brown-style twin of "Threads, checkpoints and interrupt()" (w08d9-pause), Manim CE with LaTeX.
Each scene waits for its narration lines by their start times in the timeline, and is padded to its exact length.
LangGraph checkpointers (InMemorySaver, SQLite, Postgres with setup()), thread_id under 255 characters on Postgres, delete_thread; interrupt() and Command(resume=...); the interrupted node runs again from its first line.
render: TIMELINE=.../w08d9-pause.timeline.json manim -r 2560,1440 --fps 30 w08d9-pause.manim.py ThreadsInterrupt"""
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


class ThreadsInterrupt(Scene):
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
        # 1 · From one turn to the next
        s = "pickup"; self.title(1, "From one turn to the next")
        nodes = VGroup(*[node(x, BLUE, w=2.0, h=0.75, size=24) for x in ["agent", "tools", "check"]]).arrange(RIGHT, buff=0.8).shift(UP * 1.4)
        na = VGroup(*[arr(nodes[i], nodes[i + 1]) for i in range(2)])
        cp = VGroup(*[Square(0.4, stroke_color=GOLD, stroke_width=2, fill_color=GOLD, fill_opacity=0.3).next_to(n_, DOWN, buff=0.35) for n_ in nodes])
        cpl = T("a checkpoint after every node, under your thread ID", 26, GOLD).next_to(cp, DOWN, buff=0.25)
        self.go(s, 0, FadeIn(nodes), Create(na), rt=0.7)
        self.mid(s, 0, 0.5, LaggedStart(*[FadeIn(c_) for c_ in cp], lag_ratio=0.3), FadeIn(cpl), rt=0.9)
        nx = VGroup(T("next turn: send only the new message", 28, INK), T("saved messages + new one", 28, GREEN)).arrange(RIGHT, buff=0.8).shift(DOWN * 1.6)
        self.go(s, 1, FadeIn(nx[0]), rt=0.5)
        self.mid(s, 1, 0.5, FadeIn(nx[1]), rt=0.5)
        self.close(s)

        # 2 · History lives in the checkpointer
        s = "history"; self.title(2, "History lives in the checkpointer")
        old = T("<tt>history = [...]</tt> passed around", 30, DIM).shift(UP * 0.9)
        new = T("the checkpointer holds the chat history", 32, GREEN).shift(DOWN * 0.5)
        self.go(s, 0, FadeIn(old), FadeIn(new), rt=0.6)
        self.mid(s, 0, 0.5, Create(strike(old)), rt=0.5)
        self.close(s)

        # 3 · Two values in the config
        s = "config"; self.title(3, "Two values in the config")
        c = code(['config = {"configurable": {', '    "thread_id": "chat-17",', '    "user_id": "u-17"}}'], 28).shift(LEFT * 2.6 + UP * 0.6)
        self.go(s, 0, FadeIn(c), rt=0.7)
        t1 = T("names the conversation", 26, GREEN).next_to(c, RIGHT, buff=0.5).shift(UP * 0.0)
        self.mid(s, 0, 0.7, FadeIn(t1), rt=0.5)
        t2 = T("read by the tools node; the model never sees or sets it", 26, GOLD).next_to(c, DOWN, buff=0.4)
        self.go(s, 1, FadeIn(t2), rt=0.6)
        self.close(s)

        # 4 · A copy after every desk
        s = "copier"; self.title(4, "A copy after every desk")
        desks = VGroup(*[node(f"desk {k}", BLUE, w=2.0, h=0.75, size=24) for k in (1, 2, 3)]).arrange(RIGHT, buff=1.0).shift(UP * 1.2)
        da = VGroup(*[arr(desks[i], desks[i + 1]) for i in range(2)])
        cps = VGroup(*[node("copy", GOLD, w=1.4, h=0.6, size=22).next_to(d_, DOWN, buff=0.4) for d_ in desks])
        cn = T("stored under the case number", 26, GOLD).next_to(cps, DOWN, buff=0.25)
        self.go(s, 0, FadeIn(desks), Create(da), rt=0.6)
        self.mid(s, 0, 0.5, LaggedStart(*[FadeIn(c_) for c_ in cps], lag_ratio=0.3), FadeIn(cn), rt=1.0)
        mp = T("copy = a checkpoint    case number = the thread ID", 28, VIOLET).to_edge(DOWN, buff=0.6)
        self.go(s, 1, FadeIn(mp), rt=0.6)
        self.close(s)

        # 5 · Memory, SQLite, Postgres
        s = "savers"; self.title(5, "Memory, SQLite, Postgres")
        bx, ar = chain(["in-memory saver", "SQLite", "Postgres"], [DIM, BLUE, GREEN], w=3.2, buff=0.8)
        VGroup(bx, ar).shift(UP * 0.8)
        m = T("fast, forgets when the process stops", 24, DIM).next_to(bx[0], DOWN, buff=0.25)
        self.go(s, 0, FadeIn(bx[0]), FadeIn(m), rt=0.6)
        self.go(s, 1, GrowArrow(ar[0]), FadeIn(bx[1]), rt=0.5)
        self.mid(s, 1, 0.45, GrowArrow(ar[1]), FadeIn(bx[2]), rt=0.5)
        st = T("<tt>setup()</tt> once to create its tables", 24, GREEN).next_to(bx[2], DOWN, buff=0.25)
        pr = T("the docs: a database checkpointer in production", 28, GOLD).shift(DOWN * 1.4)
        self.mid(s, 1, 0.7, FadeIn(st), FadeIn(pr), rt=0.5)
        self.close(s)

        # 6 · Two warnings
        s = "warn"; self.title(6, "Two warnings")
        w1 = VGroup(T("<b>1</b>", 32, GOLD), T("thread ID under 255 characters on Postgres", 30, INK)).arrange(RIGHT, buff=0.4)
        w2 = VGroup(T("<b>2</b>", 32, GOLD), T("checkpoints pile up: <tt>delete_thread</tt> or a cleanup job", 30, INK)).arrange(RIGHT, buff=0.4)
        VGroup(w1, w2).arrange(DOWN, buff=0.8, aligned_edge=LEFT)
        self.go(s, 0, FadeIn(w1, shift=RIGHT * 0.2), rt=0.6)
        self.go(s, 1, FadeIn(w2, shift=RIGHT * 0.2), rt=0.6)
        self.close(s)

        # 7 · interrupt() for approval
        s = "interrupt"; self.title(7, "interrupt() for approval")
        ag = node("after agent", BLUE, w=2.8); ap = node("approve", GOLD, w=2.4)
        VGroup(ag, ap).arrange(RIGHT, buff=3.6).shift(UP * 1.4)
        sp = T("sees <tt>schedule_payment</tt>", 24, DIM).next_to(arr(ag, ap), UP, buff=0.1)
        self.go(s, 0, FadeIn(ag), rt=0.5)
        self.mid(s, 0, 0.6, GrowArrow(arr(ag, ap)), FadeIn(ap), FadeIn(sp), rt=0.7)
        c = code(["interrupt({tool, args})"], 28).shift(DOWN * 0.4)
        stp = VGroup(T("the graph stops", 28, RED), T("the checkpointer saves the state", 28, GOLD)).arrange(RIGHT, buff=1.0).shift(DOWN * 1.7)
        self.go(s, 1, FadeIn(c), rt=0.6)
        self.mid(s, 1, 0.55, FadeIn(stp), rt=0.6)
        self.close(s)

        # 8 · Resume with the answer
        s = "resume"; self.title(8, "Resume with the answer")
        q = code(["Pay bill 1001, 120.00?  y/n:  y"], 28).shift(UP * 1.8)
        self.go(s, 0, FadeIn(q), rt=0.6)
        c = code(['graph.invoke(Command(resume="yes"), config)'], 28).shift(UP * 0.4)
        self.mid(s, 0, 0.55, FadeIn(c), rt=0.6)
        ch = VGroup(node("interrupt returns yes", GOLD, w=3.8, h=0.8, size=24), node("approved = True", GREEN, w=3.2, h=0.8, size=24), node("tools node pays", GREEN, w=3.2, h=0.8, size=24)).arrange(RIGHT, buff=0.5).shift(DOWN * 1.3)
        ca = VGroup(arr(ch[0], ch[1]), arr(ch[1], ch[2]))
        self.go(s, 1, FadeIn(ch[0]), rt=0.4)
        self.mid(s, 1, 0.3, GrowArrow(ca[0]), FadeIn(ch[1]), rt=0.5)
        self.mid(s, 1, 0.6, GrowArrow(ca[1]), FadeIn(ch[2]), rt=0.5)
        self.close(s)

        # 9 · The node runs again
        s = "rerun"; self.title(9, "The node runs again")
        fn = code(["def approve(state):", "    req = read(state)       # runs again", "    ans = interrupt(req)    # now returns the answer", "    return {approved: ans}"], 26).shift(RIGHT * 0.6 + UP * 0.9)
        self.go(s, 0, FadeIn(fn), rt=0.7)
        rl = T("resume: from the first line", 26, GOLD).next_to(fn, DOWN, buff=0.5).align_to(fn, LEFT)
        ar_ = CurvedArrow(rl.get_left() + LEFT * 0.1, fn[1][0].get_left() + LEFT * 0.12, angle=-PI * 0.6, color=GOLD, stroke_width=4)
        self.mid(s, 0, 0.5, Create(ar_), FadeIn(rl), rt=0.6)
        bt = T("state is saved only between nodes, never halfway through a function", 28, INK).to_edge(DOWN, buff=0.8)
        self.go(s, 1, FadeIn(bt), rt=0.6)
        self.close(s)

        # 10 · Nothing before the pause
        s = "before"; self.title(10, "Nothing before the pause")
        a = node("approve: reads state, then interrupt", GOLD, w=5.6, h=0.8, size=26); t = node("tools: the payment", GREEN, w=3.6, h=0.8, size=26)
        VGroup(a, t).arrange(RIGHT, buff=1.0).shift(UP * 0.9)
        self.go(s, 0, FadeIn(a), rt=0.5)
        self.mid(s, 0, 0.5, GrowArrow(arr(a, t)), FadeIn(t), rt=0.6)
        nb = T("Change nothing before the pause.", 34, RED).shift(DOWN * 0.6)
        self.mid(s, 0, 0.7, FadeIn(nb), rt=0.5)
        ik = T("the idempotency key still guards against a repeat", 28, GREEN).shift(DOWN * 1.7)
        self.go(s, 1, FadeIn(ik), rt=0.6)
        self.close(s)

        # 11 · A pause across a restart
        s = "restart"; self.title(11, "A pause across a restart")
        r1 = node("runner waits", GOLD, w=2.8); x = T("stop", 30, RED); r2 = node("start, same thread", BLUE, w=3.4); ag = node("it asks again", GREEN, w=3.0)
        VGroup(r1, x, r2, ag).arrange(RIGHT, buff=0.5).shift(UP * 0.8)
        db = node("database checkpointer", VIOLET, w=4.4).shift(DOWN * 0.9)
        self.go(s, 0, FadeIn(db), FadeIn(r1), rt=0.6)
        self.mid(s, 0, 0.45, FadeIn(x), FadeIn(r2), rt=0.5)
        self.mid(s, 0, 0.8, FadeIn(ag), rt=0.4)
        nm = T("nothing stays in memory: the pause can wait as long as you need", 28, INK).to_edge(DOWN, buff=0.6)
        self.go(s, 1, FadeIn(nm), rt=0.5)
        self.close(s)

        # 12 · The moral
        s = "moral"; self.title(12, "The moral")
        it = rows([("a checkpointer keeps each thread", GREEN), ("interrupt pauses the graph for a person", GOLD), ("on resume the node runs again: nothing before the pause", RED)], 30, 0.4).shift(UP * 0.5)
        self.go(s, 0, LaggedStart(*[FadeIn(x_, shift=RIGHT * 0.2) for x_ in it], lag_ratio=0.7), rt=2.4)
        n = T("Next: streaming, the step limit, and what is hidden", 28, GOLD).to_edge(DOWN, buff=0.6)
        self.go(s, 1, FadeIn(n), rt=0.5)
        self.close(s)
