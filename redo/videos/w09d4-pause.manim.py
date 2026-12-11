"""3Blue1Brown-style twin of "Pause, decide, resume, and where frameworks put the gate" (w09d4-pause), Manim CE with LaTeX.
Each scene waits for its narration lines by their start times in the timeline, and is padded to its exact length.
Proposal in a SQLite table; Temporal approval recipe (rejection cancels, timeout result, matching request ID); OpenAI Agents SDK needs_approval (state JSON not authenticated); LangGraph interrupt re-runs the node; Claude Agent SDK hooks before can_use_tool.
render: TIMELINE=.../w09d4-pause.timeline.json manim -r 2560,1440 --fps 30 w09d4-pause.manim.py PauseDecideResume"""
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


class PauseDecideResume(Scene):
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
        # 1 · While the person thinks
        s = "pickup"; self.title(1, "While the person thinks")
        p = node("proposal: pay $84.20", GOLD, w=4.4).shift(UP * 1.2)
        self.go(s, 0, FadeIn(p), rt=0.6)
        tl = VGroup(T("10 seconds", 30, GREEN), T("or hours later", 30, RED)).arrange(RIGHT, buff=2.0).shift(DOWN * 0.1)
        self.mid(s, 0, 0.6, FadeIn(tl), rt=0.5)
        q = T("What does the agent do meanwhile?", 32, VIOLET).shift(DOWN * 1.4)
        self.go(s, 1, FadeIn(q), rt=0.5)
        self.close(s)

        # 2 · A process that waits
        s = "wait"; self.title(2, "A process that waits")
        pr = node("process waits (memory held)", BLUE, w=5.0).shift(UP * 1.0)
        self.go(s, 0, FadeIn(pr), rt=0.5)
        rs = T("restart or deploy", 30, RED).shift(DOWN * 0.3)
        gone = T("the proposal is gone, and nobody knows", 30, RED).shift(DOWN * 1.4)
        self.mid(s, 0, 0.45, FadeIn(rs), rt=0.4)
        self.mid(s, 0, 0.7, pr.animate.set_opacity(0.2), FadeIn(gone), rt=0.6)
        self.close(s)

        # 3 · Pause, decide, resume
        s = "three"; self.title(3, "Pause, decide, resume")
        st = VGroup(VGroup(node("pause", GOLD, w=2.4), T("save, stop, tell the user", 24, INK)).arrange(DOWN, buff=0.25),
                    VGroup(node("decide", BLUE, w=2.4), T("button or API; the app records it", 24, INK)).arrange(DOWN, buff=0.25),
                    VGroup(node("resume", GREEN, w=2.4), T("“scheduled”, or the user's no", 24, INK)).arrange(DOWN, buff=0.25)).arrange(RIGHT, buff=0.9).shift(UP * 0.2)
        sa = VGroup(arr(st[0][0], st[1][0]), arr(st[1][0], st[2][0]))
        self.go(s, 0, FadeIn(st[0]), rt=0.6)
        self.go(s, 1, GrowArrow(sa[0]), FadeIn(st[1]), rt=0.6)
        self.mid(s, 1, 0.6, GrowArrow(sa[1]), FadeIn(st[2]), rt=0.6)
        self.close(s)

        # 4 · The hold outlives the clerk
        s = "hold"; self.title(4, "The hold outlives the clerk")
        h = node("hold record in the bank's system", GOLD, w=5.6).shift(LEFT * 2.4 + UP * 1.0)
        c = node("clerk", BLUE, w=2.0).shift(RIGHT * 4.2 + UP * 1.0)
        self.go(s, 0, FadeIn(h), FadeIn(c), rt=0.6)
        hm = T("goes home", 26, DIM).next_to(c, DOWN, buff=0.25)
        self.mid(s, 0, 0.7, c.animate.set_opacity(0.3), FadeIn(hm), rt=0.5)
        mp = rows([("hold record = the proposal in the table", VIOLET), ("clerk = the agent loop", VIOLET)], 28, 0.2).shift(DOWN * 1.0)
        self.go(s, 1, FadeIn(mp), rt=0.6)
        self.close(s)

        # 5 · A table survives a restart
        s = "table"; self.title(5, "A table survives a restart")
        tb = node("SQLite table: proposals", GOLD, w=4.6).shift(LEFT * 2.8 + UP * 1.0)
        lp = node("agent loop", BLUE, w=2.6).shift(RIGHT * 3.4 + UP * 1.0)
        self.go(s, 0, FadeIn(tb), FadeIn(lp), rt=0.6)
        rs = T("restart", 28, RED).shift(UP * 0.0)
        self.mid(s, 0, 0.6, FadeIn(rs), lp.animate.set_opacity(0.25), rt=0.5)
        tp = T("Durable agents with Temporal: it waits with no compute", 28, GREEN).shift(DOWN * 1.3)
        self.go(s, 1, FadeIn(tp), rt=0.6)
        self.close(s)

        # 6 · Silence means no
        s = "silence"; self.title(6, "Silence means no")
        dl = VGroup(T("deadline passes,", 30, INK), T("nobody answers", 30, INK)).arrange(DOWN, buff=0.15).shift(UP * 1.4)
        self.go(s, 0, FadeIn(dl), rt=0.5)
        g = T("Does the payment run?", 32, VIOLET).shift(UP * 0.0)
        self.mid(s, 0, 0.7, FadeIn(g), rt=0.4)
        no = T("No. Silence means no.", 40, RED).shift(UP * 0.0)
        self.go(s, 1, FadeOut(g), FadeIn(no), rt=0.5)
        tr = T("Temporal: rejection cancels; timeout ends; only a matching request ID counts", 26, DIM).shift(DOWN * 1.4)
        self.mid(s, 1, 0.4, FadeIn(tr), rt=0.5)
        self.close(s)

        # 7 · OpenAI Agents SDK
        s = "openai"; self.title(7, "OpenAI Agents SDK")
        h = T("three frameworks, three approval hooks, three traps", 28, DIM).shift(UP * 2.2)
        self.go(s, 0, FadeIn(h), rt=0.5)
        bx, ar = chain(["needs approval", "run pauses", "approve / reject", "run again"], [GOLD, BLUE, BLUE, GREEN], w=2.8, buff=0.45, size=24, h=0.8)
        VGroup(bx, ar).shift(UP * 0.8)
        self.go(s, 1, LaggedStart(*[FadeIn(b_) for b_ in bx], lag_ratio=0.4), Create(ar), rt=1.4)
        tp = VGroup(T("pause state as JSON: not authenticated", 28, RED), T("an edit can change the payment: keep the state on your server", 26, GOLD)).arrange(DOWN, buff=0.25).shift(DOWN * 1.2)
        self.go(s, 2, FadeIn(tp[0]), rt=0.5)
        self.mid(s, 2, 0.6, FadeIn(tp[1]), rt=0.5)
        self.close(s)

        # 8 · LangGraph
        s = "langgraph"; self.title(8, "LangGraph")
        fn = code(["def ask(state):", "    send_email(...)    # runs twice", "    ans = interrupt(...)", "    ..."], 28).shift(UP * 0.6)
        self.go(s, 0, FadeIn(fn), rt=0.6)
        rr = T("on resume, the whole node runs again from the top", 28, GOLD).shift(DOWN * 1.1)
        self.mid(s, 0, 0.6, FadeIn(rr), rt=0.5)
        self.go(s, 1, fn[1][1].animate.set_color(RED), rt=0.4)
        sf = T("anything above the interrupt must be safe to repeat", 28, GREEN).shift(DOWN * 1.9)
        self.mid(s, 1, 0.6, FadeIn(sf), rt=0.5)
        self.close(s)

        # 9 · Claude Agent SDK
        s = "claude"; self.title(9, "Claude Agent SDK")
        bx, ar = chain(["hooks", "permission rules", "<tt>can_use_tool</tt>"], [GREEN, BLUE, GOLD], w=3.2, buff=0.8)
        VGroup(bx, ar).shift(UP * 0.9)
        self.go(s, 0, LaggedStart(*[FadeIn(b_) for b_ in bx], lag_ratio=0.4), Create(ar), rt=1.2)
        sk = T("tools that already have approval never reach the callback", 26, RED).next_to(bx, DOWN, buff=0.4)
        self.mid(s, 0, 0.65, FadeIn(sk), rt=0.5)
        ph = T("a check that must always run: a <tt>PreToolUse</tt> hook", 30, GREEN).shift(DOWN * 1.4)
        self.go(s, 1, FadeIn(ph), bx[0][0].animate.set_fill(GREEN, 0.35), rt=0.6)
        self.close(s)

        # 10 · A gate that skips is no gate
        s = "guard"; self.title(10, "A gate that skips is no gate")
        m = T("A gate that something can skip, or replay by surprise, is not a gate.", 30, GOLD).shift(UP * 0.8)
        self.go(s, 0, FadeIn(m), rt=0.7)
        t = T("Find where the check runs. Test the path that says no.", 30, GREEN).shift(DOWN * 0.6)
        self.go(s, 1, FadeIn(t), rt=0.5)
        self.close(s)

        # 11 · The moral
        s = "moral"; self.title(11, "The moral")
        it = rows([("pause, decide, resume", GREEN), ("the proposal in a table, not in a waiting process", GREEN), ("silence means no", RED), ("the gate sits where nothing skips it", GOLD)], 30, 0.35).shift(UP * 0.5)
        self.go(s, 0, LaggedStart(*[FadeIn(x_, shift=RIGHT * 0.2) for x_ in it], lag_ratio=0.6), rt=2.6)
        n = T("Next: the server asks the user, and keeps the proof", 28, GOLD).to_edge(DOWN, buff=0.6)
        self.go(s, 1, FadeIn(n), rt=0.5)
        self.close(s)
