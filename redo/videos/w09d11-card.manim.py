"""3Blue1Brown-style twin of "Why A2A, and the Agent Card" (w09d11-card), Manim CE with LaTeX.
Each scene waits for its narration lines by their start times in the timeline, and is padded to its exact length.
render: TIMELINE=.../w09d11-card.timeline.json manim -r 2560,1440 --fps 30 w09d11-card.manim.py AgentCard"""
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


class AgentCard(Scene):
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

    def rows(self, items, size=30):
        """Rows of (mark, text): a tick, a cross or a dot, then the text, in one column."""
        out = VGroup()
        for mark, text in items:
            m = Tex({"ok": r"$\checkmark$", "bad": r"$\times$"}.get(mark, r"$\cdot$"), font_size=size, color={"ok": GREEN, "bad": RED}.get(mark, DIM))
            out.add(VGroup(m, T(text, size)).arrange(RIGHT, buff=0.3))
        return out.arrange(DOWN, aligned_edge=LEFT, buff=0.26)

    def construct(self):
        # 1 · The question
        s = "ask"; self.title(1, "The question")
        msg = T("``Is there a fee if I pay by debit card?''", 32, GOLD).to_edge(UP, buff=1.1)
        you, co = node("you", GOLD, w=1.2), node("coordinator", BLUE, w=2.4)
        VGroup(you, co).arrange(RIGHT, buff=1.0).move_to(LEFT * 3.4 + UP * 0.4)
        a1 = link(you, co, both=True)
        self.go(s, 0, Write(msg), FadeIn(you), FadeIn(co), GrowArrow(a1), rt=1.0)
        help_ = node("help agent", VIOLET, w=2.4).move_to(RIGHT * 3.4 + UP * 0.4)
        box = DashedVMobject(RoundedRectangle(corner_radius=0.25, width=3.6, height=2.3, stroke_color=DIM, stroke_width=2), num_dashes=40).move_to(help_).shift(DOWN * 0.25)
        own = T("another team, its own server", 24, DIM).next_to(box, DOWN, buff=0.15)
        q = T("?", 44, GOLD).move_to((co.get_right() + help_.get_left()) / 2)
        self.go(s, 1, FadeIn(help_), Create(box), FadeIn(own), FadeIn(q), rt=1.0)
        qs = VGroup(T("Why does an agent need a new protocol?", 32), T("How does the caller learn what the agent can do?", 32, GOLD)).arrange(DOWN, buff=0.22).to_edge(DOWN, buff=0.5)
        self.go(s, 2, FadeIn(qs[0]))
        self.play(FadeIn(qs[1]), run_time=0.5)
        keep = T("We answer both at the end.", 26, DIM).next_to(qs, UP, buff=0.3)
        self.until(min(self.line(s, 3), SC[s]["end"] - 2.5)); self.play(FadeIn(keep), run_time=0.8)
        self.close(s)

        # 2 · A tool call
        s = "one"; self.title(2, "A tool call")
        co, tool = node("coordinator", BLUE, w=2.4), node("late-fee tool", GREEN, w=2.4)
        co.move_to(LEFT * 4.4 + UP * 1.4); tool.move_to(LEFT * 0.4 + UP * 1.4)
        a1 = link(co, tool, both=True)
        mcp = T("MCP: one request, one reply, 1 to 2 s", 26, GREEN).next_to(VGroup(co, tool), UP, buff=0.3)
        self.go(s, 0, FadeIn(co), FadeIn(tool), GrowArrow(a1), FadeIn(mcp), rt=1.0)
        help_ = node("help agent", VIOLET, w=2.4).move_to(LEFT * 0.4 + DOWN * 1.0)
        a2 = link(co, help_)
        ask = T("``Which card network do you mean?''", 28, BLUE).next_to(help_, RIGHT, buff=0.4)
        mins = T("minutes, not seconds", 24, DIM).next_to(help_, DOWN, buff=0.2)
        self.go(s, 1, FadeIn(help_), GrowArrow(a2), rt=0.8)
        self.play(FadeIn(ask, shift=LEFT * 0.2), FadeIn(mins), run_time=0.6)
        to = T("timeout", 28, RED).next_to(a2, LEFT, buff=0.1).shift(DOWN * 0.2)
        nop = T("no place for a question back", 26, RED).next_to(ask, DOWN, buff=0.25)
        self.go(s, 2, a2.animate.set_color(RED), FadeIn(to), FadeIn(nop), rt=0.8)
        bad = T("This agent does not fit in a tool call.", 30, RED).to_edge(DOWN, buff=1.1)
        self.go(s, 3, FadeIn(bad))
        wish = T("The wish: find the agent, give it a job, follow the job to the end.", 30, GREEN).to_edge(DOWN, buff=0.4)
        self.go(s, 4, FadeIn(wish))
        self.close(s)

        # 3 · A drill and a contractor
        s = "review"; self.title(3, "A drill and a contractor")
        head = T("A power drill and a contractor", 34, GOLD).to_edge(UP, buff=1.1)
        self.go(s, 0, Write(head))
        mp = table([("the power drill", "an MCP tool: one thing, right away"), ("the business card", "the Agent Card: name, skills, login"),
                    ("the job number", "a task, with its state"), ("the finished work", "the artifact")], 30).shift(DOWN * 0.1)
        self.go(s, 1, FadeIn(mp[0], shift=RIGHT * 0.2))
        self.go(s, 2, FadeIn(mp[1], shift=RIGHT * 0.2))
        self.go(s, 3, FadeIn(mp[2], shift=RIGHT * 0.2))
        back = T("and it can call you back with a question", 26, BLUE).next_to(mp, DOWN, buff=0.45)
        self.go(s, 4, FadeIn(back))
        self.play(FadeIn(mp[3], shift=RIGHT * 0.2), run_time=0.6)
        self.play(Indicate(mp[1][2], color=GOLD), run_time=0.8)  # after the fade: Indicate restores its start state
        self.close(s)

        # 4 · The Agent Card
        s = "card"; self.title(4, "The Agent Card")
        path = T("<tt>GET /.well-known/agent-card.json</tt>", 30, GOLD).to_edge(UP, buff=1.1)
        help_ = node("help agent", VIOLET, w=2.4).move_to(RIGHT * 5.5 + UP * 0.2)
        co = node("coordinator", BLUE, w=2.4).move_to(LEFT * 5.4 + UP * 0.2)
        card = RoundedRectangle(corner_radius=0.18, width=5.2, height=3.0, stroke_color=GOLD, stroke_width=3, fill_color=GOLD, fill_opacity=0.08).move_to(DOWN * 0.1)
        ct = T("Agent Card", 28, GOLD).next_to(card.get_top(), DOWN, buff=0.2)
        a1, a2 = link(help_, card), link(card, co)
        self.go(s, 0, Write(path), FadeIn(help_), FadeIn(card), FadeIn(ct), GrowArrow(a1), rt=1.0)
        once = T("once, before the first call", 24, DIM).next_to(co, DOWN, buff=0.25)
        self.go(s, 1, FadeIn(co), GrowArrow(a2), FadeIn(once), rt=0.8)
        rows = VGroup(T("<tt>name: billpay-help</tt>", 24), T("<tt>url: https://help.example.com/a2a</tt>", 24),
                      T("<tt>skill: bill-pay policy questions</tt>", 24), T("<tt>auth: bearer token</tt>", 24, GOLD)).arrange(DOWN, aligned_edge=LEFT, buff=0.2)
        rows.next_to(ct, DOWN, buff=0.3)
        self.go(s, 2, LaggedStart(*[FadeIn(r, shift=RIGHT * 0.2) for r in rows[:3]], lag_ratio=0.5), rt=1.5)
        sec = T("a secret string, sent with each request", 24, DIM).next_to(card, DOWN, buff=0.3)
        self.go(s, 3, FadeIn(rows[3], shift=RIGHT * 0.2), FadeIn(sec), rt=0.8)
        self.close(s)

        # 5 · Make a guess
        s = "guess"; self.title(5, "Make a guess")
        q = VGroup(T("The card asks for a bearer token.", 32, GOLD), T("A call comes with no token. What happens?", 32)).arrange(DOWN, buff=0.2).to_edge(UP, buff=1.0)
        co, srv = node("caller, no token", BLUE, w=3.0), node("help agent", VIOLET, w=2.4)
        VGroup(co, srv).arrange(RIGHT, buff=3.2).shift(UP * 0.2)
        a1 = link(co, srv)
        self.go(s, 0, FadeIn(q), FadeIn(co), FadeIn(srv), GrowArrow(a1), rt=1.0)
        gu = T("rejected?", 30, VIOLET).next_to(a1, UP, buff=0.15)
        self.go(s, 1, FadeIn(gu))
        full = T("a full answer", 30, RED).next_to(a1, DOWN, buff=0.15)
        self.go(s, 2, gu.animate.set_opacity(0.3), FadeIn(full), a1.animate.set_color(RED), rt=0.8)
        lock = T("Well. The lock was only a picture of a lock.", 30, RED).shift(DOWN * 1.6)
        self.go(s, 3, FadeIn(lock))
        rule = T("The card only describes the login. Your code checks every token.", 30, GREEN).to_edge(DOWN, buff=0.45)
        self.go(s, 4, Write(rule), rt=1.0)
        self.close(s)

        # 6 · Name it
        s = "name"; self.title(6, "Name it")
        head = T("A2A, the Agent2Agent protocol: an open standard for agent to agent work", 28, GOLD).to_edge(UP, buff=1.1)
        a, b = node("coordinator", BLUE, w=2.4), node("help agent", VIOLET, w=2.4)
        a.move_to(LEFT * 3.2 + UP * 0.9); b.move_to(RIGHT * 3.2 + UP * 0.9)
        ab = link(a, b, both=True)
        a2a = T("A2A: horizontal", 28, VIOLET).next_to(ab, UP, buff=0.15)
        self.go(s, 0, Write(head), FadeIn(a), FadeIn(b), GrowArrow(ab), FadeIn(a2a), rt=1.0)
        ta, tb = node("its tools", GREEN, w=2.0), node("its docs", GREEN, w=2.0)
        ta.next_to(a, DOWN, buff=1.0); tb.next_to(b, DOWN, buff=1.0)
        va, vb = link(a, ta, both=True), link(b, tb, both=True)
        mcp = T("MCP: vertical", 28, GREEN).move_to((va.get_center() + vb.get_center()) / 2)
        self.go(s, 1, FadeIn(ta), FadeIn(tb), GrowArrow(va), GrowArrow(vb), FadeIn(mcp), rt=1.0)
        nm = self.rows([("", "Agent Card: who the agent is, and how to log in"), ("", "task: the job and its state"),
                        ("", "parts: text and data;   artifact: the result")], 26).to_edge(DOWN, buff=0.4)
        self.go(s, 2, FadeIn(nm[0], shift=RIGHT * 0.2))
        self.play(FadeIn(nm[1], shift=RIGHT * 0.2), run_time=0.6)
        self.go(s, 3, FadeIn(nm[2], shift=RIGHT * 0.2))
        self.close(s)

        # 7 · When A2A pays
        s = "guard"; self.title(7, "When A2A pays")
        head = T("Does every call between agents need A2A? Ask three questions.", 32, GOLD).to_edge(UP, buff=1.1)
        self.go(s, 0, Write(head), rt=1.0)
        mp = table([("same process?", "call a function"), ("must survive a restart?", "a workflow, as with Temporal"),
                    ("another team, or long work?", "A2A fits")], 30).shift(UP * 0.1)
        self.go(s, 1, FadeIn(mp[0], shift=RIGHT * 0.2))
        self.go(s, 2, FadeIn(mp[1], shift=RIGHT * 0.2))
        self.go(s, 3, FadeIn(mp[2], shift=RIGHT * 0.2))
        price = T("The price: one more hop, one more card, a token to check.", 28, RED).to_edge(DOWN, buff=0.6)
        self.go(s, 4, FadeIn(price, shift=UP * 0.2))
        self.close(s)

        # 8 · The moral
        s = "moral"; self.title(8, "The moral")
        g = VGroup(T("An agent works like a contractor. A tool works like a drill.", 30, GOLD),
                   T("A2A gives that work a card, a task and an artifact.", 30, VIOLET),
                   T("The caller reads the Agent Card first.", 30, BLUE),
                   T("The card only describes the login. Your code checks every token.", 30, GREEN)).arrange(DOWN, aligned_edge=LEFT, buff=0.4).shift(UP * 0.3)
        self.go(s, 0, FadeIn(g[0], shift=UP * 0.2))
        self.go(s, 1, FadeIn(g[1], shift=UP * 0.2))
        self.go(s, 2, FadeIn(g[2], shift=UP * 0.2))
        self.go(s, 3, FadeIn(g[3], shift=UP * 0.2))
        nx = T("Next: the life of a task", 28, DIM).to_edge(DOWN, buff=0.5)
        self.until(min(self.line(s, 4), SC[s]["end"] - 2.5)); self.play(FadeIn(nx), run_time=0.8)
        self.close(s)
