"""3Blue1Brown-style twin of "Practice with an AI interviewer" (w14d7-interviewer), Manim CE with LaTeX.
Each scene waits for its narration lines by their start times in the timeline, and is padded to its exact length.
Facts: Anthropic encourages practice with Claude and bans AI in live rounds; one round with follow-ups on gaps, six
scored axes with evidence; local model free, Haiku 5.5 under a cent a round, 4096 tokens; a vague line scores one.
render: TIMELINE=.../w14d7-interviewer.timeline.json manim -r 2560,1440 --fps 30 w14d7-interviewer.manim.py AIInterviewer"""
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


def link(a, b, color=DIM, buff=0.1, dashed=False):
    """An arrow between the nearest sides of two mobjects."""
    dx, dy = b.get_x() - a.get_x(), b.get_y() - a.get_y()
    if abs(dx) > abs(dy) * 1.2:
        A, B = (a.get_right(), b.get_left()) if dx > 0 else (a.get_left(), b.get_right())
    else:
        A, B = (a.get_bottom(), b.get_top()) if dy < 0 else (a.get_top(), b.get_bottom())
    ar = Arrow(A, B, buff=buff, stroke_width=3, color=color, max_tip_length_to_length_ratio=0.25, max_stroke_width_to_length_ratio=8)
    return DashedVMobject(ar, num_dashes=12) if dashed else ar


def rows(items, size=30, buff=0.28):
    """A left-aligned list of (text, colour) rows."""
    return VGroup(*[T(t, size, c) for t, c in items]).arrange(DOWN, buff=buff, aligned_edge=LEFT)


def bars(vals, labels, colors, unit=1.0, w=0.9, buff=0.7, size=26, tops=None):
    """Bars on a common floor, a label under each and an optional value on top."""
    g = VGroup(*[Rectangle(width=w, height=max(0.02, v * unit), stroke_width=0, fill_color=c, fill_opacity=0.85) for v, c in zip(vals, colors)])
    g.arrange(RIGHT, buff=buff, aligned_edge=DOWN)
    ls = VGroup(*[T(l, size, DIM).next_to(b, DOWN, buff=0.18) for b, l in zip(g, labels)])
    ts = VGroup(*[T(t, size, c).next_to(b, UP, buff=0.12) for b, t, c in zip(g, tops, colors)]) if tops else VGroup()
    return g, ls, ts


