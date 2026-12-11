"""3Blue1Brown-style twin of "The probes you must survive" (w14d6-probes), Manim CE with LaTeX.
Each scene waits for its narration lines by their start times in the timeline, and is padded to its exact length.
Facts: ``a team decision'' earns the note ``role not clear''; the probes after the story; a design review answer names
the choice, reason and cost; the director after the premiere; one honest line per probe, with I for your part.
render: TIMELINE=.../w14d6-probes.timeline.json manim -r 2560,1440 --fps 30 w14d6-probes.manim.py ProbesSurvive"""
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


class ProbesSurvive(Scene):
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
        # 1 · Who made the call?
        s = "ask"; self.title(1, "Who made the call?")
        q = T("``What was the hardest decision, and who made that call?''", 28, GOLD).shift(UP * 1.8)
        self.go(s, 0, FadeIn(q), rt=0.5)
        a = T("``It was a team decision.''", 30, INK).shift(UP * 0.4)
        nt = node("the interviewer writes one short note", DIM, w=5.4).shift(DOWN * 1.0)
        wq = T("What does the note say?", 28, VIOLET).shift(DOWN * 2.2)
        self.go(s, 1, FadeIn(a), rt=0.4)
        self.mid(s, 1, 0.4, FadeIn(nt), rt=0.4)
        self.mid(s, 1, 0.7, FadeIn(wq), rt=0.4)
        self.close(s)

        # 2 · The probes
        s = "probes"; self.title(2, "The probes")
        hd = T("from people who hire, right after the story", 24, DIM).shift(UP * 2.5)
        self.go(s, 0, FadeIn(hd), rt=0.4)
        pr = VGroup(*[T(t, 24, c) for t, c in [("How did you evaluate it?", BLUE), ("Who made the hardest call?", BLUE), ("Why this library version?", BLUE), ("Explain this code that the agent wrote.", BLUE),
                     ("Walk me through a production AI system that broke.", GOLD), ("Walk me through your coding session with an assistant.", GOLD), ("Some companies ask for the transcripts.", RED)]]).arrange(DOWN, buff=0.2, aligned_edge=LEFT).shift(DOWN * 0.2)
        self.go(s, 1, FadeIn(pr[0]), rt=0.3)
        self.mid(s, 1, 0.25, FadeIn(pr[1]), rt=0.3)
        self.mid(s, 1, 0.5, FadeIn(pr[2]), rt=0.3)
        self.mid(s, 1, 0.75, FadeIn(pr[3]), rt=0.3)
        self.go(s, 2, FadeIn(pr[4]), rt=0.3)
        self.mid(s, 2, 0.35, FadeIn(pr[5]), rt=0.3)
        self.mid(s, 2, 0.7, FadeIn(pr[6]), rt=0.3)
        self.close(s)

        # 3 · What you know
        s = "familiar"; self.title(3, "What you know")
        dr = T("after a design review: ``why this, and not that?''", 28, INK).shift(UP * 1.8)
        self.go(s, 0, FadeIn(dr), rt=0.5)
        cr = VGroup(*[node(t, c, w=2.4) for t, c in [("the choice", BLUE), ("the reason", GOLD), ("the cost", RED)]]).arrange(RIGHT, buff=0.4).shift(UP * 0.2)
        ob = T("in one breath; a long answer loses the room", 26, GREEN).shift(DOWN * 1.2)
        self.go(s, 1, LaggedStart(*[FadeIn(x) for x in cr], lag_ratio=0.3), rt=0.8)
        self.mid(s, 1, 0.5, FadeIn(ob), rt=0.4)
        self.close(s)

        # 4 · A page per probe
        s = "page"; self.title(4, "A page per probe")
        pg = VGroup(*[Rectangle(width=1.6, height=2.1, color=DIM, stroke_width=2) for _ in range(4)]).arrange(RIGHT, buff=0.3).shift(UP * 1.0)
        for p in pg: p.add(VGroup(*[Line(LEFT * 0.55, RIGHT * 0.55, stroke_width=2, color=DIM) for _ in range(6)]).arrange(DOWN, buff=0.22).move_to(p))
        self.go(s, 0, LaggedStart(*[FadeIn(p) for p in pg], lag_ratio=0.2), rt=0.9)
        bd = VGroup(T("a line only written on paper comes out longer, with filler", 26, RED), T("the interviewer cannot find the point", 26, RED)).arrange(DOWN, buff=0.2).shift(DOWN * 1.4)
        self.go(s, 1, FadeIn(bd[0]), rt=0.4)
        self.mid(s, 1, 0.5, FadeIn(bd[1]), rt=0.4)
        self.close(s)

        # 5 · After the premiere
        s = "premiere"; self.title(5, "After the premiere")
        dc = node("the director", GOLD, w=2.6).shift(LEFT * 3.4 + UP * 1.5)
        qs = VGroup(*[T(t, 24, INK) for t in ["How did you film that scene?", "Who chose the ending?", "What did you cut?"]]).arrange(DOWN, buff=0.2, aligned_edge=LEFT).shift(RIGHT * 2.4 + UP * 1.5)
        self.go(s, 0, FadeIn(dc), rt=0.4)
        self.mid(s, 0, 0.4, LaggedStart(*[FadeIn(x) for x in qs], lag_ratio=0.3), rt=0.9)
        mp = VGroup(T("critics = the interviewer;  questions = the probes", 26, GOLD), T("footage = your files: the eval run, the failure log, the code", 26, GOLD)).arrange(DOWN, buff=0.2).shift(DOWN * 0.5)
        self.go(s, 1, FadeIn(mp[0]), rt=0.4)
        self.mid(s, 1, 0.45, FadeIn(mp[1]), rt=0.4)
        br = T("breaks: a charming answer with no file behind it costs trust", 26, RED).shift(DOWN * 2.0)
        self.go(s, 2, FadeIn(br), rt=0.5)
        self.close(s)

        # 6 · One clean line
        s = "line"; self.title(6, "One clean line")
        q = T("Who made the call? What makes a clean answer? Pause and guess.", 26, VIOLET).shift(UP * 2.3)
        self.go(s, 0, FadeIn(q), rt=0.5)
        ln = VGroup(T("``I did. I made the payment tool request only,", 30, INK), T("because the model must never move money on its own.''", 30, INK)).arrange(DOWN, buff=0.2).shift(UP * 0.7)
        self.go(s, 1, FadeIn(ln), rt=0.6)
        tg = VGroup(*[node(t, c, w=2.8, h=0.7, size=24) for t, c in [("starts with I", GREEN), ("names the decision", BLUE), ("gives the reason", GOLD)]]).arrange(RIGHT, buff=0.3).shift(DOWN * 0.9)
        ob = T("one breath", 26, GREEN).shift(DOWN * 2.0)
        self.go(s, 2, LaggedStart(*[FadeIn(x) for x in tg], lag_ratio=0.3), rt=0.8)
        self.mid(s, 2, 0.6, FadeIn(ob), rt=0.4)
        self.close(s)

        # 7 · Name it
        s = "name"; self.title(7, "Name it")
        nm = T("one honest line per probe", 36, GOLD).shift(UP * 1.6)
        sy = T("write a line for each probe; say it out loud until it is short", 26, INK).shift(UP * 0.4)
        self.go(s, 0, FadeIn(nm), rt=0.4)
        self.mid(s, 0, 0.5, FadeIn(sy), rt=0.4)
        ea = T("your part, the choice, the reason; every number from a file you can open", 24, GREEN).shift(DOWN * 0.9)
        self.go(s, 1, FadeIn(ea), rt=0.5)
        self.close(s)

        # 8 · Where it fails
        s = "weak"; self.title(8, "Where it fails")
        fl = VGroup(*[node(t, RED, w=3.0, h=0.75, size=24) for t in ["overstate your role", "understate it", "ramble"]]).arrange(RIGHT, buff=0.3).shift(UP * 1.9)
        self.go(s, 0, FadeIn(fl[0]), rt=0.3)
        self.mid(s, 0, 0.4, FadeIn(fl[1]), rt=0.3)
        self.mid(s, 0, 0.7, FadeIn(fl[2]), rt=0.3)
        nd = VGroup(T("expect the same output for the same input every time", 26, RED), T("a model can answer one input two ways: evals run each task three times", 24, INK)).arrange(DOWN, buff=0.2).shift(UP * 0.2)
        self.go(s, 1, FadeIn(nd[0]), rt=0.4)
        self.mid(s, 1, 0.45, FadeIn(nd[1]), rt=0.4)
        rt_ = T("a line that needs two breaths: cut it in half", 28, GOLD).shift(DOWN * 1.5)
        self.go(s, 2, FadeIn(rt_), rt=0.5)
        self.close(s)

        # 9 · The moral
        s = "moral"; self.title(9, "The moral")
        a = VGroup(T("the critics ask; the director points at the footage", 28, GOLD), T("one honest line per probe, with I for your part", 28, GREEN)).arrange(DOWN, buff=0.3).shift(UP * 1.6)
        self.go(s, 0, FadeIn(a[0]), rt=0.4)
        self.mid(s, 0, 0.5, FadeIn(a[1]), rt=0.4)
        nt = node("the note: role not clear", RED, w=4.6).shift(DOWN * 0.3)
        self.go(s, 1, FadeIn(nt), rt=0.5)
        nx = T("Next, in Final mock: a full mock loop, scored like an interviewer", 26, VIOLET).to_edge(DOWN, buff=0.5)
        self.fin(s, 2, FadeIn(nx), rt=0.5)
        self.close(s)
