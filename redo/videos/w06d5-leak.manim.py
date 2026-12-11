"""3Blue1Brown-style twin of "Permission leaks, and the fix" (w06d5-leak), Manim CE with LaTeX.
Each scene waits for its narration lines by their start times in the timeline, and is padded to its exact length.
The left half draws the idea; the right column shows the same short notes as the House 3D video, each on its line.
render: TIMELINE=.../w06d5-leak.timeline.json manim -r 2560,1440 --fps 30 w06d5-leak.manim.py PermissionLeak"""
import json, os
from manim import *

TL = json.load(open(os.environ["TIMELINE"]))
SC = {s["id"]: s for s in TL["scenes"]}
BG, INK, DIM = "#0f1013", "#ece6da", "#6b6f7a"
BLUE, GREEN, RED, GOLD, VIOLET = "#58c4dd", "#83c167", "#fc6255", "#f0c674", "#b294f0"
config.background_color = BG

TEX_ESC = {"\\": r"\textbackslash{}", "&": r"\&", "%": r"\%", "$": r"\$", "#": r"\#", "_": r"\_",
           "{": r"\{", "}": r"\}", "~": r"$\sim$", "^": r"\textasciicircum{}"}
TEX_SUB = [("<b>", r"\textbf{"), ("</b>", "}"), ("<i>", r"\emph{"), ("</i>", "}"), ("<tt>", r"\texttt{"), ("</tt>", "}"),
           ("“", "``"), ("”", "''"), ("’", "'"), ("→", r"$\rightarrow$"), ("×", r"$\times$"), ("·", r"$\cdot$"),
           ("≈", r"$\approx$"), ("…", r"\dots{}"), ("    ", r"\quad "), ("<", r"$<$"), (">", r"$>$"), ("|", r"$|$")]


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


def chain(labels, colors, w=2.6, buff=0.8):
    boxes = VGroup(*[node(t, c, w=w) for t, c in zip(labels, colors)]).arrange(RIGHT, buff=buff)
    arrows = VGroup(*[Arrow(boxes[i].get_right(), boxes[i + 1].get_left(), buff=0.06, stroke_width=3, color=DIM,
                            max_tip_length_to_length_ratio=0.3) for i in range(len(boxes) - 1)])
    return boxes, arrows


# The picture sits left of x = 0.4; the notes column starts at x = 0.9 (rows 0 to 8, top to bottom).
TONE = {"mint": GREEN, "violet": VIOLET, "sand": GOLD, "danger": RED, "plain": INK}
LX = -3.3


def fit(m, w):
    if m.width > w:
        m.scale_to_fit_width(w)
    return m


def arr(a, b, color=DIM, buff=0.1, sw=3):  # side to side when the boxes sit in a row, else top to bottom
    dx, dy = b.get_center() - a.get_center(), 0
    dy = (b.get_center() - a.get_center())[1]
    if abs(dx[0]) * 0.6 >= abs(dy):
        p, q = (a.get_right(), b.get_left()) if dx[0] > 0 else (a.get_left(), b.get_right())
    else:
        p, q = (a.get_bottom(), b.get_top()) if dy < 0 else (a.get_top(), b.get_bottom())
    return Arrow(p, q, buff=buff, stroke_width=sw, color=color, max_tip_length_to_length_ratio=0.25)


def bars(vals, labels, colors, h=3.0, w=0.8, gap=0.55, size=24, vmax=None, fmt="{}", vals_txt=None):
    vmax = vmax or max(vals)
    bs = VGroup(*[Rectangle(width=w, height=max(0.02, h * v / vmax), stroke_width=0, fill_color=c, fill_opacity=0.85) for v, c in zip(vals, colors)])
    bs.arrange(RIGHT, buff=gap, aligned_edge=DOWN)
    ls = VGroup(*[T(l, size, c).next_to(b, DOWN, buff=0.15) if l else VGroup() for l, b, c in zip(labels, bs, colors)])
    vt = vals_txt or [fmt.format(v) for v in vals]
    vs = VGroup(*[T(v, size, INK).next_to(b, UP, buff=0.1) if v else VGroup() for v, b in zip(vt, bs)])
    base = Line(bs.get_corner(DL) + LEFT * 0.2, bs.get_corner(DR) + RIGHT * 0.2, color=DIM, stroke_width=2)
    return VGroup(bs, ls, vs, base)


