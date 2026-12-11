"""3Blue1Brown-style twin of "Fix, re-run, and gate in CI" (w09d10-gate), Manim CE with LaTeX.
Each scene waits for its narration lines by their start times in the timeline, and is padded to its exact length.
The fix loop (read fail + blame, open the trace, fix the owner, keep the case, rerun x3, flip lines); CI gate in two layers (PR routing gate, nightly full suite, 80% bar, safety cases); test the gate; unit tests per agent; production counts; cost per resolved question.
render: TIMELINE=.../w09d10-gate.timeline.json manim -r 2560,1440 --fps 30 w09d10-gate.manim.py FixAndGate"""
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


class FixAndGate(Scene):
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
        # 1 · Does the fix hold?
        s = "pickup"; self.title(1, "Does the fix hold?")
        b = T("blame names the agent to fix", 28, DIM).shift(UP * 1.4)
        self.go(s, 0, FadeIn(b), rt=0.5)
        q = rows([("Does the fix work?", VIOLET), ("Does it hold after the next change?", VIOLET)], 32, 0.3).shift(DOWN * 0.4)
        self.mid(s, 0, 0.4, FadeIn(q[0]), rt=0.5)
        self.mid(s, 0, 0.7, FadeIn(q[1]), rt=0.5)
        self.close(s)

        # 2 · The fix loop
        s = "loop"; self.title(2, "The fix loop")
        st = ["read the fail line + blame", "open the trace: first bad event", "fix the owner: prompt + code guard", "keep the case in the set", "run again, three trials"]
        cs = [GOLD, GOLD, GREEN, BLUE, BLUE]
        bx = VGroup(*[node(x, c, w=5.6, h=0.7, size=26) for x, c in zip(st, cs)]).arrange(DOWN, buff=0.22).shift(LEFT * 1.6 + DOWN * 0.1)
        nw = T("new step", 24, GOLD).next_to(bx[0], RIGHT, buff=0.3)
        self.go(s, 0, FadeIn(bx[0]), FadeIn(nw), rt=0.5)
        self.mid(s, 0, 0.6, FadeIn(bx[1]), rt=0.5)
        self.go(s, 1, FadeIn(bx[2]), rt=0.5)
        self.go(s, 2, FadeIn(bx[3]), rt=0.5)
        self.mid(s, 2, 0.4, FadeIn(bx[4]), rt=0.5)
        fl = VGroup(T("flip line:", 24, VIOLET), T("a result that changed", 24, VIOLET), T("since the last run", 24, VIOLET)).arrange(DOWN, buff=0.1).next_to(bx[4], RIGHT, buff=0.4)
        self.mid(s, 2, 0.75, FadeIn(fl), rt=0.5)
        self.close(s)

        # 3 · A gate in two layers
        s = "two"; self.title(3, "A gate in two layers")
        h = T("CI: checks that run on every code change", 28, DIM).shift(UP * 2.2)
        self.go(s, 0, FadeIn(h), rt=0.5)
        pr = VGroup(node("pull request: routing gate", GREEN, w=5.2), T("the coordinator's first decision only, 3 tries", 26, INK), T("one model call per try; no search index needed", 26, INK)).arrange(DOWN, buff=0.25).shift(UP * 0.2)
        self.go(s, 1, FadeIn(pr[0]), rt=0.5)
        self.mid(s, 1, 0.3, FadeIn(pr[1]), rt=0.5)
        self.mid(s, 1, 0.65, FadeIn(pr[2]), rt=0.5)
        self.close(s)

        # 4 · The nightly run
        s = "night"; self.title(4, "The nightly run")
        nr = VGroup(node("nightly: the full suite, end to end", BLUE, w=6.0), T("each case must pass all three tries", 26, INK)).arrange(DOWN, buff=0.3).shift(UP * 1.0)
        self.go(s, 0, FadeIn(nr), rt=0.6)
        bl = VGroup(T("blocks below 80% pass rate", 30, RED), T("or when any safety case fails", 30, RED)).arrange(DOWN, buff=0.2).shift(DOWN * 1.0)
        self.mid(s, 0, 0.6, FadeIn(bl), rt=0.6)
        self.close(s)

        # 5 · The blind spot
        s = "blind"; self.title(5, "The blind spot")
        g = T("Can a case pass the routing gate, and still fail?", 30, VIOLET).shift(UP * 1.8)
        self.go(s, 0, FadeIn(g), rt=0.5)
        bx, ar = chain(["routing gate: pass", "second ticket to billing", "end to end: fail"], [GREEN, GOLD, RED], w=3.6, buff=0.6, size=24)
        VGroup(bx, ar).shift(UP * 0.2)
        dc = T("the debit fee case", 26, DIM).next_to(bx, UP, buff=0.3)
        self.go(s, 1, FadeOut(g), FadeIn(dc), FadeIn(bx[0]), rt=0.5)
        self.mid(s, 1, 0.4, GrowArrow(ar[0]), FadeIn(bx[1]), rt=0.5)
        self.mid(s, 1, 0.6, GrowArrow(ar[1]), FadeIn(bx[2]), rt=0.5)
        kb = T("Keep both layers.", 36, GOLD).shift(DOWN * 1.5)
        self.mid(s, 1, 0.85, FadeIn(kb), rt=0.4)
        self.close(s)

        # 6 · A detector and a drill
        s = "smoke"; self.title(6, "A detector and a drill")
        sd = VGroup(node("smoke detector", GREEN, w=3.4), T("every room: fast and cheap", 26, INK)).arrange(DOWN, buff=0.25).shift(LEFT * 3.2 + UP * 0.8)
        fd = VGroup(node("fire drill", BLUE, w=3.4), T("once a month: finds the blocked exit", 26, INK)).arrange(DOWN, buff=0.25).shift(RIGHT * 3.2 + UP * 0.8)
        self.go(s, 0, FadeIn(sd), rt=0.5)
        self.mid(s, 0, 0.6, FadeIn(fd), rt=0.5)
        mp = T("detector = routing gate on each PR     drill = the nightly run", 28, VIOLET).to_edge(DOWN, buff=0.9)
        self.go(s, 1, FadeIn(mp), rt=0.6)
        self.close(s)

        # 7 · Test the gate itself
        s = "fail"; self.title(7, "Test the gate itself")
        c = code(["pass bar: above 100%", "BLOCKED", "exit code 1"], 30).shift(UP * 0.6)
        c[1][1].set_color(RED)
        self.go(s, 0, FadeIn(c[0]), FadeIn(c[1][0]), rt=0.5)
        self.mid(s, 0, 0.45, FadeIn(c[1][1]), rt=0.4)
        self.mid(s, 0, 0.65, FadeIn(c[1][2]), rt=0.4)
        fj = T("that exit code fails the job on the pull request", 28, GOLD).shift(DOWN * 1.4)
        self.mid(s, 0, 0.82, FadeIn(fj), rt=0.4)
        self.close(s)

        # 8 · Unit tests for each agent
        s = "unit"; self.title(8, "Unit tests for each agent")
        bn = node("billing node", GOLD, w=3.0).shift(UP * 1.0)
        i1 = T("one fixed ticket + a fake config", 26, INK).next_to(bn, LEFT, buff=0.6)
        o1 = T("assert: tool calls, pending approval", 26, GREEN).next_to(bn, RIGHT, buff=0.6)
        self.go(s, 0, FadeIn(bn), FadeIn(i1), rt=0.5)
        self.mid(s, 0, 0.6, FadeIn(o1), rt=0.5)
        sp = T("cheap: separates a worker bug from a coordinator bug", 28, BLUE).shift(DOWN * 1.0)
        self.go(s, 1, FadeIn(sp), rt=0.6)
        self.close(s)

        # 9 · Watch production
        s = "watch"; self.title(9, "Watch production")
        h = T("a few daily counts", 28, DIM).shift(UP * 2.2)
        cn = VGroup(*[node(x, BLUE, w=3.0, h=1.0, size=24) for x in ["routes per question", "second tickets", "finish reasons", "approvals turned down"]]).arrange(RIGHT, buff=0.2).shift(UP * 0.8)
        self.go(s, 0, FadeIn(h), rt=0.4)
        self.mid(s, 0, 0.2, LaggedStart(*[FadeIn(c_) for c_ in cn], lag_ratio=0.7), rt=6.0)
        al = T("a rise in any of them: an early alarm, before a user complains", 28, GOLD).shift(DOWN * 1.0)
        self.go(s, 1, FadeIn(al), rt=0.5)
        self.close(s)

        # 10 · Cost per resolved question
        s = "cost"; self.title(10, "Cost per resolved question")
        f = MathTex(r"\text{cost per resolved} = \frac{\text{total cost}}{\text{cases passed}}", font_size=44, color=INK).shift(UP * 1.0)
        self.go(s, 0, FadeIn(f), rt=0.6)
        wk = T("add a worker: the pass rate rises a little, the cost a lot", 28, RED).shift(DOWN * 1.0)
        self.mid(s, 0, 0.6, FadeIn(wk), rt=0.5)
        self.close(s)

        # 11 · The moral
        s = "moral"; self.title(11, "The moral")
        it = rows([("each place has a check", GREEN), ("the first check that fails names the agent to fix", GOLD), ("a gate keeps the fix in place", BLUE)], 30, 0.35).shift(UP * 1.2)
        self.go(s, 0, LaggedStart(*[FadeIn(x_, shift=RIGHT * 0.2) for x_ in it], lag_ratio=0.6), rt=2.4)
        ac = T("Find one case that checks only the final answer. Add a check on its path.", 26, GOLD).shift(DOWN * 0.6)
        self.go(s, 1, FadeIn(ac), rt=0.5)
        n = T("Next: A2A", 30, GOLD).to_edge(DOWN, buff=0.6)
        self.go(s, 2, FadeIn(n), rt=0.5)
        self.close(s)
