"""3Blue1Brown-style twin of "One agent or several: the evidence for and against" (w09d3-evidence), Manim CE with LaTeX.
Each scene waits for its narration lines by their start times in the timeline, and is padded to its exact length.
render: TIMELINE=.../w09d3-evidence.timeline.json manim -r 2560,1440 --fps 30 w09d3-evidence.manim.py OneOrSeveral"""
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


class OneOrSeveral(Scene):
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

    def team(self):
        """planner -> payer -> notifier, the teammate's plan."""
        a, b, c = node("planner", BLUE, w=2.3), node("payer", BLUE, w=2.0), node("notifier", BLUE, w=2.4)
        VGroup(a, b, c).arrange(RIGHT, buff=1.1).shift(UP * 0.5)
        return a, b, c, link(a, b), link(b, c)

    def fan(self, lead_label="lead", w_label="worker", end=None):
        """lead -> two workers (-> one end node), left to right."""
        lead = node(lead_label, BLUE, w=2.0)
        w1, w2 = node(w_label + " 1", GREEN, w=2.4), node(w_label + " 2", GREEN, w=2.4)
        ws = VGroup(w1, w2).arrange(DOWN, buff=0.9)
        grp = [lead, ws]
        if end:
            grp.append(end)
        VGroup(*grp).arrange(RIGHT, buff=1.4).shift(UP * 0.3)
        arrows = [link(lead, w1), link(lead, w2)]
        if end:
            arrows += [link(w1, end, both=True), link(w2, end, both=True)]
        return lead, w1, w2, arrows

    def chain(self):
        """bill -> worker -> lead -> planner -> budget, one row."""
        ns = [node(t, c, w=w, size=26) for t, c, w in [("bill", GOLD, 1.4), ("worker", BLUE, 1.8), ("lead", BLUE, 1.4), ("planner", BLUE, 1.9), ("budget", VIOLET, 1.8)]]
        VGroup(*ns).arrange(RIGHT, buff=0.75).shift(UP * 0.6)
        return ns, [link(ns[i], ns[i + 1]) for i in range(4)]

    def construct(self):
        # 1 · The question
        s = "ask"; self.title(1, "The question")
        a, b, c, ab, bc = self.team()
        self.go(s, 0, FadeIn(a), FadeIn(b), FadeIn(c), GrowArrow(ab), GrowArrow(bc), rt=1.0)
        q0 = T("``A team of agents?''", 34, GOLD).next_to(VGroup(a, b, c), UP, buff=0.7)
        self.play(FadeIn(q0), run_time=0.5)
        tidy = T("it sounds tidy: clear roles", 30, DIM).next_to(b, DOWN, buff=0.6)
        self.go(s, 1, FadeIn(tidy))
        q = T("When do several agents beat one?", 40).to_edge(DOWN, buff=0.8)
        self.go(s, 2, Write(q), rt=1.0)
        keep = T("We answer it with numbers at the end.", 30, DIM).next_to(q, UP, buff=0.3)
        self.go(s, 3, FadeIn(keep))
        self.close(s)

        # 2 · One context fills up
        s = "fill"; self.title(2, "One context fills up")
        one = node("one agent", BLUE, w=2.6).shift(UP * 1.6)
        self.go(s, 0, FadeIn(one))
        m = T("40 contracts × 8,000 tokens", 34, GOLD).next_to(one, DOWN, buff=0.6)
        self.go(s, 1, FadeIn(m, shift=UP * 0.2))
        tot = T("= 320,000 tokens: more than one call can read", 32, RED).next_to(m, DOWN, buff=0.35)
        self.go(s, 2, Write(tot), rt=1.0)
        self.until(self.line(s, 3))
        self.play(FadeOut(one), FadeOut(m), FadeOut(tot), run_time=0.4)
        lead, w1, w2, ar = self.fan()
        wish = T("The wish: split the job. Each worker gets a small context.", 30, GREEN).to_edge(DOWN, buff=0.7)
        self.play(FadeIn(lead), FadeIn(w1), FadeIn(w2), *[GrowArrow(x) for x in ar], FadeIn(wish), run_time=1.0)
        self.close(s)

        # 3 · Friends in one kitchen
        s = "kitchen"; self.title(3, "Friends in one kitchen")
        head = T("Friends who cook one dinner", 38, GOLD).to_edge(UP, buff=1.1)
        self.go(s, 0, Write(head))
        st = VGroup(*[T(x, 32) for x in ["a head cook splits the jobs", "each friend works at a board of their own"]]).arrange(DOWN, aligned_edge=LEFT, buff=0.3).shift(UP * 0.4)
        self.go(s, 1, LaggedStart(*[FadeIn(x, shift=RIGHT * 0.2) for x in st], lag_ratio=0.4), rt=1.2)
        mp = table([("the head cook", "the lead agent"), ("a friend", "a worker"), ("a board", "one context")], 32)
        self.go(s, 2, FadeOut(st), FadeIn(mp.move_to(UP * 0.4)))
        veg = T("the vegetables: split well", 30, GREEN).next_to(mp, DOWN, buff=0.6)
        self.go(s, 3, FadeIn(veg))
        sauce = T("a sauce: each step needs the pot from the step before", 30, RED).next_to(veg, DOWN, buff=0.3)
        self.go(s, 4, Write(sauce), rt=1.1)
        self.close(s)

        # 4 · The evidence for
        s = "forr"; self.title(4, "The evidence for")
        web = node("the web", GOLD, w=2.0)
        lead, w1, w2, ar = self.fan("lead", "subagent", end=web)
        self.go(s, 0, FadeIn(lead), FadeIn(w1), FadeIn(w2), FadeIn(web), *[GrowArrow(x) for x in ar], rt=1.0)
        g1 = T("+90.2% over one agent", 34, GREEN).to_edge(DOWN, buff=1.6)
        self.go(s, 1, FadeIn(g1), Indicate(lead))
        gs = T("Pause and guess: where did the gain come from?", 32, DIM).to_edge(DOWN, buff=0.7)
        self.go(s, 2, FadeIn(gs))
        tk = T("token use: 80% of the difference, about 15× the tokens of a chat", 30, GOLD).to_edge(DOWN, buff=0.7)
        self.go(s, 3, FadeOut(gs), FadeIn(tk))
        gg = T("Google: +81% on finance tasks that run in parallel", 30, GREEN).next_to(g1, UP, buff=0.25)
        self.go(s, 4, FadeIn(gg))
        self.close(s)

        # 5 · The evidence against
        s = "against"; self.title(5, "The evidence against")
        ns, ls = self.chain()
        self.go(s, 0, *[FadeIn(n) for n in ns], *[GrowArrow(x) for x in ls], rt=1.0)
        pl = T("each step needs the last: 39% to 70% worse", 32, RED).to_edge(DOWN, buff=1.6)
        self.go(s, 1, FadeIn(pl))
        slip = T("$48.20 read as $482.00", 32, RED).next_to(ns[1], DOWN, buff=0.5)
        self.go(s, 2, FadeIn(slip), ns[1][0].animate.set_color(RED))
        self.go(s, 3, ns[2][0].animate.set_color(RED), ns[3][0].animate.set_color(RED), ns[4][0].animate.set_color(RED), rt=1.2)
        well = T("Well. One expensive typo, in three places.", 32, DIM).to_edge(DOWN, buff=0.6)
        self.go(s, 4, FadeIn(well))
        self.close(s)

        # 6 · Name it
        s = "name"; self.title(6, "Name it")
        nm = T("error amplification", 44, GOLD).to_edge(UP, buff=1.1)
        sub = T("a mistake grows as agents pass work along", 30, DIM).next_to(nm, DOWN, buff=0.3)
        self.go(s, 0, Write(nm), FadeIn(sub), rt=1.0)
        no = T("no checker: up to 17.2×", 36, RED).shift(UP * 0.2 + LEFT * 3)
        self.go(s, 1, FadeIn(no, shift=UP * 0.2))
        yes = T("central checker: 4.4×", 36, GREEN).shift(UP * 0.2 + RIGHT * 3)
        self.go(s, 2, FadeIn(yes, shift=UP * 0.2))
        why = VGroup(T("actions carry choices that nobody wrote down", 30, GOLD), T("cents here, dollars there", 30, RED)).arrange(DOWN, buff=0.25).to_edge(DOWN, buff=0.9)
        self.go(s, 3, FadeIn(why))
        self.close(s)

        # 7 · Split or not
        s = "guard"; self.title(7, "Split or not")
        head = T("Do you split? Three questions.", 36, GOLD).to_edge(UP, buff=1.1)
        self.go(s, 0, Write(head))
        r = [VGroup(T(q, 32), T(a, 28, c)).arrange(DOWN, buff=0.18) for q, a, c in [
            ("Do the parts depend on each other?", "yes: one agent", GREEN),
            ("Too big or too slow for one agent?", "no: one agent is simpler", GREEN),
            ("Is the gain worth about 15× the tokens?", "measure it, then split, with a checker", GOLD)]]
        VGroup(*r).arrange(DOWN, buff=0.5).shift(DOWN * 0.3)
        self.go(s, 1, FadeIn(r[0], shift=UP * 0.2))
        self.go(s, 2, FadeIn(r[1], shift=UP * 0.2))
        self.go(s, 3, FadeIn(r[2], shift=UP * 0.2))
        self.close(s)

        # 8 · The moral
        s = "moral"; self.title(8, "The moral")
        q = T("Planner, payer, notifier: each step needs the last.", 34).to_edge(UP, buff=1.1)
        a = T("That is the sauce. One agent.", 34, GREEN).next_to(q, DOWN, buff=0.4)
        self.go(s, 0, FadeIn(q), FadeIn(a))
        r = VGroup(*[T(t, 32, GOLD) for t in ["Split only work whose parts are independent.", "Check every result in code."]]).arrange(DOWN, buff=0.28).next_to(a, DOWN, buff=0.7)
        self.go(s, 1, LaggedStart(*[FadeIn(x) for x in r], lag_ratio=0.4), rt=1.4)
        nx = T("Next: briefs, checkers and the cost math", 28, DIM).to_edge(DOWN, buff=0.5)
        self.go(s, 2, FadeIn(nx))
        self.close(s)
