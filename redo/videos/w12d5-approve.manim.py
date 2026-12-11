"""3Blue1Brown-style twin of "Approval with a deadline, and least privilege" (w12d5-approve), Manim CE with LaTeX.
Each scene waits for its narration lines by their start times in the timeline, and is padded to its exact length.
The story: the user walks away from an approval, and says yes two days later; does the payment run?
render: TIMELINE=.../w12d5-approve.timeline.json manim -r 2560,1440 --fps 30 w12d5-approve.manim.py ApproveDeadline"""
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


def tag(label, color, size=18):
    t = T(label, size, color)
    box = RoundedRectangle(corner_radius=0.1, width=t.width + 0.24, height=t.height + 0.16, stroke_color=color, stroke_width=2, fill_color=BG, fill_opacity=1)
    return VGroup(box, t.move_to(box))


def arrow(a, b, color=DIM, buff=0.08):
    return Arrow(a, b, buff=buff, stroke_width=3, color=color, max_tip_length_to_length_ratio=0.15)


def chain(labels, colors, w=2.6, buff=0.8, h=0.9, size=28):
    boxes = VGroup(*[node(t, c, w=w, h=h, size=size) for t, c in zip(labels, colors)]).arrange(RIGHT, buff=buff)
    arrows = VGroup(*[Arrow(boxes[i].get_right(), boxes[i + 1].get_left(), buff=0.06, stroke_width=3, color=DIM,
                            max_tip_length_to_length_ratio=0.3) for i in range(len(boxes) - 1)])
    return boxes, arrows


def rows(items, size=30, buff=0.4):
    """Numbered rows: [(n, text, color)], left aligned."""
    return VGroup(*[VGroup(T(f"<b>{n}</b>", size + 4, GOLD), T(t, size, c)).arrange(RIGHT, buff=0.4) for n, t, c in items]).arrange(DOWN, buff=buff, aligned_edge=LEFT)


