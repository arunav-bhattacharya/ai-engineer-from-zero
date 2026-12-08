"""3Blue1Brown-style twin of "The workflow decides, activities act" (w09d5-split), Manim CE with LaTeX.
Each scene waits for its narration lines by their start times in the timeline, and is padded to its exact length.
render: TIMELINE=.../w09d5-split.timeline.json manim -r 2560,1440 --fps 30 w09d5-split.manim.py DurableSplit"""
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
           ("“", "``"), ("”", "''"), ("’", "'"), ("→", r"$\rightarrow$"), ("←", r"$\leftarrow$"), ("⇒", r"$\Rightarrow$"),
           ("×", r"$\times$"), ("·", r"$\cdot$"), ("    ", r"\quad ")]


def tex(s):
    s = "".join(TEX_ESC.get(c, c) for c in s)
    for a, b in TEX_SUB:
        s = s.replace(a, b)
    return s


def T(s, size=36, color=INK):
    return Tex(tex(s), font_size=size, color=color)


def code(lines, size=28, color=INK):
    """A block of code lines, left-aligned, in typewriter type; every space is kept (a control space)."""
    rows = []
    for l in lines:
        e = "".join(TEX_ESC.get(c, c) for c in l).replace("'", "\\textquotesingle{}").replace(" ", "\\ ")   # straight quotes, as typed
        rows.append(Tex("\\texttt{" + (e or "\\ ") + "}", font_size=size, color=color))
    return VGroup(*rows).arrange(DOWN, aligned_edge=LEFT, buff=0.16)


def node(label, color, w=2.3, h=0.9, size=30):
    box = RoundedRectangle(corner_radius=0.18, width=w, height=h, stroke_color=color, stroke_width=3, fill_color=color, fill_opacity=0.12)
    return VGroup(box, T(label, size)).arrange(ORIGIN)


def link(a, b, color=INK, both=False, buff=0.1):
    """An arrow between the nearest sides of two nodes."""
    A = a.get_right() if a.get_x() < b.get_x() - 0.5 else a.get_left() if a.get_x() > b.get_x() + 0.5 else (a.get_bottom() if a.get_y() > b.get_y() else a.get_top())
    B = b.get_left() if a.get_x() < b.get_x() - 0.5 else b.get_right() if a.get_x() > b.get_x() + 0.5 else (b.get_top() if a.get_y() > b.get_y() else b.get_bottom())
    k = DoubleArrow if both else Arrow
    return k(A, B, buff=buff, stroke_width=4, color=color, max_tip_length_to_length_ratio=0.12)


def table(rows, size=32):
    """Rows of (left, right) pairs joined by an arrow, the arrows in one column."""
    t = VGroup(*[VGroup(T(a, size, GOLD), T("→", size, DIM), T(b, size)) for a, b in rows])
    w = max(r[0].width for r in t)
    for r in t:
        r[1].next_to(r[0], RIGHT, buff=0.35 + w - r[0].width); r[2].next_to(r[1], RIGHT, buff=0.35)
    return t.arrange(DOWN, aligned_edge=LEFT, buff=0.28)


