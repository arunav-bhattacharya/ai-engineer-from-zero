"""Manim version of "Two files, four conditions: test what helps a coding agent" (w09d13-trials).
Every animation starts at its line from the timeline in $TIMELINE (the estimate, or the voiced timeline)."""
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


def mark(kind, text, size=30, color=None):
    m = Tex({"ok": r"$\checkmark$", "bad": r"$\times$"}.get(kind, r"$\cdot$"), font_size=size + 2, color={"ok": GREEN, "bad": RED}.get(kind, DIM))
    return VGroup(m, T(text, size, color or INK)).arrange(RIGHT, buff=0.3)




RES = {"none": ("16 of 18", "67% to 97%", "4.8", "$0.057"), "instructions": ("12 of 18", "44% to 84%", "6.2", "$0.075"),
       "skill": ("18 of 18", "82% to 100%", "3.8", "$0.045"), "both": ("18 of 18", "82% to 100%", "3.2", "$0.039")}


def grid(cells):
    """The two by two: rows are the instructions file off and on, columns the skill off and on."""
    pos = {"none": UL, "skill": UR, "instructions": DL, "both": DR}
    g = {k: VGroup(*[T(t, 26, c) for t, c in cells[k]]).arrange(DOWN, buff=0.12) for k in pos}
    box = {k: RoundedRectangle(corner_radius=0.18, width=3.6, height=1.5, stroke_color=BLUE, stroke_width=3, fill_color=BLUE, fill_opacity=0.08) for k in pos}
    for k, d in pos.items():
        c = np.array([d[0] * 2.0, d[1] * 0.9 - 0.3, 0])
        box[k].move_to(c); g[k].move_to(c)
    hx = VGroup(T("skill off", 24, DIM).move_to([-2.0, 1.65, 0]), T("skill on", 24, DIM).move_to([2.0, 1.65, 0]))
    hy = VGroup(T("no instructions", 24, DIM).move_to([-5.3, 0.6, 0]), T("instructions", 24, DIM).move_to([-5.3, -1.2, 0]))
    return box, g, VGroup(hx, hy)