class ApproveDeadline(Scene):
    def until(self, t):
        dt = t - self.renderer.time
        if dt > 1e-3:
            self.wait(dt)

    def line(self, sid, k):
        return SC[sid]["lines"][k]["start"]

    def go(self, sid, k, *anims, rt=0.8):
        t, lim = self.line(sid, k), SC[sid]["end"] - 1.65  # every line fully drawn by the scene end minus 1.6 s
        if anims:
            rt = min(rt, max(0.4, lim - t)); t = min(t, lim - rt)
        self.until(t)
        if anims:
            self.play(*anims, run_time=rt)

    def mid(self, sid, k, frac, *anims, rt=0.5):  # an animation part way through line k
        ln = SC[sid]["lines"][k]
        self.until(ln["start"] + frac * (ln["end"] - ln["start"]))
        self.play(*anims, run_time=rt)

    def close(self, sid):
        self.until(SC[sid]["end"] - 0.55)
        if self.mobjects:
            self.play(*[FadeOut(m) for m in self.mobjects], run_time=0.45)
        self.until(SC[sid]["end"])

    def title(self, n, text):
        self.add(T(f"<b>{n}</b>    {text}", 28, DIM).to_corner(UL, buff=0.45))

    def construct(self):
        # 1 · A late yes
        s = "pickup"; self.title(1, "A late yes")
        rs = T("retries: safe", 24, GREEN).shift(UP * 2.6)
        rq = node("APPROVE? a payment", GOLD, w=5.0).shift(LEFT * 3.0 + UP * 1.3)
        self.go(s, 0, FadeIn(rs), FadeIn(rq), rt=0.5)
        wa = T("the user walks away", 28, DIM).shift(RIGHT * 3.4 + UP * 1.3)
        self.mid(s, 0, 0.75, FadeIn(wa), rt=0.4)
        ly = node("two days later: yes", BLUE, w=4.4).shift(DOWN * 0.3)
        self.go(s, 1, FadeIn(ly), rt=0.4)
        q = T("does it pay?", 34, VIOLET).shift(DOWN * 1.7)
        self.mid(s, 1, 0.55, Write(q), rt=0.5)
        self.close(s)

        # 2 · Maker-checker
        s = "maker"; self.title(2, "Maker-checker")
        ck = node("A clerk: fills in the form", BLUE, w=4.8).shift(LEFT * 3.4 + UP * 1.6)
        sp = node("A second person: signs", GREEN, w=4.8).shift(RIGHT * 3.4 + UP * 1.6)
        self.go(s, 0, FadeIn(ck), rt=0.4)
        self.mid(s, 0, 0.4, FadeIn(sp), rt=0.4)
        mc = T("maker-checker", 38, VIOLET).shift(UP * 0.3)
        self.mid(s, 0, 0.75, Write(mc), rt=0.6)
        m1 = T("the model = the maker", 28, BLUE).shift(LEFT * 3.2 + DOWN * 0.9)
        m2 = T("the user = the checker", 28, GREEN).shift(RIGHT * 3.2 + DOWN * 0.9)
        nr = T("no decision from the checker: no run", 28, RED).shift(DOWN * 2.0)
        self.go(s, 1, FadeIn(m1), FadeIn(m2), rt=0.5)
        self.mid(s, 1, 0.55, FadeIn(nr), rt=0.4)
        self.close(s)

        # 3 · Three rules
        s = "rules"; self.title(3, "Three rules")
        h = T("<tt>decide()</tt> and <tt>execute()</tt> enforce three rules", 30, INK).shift(UP * 2.4)
        self.go(s, 0, FadeIn(h), rt=0.4)
        r = rows([("1", "a decision is bound to one request ID · other request: no change", INK), ("2", "only the account holder can approve", INK), ("3", "every request expires after 15 minutes", GOLD)], size=27, buff=0.5).shift(UP * 0.1)
        self.mid(s, 0, 0.35, FadeIn(r[0], shift=RIGHT * 0.2), rt=0.5)
        self.go(s, 1, FadeIn(r[1], shift=RIGHT * 0.2), rt=0.4)
        self.mid(s, 1, 0.5, FadeIn(r[2], shift=RIGHT * 0.2), rt=0.4)
        self.close(s)

        # 4 · Name it: silence never approves
        s = "silence"; self.title(4, "Name it: silence never approves")
        rq = node("The request · Waiting", GOLD, w=4.6).shift(LEFT * 3.2 + UP * 1.2)
        ex = node("EXPIRED", RED, w=3.0).shift(RIGHT * 3.2 + UP * 1.2)
        a = arrow(rq.get_right(), ex.get_left())
        nl = T("no answer in 15 minutes", 24, DIM).next_to(a, DOWN, buff=0.45)
        ln = T("the late yes: no change", 28, RED).shift(DOWN * 0.4)
        self.go(s, 0, FadeIn(rq), FadeIn(ln), rt=0.5)
        self.mid(s, 0, 0.5, GrowArrow(a), FadeIn(nl), FadeIn(ex), rt=0.6)
        sn = T("silence never approves", 40, VIOLET).shift(DOWN * 1.7)
        self.go(s, 1, Write(sn), rt=0.7)
        self.close(s)

        # 5 · Outside the model loop
        s = "outside"; self.title(5, "Outside the model loop")
        lp = RoundedRectangle(corner_radius=0.3, width=5.0, height=2.6, color=VIOLET, stroke_width=2).shift(LEFT * 3.4 + UP * 0.8)
        ll = T("the model loop", 24, VIOLET).next_to(lp, UP, buff=0.12)
        md = node("The model", VIOLET, w=2.6, h=0.7, size=26).move_to(lp).shift(UP * 0.4)
        nt = T("no tool to approve or execute", 22, RED).move_to(lp).shift(DOWN * 0.6)
        yt = node("You, in the terminal", GREEN, w=4.2).shift(RIGHT * 3.4 + UP * 0.8)
        ij = T("injection cannot reach it", 24, GREEN).next_to(yt, DOWN, buff=0.2)
        self.go(s, 0, Create(lp), FadeIn(ll), FadeIn(md), FadeIn(yt), rt=0.6)
        self.mid(s, 0, 0.45, FadeIn(nt), rt=0.4)
        self.mid(s, 0, 0.75, FadeIn(ij), rt=0.4)
        sf = T("the request: stored first · it can wait, expire, or come from another screen", 26, GOLD).shift(DOWN * 1.8)
        self.go(s, 1, FadeIn(sf), rt=0.5)
        self.close(s)

        # 6 · The durable version
        s = "durable"; self.title(6, "The durable version")
        wf = node("Temporal workflow", BLUE, w=4.2).shift(LEFT * 3.4 + UP * 1.7)
        sg = node("parked on a Signal: approval_decision", VIOLET, w=6.0, h=0.8, size=24).shift(RIGHT * 2.6 + UP * 1.7)
        self.go(s, 0, FadeIn(wf), rt=0.4)
        self.mid(s, 0, 0.55, FadeIn(sg), rt=0.5)
        r1 = T("request ID must match", 28, GOLD).shift(LEFT * 3.4 + UP * 0.2)
        r2 = T("a timeout · no compute while it waits", 28, GREEN).shift(RIGHT * 2.8 + UP * 0.2)
        self.go(s, 1, FadeIn(r1), rt=0.4)
        self.mid(s, 1, 0.5, FadeIn(r2), rt=0.4)
        st = node("Stripe MCP: approval links expire after 24 hours", RED, w=8.4, h=0.8, size=26).shift(DOWN * 1.5)
        self.go(s, 2, FadeIn(st), rt=0.5)
        self.close(s)

        # 7 · A line in the prompt?
        s = "prompt"; self.title(7, "A line in the prompt?")
        pl = node("“never pay without approval”", GOLD, w=6.2).shift(UP * 1.6)
        q = T("a control?", 34, VIOLET).shift(UP * 0.4)
        self.go(s, 0, FadeIn(pl), rt=0.5)
        self.mid(s, 0, 0.7, FadeIn(q), rt=0.4)
        no = T("No. Instructions are not controls.", 34, RED).shift(DOWN * 0.7)
        jl = T("July 2025: a coding agent deleted a production database, though told not to", 24, DIM).shift(DOWN * 1.8)
        self.go(s, 1, FadeOut(q), FadeIn(no), rt=0.5)
        self.mid(s, 1, 0.35, FadeIn(jl), rt=0.5)
        self.close(s)

        # 8 · Least privilege
        s = "least"; self.title(8, "Least privilege")
        md = node("The model", VIOLET, w=2.8).shift(LEFT * 4.4 + UP * 1.5)
        ok = T("request: yes", 28, GREEN).shift(LEFT * 0.4 + UP * 1.8)
        no = T("approve, execute: no", 28, RED).shift(LEFT * 0.4 + UP * 1.1)
        self.go(s, 0, FadeIn(md), rt=0.4)
        self.mid(s, 0, 0.5, FadeIn(ok), rt=0.4)
        self.mid(s, 0, 0.75, FadeIn(no), rt=0.4)
        ex = node("execute(): approved only · one bill, amount, date", BLUE, w=8.4, h=0.8, size=26).shift(DOWN * 0.4)
        cp = T("the amount: capped in code, whatever the request says", 28, GOLD).shift(DOWN * 1.7)
        self.go(s, 1, FadeIn(ex), rt=0.5)
        self.mid(s, 1, 0.6, FadeIn(cp), rt=0.4)
        self.close(s)

        # 9 · The agent payment token
        s = "token"; self.title(9, "The agent payment token")
        h = T("Stripe: the agent payment token · four limits", 30, INK).shift(UP * 2.5)
        self.go(s, 0, FadeIn(h), rt=0.5)
        lm = VGroup(*[node(t, c, w=3.0, h=0.8, size=24) for t, c in [("a scope", BLUE), ("a time limit", GOLD), ("an amount cap", GREEN), ("revoke any time", RED)]]).arrange(RIGHT, buff=0.3).shift(UP * 1.1)
        self.go(s, 1, LaggedStart(*[FadeIn(x) for x in lm], lag_ratio=0.3), rt=1.2)
        yd = T("your design, request then approve: a small version of the same idea", 28, VIOLET).shift(DOWN * 0.6)
        iv = T("explain it that way in an interview", 26, GREEN).next_to(yd, DOWN, buff=0.3)
        self.mid(s, 1, 0.45, FadeIn(yd), rt=0.5)
        self.mid(s, 1, 0.75, FadeIn(iv), rt=0.4)
        self.close(s)

        # 10 · The moral
        s = "moral"; self.title(10, "The moral")
        q = T("the late yes: no · silence: EXPIRED", 32, RED).shift(UP * 2.3)
        self.go(s, 0, FadeIn(q), rt=0.5)
        b, ar = chain(["the model proposes", "a person approves in 15 min", "code with limits pays"], [VIOLET, GREEN, BLUE], w=4.0, buff=0.5, h=0.8, size=24)
        VGroup(b, ar).shift(UP * 0.6)
        self.go(s, 1, FadeIn(b[0]), rt=0.4)
        self.mid(s, 1, 0.3, GrowArrow(ar[0]), FadeIn(b[1]), rt=0.5)
        self.mid(s, 1, 0.6, GrowArrow(ar[1]), FadeIn(b[2]), rt=0.5)
        nx = T("Next: “Add evals”, the first scorecard: 12 tasks, 3 trials each", 28, DIM).to_edge(DOWN, buff=0.6)
        self.go(s, 2, FadeIn(nx), rt=0.5)
        self.close(s)
