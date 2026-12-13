"""Manim version of "Check the whole plan before the first step runs" (w09d14-check).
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


class CheckWholePlan(Scene):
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

    def construct(self):
        # 1 · The question
        s = "ask"; self.title(1, "The question")
        pm, pl, rn = node("planner model", BLUE, w=2.8), node("plan: 4 steps", GOLD, w=2.6), node("runner", GREEN, w=1.8)
        ch = chain(pm, pl, rn, buff=1.0).shift(UP * 1.3); ar = arrows(ch)
        self.go(s, 0, FadeIn(pm), GrowArrow(ar[0]), FadeIn(pl), rt=0.9)
        self.go(s, 0, GrowArrow(ar[1]), FadeIn(rn), frac=0.6, rt=0.7)
        st = self.rows([("", "1  find the bill"), ("", "2  read the balance"), ("", "3  propose the payment"), ("bad", "4  tell the user")], 28).shift(DOWN * 0.4)
        self.go(s, 1, FadeIn(st))
        a, b = self.pair(T("at step four?", 32, RED), T("before step one?", 32, GREEN), y=-2.5)
        self.go(s, 2, FadeIn(a), frac=0.3, rt=0.5)
        self.go(s, 2, FadeIn(b), frac=0.5, rt=0.5)
        self.go(s, 2, FadeIn(T("Make a guess.", 30, GOLD).to_edge(DOWN, buff=0.45)), frac=0.75, rt=0.5)
        self.close(s)

        # 2 · A plan that fails late
        s = "late"; self.title(2, "A plan that fails late")
        q = T("``Pay the City Power bill.''", 32, GOLD).to_edge(UP, buff=1.2)
        self.go(s, 0, FadeIn(q))
        fd, bl, pp, nt = node("find", GREEN, w=1.6), node("balance", GREEN, w=2.0), node("propose", GREEN, w=2.0), node("notify", GREEN, w=1.8)
        ch = chain(fd, bl, pp, nt, buff=0.8).shift(UP * 0.5); ar = arrows(ch)
        self.go(s, 1, LaggedStart(*[FadeIn(n) for n in ch], lag_ratio=0.3), rt=1.4)
        req = node("REQ-1", VIOLET, w=1.6, size=26).next_to(pp, DOWN, buff=1.0)
        self.go(s, 2, GrowArrow(ar[0]), GrowArrow(ar[1]), rt=0.8)
        self.go(s, 2, GrowArrow(ar[2]), GrowArrow(link(pp, req, color=VIOLET)), FadeIn(req), frac=0.6, rt=0.7)
        bad = T("reads from approve: no such step", 26, RED).next_to(nt, DOWN, buff=0.35)
        self.go(s, 3, nt[0].animate.set_stroke(RED).set_fill(RED, opacity=0.15), FadeIn(bad), frac=0.4)
        a, b = self.pair(T("REQ-1 written anyway", 28, RED), T("the user hears nothing", 28, RED), y=-2.7)
        self.go(s, 4, FadeIn(a), frac=0.3, rt=0.5)
        self.go(s, 4, FadeIn(b), frac=0.6, rt=0.5)
        self.close(s)

        # 3 · A check for each step
        s = "obvious"; self.title(3, "A check for each step")
        fd, bl, pp, nt = node("find", GREEN, w=1.6), node("balance", GREEN, w=2.0), node("propose", GREEN, w=2.0), node("notify", GREEN, w=1.8)
        ch = chain(fd, bl, pp, nt, buff=0.8).shift(UP * 0.8); ar = arrows(ch)
        hd = T("check each step, just before it runs", 30, GOLD).to_edge(UP, buff=1.2)
        self.go(s, 0, FadeIn(hd), FadeIn(ch), FadeIn(ar), rt=0.9)
        ap = T("Agent patterns: a real tool, the right arguments, an amount under the limit", 26, VIOLET).next_to(ch, DOWN, buff=1.0)
        self.go(s, 1, FadeIn(ap), frac=0.2)
        marks = [Tex(r"$\checkmark$", font_size=40, color=GREEN).next_to(n, UP, buff=0.2) for n in (fd, bl, pp)] + [Tex(r"$\times$", font_size=44, color=RED).next_to(nt, UP, buff=0.2)]
        for i, m in enumerate(marks):
            self.go(s, 2, FadeIn(m), frac=0.1 + i * 0.15, rt=0.35)
        late = T("caught at step four, after step three changed data", 28, RED).next_to(ap, DOWN, buff=0.45)
        self.go(s, 2, FadeIn(late), frac=0.75, rt=0.5)
        fix = T("check the whole plan, before the first step", 32, GREEN).to_edge(DOWN, buff=0.6)
        self.go(s, 3, FadeIn(fix, shift=UP * 0.2), frac=0.3)
        self.close(s)

        # 4 · A flight plan
        s = "flight"; self.title(4, "A flight plan")
        pi, fp, ct = node("pilot", BLUE, w=1.6), node("flight plan", GOLD, w=2.4), node("controller", GREEN, w=2.3)
        ch = chain(pi, fp, ct, buff=1.0).shift(UP * 1.6); ar = arrows(ch)
        self.go(s, 0, FadeIn(pi), GrowArrow(ar[0]), FadeIn(fp), rt=0.9)
        ck = self.rows([("ok", "each waypoint exists"), ("ok", "the route does not loop"), ("ok", "the fuel covers the trip")], 28).next_to(ch, DOWN, buff=0.6)
        self.go(s, 1, GrowArrow(ar[1]), FadeIn(ct), rt=0.7)
        for i in range(3):
            self.go(s, 1, FadeIn(ck[i]), frac=0.3 + i * 0.22, rt=0.4)
        tb = table([("flight plan", "your plan"), ("waypoints", "steps"), ("fuel", "your budget")], 28).next_to(ck, DOWN, buff=0.5)
        self.go(s, 2, FadeIn(tb), frac=0.4)
        br = T("A model can name a step that does not exist.", 30, RED).to_edge(DOWN, buff=0.4)
        self.go(s, 3, FadeIn(br, shift=UP * 0.2), frac=0.5)
        self.close(s)

        # 5 · References make a graph
        s = "graph"; self.title(5, "References make a graph")
        ip, fd, bl, pp, nt = (node("plan inputs", VIOLET, w=2.4, size=26), node("find", GREEN, w=1.5, size=26), node("balance", GREEN, w=1.9, size=26),
                              node("propose", GREEN, w=1.9, size=26), node("notify", GREEN, w=1.7, size=26))
        ip.move_to(LEFT * 4.6 + UP * 0.5); fd.move_to(LEFT * 1.8 + UP * 1.6); bl.move_to(LEFT * 1.8 + DOWN * 0.6)
        pp.move_to(RIGHT * 1.0 + UP * 0.5); nt.move_to(RIGHT * 3.9 + UP * 0.5)
        self.go(s, 0, FadeIn(VGroup(ip, fd, bl, pp, nt)))
        kinds = VGroup(T("plain value: ``City Power''", 26), T("reference: a value from elsewhere", 26, VIOLET)).arrange(RIGHT, buff=1.2).to_edge(DOWN, buff=1.2)
        self.go(s, 1, FadeIn(kinds[0]), frac=0.2, rt=0.5)
        self.go(s, 1, FadeIn(kinds[1]), frac=0.6, rt=0.5)
        self.go(s, 2, GrowArrow(link(ip, fd, VIOLET)), GrowArrow(link(ip, bl, VIOLET)), rt=0.7)
        self.go(s, 2, GrowArrow(link(fd, pp, VIOLET)), frac=0.5, rt=0.5)
        self.go(s, 2, GrowArrow(link(bl, pp, VIOLET)), frac=0.75, rt=0.5)
        self.go(s, 3, GrowArrow(link(pp, nt, VIOLET)), frac=0.1, rt=0.6)
        self.go(s, 3, FadeIn(T("Each reference is an arrow. The arrows make a graph.", 30, GREEN).to_edge(DOWN, buff=0.45)), frac=0.6, rt=0.5)
        self.close(s)

        # 6 · The order comes from the graph
        s = "order"; self.title(6, "The order comes from the graph")
        wr = VGroup(T("written order", 28, DIM), *[T(x, 30) for x in ("notify", "find", "balance", "propose")]).arrange(DOWN, buff=0.28).shift(LEFT * 3.4 + UP * 0.6)
        wr[1].set_color(GOLD)
        self.go(s, 0, FadeIn(wr))
        bk = T("broken?", 32, RED).next_to(wr, DOWN, buff=0.5)
        self.go(s, 1, FadeIn(bk), frac=0.1, rt=0.4)
        self.go(s, 2, FadeOut(bk), FadeIn(T("forward dependency: valid", 30, GREEN).move_to(bk)), frac=0.3, rt=0.5)
        ro = VGroup(T("run order", 28, DIM), *[T(f"{i + 1}  {x}", 30, GREEN) for i, x in enumerate(("find", "balance", "propose", "notify"))]).arrange(DOWN, buff=0.28, aligned_edge=LEFT).shift(RIGHT * 3.4 + UP * 0.6)
        self.go(s, 3, FadeIn(ro[0]), frac=0.3, rt=0.4)
        for i in range(4):
            self.go(s, 3, FadeIn(ro[i + 1], shift=RIGHT * 0.2), frac=0.5 + i * 0.12, rt=0.35)
        nm = T("a topological sort, like GitHub Actions jobs and their needs", 28, VIOLET).to_edge(DOWN, buff=0.6)
        self.go(s, 4, FadeIn(nm), frac=0.2)
        self.close(s)

        # 7 · Four plans that never start
        s = "four"; self.title(7, "Four plans that never start")
        ck = node("checker", BLUE, w=2.0).shift(UP * 1.8)
        self.go(s, 0, FadeIn(ck))
        pr = self.rows([("bad", "a cycle: balance, notify, propose"), ("bad", "an unknown step: approve"),
                        ("bad", "an unbound input: phone"), ("bad", "excess cost: $0.06 of $0.05")], 30).shift(DOWN * 0.6)
        self.go(s, 1, FadeIn(pr[0], shift=RIGHT * 0.2))
        self.go(s, 2, FadeIn(pr[1], shift=RIGHT * 0.2), frac=0.05, rt=0.5)
        self.go(s, 2, FadeIn(pr[2], shift=RIGHT * 0.2), frac=0.5, rt=0.5)
        self.go(s, 3, FadeIn(pr[3], shift=RIGHT * 0.2))
        self.close(s)

        # 8 · One rejection
        s = "reject"; self.title(8, "One rejection")
        pm, ck, wk = node("planner model", BLUE, w=2.8), node("checker", RED, w=2.0), node("workers", DIM, w=1.9)
        ch = chain(pm, ck, wk, buff=1.2).shift(UP * 1.4)
        back = link(ck, pm, RED); cut = DashedLine(ck.get_right(), wk.get_left(), color=RED, dash_length=0.12)
        self.go(s, 0, FadeIn(ch), GrowArrow(back), Create(cut), rt=0.9)
        msg = T("rejected: 4 problems in one list", 30, RED).next_to(ch, DOWN, buff=0.6)
        self.go(s, 0, FadeIn(msg), frac=0.6, rt=0.5)
        cy = T("cycle: balance → notify → propose → balance", 28, VIOLET).next_to(msg, DOWN, buff=0.4)
        self.go(s, 1, FadeIn(cy), frac=0.25)
        fx = T("fix it all in one try", 28, GREEN).next_to(cy, DOWN, buff=0.4)
        self.go(s, 2, FadeIn(fx), frac=0.4)
        nn = T("workers that ran: none", 32, GREEN).to_edge(DOWN, buff=0.5)
        self.go(s, 3, FadeIn(nn, shift=UP * 0.2), frac=0.3)
        self.close(s)

        # 9 · The moral
        s = "moral"; self.title(9, "The moral")
        q = T("When do you want to find out?", 32, DIM).to_edge(UP, buff=1.2)
        a = T("Before step one runs.", 40, GREEN).next_to(q, DOWN, buff=0.4)
        self.go(s, 0, FadeIn(q))
        self.go(s, 0, FadeIn(a, shift=UP * 0.2), frac=0.6, rt=0.6)
        rc = self.rows([("ok", "references make a graph, and the graph sets the order"), ("ok", "the written order does not count"),
                        ("ok", "reject the whole plan at once, before any worker runs")], 30).next_to(a, DOWN, buff=0.7)
        self.go(s, 1, FadeIn(rc[0]), rt=0.5)
        self.go(s, 1, FadeIn(rc[1]), frac=0.6, rt=0.5)
        self.go(s, 2, FadeIn(rc[2]), rt=0.5)
        self.go(s, 3, FadeIn(T("Next: a plan that passes every check, and still hangs.", 28, GOLD).to_edge(DOWN, buff=0.5)), rt=0.5)
        self.close(s)
        self.wait(1 / 30)   # one more frame: Manim cuts the last part frame, and the video must stay within 0.05 s of the voice