class FourConditions(Scene):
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

    def at(self, sid, k, dt, *anims, rt=0.6):
        self.until(self.line(sid, k) + dt)
        self.play(*anims, run_time=rt)

    def close(self, sid):
        self.until(SC[sid]["end"] - 0.55)
        if self.mobjects:
            self.play(*[FadeOut(m) for m in self.mobjects], run_time=0.45)
        self.until(SC[sid]["end"])

    def title(self, n, text):
        self.add(T(f"<b>{n}</b>    {text}", 28, DIM).to_corner(UL, buff=0.45))

    def show(self, n, a, keys=None, arrows=None):
        keys = keys or list(n); arrows = arrows if arrows is not None else list(a)
        return [FadeIn(n[k]) for k in keys] + [GrowArrow(a[k]) for k in arrows]

    def construct(self):
        # 1 · The question
        s = "ask"; self.title(1, "The question")
        tm, fl, ag = node("teammate", VIOLET, w=2.2, size=26), node("instructions + skill", BLUE, w=3.6, size=26), node("coding agent", GREEN, w=2.6, size=26)
        ch = VGroup(tm, fl, ag).arrange(RIGHT, buff=0.9).shift(UP * 0.6)
        self.go(s, 0, FadeIn(tm), GrowArrow(link(tm, fl)), FadeIn(fl), rt=0.9)
        ok = T("next afternoon: every task fixed", 30, GREEN).next_to(ch, DOWN, buff=0.6)
        cl = T("the chat: the skill works", 30, GOLD).next_to(ok, DOWN, buff=0.3)
        self.go(s, 1, GrowArrow(link(fl, ag)), FadeIn(ag), FadeIn(ok), rt=0.8); self.at(s, 1, 2.6, FadeIn(cl))
        q = T("Can the team believe that claim?", 32, GOLD).to_edge(DOWN, buff=0.5)
        self.go(s, 2, FadeIn(q))
        self.close(s)

        # 2 · One good afternoon
        s = "trap"; self.title(2, "One good afternoon")
        hd = T("One good afternoon proves little", 32).to_edge(UP, buff=1.1)
        rw = VGroup(mark("bad", "the agent varies from run to run", 28, RED), mark("bad", "two files changed, not one", 28, RED),
                    mark("bad", "tool version and loaded files: not recorded", 28, RED)).arrange(DOWN, buff=0.3, aligned_edge=LEFT).next_to(hd, DOWN, buff=0.6)
        self.go(s, 0, FadeIn(hd), FadeIn(rw[0]))
        self.go(s, 1, FadeIn(rw[1]), rt=0.5); self.at(s, 1, 2.8, FadeIn(rw[2]), rt=0.5)
        self.close(s)

        # 3 · A bakery tests two changes
        s = "bakery"; self.title(3, "A bakery tests two changes")
        hd = T("A new oven setting and a new flour", 32).to_edge(UP, buff=1.1)
        self.go(s, 0, FadeIn(hd))
        b4 = T("4 mixes, 3 batches of each", 30, GREEN).next_to(hd, DOWN, buff=0.4)
        self.go(s, 1, FadeIn(b4))
        lb = T("each tray: a label with the oven setting and the flour bag", 26, DIM).next_to(b4, DOWN, buff=0.3)
        self.go(s, 2, FadeIn(lb))
        tb = table([("the oven setting", "the instructions file"), ("the flour", "the skill"), ("a batch", "a trial"), ("the tray label", "the manifest")], 28).shift(DOWN * 0.9)
        self.go(s, 3, FadeIn(tb[0]), rt=0.4)
        for i in range(1, 4):
            self.at(s, 3, 1.2 * i, FadeIn(tb[i], shift=RIGHT * 0.2), rt=0.4)
        br = mark("bad", "a baker tastes each loaf: an agent needs checks in code", 26, RED).to_edge(DOWN, buff=0.35)
        self.go(s, 4, FadeIn(br))
        self.close(s)

        # 4 · The cheap test
        s = "obvious"; self.title(4, "The cheap test")
        hd = T("The cheap test: none against both, 36 trials", 30, GOLD).to_edge(UP, buff=1.1)
        box, g, hh = grid({k: [(k, INK)] for k in RES})
        self.go(s, 0, FadeIn(hd), FadeIn(box["none"]), FadeIn(box["both"]), FadeIn(g["none"]), FadeIn(g["both"]), FadeIn(hh), rt=0.9)
        n2, b2 = T("none: 16 of 18", 26).move_to(g["none"]), T("both: 18 of 18", 26, GREEN).move_to(g["both"])
        self.go(s, 1, Transform(g["none"], n2), Transform(g["both"], b2), rt=0.6)
        nt = T("Two conditions: a combined claim only. Which file helped? Unknown.", 28, VIOLET).to_edge(DOWN, buff=0.5)
        self.go(s, 2, FadeIn(nt))
        self.close(s)

        # 5 · Four conditions
        s = "four"; self.title(5, "Four conditions")
        hd = T("Two switches, four conditions", 32).to_edge(UP, buff=1.1)
        box, g, hh = grid({k: [(k, INK)] for k in RES})
        self.go(s, 0, FadeIn(hd), FadeIn(hh), *[FadeIn(box[k]) for k in box], *[FadeIn(g[k]) for k in g], rt=1.0)
        qq = T("does each file help alone? does the pair do more?", 26, VIOLET).to_edge(DOWN, buff=1.0)
        self.go(s, 1, FadeIn(qq))
        tr = T("6 tasks x 3 repeats x 4 conditions = 72 trials", 30, GREEN).to_edge(DOWN, buff=0.4)
        self.go(s, 2, FadeIn(tr))
        self.close(s)

        # 6 · Record what each trial loaded
        s = "manifest"; self.title(6, "Record what each trial loaded")
        hd = T("One row per trial, with a manifest", 32).to_edge(UP, buff=1.1)
        mf = VGroup(mark("ok", "tool and version"), mark("ok", "condition"), mark("ok", "a hash of each loaded file")).arrange(DOWN, buff=0.24, aligned_edge=LEFT).next_to(hd, DOWN, buff=0.45)
        self.go(s, 0, FadeIn(hd), FadeIn(mf), rt=0.8)
        ed = T("instructions edited: a new hash, never mixed in one rate", 28, GOLD).next_to(mf, DOWN, buff=0.45)
        self.go(s, 1, FadeIn(ed))
        sc = T("success: the tests pass + every isolation check holds", 28, GREEN).to_edge(DOWN, buff=0.6)
        self.go(s, 2, FadeIn(sc))
        self.close(s)

        # 7 · The full run
        s = "report"; self.title(7, "The full run")
        hd = T("Recorded mode: illustrative odds, a rehearsal", 28, GOLD).to_edge(UP, buff=1.1)
        box, g, hh = grid({k: [(k, INK), (RES[k][0], RED if k == "instructions" else GREEN if RES[k][0] == "18 of 18" else INK)] for k in RES})
        self.go(s, 0, FadeIn(hd), FadeIn(hh), *[FadeIn(box[k]) for k in box], rt=0.8)
        self.go(s, 1, *[FadeIn(g[k]) for k in g], rt=0.8)
        q = T("Did the house rules make the agent worse?", 30, VIOLET).to_edge(DOWN, buff=0.5)
        self.go(s, 2, FadeIn(q), Indicate(box["instructions"], color=RED), rt=0.8)
        self.close(s)

        # 8 · Read the intervals
        s = "interval"; self.title(8, "Read the intervals")
        hd = T("A 95% interval next to each rate", 30).to_edge(UP, buff=1.1)
        box, g, hh = grid({k: [(k, INK), (RES[k][0], INK), (RES[k][1], GOLD if k in ("none", "instructions") else DIM)] for k in RES})
        self.go(s, 0, FadeIn(hd), FadeIn(hh), *[FadeIn(box[k]) for k in box], *[FadeIn(g[k]) for k in g], rt=0.8)
        ov = T("44% to 84% and 67% to 97% overlap a lot: the gap is noise", 28, GOLD).to_edge(DOWN, buff=1.0)
        self.go(s, 1, Indicate(box["none"], color=GOLD), Indicate(box["instructions"], color=GOLD), rt=0.8); self.at(s, 1, 2.6, FadeIn(ov))
        nc = T("Overlap: say no clear difference", 30, GREEN).to_edge(DOWN, buff=0.4)
        self.go(s, 2, FadeIn(nc))
        self.close(s)

        # 9 · Where the clear lead is
        s = "effort"; self.title(9, "Where the clear lead is")
        hd = T("Mean turns and cost for each task", 30).to_edge(UP, buff=1.1)
        box, g, hh = grid({k: [(k, INK), (RES[k][2] + " turns, " + RES[k][3], GREEN if k == "both" else INK)] for k in RES})
        self.go(s, 0, FadeIn(hd), FadeIn(hh), *[FadeIn(box[k]) for k in box], *[FadeIn(g[k]) for k in g], rt=0.8)
        ld = T("both files: the fewest turns and the lowest cost", 30, GREEN).to_edge(DOWN, buff=0.5)
        self.go(s, 1, Indicate(box["both"], color=GREEN), FadeIn(ld), rt=0.8)
        self.close(s)

        # 10 · Before a live run
        s = "live"; self.title(10, "Before a live run")
        hd = T("A live run costs real money", 32, GOLD).to_edge(UP, buff=1.1)
        self.go(s, 0, FadeIn(hd))
        rf = mark("bad", "no approved budget or tool command: refused, exit code 2", 28, RED).next_to(hd, DOWN, buff=0.5)
        self.go(s, 1, FadeIn(rf))
        sm = T("same tasks, harness, checks and report; the version from the tool", 26, DIM).next_to(rf, DOWN, buff=0.35)
        self.at(s, 1, 3.0, FadeIn(sm))
        rp = VGroup(mark("ok", "still overlap? add repeats, not conditions", 28), mark("ok", "write down: no clear difference", 28)).arrange(DOWN, buff=0.25, aligned_edge=LEFT).to_edge(DOWN, buff=0.6)
        self.go(s, 2, FadeIn(rp[0])); self.at(s, 2, 2.4, FadeIn(rp[1]))
        self.close(s)

        # 11 · The moral
        s = "moral"; self.title(11, "The moral")
        q = T("Does the skill work? One afternoon cannot say.", 32).to_edge(UP, buff=1.1)
        self.go(s, 0, FadeIn(q))
        st = VGroup(*[node(x, c, w=w, size=24) for x, c, w in [("4 conditions", BLUE, 2.4), ("repeats", BLUE, 1.8), ("a manifest per row", GOLD, 3.2), ("an interval per rate", GREEN, 3.4)]]).arrange(RIGHT, buff=0.75)
        sa = [Arrow(st[i].get_right(), st[i + 1].get_left(), buff=0.06, stroke_width=4, color=INK, tip_length=0.18, max_tip_length_to_length_ratio=0.5) for i in range(3)]
        self.go(s, 1, FadeIn(st[0]), rt=0.4)
        for i in range(3):
            self.at(s, 1, 0.8 + 0.8 * i, GrowArrow(sa[i]), FadeIn(st[i + 1]), rt=0.4)
        mo = T("Call an overlap what it is: no clear difference.", 30, GOLD).to_edge(DOWN, buff=0.8)
        self.go(s, 2, FadeIn(mo, shift=UP * 0.2))
        self.close(s)
        self.until(TL["duration"] + 0.02)   # the voice MP3 runs about 0.02 s past the timeline: keep the last frame
