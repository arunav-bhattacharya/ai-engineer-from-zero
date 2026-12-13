"""Manim version of "A clock on each handover, and a plan you can replay" (w09d14-replay).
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


def chain(*nodes, buff=0.7):
    return VGroup(*nodes).arrange(RIGHT, buff=buff)


def arrows(ch, color=INK):
    return VGroup(*[link(ch[i], ch[i + 1], color=color, buff=0.06) for i in range(len(ch) - 1)])


class ClockAndReplay(Scene):
    def until(self, t):
        dt = t - self.renderer.time
        if dt > 1e-3:
            self.wait(dt)

    def at(self, sid, k, frac=0.0):
        """A moment inside line k (frac 0 = its start, 1 = its end), never later than the scene end minus 2.4 s,
        so every line is drawn by the scene end minus 1.6 s."""
        l = SC[sid]["lines"][k]
        return min(l["start"] + frac * (l["end"] - l["start"]), SC[sid]["end"] - 2.4)

    def go(self, sid, k, *anims, frac=0.0, rt=0.8):
        self.until(self.at(sid, k, frac))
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

    def pair(self, left, right, size=28, y=-2.6):
        """Two notes at the same distance from the centre line."""
        a, b = left, right
        a.move_to(LEFT * 3.4 + UP * y); b.move_to(RIGHT * 3.4 + UP * y)
        return a, b

    def floor(self, y=0.9):
        """checker, find, balance, propose, notify, user: the run as a chain, with short links that keep a visible head."""
        ns = [node("checker", BLUE, w=1.6, size=26), node("find", GREEN, w=1.1, size=26), node("balance", GREEN, w=1.6, size=26),
              node("propose", GREEN, w=1.6, size=26), node("notify", GREEN, w=1.4, size=26), node("user", GOLD, w=1.1, size=26)]
        ch = chain(*ns, buff=0.8).shift(UP * y)
        ar = VGroup(*[Arrow(ch[i].get_right(), ch[i + 1].get_left(), buff=0.06, stroke_width=4, color=INK,
                            max_tip_length_to_length_ratio=0.4, max_stroke_width_to_length_ratio=8) for i in range(5)])
        return ch, ar

    def construct(self):
        # 1 · The question
        s = "ask"; self.title(1, "The question")
        ch, ar = self.floor()
        ok = T("plan: passed every check", 28, GREEN).next_to(ch, UP, buff=0.6)
        self.go(s, 0, FadeIn(ch), FadeIn(ar), FadeIn(ok), rt=0.9)
        sp = VGroup(T("no error", 30, GOLD), T("no answer", 30, GOLD), T("a spinner", 30, GOLD)).arrange(RIGHT, buff=1.0).next_to(ch, DOWN, buff=0.9)
        for i in range(3):
            self.go(s, 1, FadeIn(sp[i]), frac=0.1 + i * 0.3, rt=0.4)
        a, b = self.pair(T("where is it stuck?", 30, VIOLET), T("what must the code do?", 30, VIOLET), y=-2.2)
        self.go(s, 2, FadeIn(a), FadeIn(b), frac=0.2, rt=0.5)
        self.go(s, 2, FadeIn(T("Make a guess.", 30, GOLD).to_edge(DOWN, buff=0.45)), frac=0.75, rt=0.5)
        self.close(s)

        # 2 · A bad day for balance
        s = "stall"; self.title(2, "A bad day for balance")
        ch, ar = self.floor()
        self.go(s, 0, FadeIn(ch), FadeIn(ar), ch[2][0].animate.set_stroke(GOLD), rt=0.9)
        self.go(s, 1, ch[1][0].animate.set_fill(GREEN, opacity=0.4), rt=0.5)
        wt = T("waits...", 28, RED).next_to(ch[2], DOWN, buff=0.35)
        self.go(s, 1, FadeIn(wt), frac=0.65, rt=0.5)
        a, b = self.pair(T("the user: a spinner", 28, GOLD), T("logs: nothing failed", 28, RED), y=-2.4)
        self.go(s, 2, FadeIn(a), frac=0.3, rt=0.5)
        self.go(s, 3, FadeIn(b), frac=0.3, rt=0.5)
        self.close(s)

        # 3 · One limit for the whole run
        s = "obvious"; self.title(3, "One limit for the whole run")
        ch, ar = self.floor(y=0.4)
        br = Brace(ch, UP, color=GOLD); bt = T("60 s for the whole run", 28, GOLD).next_to(br, UP, buff=0.2)
        self.go(s, 0, FadeIn(ch), FadeIn(ar), GrowFromCenter(br), FadeIn(bt), rt=0.9)
        er = T("error: the run was too slow", 30, RED).next_to(ch, DOWN, buff=0.8)
        self.go(s, 1, FadeIn(er), frac=0.55)
        qs = VGroup(*[T("?", 36, GOLD).next_to(ch[i], DOWN, buff=0.2) for i in (1, 2, 3, 4)])
        self.go(s, 2, FadeIn(qs), frac=0.25, rt=0.5)
        self.go(s, 3, FadeIn(T("an hour in the logs", 30, RED).to_edge(DOWN, buff=0.6)), frac=0.3, rt=0.5)
        self.close(s)

        # 4 · A sector handover
        s = "sector"; self.title(4, "A sector handover")
        sa, sb, sc = node("sector A", BLUE, w=2.0), node("sector B", BLUE, w=2.0), node("sector C", BLUE, w=2.0)
        ch = chain(sa, sb, sc, buff=1.2).shift(UP * 1.5); a1 = link(sa, sb); a2 = DashedLine(sb.get_right(), sc.get_left(), color=DIM, dash_length=0.12)
        self.go(s, 0, FadeIn(ch), GrowArrow(a1), rt=0.9)
        self.go(s, 1, Create(a2), sc[0].animate.set_stroke(RED), FadeIn(T("no answer", 26, RED).next_to(sc, DOWN, buff=0.3)), rt=0.7)
        pr = T("a fixed procedure, and everyone knows which sector went quiet", 28, GOLD).next_to(ch, DOWN, buff=1.0)
        self.go(s, 1, FadeIn(pr), frac=0.55, rt=0.5)
        tb = table([("sector handover", "a step handover"), ("hand on the flight", "give the step its inputs, and wait")], 28).next_to(pr, DOWN, buff=0.6)
        self.go(s, 2, FadeIn(tb), frac=0.3)
        self.go(s, 3, FadeIn(T("Each handover gets its own clock.", 32, GREEN).to_edge(DOWN, buff=0.45)), frac=0.4, rt=0.5)
        self.close(s)

        # 5 · A clock on each handover
        s = "clock"; self.title(5, "A clock on each handover")
        ch, ar = self.floor()
        lim = T("limit: 0.5 s for each handover", 28, GREEN).next_to(ch, UP, buff=0.6)
        self.go(s, 0, FadeIn(ch), FadeIn(ar), FadeIn(lim), rt=0.9)
        self.go(s, 1, ch[1][0].animate.set_fill(GREEN, opacity=0.4), rt=0.5)
        self.go(s, 1, ch[2][0].animate.set_stroke(GOLD), frac=0.5, rt=0.5)
        cut = Cross(ar[1], stroke_color=RED, stroke_width=5, scale_factor=0.6)
        ht = T("cancelled: handover timeout", 28, RED).next_to(ch[2], DOWN, buff=0.4)
        self.go(s, 2, Create(cut), ch[2][0].animate.set_stroke(RED), FadeIn(ht), frac=0.4)
        nr = self.rows([("bad", "stalled: balance"), ("", "not run: propose, notify")], 30).to_edge(DOWN, buff=0.7)
        self.go(s, 3, FadeIn(nr[0]), frac=0.1, rt=0.5)
        self.go(s, 3, FadeIn(nr[1]), ch[3].animate.set_opacity(0.35), ch[4].animate.set_opacity(0.35), frac=0.6, rt=0.5)
        self.close(s)

        # 6 · A clean stop
        s = "clean"; self.title(6, "A clean stop")
        od = VGroup(*[T(x, 32, c) for x, c in (("find: answered", GREEN), ("balance: stalled", RED), ("propose: not run", DIM), ("notify: not run", DIM))]).arrange(DOWN, buff=0.3, aligned_edge=LEFT).shift(UP * 1.0)
        self.go(s, 0, FadeIn(od))
        nq = T("payment requests: none", 32, GREEN).next_to(od, DOWN, buff=0.6)
        self.go(s, 1, FadeIn(nq), frac=0.5)
        self.go(s, 2, FadeIn(T("A clean state: nothing to undo.", 32, GREEN).next_to(nq, DOWN, buff=0.4)), frac=0.2)
        a, b = self.pair(T("GitHub Actions: 6 hours by default", 28), T("a chat user: seconds", 28, GOLD), y=-3.0)
        self.go(s, 3, FadeIn(a), frac=0.3, rt=0.5)
        self.go(s, 3, FadeIn(b), frac=0.65, rt=0.5)
        self.close(s)

        # 7 · Save the plan
        s = "save"; self.title(7, "Save the plan")
        pm, ck, sv = node("planner model", BLUE, w=2.8), node("checker", GREEN, w=2.0), node("saved plan", GOLD, w=2.4)
        ch = chain(pm, ck, sv, buff=1.2).shift(UP * 1.4); a1 = link(pm, ck)
        self.go(s, 0, FadeIn(pm), FadeIn(ck), FadeIn(T("a plan is data", 28, VIOLET).next_to(ch, UP, buff=0.5)), rt=0.8)
        self.go(s, 1, GrowArrow(a1), rt=0.6)
        a2 = link(ck, sv, GOLD, both=True)
        self.go(s, 1, GrowArrow(a2), FadeIn(sv), frac=0.6, rt=0.6)
        nc = T("no call", 26, GREEN).next_to(pm, DOWN, buff=0.3)
        self.go(s, 2, pm.animate.set_opacity(0.35), a1.animate.set_opacity(0.25), FadeIn(nc), frac=0.5)
        gv = self.rows([("ok", "the same plan for the same question"), ("ok", "no planning cost, no planning wait"), ("ok", "a file that a reviewer can read")], 28).shift(DOWN * 1.5)
        self.go(s, 3, FadeIn(gv[0]), frac=0.1, rt=0.4)
        self.go(s, 3, FadeIn(gv[1]), frac=0.3, rt=0.4)
        self.go(s, 3, FadeIn(gv[2]), frac=0.5, rt=0.4)
        self.close(s)

        # 8 · Check it again
        s = "recheck"; self.title(8, "Check it again")
        sv, ck, bl = node("saved plan", GOLD, w=2.4), node("checker", BLUE, w=2.0), node("balance", GREEN, w=2.0)
        ch = chain(sv, ck, bl, buff=1.2).shift(UP * 1.4); a1 = link(sv, ck); a2 = link(ck, bl)
        self.go(s, 0, FadeIn(ch), GrowArrow(a1), GrowArrow(a2), rt=0.8)
        ct = T("returns cents now", 26, GOLD).next_to(bl, DOWN, buff=0.3)
        self.go(s, 0, FadeIn(ct), frac=0.5, rt=0.5)
        rd = T("reads dollars", 26, GOLD).next_to(sv, DOWN, buff=0.3)
        self.go(s, 1, FadeIn(rd), frac=0.2, rt=0.5)
        gs = T("Make a guess.", 30, GOLD).to_edge(DOWN, buff=0.45)
        self.go(s, 1, FadeIn(gs), frac=0.75, rt=0.5)
        rj = self.rows([("bad", "rejected: unbound input, dollars from balance"), ("ok", "workers that ran: none")], 30).shift(DOWN * 1.0)
        self.go(s, 2, FadeOut(gs), ck[0].animate.set_stroke(RED), Create(Cross(a2, stroke_color=RED, stroke_width=5, scale_factor=0.5)), FadeIn(rj[0]), frac=0.2)
        self.go(s, 2, FadeIn(rj[1]), frac=0.6, rt=0.5)
        self.go(s, 3, FadeIn(T("Check a saved plan each time it runs.", 32, GREEN).to_edge(DOWN, buff=0.45)), frac=0.2, rt=0.5)
        self.close(s)

        # 9 · The moral
        s = "moral"; self.title(9, "The moral")
        q = T("Where is the run stuck?", 32, DIM).to_edge(UP, buff=1.2)
        a = T("A clock on each handover says: at balance.", 36, GREEN).next_to(q, DOWN, buff=0.4)
        self.go(s, 0, FadeIn(q))
        self.go(s, 0, FadeIn(a, shift=UP * 0.2), frac=0.5, rt=0.6)
        rc = self.rows([("ok", "each handover gets its own limit"), ("ok", "the error names the stalled step"),
                        ("ok", "a passed plan is saved, and replays with no model call"), ("ok", "the checker checks it again on every run")], 30).next_to(a, DOWN, buff=0.7)
        self.go(s, 1, FadeIn(rc[0]), rt=0.5)
        self.go(s, 1, FadeIn(rc[1]), frac=0.55, rt=0.5)
        self.go(s, 2, FadeIn(rc[2]), rt=0.5)
        self.go(s, 2, FadeIn(rc[3]), frac=0.6, rt=0.5)
        self.go(s, 3, FadeIn(T("Next: the frameworks tour. Look for this check in each one.", 28, GOLD).to_edge(DOWN, buff=0.5)), rt=0.5)
        self.close(s)