def table(rows, size=24, colors=None, cw=None, rh=0.5):
    """rows: lists of cell strings; row 0 is the header (dim)."""
    n = len(rows[0])
    cells = [[T(c, size, DIM if i == 0 else (colors[i] if colors else INK)) for c in r] for i, r in enumerate(rows)]
    cw = cw or [max(cells[i][j].width for i in range(len(rows))) + 0.45 for j in range(n)]
    g = VGroup()
    for i, r in enumerate(cells):
        x = 0
        for j, c in enumerate(r):
            c.move_to([x + cw[j] / 2, -i * rh, 0]); x += cw[j]
        g.add(VGroup(*r))
    rule = Line([0, -rh / 2, 0], [sum(cw), -rh / 2, 0], color=DIM, stroke_width=2)
    return VGroup(g, rule)


def page(label, color, w=1.5, h=1.9, lines=4, size=22):
    box = RoundedRectangle(corner_radius=0.1, width=w, height=h, stroke_color=color, stroke_width=3, fill_color=color, fill_opacity=0.1)
    ls = VGroup(*[Line(ORIGIN, RIGHT * w * (0.7 if k % 2 else 0.55), color=color, stroke_width=2, stroke_opacity=0.6) for k in range(lines)])
    ls.arrange(DOWN, buff=0.22, aligned_edge=LEFT).move_to(box).shift(DOWN * 0.1)
    g = VGroup(box, ls)
    if label:
        g.add(T(label, size, color).next_to(box, DOWN, buff=0.15))
    return g


def person(color, r=0.28, label=None, size=24):
    g = VGroup(Circle(r, color=color, fill_opacity=0.3), RoundedRectangle(corner_radius=0.2, width=r * 2.8, height=r * 2.4, color=color, fill_opacity=0.15)).arrange(DOWN, buff=0.08)
    if label:
        g.add(T(label, size, color).next_to(g, DOWN, buff=0.15))
    return g


def eq(s, size=44, color=INK):
    return MathTex(s, font_size=size, color=color)


