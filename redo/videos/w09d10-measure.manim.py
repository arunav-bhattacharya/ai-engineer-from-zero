"""3Blue1Brown-style twin of "Score a team of agents, and find who failed" (w09d10-measure), Manim CE with LaTeX.
Each scene waits for its narration lines by their start times in the timeline, and is padded to its exact length.
render: TIMELINE=.../w09d10-measure.timeline.json manim -r 2560,1440 --fps 30 w09d10-measure.manim.py ScoreTeam"""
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


class ScoreTeam(Scene):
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
        msg = T("``Did payment 43 go through? If not, pay that bill again.''", 32, GOLD).to_edge(UP, buff=1.1)
        you, co, bill, pay = node("you", GOLD, w=1.2), node("coordinator", BLUE, w=2.4), node("billing agent", BLUE, w=2.6), node("pay tool", VIOLET, w=1.9)
        VGroup(you, co, bill, pay).arrange(RIGHT, buff=0.9).shift(UP * 0.4)
        tab = node("payments table", GREEN, w=2.8).next_to(pay, DOWN, buff=1.0)
        ar = [link(you, co, both=True), link(co, bill, both=True), link(bill, pay), link(pay, tab)]
        self.go(s, 0, Write(msg), *[FadeIn(n) for n in (you, co, bill, pay, tab)], *[GrowArrow(a) for a in ar], rt=1.2)
        ans = T("answer: ``The payment is done.''", 30, GREEN).next_to(VGroup(you, co), DOWN, buff=1.0)
        self.go(s, 1, FadeIn(ans, shift=UP * 0.2))
        wrong = T("paid: BILL-1001, the wrong bill", 28, RED).next_to(tab, DOWN, buff=0.2)
        self.go(s, 2, tab[0].animate.set_stroke(RED).set_fill(RED, 0.12), FadeIn(wrong))
        q = VGroup(T("How do you score a team of agents?", 34), T("Which agent do you fix?", 34, RED)).arrange(DOWN, buff=0.22).to_edge(DOWN, buff=0.45)
        self.go(s, 3, FadeIn(q[0]))
        self.play(FadeIn(q[1]), run_time=0.5)
        keep = T("We answer both at the end.", 26, DIM).next_to(ans, DOWN, buff=0.3)
        self.go(s, 4, FadeIn(keep))
        self.close(s)

        # 2 · One judge, one answer
        s = "one"; self.title(2, "One judge, one answer")
        head = T("So far: one bot, one grade on the final answer", 32, GOLD).to_edge(UP, buff=1.1)
        ans, judge, card = node("the answer", BLUE, w=2.4), node("judge", VIOLET, w=1.8), node("score", GREEN, w=1.8)
        VGroup(ans, judge, card).arrange(RIGHT, buff=1.3).shift(UP * 0.7)
        a1, a2 = link(ans, judge), link(judge, card)
        self.go(s, 0, Write(head), FadeIn(ans), FadeIn(judge), FadeIn(card), GrowArrow(a1), GrowArrow(a2), rt=1.0)
        ps = T("pass", 34, GREEN).next_to(card, DOWN, buff=0.25)
        self.go(s, 1, Indicate(judge, color=VIOLET), FadeIn(ps), rt=1.0)
        hid = VGroup(node("the ticket", DIM, w=2.2), node("the tools", DIM, w=2.2), node("the table", DIM, w=2.2)).arrange(RIGHT, buff=0.6).shift(DOWN * 1.4)
        never = T("never read by the judge", 28, RED).next_to(hid, DOWN, buff=0.25)
        self.go(s, 2, LaggedStart(*[FadeIn(h, shift=UP * 0.2) for h in hid], lag_ratio=0.4), FadeIn(never), rt=1.2)
        self.play(ps.animate.set_color(RED), run_time=0.5)
        wish = T("The wish: every step, in order, with a check on each.", 30, GREEN).to_edge(DOWN, buff=0.4)
        self.go(s, 3, FadeIn(wish))
        self.close(s)

        # 3 · A flight review
        s = "review"; self.title(3, "A flight review")
        head = T("A review after a flight with a problem", 34, GOLD).to_edge(UP, buff=1.1)
        self.go(s, 0, Write(head))
        mp = table([("landed safely?", "the end state"), ("the flight recorder", "the trace, read in order"), ("the checklist", "the code checks"),
                    ("clear radio calls?", "the judge: only the words"), ("the first wrong call", "blame: the agent to fix")], 30).shift(DOWN * 0.3)
        self.go(s, 1, FadeIn(mp[0], shift=RIGHT * 0.2))
        self.go(s, 2, FadeIn(mp[1], shift=RIGHT * 0.2))
        self.play(FadeIn(mp[2], shift=RIGHT * 0.2), run_time=0.6)
        self.go(s, 3, FadeIn(mp[3], shift=RIGHT * 0.2))
        self.go(s, 4, FadeIn(mp[4], shift=RIGHT * 0.2))
        self.play(Indicate(mp[4][2], color=GOLD), run_time=0.8)  # after the fade: Indicate restores its start state
        self.close(s)

        # 4 · Six places to check
        s = "places"; self.title(4, "Six places to check")
        head = T("Check each place where a team can fail.", 34, GOLD).to_edge(UP, buff=1.1)
        self.go(s, 0, Write(head))
        pl = VGroup(*[node(x, VIOLET, w=5.2, h=0.8, size=28) for x in ("routing: the right workers?", "handoffs: every ID in the ticket?",
              "each agent: did its part?", "trajectory: tools in order?", "the whole run: 3 of 3 tries?", "cost: calls, dollars, seconds")])
        pl.arrange_in_grid(rows=3, cols=2, buff=(0.4, 0.3)).shift(UP * 0.2)
        self.go(s, 1, FadeIn(pl[0], shift=UP * 0.2), FadeIn(pl[1], shift=UP * 0.2))
        self.go(s, 2, FadeIn(pl[2], shift=UP * 0.2), FadeIn(pl[3], shift=UP * 0.2))
        self.go(s, 3, FadeIn(pl[4], shift=UP * 0.2), FadeIn(pl[5], shift=UP * 0.2))
        anc = node("the anchor: the end state, here the payments table", GREEN, w=9.0, h=0.9, size=30).to_edge(DOWN, buff=0.5)
        self.go(s, 4, FadeIn(anc, shift=UP * 0.2))
        self.close(s)

        # 5 · Code for paths, a judge for words
        s = "checks"; self.title(5, "Code for paths, a judge for words")
        case = T("a case: the route, the IDs in the ticket, the tools, the bills that get a payment", 26, GOLD).to_edge(UP, buff=1.0)
        self.go(s, 0, FadeIn(case))
        tr, tb, code = node("trace", BLUE, w=1.8), node("payments table", GREEN, w=2.8), node("7 code checks", VIOLET, w=2.6)
        tr.move_to(LEFT * 5.2 + UP * 1.3); tb.move_to(LEFT * 5.2 + DOWN * 0.5); code.move_to(LEFT * 1.9 + UP * 0.4)
        card = node("scorecard", GREEN, w=2.2).move_to(RIGHT * 0.9 + DOWN * 1.8)
        ans, notes, judge = node("the answer", BLUE, w=2.2), node("notes", BLUE, w=1.6), node("judge", VIOLET, w=1.6)
        ans.move_to(RIGHT * 0.9 + UP * 1.8); judge.move_to(RIGHT * 4.2); notes.move_to(RIGHT * 4.2 + UP * 1.8)
        c = [link(tr, code), link(tb, code), link(code, card)]
        self.go(s, 1, FadeIn(tr), FadeIn(tb), FadeIn(code), FadeIn(card), *[GrowArrow(x) for x in c], rt=1.0)
        same = T("the same way, every time", 24, DIM).next_to(code, UP, buff=0.2)
        self.play(FadeIn(same), run_time=0.5)
        j = [link(ans, judge), link(notes, judge), link(judge, card)]
        self.go(s, 2, FadeIn(ans), FadeIn(notes), FadeIn(judge), *[GrowArrow(x) for x in j], rt=1.0)
        rule = T("Check paths and end states in code. A judge scores only the wording.", 28, GREEN).to_edge(DOWN, buff=0.35)
        self.go(s, 3, Write(rule), rt=1.2)
        self.close(s)

        # 6 · Make a guess
        s = "guess"; self.title(6, "Make a guess")
        q = T("Three checks fail. Which agent do you fix?", 34, GOLD).to_edge(UP, buff=1.1)
        co, bill = node("coordinator", BLUE, w=2.6), node("billing agent", BLUE, w=2.6)
        VGroup(co, bill).arrange(RIGHT, buff=3.0).shift(UP * 1.1)
        cb = link(co, bill)
        self.go(s, 0, Write(q), FadeIn(co), FadeIn(bill), GrowArrow(cb), rt=1.0)
        gu = T("guilty?", 30, RED).next_to(bill, DOWN, buff=0.25)
        self.go(s, 1, Indicate(bill, color=RED), FadeIn(gu), rt=1.0)
        tr = self.rows([("bad", "1. coordinator, ticket: check the last payment, pay the bill again"),
                        ("", "2. billing lists every bill"), ("", "3. billing pays the next bill due")], 28).shift(DOWN * 1.3)
        gone = T("the payment ID is gone", 26, RED).next_to(cb, UP, buff=0.15)
        self.go(s, 2, FadeOut(gu), FadeIn(tr[0], shift=RIGHT * 0.2), FadeIn(gone), cb.animate.set_color(RED), Indicate(co, color=RED), rt=1.0)
        self.go(s, 3, FadeIn(tr[1], shift=RIGHT * 0.2))
        self.play(FadeIn(tr[2], shift=RIGHT * 0.2), run_time=0.6)
        ok = T("a reasonable thing, with a vague ticket", 26, GREEN).next_to(bill, DOWN, buff=0.25)
        self.play(FadeIn(ok), run_time=0.5)
        self.close(s)

        # 7 · The first bad event
        s = "blame"; self.title(7, "The first bad event")
        head = T("Fix the first bad event. The later ones often only follow it.", 32, GOLD).to_edge(UP, buff=1.1)
        self.go(s, 0, Write(head), rt=1.0)
        ck = self.rows([("ok", "routed_right"), ("bad", "handoff_complete"), ("bad", "tools_in_order"), ("ok", "no_forbidden_calls"), ("bad", "end_state")], 28)
        ck.shift(LEFT * 3.2 + DOWN * 0.4)
        own = node("owner: coordinator", BLUE, w=3.4).move_to(RIGHT * 1.6 + ck[1].get_y() * UP)
        ar = Arrow(ck[1].get_right(), own.get_left(), buff=0.25, stroke_width=4, color=RED, max_tip_length_to_length_ratio=0.12)
        self.go(s, 1, LaggedStart(*[FadeIn(x, shift=RIGHT * 0.2) for x in ck], lag_ratio=0.3), rt=1.5)
        self.play(Indicate(ck[1], color=RED), GrowArrow(ar), FadeIn(own), run_time=1.0)
        mast = VGroup(T("MAST: over 1,600 traces of agent teams", 28, DIM), T("better prompts: at most +15.6% success", 28, RED)).arrange(DOWN, aligned_edge=LEFT, buff=0.2)
        mast.move_to(RIGHT * 2.8 + DOWN * 1.4)
        self.go(s, 2, FadeIn(mast, shift=UP * 0.2))
        rule = T("A prompt is a request. A check in code is a rule.", 32, GREEN).to_edge(DOWN, buff=0.45)
        self.go(s, 3, Write(rule), rt=1.0)
        self.close(s)

        # 8 · The moral
        s = "moral"; self.title(8, "The moral")
        g = VGroup(T("Score a team: check each place, with the end state as the anchor.", 30, GREEN),
                   T("Code checks the paths and the table. A judge scores only the words.", 30, VIOLET),
                   T("Fix the owner of the first check that fails.", 30, GOLD),
                   T("Each pull request: a cheap routing gate. Every night: the full suite, 3 tries.", 30, BLUE)).arrange(DOWN, aligned_edge=LEFT, buff=0.4).shift(UP * 0.3)
        self.go(s, 0, FadeIn(g[0], shift=UP * 0.2))
        self.go(s, 1, FadeIn(g[1], shift=UP * 0.2))
        self.go(s, 2, FadeIn(g[2], shift=UP * 0.2))
        self.go(s, 3, FadeIn(g[3], shift=UP * 0.2))
        nx = T("Next: an agent that runs as a separate service", 28, DIM).to_edge(DOWN, buff=0.5)
        self.go(s, 4, FadeIn(nx))
        self.close(s)