class DurableSplit(Scene):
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

    def close(self, sid):
        self.until(SC[sid]["end"] - 0.55)
        if self.mobjects:
            self.play(*[FadeOut(m) for m in self.mobjects], run_time=0.45)
        self.until(SC[sid]["end"])

    def title(self, n, text):
        self.add(T(f"<b>{n}</b>    {text}", 28, DIM).to_corner(UL, buff=0.45))

    def row3(self):
        """model <- agent -> tools, the same row in every scene that needs it."""
        model, agent, tools = node("model", BLUE, w=2.0), node("agent loop", BLUE, w=2.6), node("billpay tools", GREEN, w=3.0)
        VGroup(model, agent, tools).arrange(RIGHT, buff=1.2).shift(UP * 0.6)
        return model, agent, tools, link(agent, model, both=True), link(agent, tools, both=True)

    def construct(self):
        # 1 · The question
        s = "ask"; self.title(1, "The question")
        model, agent, tools, am, at = self.row3()
        nxt = T("next: billpay_find_bills", 30, BLUE).next_to(VGroup(model, agent), UP, buff=0.6)
        self.go(s, 0, FadeIn(model), FadeIn(agent), FadeIn(tools), GrowArrow(am), GrowArrow(at), FadeIn(nxt))
        crash = T("crashed", 34, RED).next_to(agent, DOWN, buff=0.5)
        self.go(s, 1, agent.animate.set_opacity(0.3), FadeIn(crash))
        q = T("When the run starts again, is the model asked again?", 40).to_edge(DOWN, buff=0.8)
        self.go(s, 2, Write(q), rt=1.0)
        keep = T("We answer it at the end.", 30, DIM).next_to(q, UP, buff=0.3)
        self.go(s, 3, FadeIn(keep))
        self.close(s)

        # 2 · The bill-pay loop
        s = "loop"; self.title(2, "The bill-pay loop")
        model, agent, tools, am, at = self.row3()
        proc = SurroundingRectangle(VGroup(model, agent, tools), buff=0.35, color=DIM, corner_radius=0.2)
        plab = T("one Python process", 28, DIM).next_to(proc, UP, buff=0.2)
        self.go(s, 0, FadeIn(model), FadeIn(agent), FadeIn(tools), GrowArrow(am), GrowArrow(at), Create(proc), FadeIn(plab))
        mem = VGroup(*[T(t, 32, GOLD) for t in ["messages", "step count", "pending payment"]]).arrange(RIGHT, buff=0.8).next_to(proc, DOWN, buff=0.7)
        inmem = T("all in memory", 28, DIM).next_to(mem, DOWN, buff=0.3)
        self.go(s, 1, LaggedStart(*[FadeIn(m) for m in mem], lag_ratio=0.3), FadeIn(inmem), rt=1.2)
        dep = T("a deploy restarts the process", 34, RED).to_edge(DOWN, buff=0.6)
        self.go(s, 2, Write(dep))
        self.go(s, 3, *[m.animate.set_color(RED).set_opacity(0.35) for m in mem], Transform(inmem, T("gone: it starts over", 28, RED).move_to(inmem)))
        two = T("again: another path, and a second write", 32, RED).move_to(dep)
        self.go(s, 4, FadeOut(dep), FadeIn(two))
        self.close(s)

        # 3 · The obvious fix
        s = "save"; self.title(3, "The obvious fix")
        c = code(["after each step:  save(messages)", "on restart:       messages = load()"], 30, GOLD).shift(UP * 1.6)
        self.go(s, 0, Write(c[0]), rt=1.0)
        self.go(s, 1, Write(c[1]), rt=1.0)
        steps = VGroup(node("payment tool runs", GREEN, w=3.8, size=28), node("crash", RED, w=1.8, size=28), node("save", GOLD, w=1.6, size=28)).arrange(RIGHT, buff=0.8).shift(DOWN * 0.2)
        a1, a2 = link(steps[0], steps[1]), link(steps[1], steps[2], color=DIM)
        self.go(s, 2, FadeIn(steps[0]), GrowArrow(a1), FadeIn(steps[1]), GrowArrow(a2), FadeIn(steps[2].set_opacity(0.35)))
        says = T("the file says: no payment yet, so the loop pays again", 30, RED).next_to(steps, DOWN, buff=0.6)
        self.go(s, 3, FadeIn(says))
        well = T("Well. Two payments for one bill is not the fix that we wanted.", 30, DIM).to_edge(DOWN, buff=0.6)
        self.go(s, 4, FadeIn(well))
        self.close(s)

        # 4 · A flight recorder
        s = "recorder"; self.title(4, "A flight recorder")
        fr = T("A flight recorder with a resume button", 36, GOLD).to_edge(UP, buff=1.1)
        self.go(s, 0, Write(fr))
        rows = [("on the tape", "every call, as it happens"), ("the recorder", "lives outside the plane"), ("after a crash", "play back, then carry on")]
        st = VGroup(*[VGroup(T(a, 32, GOLD), T(b, 30)).arrange(RIGHT, buff=0.5) for a, b in rows]).arrange(DOWN, aligned_edge=LEFT, buff=0.35).shift(UP * 0.3)
        self.go(s, 1, FadeIn(st[0], shift=RIGHT * 0.2), FadeIn(st[1], shift=RIGHT * 0.2))
        self.go(s, 2, FadeIn(st[2], shift=RIGHT * 0.2))
        m = table([("the recorder", "the Temporal server"), ("the tape", "the history"), ("one entry", "one call result"), ("playback", "replay")], 32)
        self.go(s, 3, FadeOut(st), FadeIn(m.move_to(UP * 0.1)))
        brk = T("It breaks here: Temporal runs your code again, against the tape.", 30, RED).to_edge(DOWN, buff=0.6)
        self.go(s, 4, Write(brk), rt=1.2)
        self.close(s)

        # 5 · Make a guess
        s = "show"; self.title(5, "Make a guess")
        h = code(["1  call_llm  ->  find_bills", "2  run_tool  ->  2 bills"], 32, VIOLET).shift(UP * 1.5)
        hl = T("history", 28, DIM).next_to(h, UP, buff=0.3)
        self.go(s, 0, FadeIn(hl), Write(h[0]), rt=1.0)
        self.go(s, 1, Write(h[1]), rt=0.8)
        g = T("Replay. Pause and guess: how many real model calls?", 32, DIM).to_edge(DOWN, buff=0.8)
        self.go(s, 2, FadeIn(g))
        zero = T("0 model calls: the reply comes from history", 34, GREEN).shift(DOWN * 0.2)
        self.go(s, 3, FadeOut(g), Write(zero))
        same = T("the same two bills: back where it was", 30, GREEN).next_to(zero, DOWN, buff=0.4)
        self.go(s, 4, FadeIn(same))
        brk = code(["if datetime.now() ...   # a new branch on replay"], 28, RED).to_edge(DOWN, buff=1.3)
        stop = T("the steps no longer match the history: the run stops", 30, RED).next_to(brk, DOWN, buff=0.3)
        self.go(s, 5, Write(brk), FadeIn(stop), rt=1.0)
        self.close(s)

        # 6 · Name it
        s = "name"; self.title(6, "Name it")
        wf, srv, act = node("workflow", BLUE, w=2.6), node("Temporal server", VIOLET, w=3.4), node("activity", GREEN, w=2.4)
        VGroup(wf, srv, act).arrange(RIGHT, buff=1.1).shift(UP * 0.8)
        ws, sa = link(wf, srv, both=True), link(srv, act, both=True)
        self.go(s, 0, FadeIn(wf), FadeIn(srv), FadeIn(act), GrowArrow(ws), GrowArrow(sa))
        d1 = T("decides, the same way every time", 28, BLUE).next_to(wf, DOWN, buff=0.4)
        self.go(s, 1, FadeIn(d1), Indicate(wf))
        d2 = T("the model call, each tool call", 28, GREEN).next_to(act, DOWN, buff=0.4)
        self.go(s, 2, FadeIn(d2), Indicate(act))
        d3 = T("records each result", 28, VIOLET).next_to(srv, UP, buff=0.4)
        big = T("<b>durable execution</b>", 46, GOLD).to_edge(DOWN, buff=1.0)
        self.go(s, 3, FadeIn(d3), Write(big), rt=1.0)
        self.close(s)

        # 7 · The rules
        s = "guard"; self.title(7, "The rules")
        head = T("This power has rules.", 36, GOLD).to_edge(UP, buff=1.1)
        self.go(s, 0, Write(head))
        r1 = VGroup(T("no clock, no random, no network", 32, RED), code(["workflow.now(), workflow.uuid4()"], 28, GREEN)).arrange(DOWN, buff=0.2)
        r2 = VGroup(T("the history grows", 32, GOLD), T("continue-as-new starts a fresh run", 28)).arrange(DOWN, buff=0.2)
        r3 = VGroup(T("no API keys in the history", 32, RED), T("activities read keys from the environment", 28)).arrange(DOWN, buff=0.2)
        VGroup(r1, r2, r3).arrange(DOWN, buff=0.55).shift(DOWN * 0.3)
        self.go(s, 1, FadeIn(r1, shift=UP * 0.2))
        self.go(s, 2, FadeIn(r2, shift=UP * 0.2))
        self.go(s, 3, FadeIn(r3, shift=UP * 0.2))
        self.close(s)

        # 8 · The moral
        s = "moral"; self.title(8, "The moral")
        q = T("Is the model asked again?", 40).to_edge(UP, buff=1.1)
        a = T("No. Temporal hands back the recorded reply.", 32, GREEN).next_to(q, DOWN, buff=0.4)
        self.go(s, 0, FadeIn(q), FadeIn(a))
        r = VGroup(*[T(t, 36, GOLD) for t in ["The workflow decides.", "Activities act.", "The history remembers."]]).arrange(DOWN, buff=0.28).next_to(a, DOWN, buff=0.7)
        self.go(s, 1, LaggedStart(*[FadeIn(x) for x in r], lag_ratio=0.4), rt=1.4)
        nx = T("Next: who retries a failed model call", 28, DIM).to_edge(DOWN, buff=0.5)
        self.go(s, 2, FadeIn(nx))
        self.close(s)