class AIInterviewer(Scene):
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

    def fin(self, sid, k, *anims, rt=0.6):  # the last line: drawn by the scene end minus 1.6 s
        self.until(min(self.line(sid, k), SC[sid]["end"] - 1.75 - rt))
        self.play(*anims, run_time=rt)

    def close(self, sid):
        self.until(SC[sid]["end"] - 0.55)
        if self.mobjects:
            self.play(*[FadeOut(m) for m in self.mobjects], run_time=0.45)
        self.until(SC[sid]["end"])

    def title(self, n, text):
        self.add(T(f"<b>{n}</b>    {text}", 28, DIM).to_corner(UL, buff=0.45))

    def construct(self):
        # 1 · Trust that score?
        s = "ask"; self.title(1, "Trust that score?")
        md = node("a model plays the interviewer", VIOLET, w=4.8).shift(UP * 1.9)
        self.go(s, 0, FadeIn(md), rt=0.5)
        sc = VGroup(*[node("3/4", GREEN, w=1.4, h=0.8, size=28) for _ in range(6)]).arrange(RIGHT, buff=0.3).shift(UP * 0.4)
        sl = T("3 of 4 on every axis", 26, DIM).next_to(sc, DOWN, buff=0.3)
        self.go(s, 1, LaggedStart(*[FadeIn(x) for x in sc], lag_ratio=0.15), FadeIn(sl), rt=1.0)
        q = T("Can you trust that score?", 30, GOLD).shift(DOWN * 1.5)
        self.mid(s, 1, 0.6, FadeIn(q), rt=0.4)
        self.close(s)

        # 2 · The rules
        s = "rules"; self.title(2, "The rules")
        pr = VGroup(node("practice", GREEN, w=2.6), T("Anthropic encourages practice with Claude", 24, INK)).arrange(DOWN, buff=0.25).shift(LEFT * 3.2 + UP * 0.8)
        lv = VGroup(node("live round", RED, w=2.6), T("no AI, unless the company says otherwise", 24, INK)).arrange(DOWN, buff=0.25).shift(RIGHT * 3.2 + UP * 0.8)
        self.go(s, 0, FadeIn(pr), rt=0.5)
        self.go(s, 1, FadeIn(lv), rt=0.5)
        ln = DashedLine(UP * 2.0, DOWN * 0.6, color=DIM)
        ap = T("keep practice and the real round apart", 28, GOLD).shift(DOWN * 1.6)
        self.mid(s, 1, 0.5, Create(ln), FadeIn(ap), rt=0.5)
        self.close(s)

        # 3 · One practice round
        s = "round"; self.title(3, "One practice round")
        st = VGroup(*[node(t, c, w=3.0, h=0.8, size=24) for t, c in [("a prompt", BLUE), ("your answer", INK), ("one follow-up", GOLD), ("you type done", GREEN)]]).arrange(RIGHT, buff=0.4).shift(UP * 1.8)
        self.go(s, 0, FadeIn(st[0]), rt=0.4)
        self.mid(s, 0, 0.5, GrowArrow(link(st[0], st[1])), FadeIn(st[1]), rt=0.4)
        gp = T("each follow-up goes after a gap: numbers, failures, evals, permissions or cost", 24, INK).shift(UP * 0.6)
        self.go(s, 1, GrowArrow(link(st[1], st[2])), FadeIn(st[2]), rt=0.4)
        self.mid(s, 1, 0.4, FadeIn(gp), rt=0.4)
        self.go(s, 2, GrowArrow(link(st[2], st[3])), FadeIn(st[3]), rt=0.4)
        out = VGroup(T("six axes scored, a line of evidence for each", 26, GOLD), T("scores logged; the weakest axis across all mocks", 26, VIOLET)).arrange(DOWN, buff=0.2).shift(DOWN * 0.9)
        self.mid(s, 2, 0.3, FadeIn(out[0]), rt=0.4)
        self.mid(s, 2, 0.6, FadeIn(out[1]), rt=0.4)
        self.close(s)

        # 4 · Free or sharper
        s = "cost"; self.title(4, "Free or sharper")
        op = VGroup(VGroup(node("local model on your Mac", BLUE, w=4.0), T("costs nothing", 26, GREEN)).arrange(DOWN, buff=0.2), VGroup(node("Claude Haiku 5.5", VIOLET, w=3.4), T("sharper, under a cent a round", 26, GOLD)).arrange(DOWN, buff=0.2)).arrange(RIGHT, buff=1.4).shift(UP * 1.2)
        self.go(s, 0, FadeIn(op[0]), rt=0.4)
        self.mid(s, 0, 0.45, FadeIn(op[1]), rt=0.4)
        tr = VGroup(T("trap: Haiku's thinking counts toward the token limit", 26, RED), T("so the script asks for up to 4096 tokens: the scores arrive whole", 26, INK)).arrange(DOWN, buff=0.2).shift(DOWN * 1.0)
        self.go(s, 1, FadeIn(tr[0]), rt=0.4)
        self.mid(s, 1, 0.45, FadeIn(tr[1]), rt=0.4)
        self.close(s)

        # 5 · A driving simulator
        s = "sim"; self.title(5, "A driving simulator")
        sm = node("simulator at the school", BLUE, w=4.0).shift(LEFT * 3.0 + UP * 1.7)
        sh = node("the same sheet as the examiner", GOLD, w=4.6).shift(RIGHT * 2.8 + UP * 1.7)
        self.go(s, 0, FadeIn(sm), rt=0.4)
        self.mid(s, 0, 0.5, GrowArrow(link(sm, sh)), FadeIn(sh), rt=0.5)
        mp = VGroup(T("simulator = the model;  sheet = six scores with evidence", 26, GOLD), T("examiner = the interviewer; the simulator never rides along on the day", 24, GOLD)).arrange(DOWN, buff=0.2).shift(UP * 0.1)
        self.go(s, 1, FadeIn(mp[0]), rt=0.4)
        self.mid(s, 1, 0.45, FadeIn(mp[1]), rt=0.4)
        br = VGroup(T("breaks: a simulator follows the same rules;", 26, RED), T("a model grader has biases: one answer, two scores on two runs", 26, RED)).arrange(DOWN, buff=0.15).shift(DOWN * 1.6)
        self.go(s, 2, FadeIn(br), rt=0.5)
        self.mid(s, 2, 0.45, Circumscribe(br, color=RED, buff=0.15), rt=0.9)
        self.close(s)

        # 6 · One vague line
        s = "vague"; self.title(6, "One vague line")
        vl = T("``We add guardrails and watch the latency.''", 30, INK).shift(UP * 2.0)
        g = T("What does the model grader give for evals? Pause and guess.", 26, VIOLET).shift(UP * 1.0)
        self.go(s, 0, FadeIn(vl), rt=0.4)
        self.mid(s, 0, 0.55, FadeIn(g), rt=0.4)
        mg = VGroup(T("model grader", 24, DIM), T("3", 48, GOLD)).arrange(DOWN, buff=0.15).shift(LEFT * 2.6 + DOWN * 0.6)
        bi = T("judges often pass a vague answer", 22, DIM).next_to(mg, DOWN, buff=0.2)
        self.go(s, 1, FadeIn(mg), FadeIn(bi), rt=0.5)
        rl = VGroup(T("read the evidence", 24, DIM), T("1", 48, RED)).arrange(DOWN, buff=0.15).shift(RIGHT * 2.6 + DOWN * 0.6)
        no = T("``watch the latency'': no eval plan at all", 22, RED).next_to(rl, DOWN, buff=0.2)
        self.go(s, 2, FadeIn(rl), FadeIn(no), rt=0.5)
        self.close(s)

        # 7 · Name it
        s = "name"; self.title(7, "Name it")
        nm = VGroup(T("a sparring partner,", 36, GOLD), T("never the judge", 36, RED)).arrange(RIGHT, buff=0.3).shift(UP * 0.8)
        ck = T("real follow-ups; check each score against its evidence", 26, INK).shift(DOWN * 0.5)
        self.go(s, 0, FadeIn(nm), rt=0.5)
        self.mid(s, 0, 0.45, FadeIn(ck), rt=0.4)
        self.close(s)

        # 8 · Help and harm
        s = "guard"; self.title(8, "Help and harm")
        hp = VGroup(node("helps", GREEN, w=2.2), T("nobody is free; follow-ups on your weak spots", 24, INK)).arrange(RIGHT, buff=0.4).shift(UP * 1.6)
        hm = VGroup(node("hurts", RED, w=2.2), T("numbers trusted over evidence; use in a live round", 24, INK)).arrange(RIGHT, buff=0.4).shift(UP * 0.4)
        self.go(s, 0, FadeIn(hp), rt=0.5)
        self.go(s, 1, FadeIn(hm), rt=0.5)
        rt_ = T("practice often; believe a score only when its evidence holds", 28, GOLD).shift(DOWN * 1.1)
        self.go(s, 2, FadeIn(rt_), rt=0.5)
        self.close(s)

        # 9 · The moral
        s = "moral"; self.title(9, "The moral")
        a = VGroup(T("practice in the simulator; drive alone on the day", 28, GOLD), T("read every score with its evidence; watch your weakest axis", 26, INK)).arrange(DOWN, buff=0.25).shift(UP * 1.8)
        self.go(s, 0, FadeIn(a[0]), rt=0.4)
        self.mid(s, 0, 0.5, FadeIn(a[1]), rt=0.4)
        br = VGroup(*[node(t, c, w=3.4, h=0.8, size=24) for t, c in [("the Bill-pay helper", BLUE), ("its eval numbers", GOLD), ("its failure log", GREEN)]]).arrange(RIGHT, buff=0.3).shift(DOWN * 0.2)
        bl = T("bring them into every round", 24, DIM).next_to(br, UP, buff=0.25)
        self.go(s, 1, FadeIn(bl), LaggedStart(*[FadeIn(x) for x in br], lag_ratio=0.25), rt=0.9)
        gl = T("Book your next mock with a new prompt. Good luck in the real one.", 28, VIOLET).to_edge(DOWN, buff=0.5)
        self.fin(s, 2, FadeIn(gl), rt=0.5)
        self.close(s)
