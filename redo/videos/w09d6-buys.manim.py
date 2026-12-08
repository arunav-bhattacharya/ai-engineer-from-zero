"""3Blue1Brown-style twin of "What a framework buys you, and LangGraph again" (w09d6-buys), Manim CE with LaTeX.
Each scene waits for its narration lines by their start times in the timeline, and is padded to its exact length.
render: TIMELINE=.../w09d6-buys.timeline.json manim -r 2560,1440 --fps 30 w09d6-buys.manim.py FrameworkBuys"""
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


class FrameworkBuys(Scene):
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

    def row3(self, mid="agent loop"):
        """model <- loop -> tools, the same row in every scene that needs it."""
        model, agent, tools = node("model", BLUE, w=2.0), node(mid, BLUE, w=3.2), node("billpay tools", GREEN, w=3.0)
        VGroup(model, agent, tools).arrange(RIGHT, buff=1.0).shift(UP * 0.6)
        return model, agent, tools, link(agent, model, both=True), link(agent, tools, both=True)

    def graph3(self):
        """propose -> approve -> pay, with the checkpointer under approve."""
        pro, apr, pay = node("propose", BLUE, w=2.3), node("approve", BLUE, w=2.3), node("pay", GREEN, w=1.6)
        VGroup(pro, apr, pay).arrange(RIGHT, buff=1.1).shift(UP * 0.9)
        ck = node("checkpointer", VIOLET, w=3.0).next_to(apr, DOWN, buff=1.1)
        return pro, apr, pay, ck, link(pro, apr), link(apr, pay), link(apr, ck, both=True)

    def construct(self):
        # 1 · The question
        s = "ask"; self.title(1, "The question")
        model, agent, tools, am, at = self.row3("your agent loop")
        self.go(s, 0, FadeIn(model), FadeIn(agent), FadeIn(tools), GrowArrow(am), GrowArrow(at))
        q0 = T("``Why not one import that does all of it?''", 34, GOLD).next_to(VGroup(model, agent, tools), UP, buff=0.7)
        self.add(q0.set_opacity(0)); self.play(q0.animate.set_opacity(1), run_time=0.6)
        fair = T("a fair question", 30, DIM).next_to(agent, DOWN, buff=0.6)
        self.go(s, 1, FadeIn(fair))
        q = T("What do you give up when you import one?", 40).to_edge(DOWN, buff=0.8)
        self.go(s, 2, Write(q), rt=1.0)
        keep = T("We answer it at the end.", 30, DIM).next_to(q, UP, buff=0.3)
        self.go(s, 3, FadeIn(keep))
        self.close(s)

        # 2 · What you own
        s = "own"; self.title(2, "What you own")
        head = T("Start with what you already own.", 36, GOLD).to_edge(UP, buff=1.1)
        self.go(s, 0, Write(head))
        t = table([("your own loop", "about 50 lines"), ("the approval gate", "about 100 lines"), ("the durable run", "about 100 lines")], 34).shift(UP * 0.1)
        self.go(s, 1, FadeIn(t[0], shift=RIGHT * 0.2))
        self.go(s, 2, FadeIn(t[1], shift=RIGHT * 0.2), FadeIn(t[2], shift=RIGHT * 0.2), rt=1.0)
        you = T("You wrote every request it sends.", 34, GREEN).to_edge(DOWN, buff=0.9)
        self.go(s, 3, Write(you), rt=1.0)
        self.close(s)

        # 3 · One import
        s = "wish"; self.title(3, "One import")
        wish = code(["from framework import everything"], 32, GOLD).to_edge(UP, buff=1.1)
        self.go(s, 0, Write(wish), rt=1.0)
        tri, ref = node("triage agent", BLUE, w=3.0), node("refunds agent", GREEN, w=3.2)
        VGroup(tri, ref).arrange(RIGHT, buff=2.0).shift(UP * 0.4)
        ho = link(tri, ref)
        self.go(s, 1, FadeIn(tri), FadeIn(ref), GrowArrow(ho))
        ask = T("``When is my power bill due?'' goes to refunds", 30, RED).next_to(VGroup(tri, ref), DOWN, buff=0.6)
        self.go(s, 2, FadeIn(ask), Indicate(ref, color=RED))
        log = code(["tools: [billpay_find_bills, ...,", "        transfer_to_refunds_agent]"], 28, VIOLET).next_to(ask, DOWN, buff=0.5)
        self.go(s, 3, FadeIn(log), rt=1.0)
        well = T("Well. The model read it on every call. You never did.", 30, DIM).to_edge(DOWN, buff=0.5)
        self.go(s, 4, FadeIn(well))
        self.close(s)

        # 4 · A furnished flat
        s = "flat"; self.title(4, "A furnished flat")
        ff = T("A furnished flat", 38, GOLD).to_edge(UP, buff=1.1)
        self.go(s, 0, Write(ff))
        st = VGroup(*[T(x, 32) for x in ["you move in fast", "someone chose the bed and the lamps", "and where the wires run"]]).arrange(DOWN, aligned_edge=LEFT, buff=0.3).shift(UP * 0.4)
        self.go(s, 1, LaggedStart(*[FadeIn(x, shift=RIGHT * 0.2) for x in st], lag_ratio=0.4), rt=1.4)
        m = table([("the furniture", "the loop, state, approvals, tracing"), ("the wires", "the prompts and retries it adds"), ("the landlord\'s choices", "its defaults")], 30)
        self.go(s, 2, FadeOut(st), FadeIn(m.move_to(UP * 0.3)))
        lamp = T("a lamp flickers: where does its wire go?", 30, GOLD).next_to(m, DOWN, buff=0.5)
        self.go(s, 3, FadeIn(lamp))
        brk = T("It breaks here: hidden prompts change on every call.", 30, RED).to_edge(DOWN, buff=0.6)
        self.go(s, 4, Write(brk), rt=1.2)
        self.close(s)

        # 5 · Make a guess
        s = "show"; self.title(5, "Make a guess")
        pro, apr, pay, ck, pa, ap, ac = self.graph3()
        self.go(s, 0, FadeIn(pro), FadeIn(apr), FadeIn(pay), GrowArrow(pa), GrowArrow(ap))
        r1 = code(["approve node starts (run 1)"], 28, GOLD).to_edge(DOWN, buff=1.5)
        self.go(s, 1, FadeIn(ck), GrowArrow(ac), apr[0].animate.set_color(GOLD), FadeIn(r1))
        g = T("Resume with yes. Pause and guess: how many prints?", 32, DIM).to_edge(DOWN, buff=0.6)
        self.go(s, 2, FadeIn(g))
        r2 = code(["approve node starts (run 2)"], 28, RED).next_to(r1, DOWN, buff=0.2)
        self.go(s, 3, FadeOut(g), FadeIn(r2), Indicate(apr, color=RED))
        two = T("one click, two pending lines", 30, RED).to_edge(DOWN, buff=0.4)
        self.go(s, 4, FadeIn(two))
        self.close(s)

        # 6 · Name it
        s = "name"; self.title(6, "Name it")
        pro, apr, pay, ck, pa, ap, ac = self.graph3()
        self.go(s, 0, FadeIn(pro), FadeIn(apr), FadeIn(pay), FadeIn(ck), GrowArrow(pa), GrowArrow(ap), GrowArrow(ac))
        d1 = T("saves the state after each step", 28, VIOLET).next_to(ck, DOWN, buff=0.35)
        self.go(s, 1, FadeIn(d1), Indicate(ck))
        d2 = code(["thread_id = \"bill-review-1\""], 28, GOLD).to_edge(DOWN, buff=1.1)
        self.go(s, 2, FadeIn(d2))
        d3 = code(["interrupt(...)  ->  Command(resume=\"yes\")"], 28, BLUE).next_to(VGroup(pro, apr, pay), UP, buff=0.5)
        self.go(s, 3, FadeIn(d3), Indicate(apr))
        self.close(s)

        # 7 · The rules
        s = "guard"; self.title(7, "The rules")
        head = T("This power has rules.", 36, GOLD).to_edge(UP, buff=1.1)
        self.go(s, 0, Write(head))
        r1 = VGroup(T("a write above interrupt() runs twice", 32, RED), T("write below it, or use a key", 28, GREEN)).arrange(DOWN, buff=0.2)
        r2 = VGroup(T("a bare except swallows the pause", 32, RED), T("catch only what you expect", 28, GREEN)).arrange(DOWN, buff=0.2)
        r3 = VGroup(T("in-memory checkpoints die on restart", 32, RED), T("use a database checkpointer", 28, GREEN)).arrange(DOWN, buff=0.2)
        VGroup(r1, r2, r3).arrange(DOWN, buff=0.55).shift(DOWN * 0.3)
        self.go(s, 1, FadeIn(r1, shift=UP * 0.2))
        self.go(s, 2, FadeIn(r2, shift=UP * 0.2))
        self.go(s, 3, FadeIn(r3, shift=UP * 0.2))
        self.close(s)

        # 8 · The moral
        s = "moral"; self.title(8, "The moral")
        q = T("What do you give up?", 40).to_edge(UP, buff=1.1)
        a = T("The view of what it sends, unless you log it.", 32, GREEN).next_to(q, DOWN, buff=0.4)
        self.go(s, 0, FadeIn(q), FadeIn(a))
        r = VGroup(*[T(t, 34, GOLD) for t in ["A framework packages parts you know.", "Know what it does before you depend on it."]]).arrange(DOWN, buff=0.28).next_to(a, DOWN, buff=0.7)
        self.go(s, 1, LaggedStart(*[FadeIn(x) for x in r], lag_ratio=0.4), rt=1.4)
        nx = T("Next: the vendor SDKs, and how to choose", 28, DIM).to_edge(DOWN, buff=0.5)
        self.go(s, 2, FadeIn(nx))
        self.close(s)
