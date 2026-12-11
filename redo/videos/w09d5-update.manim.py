"""3Blue1Brown-style twin of "Approval as a Temporal Update" (w09d5-update), Manim CE with LaTeX.
Each scene waits for its narration lines by their start times in the timeline, and is padded to its exact length.
Wait on a condition with a 24 h timeout (timeout = declined); pending_payment query; decide update with a validator (unknown request ID, wrong approver); signal vs update; kill the worker: zero model calls on replay; no API keys in history.
render: TIMELINE=.../w09d5-update.timeline.json manim -r 2560,1440 --fps 30 w09d5-update.manim.py ApprovalUpdate"""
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


class ApprovalUpdate(Scene):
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
        # 1 · A yes for a waiting run
        s = "pickup"; self.title(1, "A yes for a waiting run")
        rq = node("payment request arrives", GOLD, w=4.2).shift(LEFT * 2.8 + UP * 1.0)
        us = node("user: at lunch", DIM, w=3.0).shift(RIGHT * 3.2 + UP * 1.0)
        self.go(s, 0, FadeIn(rq), rt=0.5)
        self.mid(s, 0, 0.5, FadeIn(us), rt=0.5)
        wt = T("the run waits, maybe for a day", 28, INK).shift(DOWN * 0.2)
        self.mid(s, 0, 0.75, FadeIn(wt), rt=0.4)
        q = T("How does a yes reach a run inside Temporal?", 30, VIOLET).shift(DOWN * 1.5)
        self.go(s, 1, FadeIn(q), rt=0.5)
        self.close(s)

        # 2 · Three steps, three features
        s = "three"; self.title(2, "Three steps, three features")
        st = VGroup(*[node(x, c, w=2.6) for x, c in [("pause", GOLD), ("decide", BLUE), ("resume", GREEN)]]).arrange(RIGHT, buff=1.0).shift(UP * 0.9)
        ft = VGroup(*[T(x, 26, c) for x, c in [("a wait with a timer", GOLD), ("a query, an update", BLUE), ("the run continues", GREEN)]])
        for f_, s_ in zip(ft, st):
            f_.next_to(s_, DOWN, buff=0.4)
        self.go(s, 0, FadeIn(st), rt=0.6)
        self.mid(s, 0, 0.5, LaggedStart(*[FadeIn(f_) for f_ in ft], lag_ratio=0.4), rt=1.2)
        self.close(s)

        # 3 · A wait with a timer
        s = "wait"; self.title(3, "A wait with a timer")
        c = code(["self.pending = payment", "await workflow.wait_condition(", "    lambda: self.decided, timeout=24h)"], 26).shift(UP * 1.0)
        self.go(s, 0, FadeIn(c), rt=0.6)
        nc = T("no compute while it waits, even for a day", 28, GREEN).shift(DOWN * 0.7)
        self.mid(s, 0, 0.6, FadeIn(nc), rt=0.5)
        to = T("timeout = declined: silence means no", 30, RED).shift(DOWN * 1.7)
        self.go(s, 1, FadeIn(to), rt=0.5)
        self.close(s)

        # 4 · A query reads
        s = "query"; self.title(4, "A query reads")
        ap = node("app", BLUE, w=2.0).shift(LEFT * 4.6 + UP * 0.6)
        wf = node("running workflow", GOLD, w=3.6).shift(RIGHT * 3.0 + UP * 0.6)
        a1 = Arrow(ap.get_right(), wf.get_left(), buff=0.1, color=BLUE, stroke_width=3)
        ql_ = T("<tt>pending_payment</tt>: read-only", 26, BLUE).next_to(a1, UP, buff=0.1)
        self.go(s, 0, FadeIn(ap), FadeIn(wf), rt=0.5)
        self.mid(s, 0, 0.3, GrowArrow(a1), FadeIn(ql_), rt=0.6)
        sh = T("shows what waits", 26, INK).shift(DOWN * 0.8)
        self.mid(s, 0, 0.7, FadeIn(sh), rt=0.4)
        self.close(s)

        # 5 · An update answers
        s = "update"; self.title(5, "An update answers")
        sc = node("start script", BLUE, w=3.0).shift(LEFT * 3.4 + UP * 0.8)
        wf = node("running workflow", GOLD, w=3.6).shift(RIGHT * 2.6 + UP * 0.8)
        a1 = Arrow(sc.get_right() + UP * 0.15, wf.get_left() + UP * 0.15, buff=0.1, color=BLUE, stroke_width=3)
        a2 = Arrow(wf.get_left() + DOWN * 0.15, sc.get_right() + DOWN * 0.15, buff=0.1, color=GREEN, stroke_width=3)
        l1 = T("<tt>decide</tt>", 26, BLUE).next_to(a1, UP, buff=0.12)
        l2 = T("reply", 26, GREEN).next_to(a2, DOWN, buff=0.12)
        self.go(s, 0, FadeIn(sc), FadeIn(wf), GrowArrow(a1), FadeIn(l1), rt=0.6)
        ck = T("Temporal checks, records and answers it", 28, INK).shift(DOWN * 1.2)
        self.mid(s, 0, 0.4, FadeIn(ck), rt=0.5)
        self.mid(s, 0, 0.7, GrowArrow(a2), FadeIn(l2), rt=0.5)
        self.close(s)

        # 6 · A signal is not enough
        s = "signal"; self.title(6, "A signal is not enough")
        sg = VGroup(T("signal", 34, DIM), T("fire and forget", 26, INK), T("returns nothing", 26, RED)).arrange(DOWN, buff=0.25).shift(LEFT * 3.2 + UP * 0.4)
        up = VGroup(T("update", 34, GOLD), T("returns a value", 26, GREEN), T("validator rejects before history", 26, GREEN)).arrange(DOWN, buff=0.25).shift(RIGHT * 3.2 + UP * 0.4)
        self.go(s, 0, FadeIn(sg), rt=0.6)
        self.go(s, 1, FadeIn(up[0]), FadeIn(up[1]), rt=0.5)
        self.mid(s, 1, 0.45, FadeIn(up[2]), rt=0.5)
        self.close(s)

        # 7 · A post box, or a counter
        s = "counter"; self.title(7, "A post box, or a counter")
        pb = VGroup(node("post box", DIM, w=2.8), T("the letter goes in: no reply", 24, INK)).arrange(DOWN, buff=0.25).shift(LEFT * 3.3 + UP * 0.8)
        ct = VGroup(node("bank counter", BLUE, w=2.8), T("wrong form: handed back at once", 24, RED), T("good form: a stamped receipt", 24, GREEN)).arrange(DOWN, buff=0.25).shift(RIGHT * 3.3 + UP * 0.6)
        self.go(s, 0, FadeIn(pb), rt=0.6)
        self.go(s, 1, FadeIn(ct), rt=0.6)
        mp = T("letter = signal    clerk = validator    receipt = the update's value", 26, VIOLET).to_edge(DOWN, buff=0.8)
        self.go(s, 2, FadeIn(mp), rt=0.6)
        self.close(s)

        # 8 · What the validator rejects
        s = "validator"; self.title(8, "What the validator rejects")
        rj = rows([("an unknown or old request ID", RED), ("an approver who is not the account holder", RED)], 30, 0.3).shift(UP * 1.4)
        self.go(s, 0, FadeIn(rj[0]), rt=0.5)
        self.mid(s, 0, 0.5, FadeIn(rj[1]), rt=0.5)
        hd = VGroup(T("handler clears the pending payment: a second click is refused", 26, GOLD),
                    T("before it returns, the workflow waits for all handlers to finish", 26, GREEN)).arrange(DOWN, buff=0.3).shift(DOWN * 0.8)
        self.go(s, 1, FadeIn(hd[0]), rt=0.5)
        self.mid(s, 1, 0.5, FadeIn(hd[1]), rt=0.5)
        self.close(s)

        # 9 · Kill the worker
        s = "kill"; self.title(9, "Kill the worker")
        bx, ar = chain(["run waits", "stop worker", "start worker"], [GOLD, RED, GREEN], w=2.8, buff=0.9)
        VGroup(bx, ar).shift(UP * 1.4)
        self.go(s, 0, FadeIn(bx[0]), rt=0.4)
        self.mid(s, 0, 0.4, GrowArrow(ar[0]), FadeIn(bx[1]), rt=0.4)
        self.mid(s, 0, 0.75, GrowArrow(ar[1]), FadeIn(bx[2]), rt=0.4)
        g = T("How many model calls before it asks again?", 30, VIOLET).shift(DOWN * 0.2)
        self.go(s, 1, FadeIn(g), rt=0.5)
        a = VGroup(T("None.", 44, GREEN), T("replay takes the model's replies from history", 28, INK)).arrange(DOWN, buff=0.25).shift(DOWN * 0.6)
        self.go(s, 2, FadeOut(g), FadeIn(a), rt=0.5)
        self.close(s)

        # 10 · What survives
        s = "survive"; self.title(10, "What survives")
        sv = rows([("pending payment: in workflow state, rebuilt by replay", GREEN), ("24 h timer: held by the Temporal server, not your process", GREEN)], 28, 0.35).shift(UP * 0.9)
        self.go(s, 0, FadeIn(sv[0]), rt=0.5)
        self.mid(s, 0, 0.5, FadeIn(sv[1]), rt=0.5)
        tc = T("a tool call in flight runs again: the idempotency key stops a double payment", 26, GOLD).shift(DOWN * 1.0)
        self.go(s, 1, FadeIn(tc), rt=0.6)
        self.close(s)

        # 11 · No keys in history
        s = "keys"; self.title(11, "No keys in history")
        hs = node("history: workflow inputs, activity results", BLUE, w=6.2).shift(UP * 1.2)
        self.go(s, 0, FadeIn(hs), rt=0.5)
        nk = T("never pass API keys through them", 30, RED).shift(UP * 0.0)
        self.mid(s, 0, 0.45, FadeIn(nk), rt=0.5)
        en = T("activities read keys from the environment", 30, GREEN).shift(DOWN * 1.2)
        self.mid(s, 0, 0.75, FadeIn(en), rt=0.5)
        self.close(s)

        # 12 · The moral
        s = "moral"; self.title(12, "The moral")
        a = T("from a loop that lost everything on a deploy", 28, DIM).shift(UP * 2.0)
        it = rows([("the workflow decides, activities act", GREEN), ("one layer retries", GOLD), ("an update with a validator carries the yes", BLUE)], 30, 0.35).shift(UP * 0.2)
        self.go(s, 0, FadeIn(a), rt=0.5)
        self.mid(s, 0, 0.4, LaggedStart(*[FadeIn(x_, shift=RIGHT * 0.2) for x_ in it], lag_ratio=0.5), rt=2.0)
        n = T("Next: Frameworks tour", 30, GOLD).to_edge(DOWN, buff=0.6)
        self.go(s, 1, FadeIn(n), rt=0.5)
        self.close(s)
