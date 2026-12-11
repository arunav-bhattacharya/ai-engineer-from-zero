"""3Blue1Brown-style twin of "Limits, persistence, and when not to split" (w09d9-limits), Manim CE with LaTeX.
Each scene waits for its narration lines by their start times in the timeline, and is padded to its exact length.
SQLite checkpointer under a thread ID (pause survives a crash, follow-ups, state history), approve as its own node, in-memory saver only in tests, narrow tickets, when a split pays, Temporal child workflows.
render: TIMELINE=.../w09d9-limits.timeline.json manim -r 2560,1440 --fps 30 w09d9-limits.manim.py LimitsPersistence"""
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


class LimitsPersistence(Scene):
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
        # 1 · A crash at the prompt
        s = "pickup"; self.title(1, "A crash at the prompt")
        ap = node("runner waits at the approval prompt", GOLD, w=5.6).shift(UP * 1.4)
        self.go(s, 0, FadeIn(ap), rt=0.5)
        rs = T("the laptop restarts", 30, RED).shift(UP * 0.2)
        self.mid(s, 0, 0.75, FadeIn(rs), ap.animate.set_opacity(0.25), rt=0.5)
        gn = T("no state on disk: the pause is gone, the user asks again", 28, RED).shift(DOWN * 0.9)
        q = T("Where does a team live while it waits?", 30, VIOLET).shift(DOWN * 1.9)
        self.go(s, 1, FadeIn(gn), rt=0.5)
        self.mid(s, 1, 0.6, FadeIn(q), rt=0.5)
        self.close(s)

        # 2 · A checkpointer
        s = "saver"; self.title(2, "A checkpointer")
        bx, ar = chain(["step", "step", "step"], [BLUE, BLUE, BLUE], w=2.0, buff=0.9)
        VGroup(bx, ar).shift(UP * 1.4)
        cps = VGroup(*[Square(0.35, stroke_color=GOLD, fill_color=GOLD, fill_opacity=0.3).next_to(b_, DOWN, buff=0.3) for b_ in bx])
        self.go(s, 0, FadeIn(bx), Create(ar), rt=0.6)
        self.mid(s, 0, 0.2, LaggedStart(*[FadeIn(c_) for c_ in cps], lag_ratio=0.4), rt=1.0)
        tl = T("a checkpoint after every step, under the thread ID", 26, GOLD).next_to(cps, DOWN, buff=0.3)
        self.mid(s, 0, 0.45, FadeIn(tl), rt=0.5)
        sq = node("SQLite saver: a database in one local file", GREEN, w=6.4).shift(DOWN * 1.6)
        self.mid(s, 0, 0.7, FadeIn(sq), rt=0.5)
        self.close(s)

        # 3 · Three things it gives
        s = "three"; self.title(3, "Three things it gives")
        it = VGroup(*[VGroup(T(f"<b>{i}</b>", 30, GOLD), T(a, 30, GREEN), T(b, 24, DIM)).arrange(RIGHT, buff=0.4) for i, a, b in [
            (1, "an approval pause survives a crash", "same thread ID: it asks again"), (2, "follow-up questions work", "history stays on the thread"), (3, "you can look back", "state history: every saved step")]]).arrange(DOWN, buff=0.5, aligned_edge=LEFT)
        self.go(s, 0, FadeIn(it[0], shift=RIGHT * 0.2), rt=0.5)
        self.go(s, 1, FadeIn(it[1], shift=RIGHT * 0.2), rt=0.5)
        self.mid(s, 1, 0.55, FadeIn(it[2], shift=RIGHT * 0.2), rt=0.5)
        self.close(s)

        # 4 · A filing cabinet
        s = "cabinet"; self.title(4, "A filing cabinet")
        cb = VGroup(*[Rectangle(width=3.0, height=0.7, stroke_color=GOLD, stroke_width=2, fill_color=GOLD, fill_opacity=0.12) for _ in range(3)]).arrange(DOWN, buff=0.08).shift(LEFT * 3.0 + UP * 0.6)
        jl = T("job number", 24, GOLD).next_to(cb[0], RIGHT, buff=0.3)
        sh = node("job sheet", INK, w=2.4).shift(RIGHT * 2.6 + UP * 1.4)
        self.go(s, 0, FadeIn(cb), FadeIn(sh), rt=0.6)
        self.mid(s, 0, 0.3, sh.animate.scale(0.5).move_to(cb[0]), FadeIn(jl), rt=0.8)
        ns = T("night: the office closes; next shift opens the drawer and carries on", 24, INK).shift(DOWN * 1.2)
        self.mid(s, 0, 0.7, FadeIn(ns), rt=0.5)
        mp = T("cabinet = the checkpointer     job number = the thread ID", 28, VIOLET).to_edge(DOWN, buff=0.8)
        self.go(s, 1, FadeIn(mp), rt=0.6)
        self.close(s)

        # 5 · Why approve is its own node
        s = "node"; self.title(5, "Why approve is its own node")
        r = T("on resume: the interrupted node runs again from the top", 28, GOLD).shift(UP * 2.0)
        self.go(s, 0, FadeIn(r), rt=0.5)
        bl = code(["def billing(state):", "    call_model(...)", "    call_model(...)", "    interrupt(...)"], 26).shift(LEFT * 3.0 + DOWN * 0.2)
        g = T("What runs again on resume?", 30, VIOLET).shift(RIGHT * 3.0 + DOWN * 0.2)
        self.go(s, 1, FadeIn(bl), rt=0.5)
        self.mid(s, 1, 0.55, FadeIn(g), rt=0.4)
        rn = T("every model call before the pause", 28, RED).shift(RIGHT * 3.0 + UP * 0.2)
        sp = T("separate node: no extra model call", 28, GREEN).shift(RIGHT * 3.0 + DOWN * 0.8)
        self.go(s, 2, FadeOut(g), FadeIn(rn), bl[1][1].animate.set_color(RED), bl[1][2].animate.set_color(RED), rt=0.6)
        self.mid(s, 2, 0.5, FadeIn(sp), rt=0.5)
        self.close(s)

        # 6 · Tests and production
        s = "prod"; self.title(6, "Tests and production")
        tc = VGroup(node("in-memory saver", DIM, w=3.6), T("tests only: forgets on restart", 26, INK)).arrange(DOWN, buff=0.3).shift(LEFT * 3.2)
        pc = VGroup(node("Postgres saver", GREEN, w=3.6), T("production", 26, INK)).arrange(DOWN, buff=0.3).shift(RIGHT * 3.2)
        self.go(s, 0, FadeIn(tc), rt=0.5)
        self.mid(s, 0, 0.65, FadeIn(pc), rt=0.5)
        self.close(s)

        # 7 · The whole question in a ticket
        s = "ticket"; self.title(7, "The whole question in a ticket")
        co = node("coordinator", BLUE, w=2.8).shift(LEFT * 4.7 + UP * 1.0)
        hp = node("help agent", VIOLET, w=2.6).shift(RIGHT * 4.5 + UP * 1.0)
        tk = code(["ticket: pay my power bill"], 26).move_to(UP * 1.0)
        self.go(s, 0, FadeIn(co), FadeIn(hp), rt=0.5)
        self.mid(s, 0, 0.45, FadeIn(tk), GrowArrow(arr(co, tk)), GrowArrow(arr(tk, hp)), rt=0.6)
        pt = node("payment tool", RED, w=2.8).shift(RIGHT * 4.5 + DOWN * 1.0)
        ga = Arrow(hp.get_bottom(), pt.get_top(), buff=0.1, color=RED, stroke_width=3)
        self.go(s, 1, FadeIn(pt), GrowArrow(ga), rt=0.5)
        ns = T("only an approval function that always says no stood in the way", 26, GOLD).shift(LEFT * 1.6 + DOWN * 2.2)
        self.mid(s, 1, 0.4, FadeIn(ns), rt=0.5)
        self.close(s)

        # 8 · Narrow tickets
        s = "narrow"; self.title(8, "Narrow tickets")
        it = rows([("each worker: only its part of the job, plus every ID it needs", GREEN), ("each agent: only the tools its job needs", GREEN)], 28, 0.4).shift(UP * 0.8)
        self.go(s, 0, FadeIn(it[0]), rt=0.5)
        self.mid(s, 0, 0.6, FadeIn(it[1]), rt=0.5)
        rd = T("read the tickets in the trace, not only the final answer", 28, GOLD).shift(DOWN * 1.1)
        self.go(s, 1, FadeIn(rd), rt=0.5)
        self.close(s)

        # 9 · A team at all?
        s = "split"; self.title(9, "A team at all?")
        q = T("Does this job need a team at all?", 32, VIOLET).shift(UP * 2.0)
        self.go(s, 0, FadeIn(q), rt=0.5)
        one = node("one agent: help + billing tools, lower cost", GREEN, w=6.6).shift(UP * 0.7)
        self.mid(s, 0, 0.55, FadeIn(one), rt=0.5)
        bx, ar = chain(["route", "worker", "answer"], [RED, BLUE, RED], w=2.2, buff=0.8)
        VGroup(bx, ar).shift(DOWN * 0.8)
        ex = T("two extra coordinator calls: for one worker, they buy nothing", 26, RED).next_to(bx, DOWN, buff=0.35)
        self.go(s, 1, FadeIn(bx), Create(ar), rt=0.7)
        self.mid(s, 1, 0.5, FadeIn(ex), rt=0.5)
        self.close(s)

        # 10 · When a split pays
        s = "pays"; self.title(10, "When a split pays")
        it = VGroup(*[VGroup(T(f"<b>{i}</b>", 30, GOLD), T(a, 30, GREEN), T(b, 24, DIM)).arrange(RIGHT, buff=0.4) for i, a, b in [
            (1, "different permissions", "only billing can pay"), (2, "different owning teams", "each team owns its agent"), (3, "fewer tools per agent", "too many tools: the wrong pick")]]).arrange(DOWN, buff=0.5, aligned_edge=LEFT)
        self.go(s, 0, FadeIn(it[0], shift=RIGHT * 0.2), rt=0.5)
        self.mid(s, 0, 0.75, FadeIn(it[1], shift=RIGHT * 0.2), rt=0.5)
        self.go(s, 1, FadeIn(it[2], shift=RIGHT * 0.2), rt=0.5)
        self.close(s)

        # 11 · Child workflows agree
        s = "temporal"; self.title(11, "Child workflows agree")
        pw = node("parent workflow", BLUE, w=3.2).shift(UP * 1.2)
        cw_ = VGroup(node("child", BLUE, w=1.8), node("child", BLUE, w=1.8)).arrange(RIGHT, buff=1.2).shift(DOWN * 0.2)
        self.go(s, 0, FadeIn(pw), FadeIn(cw_), *[GrowArrow(Arrow(pw.get_bottom(), c_.get_top(), buff=0.1, color=DIM, stroke_width=3)) for c_ in cw_], rt=0.7)
        dq = T("Temporal docs: no reason to use them only for code organization", 26, GOLD).shift(DOWN * 1.6)
        self.mid(s, 0, 0.4, FadeIn(dq), rt=0.5)
        self.close(s)

        # 12 · The moral
        s = "moral"; self.title(12, "The moral")
        it = rows([("each job got its own agent", GREEN), ("each key got an owner", GREEN), ("the limits form layers", GOLD), ("every step is saved", BLUE)], 30, 0.3).shift(UP * 0.8)
        self.go(s, 0, LaggedStart(*[FadeIn(x_, shift=RIGHT * 0.2) for x_ in it], lag_ratio=0.6), rt=2.6)
        ac = T("Find one agent that holds a tool it never needs. Take the tool away.", 28, GOLD).shift(DOWN * 1.2)
        self.go(s, 1, FadeIn(ac), rt=0.5)
        n = T("Next: Evaluating and debugging multi-agent systems", 28, GOLD).to_edge(DOWN, buff=0.6)
        self.go(s, 2, FadeIn(n), rt=0.5)
        self.close(s)
