"""Manim version of "The model only asks: three tools and limits in code" (w12d5-request).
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


class ModelOnlyAsks(Scene):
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
        cu, ag, pt = node("customer", GREEN, w=2.2), node("agent", BLUE, w=1.8), node("payment tool", GOLD, w=2.6)
        VGroup(cu, ag, pt).arrange(RIGHT, buff=1.2).shift(UP * 0.4)
        say = T("``Pay my power bill.''", 32, GOLD).to_edge(UP, buff=1.1)
        self.go(s, 0, FadeIn(cu), FadeIn(say, shift=DOWN * 0.2), rt=0.8)
        self.play(GrowArrow(link(cu, ag)), FadeIn(ag), run_time=0.8)
        self.go(s, 1, GrowArrow(link(ag, pt)), FadeIn(pt), rt=0.8)
        q = T("What stops $12,500?", 36).next_to(VGroup(cu, ag, pt), DOWN, buff=1.0)
        self.until(self.line(s, 1) + 1.4); self.play(FadeIn(q, shift=UP * 0.2), run_time=0.6)
        g = T("Make a guess.", 28, DIM).next_to(q, DOWN, buff=0.3)
        self.go(s, 2, FadeIn(g))
        self.close(s)

        # 2 · A tool that pays
        s = "pays"; self.title(2, "A tool that pays")
        ag, pt, bk = node("agent", BLUE, w=1.8), node("pays at once", GOLD, w=2.6), node("bank", VIOLET, w=1.8)
        VGroup(ag, pt, bk).arrange(RIGHT, buff=1.3).shift(UP * 0.6)
        self.go(s, 0, FadeIn(ag), GrowArrow(link(ag, pt)), FadeIn(pt), rt=1.0)
        fill = T("bill, amount, date: the model fills them in", 26, DIM).next_to(VGroup(ag, pt), DOWN, buff=0.5)
        a2 = link(pt, bk)
        self.go(s, 1, FadeIn(fill), GrowArrow(a2), FadeIn(bk), rt=1.0)
        gone = T("One wrong number, and the money is gone.", 30, RED).next_to(fill, DOWN, buff=0.45)
        self.go(s, 2, bk[0].animate.set_stroke(RED), a2.animate.set_color(RED), FadeIn(gone, shift=UP * 0.2), rt=0.8)
        pr = T("Prompt: ``please be careful.''", 28, GOLD).to_edge(UP, buff=1.1)
        self.go(s, 3, FadeIn(pr))
        wi = T("A wish is not a check.", 32, RED).next_to(gone, DOWN, buff=0.4)
        self.until(self.line(s, 3) + 1.6); self.play(FadeIn(wi, shift=UP * 0.2), run_time=0.6)
        self.close(s)

        # 3 · A tool that asks
        s = "asks"; self.title(3, "A tool that asks")
        hd = T("It does not pay. It asks.", 34, GOLD).to_edge(UP, buff=1.1)
        ag = node("agent", BLUE, w=1.8).shift(LEFT * 3.6 + UP * 0.2)
        rt_ = node("read tools: bills, status", GREEN, w=4.4, size=28).shift(RIGHT * 2.2 + UP * 1.2)
        rq = node("request: PENDING", GOLD, w=3.6, size=28).shift(RIGHT * 2.2 + DOWN * 0.8)
        self.go(s, 0, FadeIn(hd), FadeIn(ag), rt=0.8)
        nc = T("they change nothing", 24, GREEN).next_to(rt_, DOWN, buff=0.2)
        self.go(s, 1, GrowArrow(link(ag, rt_, both=True)), FadeIn(rt_), rt=0.9)
        self.play(FadeIn(nc), run_time=0.5)
        nm = T("no money moves", 24, GOLD).next_to(rq, DOWN, buff=0.2)
        self.go(s, 2, GrowArrow(link(ag, rq)), FadeIn(rq), rt=0.9)
        self.play(FadeIn(nm), run_time=0.5)
        sm = T("``Approve $235.07 to City Power, card ending 4242?''", 28, BLUE).to_edge(DOWN, buff=0.7)
        self.go(s, 3, FadeIn(sm, shift=UP * 0.2))
        self.close(s)

        # 4 · The bank branch, again
        s = "bank"; self.title(4, "The bank branch, again")
        hd = T("The bank branch, again", 34, GOLD).to_edge(UP, buff=1.1)
        tb = table([("account desk", "the agent"), ("payment form", "the request"), ("your signature", "the approval"),
                    ("back office", "the executor")], 32).shift(DOWN * 0.2)
        self.go(s, 0, FadeIn(hd))
        self.go(s, 1, FadeIn(tb[0], shift=RIGHT * 0.2))
        self.go(s, 2, FadeIn(tb[1], shift=RIGHT * 0.2))
        self.until(self.line(s, 2) + 1.6); self.play(FadeIn(tb[2], shift=RIGHT * 0.2), run_time=0.6)
        self.go(s, 3, FadeIn(tb[3], shift=RIGHT * 0.2))
        self.close(s)

        # 5 · A maximum in the schema?
        s = "schema"; self.title(5, "A maximum in the schema?")
        hd = T("The obvious fix: a maximum in the tool schema", 30, GOLD).to_edge(UP, buff=1.1)
        sc = node("strict schema", GOLD, w=3.0).shift(LEFT * 3.4 + UP * 0.6)
        self.go(s, 0, FadeIn(hd), FadeIn(sc), rt=0.8)
        un = VGroup(T("minimum: unsupported", 28, RED), T("maximum: unsupported", 28, RED)).arrange(DOWN, aligned_edge=LEFT, buff=0.25).shift(RIGHT * 2.4 + UP * 0.6)
        self.go(s, 1, FadeIn(un, shift=LEFT * 0.2))
        rw = self.rows([("ok", "bill_id: text"), ("ok", "amount_usd: a number"), ("ok", "pay_date: a date")], 28).next_to(sc, DOWN, buff=0.4)
        self.go(s, 2, FadeIn(rw))
        bad = T("12500: a fine number, so the request goes through", 30, RED).to_edge(DOWN, buff=0.8)
        self.go(s, 3, FadeIn(bad, shift=UP * 0.2))
        self.close(s)

        # 6 · Rules in code
        s = "code"; self.title(6, "Rules in code")
        ag, sc, pr = node("agent", BLUE, w=1.8), node("schema: shape ok", GOLD, w=3.2, size=28), node("propose()", GREEN, w=2.6)
        VGroup(ag, sc, pr).arrange(RIGHT, buff=1.0).shift(UP * 1.4)
        a1, a2 = link(ag, sc), link(sc, pr)
        self.go(s, 0, FadeIn(ag), GrowArrow(a1), FadeIn(sc), GrowArrow(a2), FadeIn(pr), rt=1.2)
        ck = self.rows([("ok", "the bill belongs to this user"), ("ok", "amount: 1.00 to 235.07 for this bill"), ("ok", "date: today to 60 days ahead")], 28).shift(DOWN * 0.3)
        self.go(s, 1, FadeIn(ck[0]))
        self.until(self.line(s, 1) + 2.2); self.play(FadeIn(ck[1]), run_time=0.5)
        self.until(self.line(s, 1) + 3.4); self.play(FadeIn(ck[2]), run_time=0.5)
        rf = T("$12,500 on a $235.07 bill: refused", 30, RED).next_to(ck, DOWN, buff=0.45)
        self.go(s, 2, pr[0].animate.set_stroke(RED), FadeIn(rf, shift=UP * 0.2), rt=0.8)
        back = CurvedArrow(pr.get_bottom() + DOWN * 0.05, ag.get_bottom() + DOWN * 0.05, angle=-TAU / 6, color=RED, stroke_width=4)
        er = T("<tt>amount_usd must be from 1.00 to 235.07</tt>", 26, RED).to_edge(DOWN, buff=0.45)
        self.go(s, 3, FadeOut(ck), FadeOut(rf), rt=0.4)
        self.play(Create(back), FadeIn(er), run_time=0.9)
        self.close(s)

        # 7 · Who is the user?
        s = "guard"; self.title(7, "Who is the user?")
        hd = T("Where does the user id come from?", 34, GOLD).to_edge(UP, buff=1.1)
        self.go(s, 0, FadeIn(hd))
        lg, ag, tl = node("login", GREEN, w=1.8), node("agent", BLUE, w=1.8), node("tool", GOLD, w=1.6)
        lg.shift(LEFT * 3.8 + UP * 0.9); ag.shift(LEFT * 3.8 + DOWN * 1.1); tl.shift(RIGHT * 0.6 + DOWN * 0.1)
        l1, l2 = T("user id", 24, GREEN), T("bill, amount, date", 24, BLUE)
        a1, a2 = Arrow(lg.get_right(), tl.get_left(), buff=0.12, stroke_width=4, color=GREEN), Arrow(ag.get_right(), tl.get_left(), buff=0.12, stroke_width=4, color=INK)
        l1.move_to(a1.get_center() + UP * 0.5 + LEFT * 0.35); l2.next_to(ag, RIGHT, buff=0.3).shift(DOWN * 0.5)
        self.go(s, 1, FadeIn(lg), FadeIn(ag), GrowArrow(a1), GrowArrow(a2), FadeIn(tl), FadeIn(l1), FadeIn(l2), rt=1.0)
        nv = T("never from the model", 28, GREEN).next_to(tl, RIGHT, buff=0.5)
        self.until(self.line(s, 1) + 1.0); self.play(FadeIn(nv), run_time=0.5)
        bad = T("Else one clever prompt can act for another account.", 28, RED).to_edge(DOWN, buff=0.7)
        self.go(s, 2, FadeIn(bad, shift=UP * 0.2))
        self.close(s)

        # 8 · The moral
        s = "moral"; self.title(8, "The moral")
        q = T("What stops $12,500?", 34).to_edge(UP, buff=1.1)
        self.go(s, 0, FadeIn(q))
        no = VGroup(T("the prompt", 30), T("the schema", 30)).arrange(RIGHT, buff=1.2).shift(UP * 1.6)
        xs = VGroup(*[Line(m.get_left(), m.get_right(), color=RED, stroke_width=4) for m in no])
        self.go(s, 1, FadeIn(no), rt=0.5)
        self.play(*[Create(x) for x in xs], run_time=0.5)
        md, pr, rq, pe = node("model", BLUE, w=1.8), node("propose()", GREEN, w=2.4), node("request", GOLD, w=2.0), node("a person: yes", GREEN, w=2.8)
        ch = VGroup(md, pr, rq, pe).arrange(RIGHT, buff=0.75).shift(DOWN * 0.2)
        ar = VGroup(link(md, pr), link(pr, rq), link(rq, pe))
        self.go(s, 2, FadeIn(md), GrowArrow(ar[0]), FadeIn(pr), rt=0.9)
        self.play(GrowArrow(ar[1]), FadeIn(rq), GrowArrow(ar[2]), FadeIn(pe), run_time=0.9)
        mo = T("The model can only ask. Code decides, and code pays.", 32, GOLD).to_edge(DOWN, buff=0.8)
        self.go(s, 3, FadeIn(mo, shift=UP * 0.2))
        nx = T("Next: a payment, a crash and a retry", 28, DIM).to_edge(DOWN, buff=0.4)
        self.go(s, 4, mo.animate.shift(UP * 0.4), FadeIn(nx))
        self.close(s)