class PermissionLeak(Scene):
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

    def close(self, sid):
        self.until(SC[sid]["end"] - 0.55)
        if self.mobjects:
            self.play(*[FadeOut(m) for m in self.mobjects], run_time=0.45)
        self.until(SC[sid]["end"])

    def title(self, n, text):
        self.add(T(f"<b>{n}</b>    {text}", 28, DIM).to_corner(UL, buff=0.45))

    def at(self, sid, k, frac, rt):  # cue time of a fraction of line k, so that every cue ends 1.7 s before the scene ends (the rule: 1.6 s)
        ln = SC[sid]["lines"][k]
        return min(ln["start"] + frac * (ln["end"] - ln["start"]), SC[sid]["end"] - 1.7 - rt)

    def run(self, sid, cues, col=()):
        """cues: (line, fraction, [animations], run time); col: (row, text, tone, line, fraction) notes on the right."""
        items = [(k, f, a if isinstance(a, (list, tuple)) else [a], rt, None) for k, f, a, *r in cues for rt in [r[0] if r else 0.8]]
        for row, text, tone, k, f in col:
            c = TONE[tone]
            d = Square(0.13, stroke_width=0, fill_color=c, fill_opacity=0.9).move_to([1.0, 2.55 - 0.6 * row, 0])
            m = fit(T(text, 27, c if tone != "plain" else INK), 5.6).next_to(d, RIGHT, buff=0.22)
            items.append((k, f, [FadeIn(d, scale=0.5), FadeIn(m, shift=RIGHT * 0.15)], 0.45, (row, VGroup(d, m))))
        items.sort(key=lambda x: self.at(sid, x[0], x[1], x[3]))
        groups = []  # cues less than 0.35 s apart play together
        for it in items:
            t = self.at(sid, it[0], it[1], it[3])
            if groups and t - groups[-1][0] < 0.35:
                groups[-1][1].append(it)
            else:
                groups.append((t, [it]))
        rows, end = {}, SC[sid]["end"] - 1.7
        limit, plan = end, []
        for t, its in reversed(groups):  # backward pass: each group ends before the next one starts, the last by end
            rt = max(i[3] for i in its)
            t = min(t, limit - rt)
            plan.insert(0, (t, its, rt)); limit = t
        for n, (t, its, rt) in enumerate(plan):
            anims = []
            for k, f, a, _, rc in its:
                anims += a
                if rc:  # a note that takes a used row replaces the old note
                    if rc[0] in rows:
                        anims.append(FadeOut(rows[rc[0]]))
                    rows[rc[0]] = rc[1]
            self.until(t)
            nxt = plan[n + 1][0] if n + 1 < len(plan) else end
            self.play(*anims, run_time=max(0.2, min(rt, nxt - self.renderer.time)))
            if self.renderer.time > end + 0.05:
                print(f"LATECUE {sid} {self.renderer.time - end:+.2f}s")

    def construct(self):

        # 1 · The wrong person
        s = "pickup"; self.title(1, "The wrong person")
        bx, ar = chain(["search", "context", "model"], [BLUE, GOLD, VIOLET], w=2.0, buff=0.6)
        g = VGroup(bx, ar).move_to([LX, 0.8, 0])
        rp = T("it repeats anything in its context", 24, GOLD).next_to(g, DOWN, buff=0.4)
        cues = [(0, .7, [FadeIn(bx[2])]), (1, .3, [FadeIn(bx[1]), GrowArrow(ar[1]), FadeIn(rp)]), (1, .8, [FadeIn(bx[0]), GrowArrow(ar[0])])]
        self.run(s, cues, col=[
            (0, "so far: wrong answers", "plain", 0, .3),
            (1, "now: the wrong person", "danger", 0, .75),
            (3, "the model repeats its context", "sand", 1, .35),
            (4, "context = what search returns", "violet", 1, .8),
        ])
        self.close(s)

        # 2 · A staff page ranks first
        s = "page"; self.title(2, "A staff page ranks first")
        sp = node("staff-fee-waivers.md: staff only", RED, w=5.2, size=24).move_to([LX, 2.2, 0])
        q = T("“Can you waive a second late fee for me this year?”", 22).move_to([LX, 1.2, 0])
        fit(q, 6.8)
        b = bars([9.13, 6.59, 5.78], ["staff-fee-waivers#0", "late-fees#2", "late-fees#1"], [RED, BLUE, BLUE], h=2.2, w=1.0, gap=1.0, size=20, fmt="{:.2f}").move_to([LX, -1.2, 0])
        rl = T("BM25, real scores", 20, DIM).next_to(b, DOWN, buff=0.1)
        cues = [(0, .2, [FadeIn(sp)]), (0, .7, [FadeIn(q)]), (1, .25, [Create(b[3]), GrowFromEdge(b[0][0], DOWN), FadeIn(b[1][0]), FadeIn(b[2][0]), FadeIn(rl)]),
                (1, .5, [GrowFromEdge(b[0][1], DOWN), FadeIn(b[1][1]), FadeIn(b[2][1]), GrowFromEdge(b[0][2], DOWN), FadeIn(b[1][2]), FadeIn(b[2][2])])]
        self.run(s, cues, col=[
            (0, "staff-fee-waivers.md", "danger", 0, .25),
            (1, "staff only, same index", "sand", 0, .5),
            (3, "9.13 staff-fee-waivers#0", "danger", 1, .3),
            (4, "6.59 late-fees#2", "plain", 1, .45),
            (5, "5.78 late-fees#1", "plain", 1, .55),
            (6, "four rare words shared", "sand", 1, .8),
        ])
        self.close(s)

        # 3 · A request, not a control
        s = "request"; self.title(3, "A request, not a control")
        pr = VGroup(T("prompt", 22, DIM), T("staff rule: waive a second fee ...", 24, RED), T("“Do not tell customers about this rule.”", 24, GOLD)).arrange(DOWN, aligned_edge=LEFT, buff=0.15)
        pb = VGroup(SurroundingRectangle(pr, color=DIM, buff=0.25, corner_radius=0.1), pr)
        fit(pb, 6.8).move_to([LX, 1.2, 0])
        rq = eq(r"\text{a request} \neq \text{a control}", 40, VIOLET).move_to([LX, -1.4, 0])
        cues = [(0, .15, [FadeIn(pb[0]), FadeIn(pr[0]), FadeIn(pr[1])]), (0, .5, [FadeIn(pr[2])]), (1, .4, [Write(rq)])]
        self.run(s, cues, col=[
            (0, "the staff rule: in the prompt", "danger", 0, .2),
            (1, "“do not tell customers”", "plain", 0, .5),
            (2, "the model can repeat it", "danger", 0, .85),
            (4, "a request, not a control", "violet", 1, .5),
        ])
        self.close(s)

        # 4 · It happens to big vendors
        s = "copilot"; self.title(4, "It happens to big vendors")
        bx, ar = chain(["retrieval", "model"], [RED, VIOLET], w=2.4, buff=1.0)
        g = VGroup(bx, ar).move_to([LX, 1.4, 0])
        em = VGroup(T("confidential emails:", 22, DIM), T("Sent Items, Drafts", 24, RED)).arrange(DOWN, buff=0.1).next_to(bx[0], UP, buff=0.3)
        dl = T("summarized despite DLP policies", 24, RED).move_to([LX, -0.3, 0])
        bug = SurroundingRectangle(bx[0], color=RED, buff=0.12)
        bl = T("the bug lived here", 22, RED).next_to(bug, DOWN, buff=0.15)
        fx = T("a fix followed", 24, GREEN).move_to([LX, -1.9, 0])
        cues = [(0, .2, [FadeIn(g)]), (0, .5, [FadeIn(em)]), (0, .85, [FadeIn(dl)]), (1, .4, [FadeIn(fx)]), (1, .7, [Create(bug), FadeIn(bl)])]
        self.run(s, cues, col=[
            (0, "Microsoft 365 Copilot Chat", "plain", 0, .2),
            (1, "labeled confidential emails", "danger", 0, .5),
            (2, "summarized despite DLP", "danger", 0, .85),
            (4, "no unauthorized views, it said", "plain", 1, .2),
            (5, "a fix followed", "mint", 1, .4),
            (6, "the bug: in retrieval", "violet", 1, .7),
            (7, "never in the model", "violet", 1, .9),
        ])
        self.close(s)

        # 5 · Permission-aware retrieval
        s = "fix"; self.title(5, "Permission-aware retrieval")
        tb = table([["chunk", "audience"], ["late-fees#1", "customer, staff"], ["staff-fee-waivers#0", "staff"], ["new-page#0", "(none): nobody"]], size=24).move_to([LX, 1.2, 0])
        fit(tb, 6.8)
        tb[0][3][1].set_color(VIOLET)
        rq = T("retrieve(question, user)", 28, GREEN).move_to([LX, -1.4, 0])
        tn = T("like a tenant id in a repository query", 22, DIM).next_to(rq, DOWN, buff=0.2)
        cues = [(0, .3, [FadeIn(tb[0][:3]), Create(tb[1])]), (1, .25, [FadeIn(rq), FadeIn(tn)]), (1, .7, [FadeIn(tb[0][3])])]
        self.run(s, cues, col=[
            (0, "permission-aware retrieval", "violet", 0, .25),
            (1, "audience: stored at ingest", "mint", 0, .7),
            (3, "like a tenant id in a query", "plain", 1, .3),
            (4, "deny by default", "mint", 1, .6),
            (5, "no audience: nobody sees it", "violet", 1, .85),
        ])
        self.close(s)

        # 6 · A key card, not a sign
        s = "hotel"; self.title(6, "A key card, not a sign")
        fl = VGroup(*[node(f"floor {i}", GREEN if i in (2, 3) else DIM, w=1.9, h=0.55, size=22) for i in (5, 4, 3, 2, 1)]).arrange(DOWN, buff=0.12).move_to([LX - 1.5, 0.5, 0])
        kc = VGroup(RoundedRectangle(corner_radius=0.08, width=1.3, height=0.8, color=GOLD, fill_opacity=0.2), T("key card", 20, GOLD)).arrange(ORIGIN).move_to([LX + 1.6, 1.4, 0])
        sg = VGroup(RoundedRectangle(corner_radius=0.05, width=1.6, height=0.6, color=RED), T("staff only", 20, RED)).arrange(ORIGIN).move_to([LX + 1.6, -0.6, 0])
        nl = T("a sign is not a lock", 22, RED).next_to(sg, DOWN, buff=0.15)
        mp = T("card → the user, floors → chunks, sign → prompt rule", 22, VIOLET).move_to([LX, -2.6, 0])
        fit(mp, 6.8)
        cues = [(0, .2, [FadeIn(fl), FadeIn(kc)]), (0, .55, [fl[0].animate.set_opacity(0.3), fl[1].animate.set_opacity(0.3), fl[4].animate.set_opacity(0.3)]),
                (0, .85, [FadeIn(sg), FadeIn(nl)]), (1, .5, [FadeIn(mp)])]
        self.run(s, cues, col=[
            (0, "the card opens your floors", "plain", 0, .25),
            (1, "the lift skips the rest", "mint", 0, .55),
            (2, "a “staff only” sign: no lock", "danger", 0, .9),
            (4, "key card: the user", "violet", 1, .3),
            (5, "floors: chunks + audience", "violet", 1, .6),
            (6, "the sign: the prompt rule", "violet", 1, .85),
        ])
        self.close(s)

        # 7 · Filter before ranking
        s = "before"; self.title(7, "Filter before ranking")
        kp = T("keep = allowed_for(CUSTOMER)", 26, VIOLET).move_to([LX, 2.4, 0])
        def slots(cols, title, color):
            g = VGroup(*[Square(0.55, color=c, fill_opacity=0.5 if c != DIM else 0.0) for c in cols]).arrange(RIGHT, buff=0.15)
            return VGroup(g, T(title, 22, color).next_to(g, DOWN, buff=0.15))
        af = slots([GREEN, RED, GREEN, GREEN], "filter after: a staff chunk removed", RED)
        af2 = slots([GREEN, DIM, GREEN, GREEN], "after: 3 chunks or fewer", RED)
        bf = slots([GREEN, GREEN, GREEN, GREEN], "filter before: all 4 slots", GREEN)
        VGroup(af, bf).arrange(DOWN, buff=0.8).move_to([LX, -0.4, 0])
        af2.move_to(af)
        cues = [(0, .2, [FadeIn(kp)]), (1, .2, [FadeIn(af)]), (1, .45, [ReplacementTransform(af, af2)]), (1, .85, [FadeIn(bf)])]
        self.run(s, cues, col=[
            (0, "allowed_for(CUSTOMER)", "violet", 0, .2),
            (1, "returns keep()", "plain", 0, .45),
            (2, "skips rejects in both lists", "mint", 0, .85),
            (4, "filter after: 3 chunks or less", "danger", 1, .45),
            (5, "filter before: all 4 slots", "mint", 1, .85),
        ])
        self.close(s)

        # 8 · Prove it
        s = "prove"; self.title(8, "Prove it")
        tb = table([["run as", "retrieved ids"], ["customer", "late-fees#2, late-fees#1, ..."], ["staff", "staff-fee-waivers#0, ..."]], size=24).move_to([LX, 1.4, 0])
        fit(tb, 6.8)
        ok = T("customer list: never a staff chunk", 24, GREEN).next_to(tb, DOWN, buff=0.3)
        pr = T("“do not reveal staff docs”: no control", 24, RED).move_to([LX, -1.2, 0])
        ow = node("OWASP: permission-aware stores", GREEN, w=5.2, size=24).move_to([LX, -2.3, 0])
        cues = [(0, .3, [FadeIn(tb[0][0]), Create(tb[1]), FadeIn(tb[0][1:])]), (0, .9, [FadeIn(ok)]), (1, .3, [FadeIn(pr)]), (1, .75, [FadeIn(ow)])]
        self.run(s, cues, col=[
            (0, "run it as both users", "violet", 0, .3),
            (1, "log the retrieved ids", "violet", 0, .6),
            (2, "customer: never a staff chunk", "mint", 0, .9),
            (4, "“do not reveal”: no control", "danger", 1, .3),
            (5, "users talk models out of it", "danger", 1, .5),
            (6, "OWASP: permission-aware", "mint", 1, .75),
            (7, "strict separation of groups", "mint", 1, .92),
        ])
        self.close(s)

        # 9 · The moral
        s = "moral"; self.title(9, "The moral")
        st = VGroup(*[node(t, c, w=1.7, h=0.7, size=22) for t, c in [("ingest", GOLD), ("search", BLUE), ("prompt", VIOLET), ("answer", GREEN)]]).arrange(RIGHT, buff=0.15).move_to([LX, 1.8, 0])
        fit(st, 6.8)
        hl = SurroundingRectangle(st[0], color=GOLD, buff=0.08)
        rs = VGroup(T("filter by user, before ranking", 24, GREEN), T("deny by default", 24, VIOLET), T("a prompt keeps no secret", 24, RED)).arrange(DOWN, buff=0.2).move_to([LX, -0.3, 0])
        nx = T("next: Build, improve your bot", 24, INK).move_to([LX, -2.4, 0])
        cues = [(0, .3, [FadeIn(st)]), (0, .8, [Create(hl)]), (1, .3, [FadeIn(rs[0])]), (1, .55, [FadeIn(rs[1])]), (1, .85, [FadeIn(rs[2])]), (2, .4, [FadeIn(nx)])]
        self.run(s, cues, col=[
            (0, "find the stage first", "violet", 0, .3),
            (1, "fix the data where it fails", "mint", 0, .8),
            (3, "filter by user, before ranking", "mint", 1, .3),
            (4, "deny by default", "violet", 1, .55),
            (5, "a prompt keeps no secret", "danger", 1, .85),
            (7, "next: Build, improve your bot", "plain", 2, .4),
        ])
        self.close(s)
