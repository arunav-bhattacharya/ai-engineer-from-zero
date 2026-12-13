"""Manim version of "Keep the index in step: events, fingerprints and a live filter" (w06d10-events).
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


class FreshIndex(Scene):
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

    def at(self, sid, k, dt, *anims, rt=0.5):
        """dt seconds into line k, but never later than 0.7 s before the next line (or the scene end)."""
        L = SC[sid]["lines"]
        nxt = L[k + 1]["start"] if k + 1 < len(L) else SC[sid]["end"] - 0.6
        self.until(min(L[k]["start"] + dt, nxt - rt - 0.2))
        self.play(*anims, run_time=rt)

    def close(self, sid):
        self.until(SC[sid]["end"] - 0.55)
        if self.mobjects:
            self.play(*[FadeOut(m) for m in self.mobjects], run_time=0.45)
        self.until(SC[sid]["end"])

    def title(self, n, text):
        self.add(T(f"<b>{n}</b>    {text}", 28, DIM).to_corner(UL, buff=0.45))

    def system(self):
        """Customer and agent on the left, your app in the middle, the cache and the index on the right."""
        cu, ag = node("customer", GOLD, w=2.2), node("agent", GOLD, w=2.2)
        ap = node("your app", BLUE, w=2.2)
        ca, ix = node("answer cache", GOLD, w=2.8), node("index", VIOLET, w=2.8)
        cu.move_to(LEFT * 4.2 + UP * 1.2); ag.move_to(LEFT * 4.2 + DOWN * 0.6); ap.move_to(UP * 0.3)
        ca.move_to(RIGHT * 4.2 + UP * 1.2); ix.move_to(RIGHT * 4.2 + DOWN * 0.6)
        return cu, ag, ap, ca, ix

    def construct(self):
        # 1 · The question
        s = "ask"; self.title(1, "The question")
        cu, ag, ap, ca, ix = self.system()
        q = T("``What is the late fee?''", 30, GOLD).next_to(cu, UP, buff=0.3)
        self.go(s, 0, FadeIn(cu), FadeIn(q), GrowArrow(link(cu, ap, both=True)), FadeIn(ap), GrowArrow(link(ap, ix, both=True)), FadeIn(ix), rt=1.0)
        c25 = T("$25, cites v1", 26, GOLD).next_to(ca, DOWN, buff=0.25)
        self.at(s, 0, 3.8, GrowArrow(link(ap, ca)), FadeIn(ca), FadeIn(c25), rt=0.7)
        ed = T("edit: the fee is now $30", 26, GREEN).next_to(ix, DOWN, buff=0.3)
        self.go(s, 1, FadeIn(ed, shift=UP * 0.2))
        gs = T("Which fee does the next customer get? Make a guess.", 30).to_edge(DOWN, buff=0.7)
        self.go(s, 2, FadeIn(gs, shift=UP * 0.2))
        self.close(s)

        # 2 · The trap
        s = "trap"; self.title(2, "The trap")
        cu, ag, ap, ca, ix = self.system()
        hit = T("cache hit: $25", 28, RED).next_to(ca, DOWN, buff=0.25)
        i30 = T("$30", 28, GREEN).next_to(ix, DOWN, buff=0.25)
        self.go(s, 0, FadeIn(cu), FadeIn(ap), FadeIn(ca), FadeIn(ix), GrowArrow(link(cu, ap, both=True)), GrowArrow(link(ap, ca, both=True)), FadeIn(i30), rt=0.9)
        self.at(s, 0, 2.0, FadeIn(hit))
        sk = DashedLine(ap.get_right() + DOWN * 0.2, ix.get_left() + UP * 0.1, color=DIM, dash_length=0.12)
        skl = T("search: skipped", 26, RED).next_to(sk, DOWN, buff=0.15)
        self.go(s, 1, Create(sk), FadeIn(skl), rt=0.7)
        mo = T("Right page, right index, wrong answer.", 32, RED).to_edge(DOWN, buff=0.8)
        self.go(s, 2, FadeIn(mo, shift=UP * 0.2))
        self.close(s)

        # 3 · The binder and the drawer
        s = "binder"; self.title(3, "The binder and the drawer")
        bd, hd, pc = node("policy binder", VIOLET, w=3.0), node("help desk", BLUE, w=2.4), node("photocopies", GOLD, w=2.6)
        VGroup(bd, hd, pc).arrange(RIGHT, buff=1.0).shift(UP * 1.2)
        self.go(s, 0, FadeIn(bd), FadeIn(hd), GrowArrow(link(bd, hd)), rt=0.8)
        self.at(s, 0, 1.6, GrowArrow(link(hd, pc)), FadeIn(pc))
        mp = table([("binder", "your index"), ("photocopy", "a cached answer")], 30).shift(DOWN * 0.4)
        self.go(s, 1, FadeIn(mp[0]))
        self.at(s, 1, 1.6, FadeIn(mp[1]))
        rp = T("page replaced: $30", 26, GREEN).next_to(bd, DOWN, buff=0.3)
        old = T("the copy still says $25", 26, RED).next_to(pc, DOWN, buff=0.3)
        self.go(s, 2, FadeIn(rp))
        self.at(s, 2, 2.0, FadeIn(old))
        nx = T("This video: the binder.    Next video: the drawer.", 30, GOLD).to_edge(DOWN, buff=0.8)
        self.go(s, 3, FadeIn(nx, shift=UP * 0.2))
        self.close(s)

        # 4 · A nightly rebuild
        s = "rebuild"; self.title(4, "A nightly rebuild")
        pg, mid, ix = node("pages", VIOLET, w=2.0), node("rebuild every night", GOLD, w=3.6), node("index", VIOLET, w=2.0)
        VGroup(pg, mid, ix).arrange(RIGHT, buff=0.9).shift(UP * 1.0)
        self.go(s, 0, FadeIn(pg), GrowArrow(link(pg, mid)), FadeIn(mid), GrowArrow(link(mid, ix)), FadeIn(ix), rt=1.0)
        gap = table([("deleted", "at 9 in the morning"), ("still found", "until the next night")], 30).shift(DOWN * 0.5)
        self.at(s, 1, 2.0, FadeIn(gap[0]))
        self.at(s, 1, 3.6, FadeIn(gap[1]))
        jk = T("A nightly delete is a polite request.", 28, DIM).to_edge(DOWN, buff=0.9)
        self.go(s, 2, FadeIn(jk))
        ev = node("event log", GREEN, w=3.6)
        ev.move_to(mid)
        self.go(s, 3, Transform(mid, ev), FadeOut(jk), gap.animate.set_opacity(0.35), rt=0.7)
        rec = T("one change, one small record", 28, GREEN).to_edge(DOWN, buff=0.9)
        self.at(s, 3, 2.4, FadeIn(rec, shift=UP * 0.2))
        self.close(s)

        # 5 · Four events
        s = "events"; self.title(5, "Four events")
        lg = node("event log", GOLD, w=2.6).shift(UP * 0.2)
        pu, de = node("put", GREEN, w=1.8), node("delete", RED, w=1.8)
        gr, rv = node("grant", GREEN, w=1.8), node("revoke", RED, w=1.8)
        pu.move_to(LEFT * 4 + UP * 1.6); de.move_to(RIGHT * 4 + UP * 1.6); gr.move_to(LEFT * 4 + DOWN * 1.2); rv.move_to(RIGHT * 4 + DOWN * 1.2)
        sub = {pu: "add or replace", de: "chunks and vectors", gr: "add a reader", rv: "remove a reader"}
        lab = {k: T(v, 24, DIM).next_to(k, DOWN, buff=0.2) for k, v in sub.items()}
        self.go(s, 0, FadeIn(lg))
        self.go(s, 1, GrowArrow(link(lg, pu)), FadeIn(pu), FadeIn(lab[pu]), rt=0.6)
        self.at(s, 1, 2.4, GrowArrow(link(lg, de)), FadeIn(de), FadeIn(lab[de]))
        self.go(s, 2, GrowArrow(link(lg, gr)), FadeIn(gr), FadeIn(lab[gr]), rt=0.6)
        self.at(s, 2, 1.4, GrowArrow(link(lg, rv)), FadeIn(rv), FadeIn(lab[rv]))
        one = T("One script applies them in order.", 30, GREEN).to_edge(DOWN, buff=0.7)
        self.go(s, 3, FadeIn(one, shift=UP * 0.2))
        self.close(s)

        # 6 · A fingerprint per chunk
        s = "hash"; self.title(6, "A fingerprint per chunk")
        pg, em, ix = node("late fee page", VIOLET, w=2.9), node("embedder", GREEN, w=2.3), node("index", VIOLET, w=2.0)
        VGroup(pg, em, ix).arrange(RIGHT, buff=0.9).shift(UP * 1.4)
        self.go(s, 0, FadeIn(pg), GrowArrow(link(pg, em)), FadeIn(em), GrowArrow(link(em, ix)), FadeIn(ix), rt=0.9)
        cost = T("an embedding call costs time and money", 26, GOLD).next_to(em, DOWN, buff=0.3)
        self.at(s, 0, 1.2, FadeIn(cost))
        fp = T("content hash = a fingerprint of the chunk text", 30, VIOLET).shift(UP * 0.05)
        self.go(s, 1, FadeIn(fp))
        by = T("stored by fingerprint, never by page name", 28, GREEN).next_to(fp, DOWN, buff=0.3)
        self.go(s, 2, FadeIn(by))
        rs = table([("edit one section", "1 embedded, 1 reused"), ("copy the AutoPay page", "0 embedded, 3 reused")], 30).to_edge(DOWN, buff=0.7)
        self.at(s, 3, 4.0, FadeIn(rs[0]))
        self.at(s, 4, 4.0, FadeIn(rs[1]))
        self.close(s)

        # 7 · A version per chunk
        s = "version"; self.title(7, "A version per chunk")
        v1 = T("late-fees.md#0 @v1", 40, INK).shift(UP * 1.2)
        v2 = T("late-fees.md#0 @v2", 40, GREEN).move_to(v1)
        self.go(s, 0, FadeIn(v1))
        up = T("up only when the text of that chunk changes", 26, DIM).next_to(v1, DOWN, buff=0.35)
        self.at(s, 0, 2.4, Transform(v1, v2), FadeIn(up), rt=0.6)
        ct = T("a citation: late-fees.md#0@v2", 32, GOLD).shift(DOWN * 0.6)
        self.go(s, 1, FadeIn(ct, shift=UP * 0.2))
        hold = T("Hold on to that version. The drawer needs it later.", 30, GOLD).to_edge(DOWN, buff=0.8)
        self.go(s, 2, FadeIn(hold))
        self.close(s)

        # 8 · Two changes need care
        s = "care"; self.title(8, "Two changes need care")
        hd = T("Two changes need care.", 34, GOLD).to_edge(UP, buff=1.1)
        self.go(s, 0, FadeIn(hd))
        d1 = mark("bad", "a delete: remove the vectors too", 30).shift(UP * 0.6)
        d2 = T("92% of short test texts rebuilt word for word from embeddings", 24, DIM).next_to(d1, DOWN, buff=0.25, aligned_edge=LEFT).shift(RIGHT * 0.6)
        self.go(s, 1, FadeIn(d1))
        self.at(s, 1, 5.0, FadeIn(d2))
        a1 = mark("ok", "an access change: 0 embedded", 30).next_to(d2, DOWN, buff=0.5).align_to(d1, LEFT)
        a2 = T("the next search reads the new list", 24, DIM).next_to(a1, DOWN, buff=0.25, aligned_edge=LEFT).shift(RIGHT * 0.6)
        self.go(s, 2, FadeIn(a1))
        self.at(s, 2, 4.0, FadeIn(a2))
        self.close(s)

        # 9 · Filter by user first
        s = "filter"; self.title(9, "Filter by user first")
        ag, ap, ix = node("agent", GOLD, w=2.0), node("your app", BLUE, w=2.2), node("index: filter, then rank", VIOLET, w=4.2)
        VGroup(ag, ap, ix).arrange(RIGHT, buff=0.8).shift(UP * 1.3)
        self.go(s, 0, FadeIn(ag), FadeIn(ap), FadeIn(ix), GrowArrow(link(ag, ap, both=True)), GrowArrow(link(ap, ix, both=True)), rt=0.9)
        q = T("``Can staff waive a second late fee?''", 28, GOLD).next_to(ag, DOWN, buff=0.35).align_to(ag, LEFT)
        rows = VGroup(mark("ok", "the access list names agent-7: shown", 28), mark("dot", "a denied chunk is never scored", 28),
                      mark("ok", "revoked at noon: left out at the next search", 28)).arrange(DOWN, aligned_edge=LEFT, buff=0.28).shift(DOWN * 0.9)
        self.go(s, 1, FadeIn(q))
        self.at(s, 1, 1.4, FadeIn(rows[0]))
        self.at(s, 2, 1.6, FadeIn(rows[1]))
        self.at(s, 3, 2.4, FadeIn(rows[2]))
        nd = T("No rebuild, and no delay.", 30, GREEN).to_edge(DOWN, buff=0.6)
        self.at(s, 3, 5.0, FadeIn(nd))
        self.close(s)

        # 10 · One slot per text
        s = "dupes"; self.title(10, "One slot per text")
        a, b = node("AutoPay page", VIOLET, w=2.9), node("AutoPay copy", VIOLET, w=2.9)
        VGroup(a, b).arrange(RIGHT, buff=2.2).shift(UP * 1.4)
        same = T("the same text", 26, DIM).move_to(VGroup(a, b))
        self.go(s, 0, FadeIn(a), FadeIn(b), FadeIn(same), rt=0.6)
        two = mark("bad", "top results: the same chunk twice", 30).shift(DOWN * 0.2)
        self.go(s, 1, FadeIn(two))
        one = mark("ok", "one chunk per content hash; the free slot gets new information", 28).next_to(two, DOWN, buff=0.4)
        self.go(s, 2, FadeIn(one), two.animate.set_opacity(0.4), rt=0.6)
        self.close(s)

        # 11 · The moral
        s = "moral"; self.title(11, "The moral")
        q = T("The old fee: the drawer never looked at the binder.", 32, RED).to_edge(UP, buff=1.1)
        self.go(s, 0, FadeIn(q))
        rc = VGroup(*[mark("ok", t, 30) for t in ("events in a log", "vectors stored by fingerprint", "a version on every chunk",
                                                    "a filter that reads the live list")]).arrange(DOWN, aligned_edge=LEFT, buff=0.26).shift(DOWN * 0.1)
        self.go(s, 1, FadeIn(rc[0]), FadeIn(rc[1]), rt=0.6)
        self.at(s, 1, 4.0, FadeIn(rc[2]), FadeIn(rc[3]))
        nx = T("Next: check each photocopy against the binder.", 30, GOLD).to_edge(DOWN, buff=0.7)
        self.go(s, 2, FadeIn(nx, shift=UP * 0.2))
        self.close(s)
