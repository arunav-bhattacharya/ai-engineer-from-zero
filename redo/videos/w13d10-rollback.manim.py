"""Manim version of "Roll back: stop the harm first, then prove it is clean" (w13d10-rollback).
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


def path(two=True, v2_label="1.1.0"):
    """The path, as on the lesson stage: users, router, the two versions, the kill switch, the payment requests."""
    n = {"users": node("users", VIOLET, w=1.7, size=26), "router": node("router", INK, w=1.7, size=26),
         "v1": node("1.0.0", BLUE, w=1.9, size=26), "v2": node(v2_label, GOLD, w=1.9, size=26),
         "gate": node("kill switch", GREEN, w=2.0, size=26), "reqs": node("payments", VIOLET, w=1.9, size=26)}
    n["users"].move_to(LEFT * 5.75); n["router"].move_to(LEFT * 3.0); n["v1"].move_to(UP * 1.1); n["v2"].move_to(DOWN * 1.1)
    n["gate"].move_to(RIGHT * 3.0); n["reqs"].move_to(RIGHT * 5.75)
    a = {"ur": link(n["users"], n["router"], buff=0.08), "r1": link(n["router"], n["v1"], buff=0.08), "r2": link(n["router"], n["v2"], buff=0.08),
         "g1": link(n["v1"], n["gate"], buff=0.08), "g2": link(n["v2"], n["gate"], buff=0.08), "gq": link(n["gate"], n["reqs"], buff=0.08)}
    return n, a


class RollbackFirst(Scene):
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

    def show_path(self, n, a, keys=None, arrows=None):
        keys = keys or list(n); arrows = arrows or list(a)
        return [FadeIn(n[k]) for k in keys] + [GrowArrow(a[k]) for k in arrows]

    def construct(self):
        # 1 · The question
        s = "ask"; self.title(1, "The question")
        n, a = path()
        p100 = T("100%", 24, GREEN).next_to(a["r1"].get_center(), UL, buff=0.1)
        self.go(s, 0, *self.show_path(n, a, ["users", "router", "v1", "gate", "reqs"], ["ur", "r1", "g1", "gq"]), FadeIn(p100), rt=1.0)
        p75 = T("75%", 24, GREEN).move_to(p100)
        p25 = T("25%", 24, GOLD).next_to(a["r2"].get_center(), DL, buff=0.1)
        self.go(s, 1, FadeIn(n["v2"]), GrowArrow(a["r2"]), GrowArrow(a["g2"]), Transform(p100, p75), FadeIn(p25), rt=0.9)
        al = T("+10 s: an alert. A wrong amount.", 32, RED).to_edge(DOWN, buff=0.8)
        self.go(s, 2, n["v2"][0].animate.set_stroke(RED), FadeIn(al, shift=UP * 0.2))
        q = T("What do you do first?", 34, GOLD).to_edge(UP, buff=1.1)
        self.go(s, 3, FadeIn(q))
        self.close(s)

        # 2 · A wrong result that passes
        s = "trap"; self.title(2, "A wrong result that passes")
        b, c, l, k = (node("bill: $84.20", VIOLET, w=2.4, size=26), node("1.1.0", GOLD, w=1.7, size=26),
                      node("limit $10,000", GOLD, w=2.6, size=26), node("result check", GREEN, w=2.5, size=26))
        ch = VGroup(b, c, l, k).arrange(RIGHT, buff=0.75).shift(UP * 0.8)
        ar = [link(ch[i], ch[i + 1], buff=0.06) for i in range(3)]
        cd = T("reads cents as dollars", 24, RED).next_to(c, UP, buff=0.3)
        self.go(s, 0, FadeIn(b), GrowArrow(ar[0]), FadeIn(c), rt=0.9)
        self.at(s, 0, 2.4, FadeIn(cd))
        big = T("$84.20 becomes $8,420.00", 36, RED).shift(DOWN * 0.8)
        self.go(s, 1, FadeIn(big, shift=UP * 0.2))
        ps = T("it passes", 24, GOLD).next_to(l, DOWN, buff=0.3)
        self.go(s, 2, GrowArrow(ar[1]), FadeIn(l), FadeIn(ps), rt=0.8)
        eq = T("amount = amount due", 24, GREEN).next_to(k, DOWN, buff=0.3)
        self.go(s, 3, GrowArrow(ar[2]), FadeIn(k), FadeIn(eq), rt=0.8)
        cn = T("A canary: a fault reaches a few users.", 32, VIOLET).to_edge(DOWN, buff=0.8)
        sp = VGroup(T("25%: 1.1.0", 28, GOLD), T("75%: 1.0.0", 28, BLUE)).arrange(RIGHT, buff=1.6).next_to(cn, UP, buff=0.35)
        self.go(s, 4, FadeIn(cn, shift=UP * 0.2))
        self.at(s, 4, 1.2, FadeIn(sp))
        self.close(s)

        # 3 · A bad batch of sauce
        s = "kitchen"; self.title(3, "A bad batch of sauce")
        hd = T("A kitchen, and a bad batch of sauce", 32).to_edge(UP, buff=1.1)
        self.go(s, 0, FadeIn(hd))
        tb = table([("stop the orders", "the kill switch"), ("the old recipe", "the last good revision"),
                    ("the plates that went out", "the open requests"), ("taste, then open", "repeat tests, then resume")], 30).shift(UP * 0.1)
        self.go(s, 1, FadeIn(tb[0], shift=RIGHT * 0.2))
        self.go(s, 2, FadeIn(tb[1], shift=RIGHT * 0.2))
        self.at(s, 2, 2.2, FadeIn(tb[2], shift=RIGHT * 0.2))
        self.go(s, 3, FadeIn(tb[3], shift=RIGHT * 0.2))
        br = mark("bad", "a guest eats a plate", 30, RED)
        ok = mark("ok", "a payment request waits, so you can cancel it", 30, GREEN)
        VGroup(br, ok).arrange(DOWN, buff=0.3, aligned_edge=LEFT).to_edge(DOWN, buff=0.7)
        self.go(s, 4, FadeIn(br))
        self.at(s, 4, 3.6, FadeIn(ok))
        self.close(s)

        # 4 · The obvious fix
        s = "obvious"; self.title(4, "The obvious fix")
        n, a = path()
        p75, p25 = T("75%", 24, GREEN).next_to(a["r1"].get_center(), UL, buff=0.1), T("25%", 24, GOLD).next_to(a["r2"].get_center(), DL, buff=0.1)
        hd = T("Roll back: move all the traffic to 1.0.0", 32, GOLD).to_edge(UP, buff=1.1)
        self.go(s, 0, FadeIn(hd), *self.show_path(n, a), FadeIn(p75), FadeIn(p25), rt=1.0)
        tc = T("traffic change: 30 s", 28, GOLD).next_to(n["router"], DOWN, buff=0.5)
        self.go(s, 1, FadeIn(tc))
        st = T("still 25% to 1.1.0", 28, RED).next_to(n["v2"], DOWN, buff=0.35)
        self.go(s, 2, FadeIn(st), Indicate(n["v2"], color=RED), rt=0.9)
        mo = T("3 more wrong payment requests", 32, RED).to_edge(DOWN, buff=0.6)
        self.go(s, 3, FadeIn(mo, shift=UP * 0.2), Indicate(n["reqs"], color=RED), rt=0.9)
        self.close(s)

        # 5 · The kill switch
        s = "switch"; self.title(5, "The kill switch")
        n, a = path()
        hd = T("Start with the kill switch", 32).to_edge(UP, buff=1.1)
        self.go(s, 0, FadeIn(hd), *self.show_path(n, a), rt=1.0)
        one = T("one setting, read by every version on each request", 28, VIOLET).next_to(n["v2"], DOWN, buff=0.5)
        self.go(s, 1, FadeIn(one))
        cut = Tex(r"$\times$", font_size=48, color=RED).move_to(a["gq"])
        on = T("on", 26, RED).next_to(n["gate"], UP, buff=0.25)
        qs = mark("ok", "questions: still answered", 28, GREEN).next_to(one, DOWN, buff=0.3)
        self.go(s, 2, n["gate"][0].animate.set_stroke(RED), FadeIn(on), FadeIn(cut), rt=0.8)
        self.at(s, 2, 2.6, FadeIn(qs))
        hm = T("1 s later: the harm stops, on every version", 32, GREEN).to_edge(DOWN, buff=0.5)
        self.go(s, 3, FadeIn(hm, shift=UP * 0.2))
        self.close(s)

        # 6 · Where the switch lives
        s = "where"; self.title(6, "Where the switch lives")
        sto = node("settings store", GREEN, w=3.0, size=28).shift(UP * 1.4)
        r1, r2 = node("1.0.0", BLUE, w=1.9, size=26).move_to(LEFT * 2.6 + DOWN * 0.2), node("1.1.0", GOLD, w=1.9, size=26).move_to(RIGHT * 2.6 + DOWN * 0.2)
        down = lambda a, b: Arrow(a.get_bottom(), b.get_top(), buff=0.1, stroke_width=4, color=INK, max_tip_length_to_length_ratio=0.12)
        self.go(s, 0, FadeIn(sto), FadeIn(r1), FadeIn(r2), GrowArrow(down(sto, r1)), GrowArrow(down(sto, r2)), rt=1.0)
        ev = mark("bad", "an environment variable", 30, RED)
        nw = T("a change of configuration makes a new revision", 28, INK)
        VGroup(ev, nw).arrange(DOWN, buff=0.3).shift(DOWN * 1.7)
        self.go(s, 1, FadeIn(ev))
        self.at(s, 1, 2.2, FadeIn(nw))
        dp = T("A deploy: the slow step that you want to avoid", 32, GOLD).to_edge(DOWN, buff=0.5)
        self.go(s, 2, FadeIn(dp, shift=UP * 0.2))
        self.close(s)

        # 7 · Go back
        s = "restore"; self.title(7, "Go back")
        n, a = path()
        hd = T("A revision never changes after the deploy", 32).to_edge(UP, buff=1.1)
        self.go(s, 0, FadeIn(hd), *self.show_path(n, a), rt=1.0)
        p100 = T("100%", 24, GREEN).next_to(a["r1"].get_center(), UL, buff=0.1)
        self.go(s, 1, FadeIn(p100), Indicate(n["v1"], color=GREEN), rt=0.8)
        kp = T("kept, 0%: debug it tomorrow", 26, DIM).next_to(n["v2"], DOWN, buff=0.35)
        self.go(s, 2, n["v2"].animate.set_opacity(0.35), a["r2"].animate.set_opacity(0.25), a["g2"].animate.set_opacity(0.25), FadeIn(kp), rt=0.8)
        pn = T("The traffic stays pinned to 1.0.0", 30, GOLD)
        nx = T("next release: move it on purpose", 28, VIOLET)
        VGroup(pn, nx).arrange(DOWN, buff=0.25).to_edge(DOWN, buff=0.45)
        self.go(s, 3, FadeIn(pn))
        self.at(s, 3, 3.0, FadeIn(nx))
        self.close(s)

        # 8 · Clean up and repair
        s = "clean"; self.title(8, "Clean up and repair")
        hd = T("The traffic is back. Done? Not yet.", 32, GOLD).to_edge(UP, buff=1.1)
        v2 = node("1.1.0, 0%", GOLD, w=2.4, size=26).shift(UP * 1.1)
        self.go(s, 0, FadeIn(hd), FadeIn(v2), rt=0.8)
        tg, jb = node("tag: canary", GOLD, w=2.6, size=26).move_to(LEFT * 3.0 + DOWN * 0.4), node("job: reminder-sweep", GOLD, w=3.5, size=26).move_to(RIGHT * 3.0 + DOWN * 0.4)
        lt, lj = link(tg, v2), link(jb, v2)
        self.go(s, 1, FadeIn(tg), FadeIn(jb), GrowArrow(lt), GrowArrow(lj), rt=0.8)
        xt, xj = T("removed", 26, GREEN).next_to(tg, DOWN, buff=0.25), T("deleted", 26, GREEN).next_to(jb, DOWN, buff=0.25)
        self.at(s, 1, 3.6, tg.animate.set_opacity(0.35), jb.animate.set_opacity(0.35), FadeIn(xt), FadeIn(xj), FadeOut(lt), FadeOut(lj))
        rq = T("REQ-9: $8,420.00, pending", 30, RED).shift(DOWN * 1.8)
        self.go(s, 2, FadeIn(rq))
        dn = T("REQ-9: cancelled. No money moved.", 30, GREEN).move_to(rq)
        gd = T("the good requests: left alone", 26, DIM).next_to(rq, DOWN, buff=0.35)
        self.go(s, 3, FadeIn(gd))
        self.at(s, 3, 2.6, Transform(rq, dn))
        self.close(s)

        # 9 · Compare inventories
        s = "inventory"; self.title(9, "Compare inventories")
        hd = T("How do you know that you got everything?", 32, VIOLET).to_edge(UP, buff=1.1)
        cp = node("compare", GREEN, w=2.2, size=28).shift(UP * 0.9)
        self.go(s, 0, FadeIn(hd), FadeIn(cp), rt=0.8)
        bf = node("before the release", BLUE, w=3.3, size=26).move_to(LEFT * 3.3 + DOWN * 0.5)
        ls = T("revisions · traffic · tags · settings · jobs", 28, DIM).shift(DOWN * 1.6)
        self.go(s, 1, FadeIn(bf), GrowArrow(link(bf, cp)), rt=0.8)
        self.at(s, 1, 1.4, FadeIn(ls))
        af = node("after the recovery", BLUE, w=3.3, size=26).move_to(RIGHT * 3.3 + DOWN * 0.5)
        rs = T("Every difference needs a reason.", 30, INK).shift(DOWN * 2.3)
        self.go(s, 2, FadeIn(af), GrowArrow(link(af, cp)), rt=0.8)
        self.at(s, 2, 1.6, FadeIn(rs))
        one = mark("ok", "1 difference: helper-00002 at 0%, allowed", 30, GREEN).to_edge(DOWN, buff=0.45)
        self.go(s, 3, FadeIn(one, shift=UP * 0.2))
        self.at(s, 3, 1.4, Indicate(cp, color=GREEN), rt=0.8)
        self.close(s)

        # 10 · Test, resume, record
        s = "record"; self.title(10, "Test, resume, record")
        rw = VGroup(mark("ok", "amount in an answer"), mark("ok", "amount in a proposal")).arrange(DOWN, buff=0.26, aligned_edge=LEFT)
        hd = T("Repeat tests: they write nothing", 32).to_edge(UP, buff=1.1)
        rw.next_to(hd, DOWN, buff=0.45)
        self.go(s, 0, FadeIn(hd))
        self.at(s, 0, 1.2, FadeIn(rw[0])); self.until(self.line(s, 0) + 2.0); self.play(FadeIn(rw[1]), run_time=0.5)
        fl = T("a test fails? stop. Payments stay paused.", 28, GOLD).next_to(rw, DOWN, buff=0.45)
        sw = T("both pass: the kill switch goes off", 28, GREEN).next_to(fl, DOWN, buff=0.25)
        self.go(s, 1, FadeIn(fl))
        self.at(s, 1, 2.6, FadeIn(sw))
        rc = T("Recovery: 41 s, from the alert to the resume", 32, GREEN).next_to(sw, DOWN, buff=0.5)
        self.go(s, 2, FadeIn(rc, shift=UP * 0.2))
        tb = table([("30 s", "the traffic change"), ("11 s", "everything else")], 28).to_edge(DOWN, buff=0.5)
        self.go(s, 3, FadeIn(tb[0]))
        self.at(s, 3, 1.2, FadeIn(tb[1]))
        self.close(s)

        # 11 · The moral
        s = "moral"; self.title(11, "The moral")
        q = T("What do you do first?", 34).to_edge(UP, buff=1.1)
        self.go(s, 0, FadeIn(q))
        nt = mark("bad", "not the traffic change", 30, RED)
        ks = mark("ok", "the kill switch: 1 s", 30, GREEN)
        VGroup(nt, ks).arrange(RIGHT, buff=1.2).shift(UP * 0.9)
        self.go(s, 1, FadeIn(nt))
        self.at(s, 1, 1.6, FadeIn(ks))
        st = VGroup(*[node(x, c, w=w, size=24) for x, c, w in [("restore", BLUE, 1.7), ("clean up", GOLD, 1.8), ("cancel", GOLD, 1.6),
                                                               ("test", GREEN, 1.4), ("resume", GREEN, 1.7), ("record", VIOLET, 1.7)]]).arrange(RIGHT, buff=0.45).shift(DOWN * 0.5)
        sa = [link(st[i], st[i + 1], buff=0.05) for i in range(5)]
        self.go(s, 2, FadeIn(st[0]), rt=0.4)
        for i in range(5):
            self.at(s, 2, 0.6 + 0.7 * i, GrowArrow(sa[i]), FadeIn(st[i + 1]), rt=0.4)
        mo = T("Stop the harm first. Then go back at the speed that the platform allows.", 30, GOLD).to_edge(DOWN, buff=0.8)
        self.go(s, 3, FadeIn(mo, shift=UP * 0.2))
        self.close(s)
