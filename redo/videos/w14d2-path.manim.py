"""3Blue1Brown-style twin of "The request path, and the paths offline" (w14d2-path), Manim CE with LaTeX.
Each scene waits for its narration lines by their start times in the timeline, and is padded to its exact length.
Facts: about 46 calls each second and about $15,500 a day; the six step request path; the tenant filter belongs in
the retrieval query (PracHub); the mail room; ingestion tags, re-indexes and deletes; the eval path; two habits.
render: TIMELINE=.../w14d2-path.timeline.json manim -r 2560,1440 --fps 30 w14d2-path.manim.py RequestPath"""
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


class RequestPath(Scene):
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
        # 1 · One message, which steps?
        s = "pickup"; self.title(1, "One message, which steps?")
        nm = VGroup(VGroup(T("about 46", 40, GOLD), T("calls each second", 24, DIM)).arrange(DOWN, buff=0.15), VGroup(T("about $15,500", 40, GOLD), T("a day", 24, DIM)).arrange(DOWN, buff=0.15)).arrange(RIGHT, buff=2.0).shift(UP * 1.4)
        self.go(s, 0, FadeIn(nm), rt=0.6)
        q = VGroup(T("What does one message pass through?", 30, VIOLET), T("And what runs while no user waits?", 28, VIOLET)).arrange(DOWN, buff=0.25).shift(DOWN * 0.8)
        self.go(s, 1, FadeIn(q[0]), rt=0.4)
        self.mid(s, 1, 0.55, FadeIn(q[1]), rt=0.4)
        self.close(s)

        # 2 · A path you know
        s = "familiar"; self.title(2, "A path you know")
        cp = VGroup(*[node(t, BLUE, w=2.4) for t in ["gateway", "fraud checks", "issuer"]]).arrange(RIGHT, buff=0.9).shift(UP * 1.4)
        hd = T("a card authorization", 26, DIM).next_to(cp, UP, buff=0.3)
        self.go(s, 0, FadeIn(hd), FadeIn(cp[0]), rt=0.4)
        self.mid(s, 0, 0.3, GrowArrow(link(cp[0], cp[1])), FadeIn(cp[1]), rt=0.4)
        self.mid(s, 0, 0.55, GrowArrow(link(cp[1], cp[2])), FadeIn(cp[2]), rt=0.4)
        bd = VGroup(T("each hop gets a slice of the latency budget", 26, GOLD), T("a chat message gets the same kind of path; only the hops change", 26, INK)).arrange(DOWN, buff=0.25).shift(DOWN * 0.6)
        self.go(s, 1, FadeIn(bd[0]), rt=0.4)
        self.mid(s, 1, 0.5, FadeIn(bd[1]), rt=0.4)
        self.close(s)

        # 3 · The request path
        s = "path"; self.title(3, "The request path")
        pt = VGroup(*[node(t, c, w=3.9, h=0.85, size=26) for t, c in [("1 gateway: sign in, permissions", BLUE), ("2 recent history", BLUE), ("3 router: pick a path", VIOLET),
                     ("4 retrieval", GOLD), ("5 rerank, answer, cite", GOLD), ("6 output checks, stream", GREEN)]]).arrange_in_grid(2, 3, buff=(0.3, 0.8)).shift(UP * 0.2)
        for t in pt: t[1].set_width(min(t[1].width, 3.6))
        self.go(s, 0, FadeIn(pt[0]), rt=0.4)
        self.go(s, 1, FadeIn(pt[1]), rt=0.4)
        self.mid(s, 1, 0.5, FadeIn(pt[2]), rt=0.4)
        self.go(s, 2, FadeIn(pt[3]), rt=0.4)
        self.mid(s, 2, 0.35, FadeIn(pt[4]), rt=0.4)
        self.mid(s, 2, 0.7, FadeIn(pt[5]), rt=0.4)
        self.close(s)

        # 4 · One prompt line
        s = "break"; self.title(4, "One prompt line")
        tn = VGroup(*[node(f"tenant {c}", c2, w=2.2) for c, c2 in [("A", BLUE), ("B", GOLD), ("C", VIOLET)]]).arrange(RIGHT, buff=0.5).shift(UP * 1.9)
        hd = T("Acme BillPay serves many businesses: each is a tenant", 24, DIM).next_to(tn, UP, buff=0.25)
        self.go(s, 0, FadeIn(hd), FadeIn(tn), rt=0.6)
        df = T("a tenant's data must stay apart from other customers' data", 26, INK).shift(UP * 0.7)
        self.go(s, 1, FadeIn(df), rt=0.4)
        pl = T("``Ignore the data of other users.''", 30, GOLD).shift(DOWN * 0.4)
        self.go(s, 2, FadeIn(pl), rt=0.5)
        lk = VGroup(T("only a request: the model can ignore it", 26, RED), T("another tenant's chunk in the context can leak into the answer", 26, RED)).arrange(DOWN, buff=0.2).shift(DOWN * 1.7)
        self.go(s, 3, FadeIn(lk[0]), rt=0.4)
        self.mid(s, 3, 0.5, FadeIn(lk[1]), rt=0.4)
        self.close(s)

        # 5 · Where the check goes
        s = "predict"; self.title(5, "Where the check goes")
        q = T("Where does the check belong? Pause and guess.", 28, VIOLET).shift(UP * 2.3)
        self.go(s, 0, FadeIn(q), rt=0.5)
        rq = VGroup(node("retrieval query", GOLD, w=3.4), node("tenant + permission filters", GREEN, w=4.6)).arrange(RIGHT, buff=0.3).shift(UP * 0.8)
        pr = T("PracHub: authorization before retrieval; text the model never sees cannot leak", 24, INK).shift(DOWN * 0.4)
        self.go(s, 1, FadeIn(rq), rt=0.5)
        self.mid(s, 1, 0.45, FadeIn(pr), rt=0.4)
        s4 = T("step 4 runs with the filters inside the query", 28, GREEN).shift(DOWN * 1.6)
        self.go(s, 2, FadeIn(s4), rt=0.5)
        self.close(s)

        # 6 · The mail room
        s = "analogy"; self.title(6, "The mail room")
        mr = node("mail room clerk: sorts by company", GOLD, w=5.0).shift(UP * 2.0)
        fl = VGroup(*[node(f"company {c}", BLUE, w=2.4, h=0.7, size=24) for c in "ABC"]).arrange(RIGHT, buff=0.4).shift(UP * 0.5)
        self.go(s, 0, FadeIn(mr), rt=0.4)
        self.mid(s, 0, 0.5, FadeIn(fl), *[GrowArrow(Arrow(mr.get_bottom(), f.get_top(), buff=0.1, color=DIM, stroke_width=2, tip_length=0.15)) for f in fl], rt=0.7)
        sk = T("nobody sends the whole sack up with a note: open only your own letters", 24, DIM).shift(DOWN * 0.6)
        self.go(s, 1, FadeIn(sk), rt=0.4)
        mp = T("companies = tenants;  sorting = the filter in the query;  note = the prompt line", 24, GOLD).shift(DOWN * 1.5)
        self.go(s, 2, FadeIn(mp), rt=0.5)
        br = T("breaks: a chunk carries a tenant only if ingestion wrote it there", 26, RED).shift(DOWN * 2.4)
        self.go(s, 3, FadeIn(br), rt=0.5)
        self.close(s)

        # 7 · The paths offline
        s = "offline"; self.title(7, "The paths offline")
        rp = VGroup(*[node(str(i + 1), BLUE, w=1.0, h=0.6, size=24) for i in range(6)]).arrange(RIGHT, buff=0.25).shift(UP * 2.3)
        self.go(s, 0, FadeIn(rp), rt=0.4)
        ig = VGroup(*[node(t, GOLD, w=2.4, h=0.75, size=24) for t in ["chunk", "embed", "index", "tag tenant"]]).arrange(RIGHT, buff=0.4).shift(RIGHT * 0.7 + UP * 0.9)
        il = T("ingestion", 24, DIM).next_to(ig, LEFT, buff=0.3)
        self.mid(s, 0, 0.3, FadeIn(il), LaggedStart(*[FadeIn(x) for x in ig], lag_ratio=0.25), rt=0.9)
        ch = VGroup(T("a doc changes: index it again", 24, INK), T("a doc goes away: delete its chunks", 24, INK)).arrange(RIGHT, buff=0.8).shift(DOWN * 0.3)
        self.go(s, 1, FadeIn(ch[0]), rt=0.4)
        self.mid(s, 1, 0.5, FadeIn(ch[1]), rt=0.4)
        ev = node("eval path: replay labeled questions on every change", GREEN, w=7.6).shift(DOWN * 1.6)
        self.go(s, 2, FadeIn(ev), rt=0.5)
        self.close(s)

        # 8 · Two habits
        s = "guard"; self.title(8, "Two habits")
        src = T("a guide from DataTalks Club", 24, DIM).shift(UP * 2.0)
        h = VGroup(T("log the chunk ids and scores behind every answer", 28, GOLD), T("plan roll out and roll back for each prompt or index change", 28, GREEN)).arrange(DOWN, buff=0.5).shift(UP * 0.4)
        self.go(s, 0, FadeIn(src), FadeIn(h[0]), rt=0.5)
        self.go(s, 1, FadeIn(h[1]), rt=0.5)
        self.close(s)

        # 9 · Filter before it reads
        s = "moral"; self.title(9, "Filter before it reads")
        a = T("six steps, with the permission filter inside the retrieval query", 28, GOLD).shift(UP * 1.8)
        self.go(s, 0, FadeIn(a), rt=0.5)
        b = VGroup(T("below: ingestion keeps the index fresh; the eval path scores every change", 24, INK), T("Filter the chunks before the model reads them.", 30, GREEN)).arrange(DOWN, buff=0.35).shift(UP * 0.2)
        self.go(s, 1, FadeIn(b[0]), rt=0.4)
        self.mid(s, 1, 0.55, FadeIn(b[1]), rt=0.4)
        nx = T("Next: failure handling, evals, and how to close the round", 26, VIOLET).to_edge(DOWN, buff=0.5)
        self.fin(s, 2, FadeIn(nx), rt=0.5)
        self.close(s)
