"""3Blue1Brown-style twin of "Teams of agents: CrewAI and AutoGen's successor" (w09d8-teams), Manim CE with LaTeX.
Each scene waits for its narration lines by their start times in the timeline, and is padded to its exact length.
render: TIMELINE=.../w09d8-teams.timeline.json manim -r 2560,1440 --fps 30 w09d8-teams.manim.py TeamsOfAgents"""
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


class TeamsOfAgents(Scene):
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

    def helper(self):
        """clerk -> planner -> code checker -> you -> payment tool, one row."""
        ns = [node(t, c, w=w, size=26) for t, c, w in [("clerk", BLUE, 1.6), ("planner", BLUE, 1.9), ("checker", GREEN, 1.9), ("you", GOLD, 1.3), ("pay tool", VIOLET, 1.9)]]
        VGroup(*ns).arrange(RIGHT, buff=0.95).shift(UP * 0.6)
        return ns, [link(ns[i], ns[i + 1]) for i in range(4)]

    def construct(self):
        # 1 · The question
        s = "ask"; self.title(1, "The question")
        ns, ls = self.helper()
        self.go(s, 0, *[FadeIn(n) for n in ns], *[GrowArrow(x) for x in ls], rt=1.0)
        last = T("Multi-agent setups: one agent for a payment", 30, DIM).next_to(VGroup(*ns), UP, buff=0.7)
        self.play(FadeIn(last), run_time=0.5)
        names = T("CrewAI · AutoGen", 34, GOLD).next_to(VGroup(*ns), DOWN, buff=0.7)
        self.go(s, 1, FadeIn(names))
        q = VGroup(T("What does a team framework give you?", 38), T("And what does it hide?", 34, GOLD)).arrange(DOWN, buff=0.25).to_edge(DOWN, buff=0.7)
        self.go(s, 2, FadeOut(names), Write(q), rt=1.0)
        keep = T("We answer both at the end.", 28, DIM).next_to(VGroup(*ns), DOWN, buff=0.5)
        self.go(s, 3, FadeIn(keep))
        self.close(s)

        # 2 · Glue by hand
        s = "glue"; self.title(2, "Glue by hand")
        clerk, code, plan = node("clerk", BLUE, w=1.8), node("your glue code", RED, w=3.0), node("planner", BLUE, w=2.0)
        VGroup(clerk, code, plan).arrange(RIGHT, buff=1.0).shift(UP * 1.0)
        a1, a2 = link(clerk, code), link(code, plan)
        self.go(s, 0, FadeIn(clerk), FadeIn(code), FadeIn(plan), GrowArrow(a1), GrowArrow(a2), rt=1.0)
        st = VGroup(*[T(x, 30) for x in ["paste the answer into a prompt", "decide who goes next", "decide when to stop"]]).arrange(DOWN, aligned_edge=LEFT, buff=0.25).next_to(code, DOWN, buff=0.7)
        self.go(s, 1, LaggedStart(*[FadeIn(x, shift=RIGHT * 0.2) for x in st], lag_ratio=0.5), rt=1.6)
        five = T("two agents: fine. five agents: a lot of glue.", 30, RED).to_edge(DOWN, buff=1.2)
        self.go(s, 2, FadeIn(five), Indicate(code, color=RED))
        wish = T("The wish: ready parts for roles, turns and a stop.", 32, GREEN).to_edge(DOWN, buff=0.5)
        self.go(s, 3, FadeIn(wish))
        self.close(s)

        # 3 · A meeting, two ways
        s = "meeting"; self.title(3, "A meeting, two ways")
        head = T("Work that runs through a meeting", 38, GOLD).to_edge(UP, buff=1.1)
        self.go(s, 0, Write(head))
        st = VGroup(T("CrewAI: a project plan. Roles and tickets, in order.", 32), T("A group chat: a chair picks the next speaker. A timer ends it.", 32)).arrange(DOWN, aligned_edge=LEFT, buff=0.3).shift(UP * 0.4)
        self.go(s, 1, FadeIn(st[0], shift=RIGHT * 0.2))
        self.go(s, 2, FadeIn(st[1], shift=RIGHT * 0.2))
        mp = table([("the people", "the agents"), ("the tickets", "the tasks"), ("the chair", "the speaker selection"), ("the timer", "the stop rule")], 32)
        self.go(s, 3, FadeOut(st), FadeIn(mp.move_to(UP * 0.2)))
        br = T("It breaks: an agent reads the whole transcript again, and you pay.", 30, RED).to_edge(DOWN, buff=0.7)
        self.go(s, 4, Write(br), rt=1.1)
        self.close(s)

        # 4 · A CrewAI crew
        s = "crew"; self.title(4, "A CrewAI crew")
        ns = [node(t, c, w=w, size=26) for t, c, w in [("task 1", GOLD, 1.6), ("clerk", BLUE, 1.6), ("task 2", GOLD, 1.6), ("planner", BLUE, 1.9), ("proposal", GREEN, 2.0)]]
        VGroup(*ns).arrange(RIGHT, buff=0.9).shift(UP * 0.6)
        ls = [link(ns[i], ns[i + 1]) for i in range(4)]
        self.go(s, 0, FadeIn(ns[1]), FadeIn(ns[3]), rt=0.8)
        rgb = T("role · goal · backstory", 32, GOLD).next_to(VGroup(*ns), DOWN, buff=0.7)
        self.play(FadeIn(rgb), run_time=0.5)
        sp = T("= the system prompt", 30, VIOLET).next_to(rgb, DOWN, buff=0.25)
        self.go(s, 1, FadeIn(sp))
        self.go(s, 2, FadeIn(ns[0]), FadeIn(ns[2]), GrowArrow(ls[0]), GrowArrow(ls[1]), GrowArrow(ls[2]), rt=1.0)
        ctx = T("task 2 reads task 1 through its context", 30, VIOLET).next_to(ns[2], UP, buff=0.6)
        self.play(FadeIn(ctx), run_time=0.5)
        self.go(s, 3, FadeIn(ns[4]), GrowArrow(ls[3]), rt=0.8)
        seq = T("sequential: list order. About 3 model calls.", 30, GREEN).to_edge(DOWN, buff=0.6)
        self.play(FadeIn(seq), run_time=0.5)
        self.close(s)

        # 5 · A group chat
        s = "chat"; self.title(5, "A group chat")
        st = VGroup(T("AutoGen: maintenance mode", 34, RED), T("new projects: Microsoft Agent Framework", 32, GREEN)).arrange(DOWN, buff=0.25).to_edge(UP, buff=1.0)
        self.go(s, 0, FadeIn(st[0]))
        self.play(FadeIn(st[1]), run_time=0.5)
        chat = node("shared chat", VIOLET, w=2.6)
        clerk, plan = node("clerk", BLUE, w=1.8), node("planner", BLUE, w=2.0)
        VGroup(clerk, chat, plan).arrange(RIGHT, buff=1.2).shift(DOWN * 0.1)
        a1, a2 = link(clerk, chat, both=True), link(plan, chat, both=True)
        self.go(s, 1, FadeIn(chat), FadeIn(clerk), FadeIn(plan), GrowArrow(a1), GrowArrow(a2), rt=1.0)
        turn = T("each turn: read the whole chat, add one message", 28, DIM).next_to(chat, DOWN, buff=0.5)
        self.play(FadeIn(turn), run_time=0.5)
        rr = T("selection rule: round robin. clerk, planner, clerk.", 30, GOLD).to_edge(DOWN, buff=1.3)
        self.go(s, 2, FadeIn(rr))
        stop = T("termination condition: 6 messages. Every chat gets a hard stop.", 30, GREEN).to_edge(DOWN, buff=0.6)
        self.go(s, 3, FadeIn(stop))
        self.close(s)

        # 6 · Make a guess
        s = "cap"; self.title(6, "Make a guess")
        ns, ls = self.helper()
        cap = T("step cap: 4", 32, GOLD).next_to(ns[0], DOWN, buff=0.6)
        q = T("The clerk never answers. What happens at the cap?", 34).to_edge(DOWN, buff=0.8)
        self.go(s, 0, *[FadeIn(n) for n in ns], *[GrowArrow(x) for x in ls], FadeIn(cap), rt=1.0)
        self.play(FadeIn(q), run_time=0.5)
        ans = T("No error: a forced final answer, with no tools.", 34, RED).to_edge(DOWN, buff=0.8)
        self.go(s, 1, FadeOut(q), FadeIn(ans), cap.animate.set_color(RED))
        none = T("bill NONE", 30, RED).next_to(ns[1], DOWN, buff=0.6)
        self.go(s, 2, FadeIn(none), ns[1][0].animate.set_color(RED))
        well = T("Well. Confident, about nothing.", 30, DIM).next_to(ans, UP, buff=0.3)
        self.play(FadeIn(well), run_time=0.5)
        blk = T("blocked", 30, GREEN).next_to(ns[2], DOWN, buff=0.6)
        self.go(s, 3, FadeIn(blk), ls[2].animate.set_color(DIM), ls[3].animate.set_color(DIM), Indicate(ns[2], color=GREEN))
        self.close(s)

        # 7 · Two rules
        s = "rules"; self.title(7, "Two rules")
        head = T("Two rules for any team framework", 36, GOLD).to_edge(UP, buff=1.1)
        self.go(s, 0, Write(head))
        r1 = VGroup(T("1. Keep the approval outside the framework,", 32), T("on the exact arguments that run.", 32)).arrange(DOWN, aligned_edge=LEFT, buff=0.15)
        r2 = T("2. A step cap forces an answer: check every result.", 32)
        VGroup(r1, r2).arrange(DOWN, aligned_edge=LEFT, buff=0.45).shift(UP * 0.5)
        self.go(s, 1, FadeIn(r1, shift=UP * 0.2))
        self.go(s, 2, FadeIn(r2, shift=UP * 0.2))
        cost = table([("Your own loop", "about 3 calls"), ("LangGraph", "about 3 calls"), ("CrewAI crew", "about 3 calls, 2× the text"), ("group chat", "about 3 calls")], 28)
        cost.move_to(DOWN * 0.2)
        self.go(s, 3, FadeOut(r1), FadeOut(r2), FadeIn(cost), rt=0.8)
        self.close(s)

        # 8 · Team or one agent
        s = "pick"; self.title(8, "Team or one agent")
        head = T("When does a team help? Three questions.", 36, GOLD).to_edge(UP, buff=1.1)
        self.go(s, 0, Write(head))
        r = [VGroup(T(q, 32), T(a, 28, c)).arrange(DOWN, buff=0.18) for q, a, c in [
            ("Do the steps depend on each other?", "yes: one agent with tools", GREEN),
            ("Can a checker verify parallel parts?", "no: one agent is simpler", GREEN),
            ("Do you need roles and tasks?", "yes: a crew. Turns in a chat: Agent Framework.", GOLD)]]
        VGroup(*r).arrange(DOWN, buff=0.5).shift(DOWN * 0.3)
        self.go(s, 1, FadeIn(r[0], shift=UP * 0.2))
        self.go(s, 2, FadeIn(r[1], shift=UP * 0.2))
        self.go(s, 3, FadeIn(r[2], shift=UP * 0.2))
        self.close(s)

        # 9 · The moral
        s = "moral"; self.title(9, "The moral")
        g = VGroup(T("It gives you: ready parts for roles, turns and stops.", 32, GREEN), T("It hides: its own prompts, and a forced answer.", 32, RED)).arrange(DOWN, buff=0.35).to_edge(UP, buff=1.2)
        self.go(s, 0, FadeIn(g[0]))
        self.go(s, 1, FadeIn(g[1]))
        k = T("The approval and the checks stay in your code.", 34, GOLD).next_to(g, DOWN, buff=0.8)
        self.go(s, 2, Write(k), rt=1.0)
        nx = T("Next: a team where the split pays", 28, DIM).to_edge(DOWN, buff=0.5)
        self.go(s, 3, FadeIn(nx))
        self.close(s)
