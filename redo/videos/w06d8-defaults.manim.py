"""3Blue1Brown-style twin of "What the defaults hide" (w06d8-defaults), Manim CE with LaTeX.
Each scene waits for its narration lines by their start times in the timeline, and is padded to its exact length.
The left half draws the idea; the right column shows the same short notes as the House 3D video, each on its line.
render: TIMELINE=.../w06d8-defaults.timeline.json manim -r 2560,1440 --fps 30 w06d8-defaults.manim.py DefaultsHide"""
import json, os
from manim import *

TL = json.load(open(os.environ["TIMELINE"]))
SC = {s["id"]: s for s in TL["scenes"]}
BG, INK, DIM = "#0f1013", "#ece6da", "#6b6f7a"
BLUE, GREEN, RED, GOLD, VIOLET = "#58c4dd", "#83c167", "#fc6255", "#f0c674", "#b294f0"
config.background_color = BG

TEX_ESC = {"\\": r"\textbackslash{}", "&": r"\&", "%": r"\%", "$": r"\$", "#": r"\#", "_": r"\_",
           "{": r"\{", "}": r"\}", "~": r"$\sim$", "^": r"\textasciicircum{}"}
TEX_SUB = [("--", "-{}-"), ("<b>", r"\textbf{"), ("</b>", "}"), ("<i>", r"\emph{"), ("</i>", "}"), ("<tt>", r"\texttt{"), ("</tt>", "}"),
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


class DefaultsHide(Scene):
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

        # 1 · Same questions, three bots
        s = "pickup"; self.title(1, "Same questions, three bots")
        qs = page("same questions", BLUE, w=1.6, h=1.9, lines=4).move_to([LX - 2.4, 0.3, 0])
        bt = VGroup(node("yours", GREEN, w=2.4, size=24), node("LangChain", VIOLET, w=2.4, size=24), node("LlamaIndex", VIOLET, w=2.4, size=24)).arrange(DOWN, buff=0.3).move_to([LX + 1.3, 0.3, 0])
        aa = VGroup(*[arr(qs, b) for b in bt])
        cl = T("fw/compare.py also counts code lines", 24, INK).move_to([LX, -2.2, 0])
        cues = [(0, .1, [FadeIn(qs)]), (0, .35, [FadeIn(bt), Create(aa)]), (0, .8, [FadeIn(cl)])]
        self.run(s, cues, col=[
            (0, "yours, LangChain, LlamaIndex", "violet", 0, .35),
            (1, "it counts code lines too", "plain", 0, .8),
        ])
        self.close(s)

        # 2 · About half the code
        s = "lines"; self.title(2, "About half the code")
        bs = bars([127, 70, 71], ["yours", "LangChain", "LlamaIndex"], [GREEN, VIOLET, VIOLET], h=2.6, w=1.0, gap=0.9).move_to([LX, 1.0, 0])
        hf = T("a little over half", 26, GREEN).move_to([LX + 1.2, 2.5, 0])
        ms = VGroup(T("index rebuilt on every start", 24, GOLD), T("no saved index", 24, RED), T("no dimension check", 24, RED)).arrange(DOWN, buff=0.12).move_to([LX, -1.9, 0])
        cues = [(0, .1, [FadeIn(bs[3]), FadeIn(bs[0][0]), FadeIn(bs[1][0]), FadeIn(bs[2][0])]), (0, .45, [FadeIn(bs[0][1:]), FadeIn(bs[1][1:]), FadeIn(bs[2][1:])]), (0, .85, [FadeIn(hf)]), (1, .3, [FadeIn(ms[0])]), (1, .6, [FadeIn(ms[1])]), (1, .85, [FadeIn(ms[2])])]
        self.run(s, cues, col=[
            (0, "yours: 127 lines", "plain", 0, .15),
            (1, "LangChain: 70, LlamaIndex: 71", "violet", 0, .5),
            (2, "a little over half", "mint", 0, .85),
            (4, "index rebuilt on every start", "sand", 1, .3),
            (5, "no saved index", "danger", 1, .6),
            (6, "no dimension check", "danger", 1, .85),
        ])
        self.close(s)

        # 3 · The starter, no settings
        s = "starter"; self.title(3, "The starter, no settings")
        bx, ar = chain(["read the folder", "from_documents", "ask"], [BLUE, VIOLET, GREEN], w=2.2, buff=0.4)
        g = fit(VGroup(bx, ar), 6.6).move_to([LX, 2.0, 0])
        ns = T("no settings", 24, GOLD).next_to(g, DOWN, buff=0.2)
        nd = VGroup(*[page(None, BLUE, w=0.55, h=0.7, lines=2) for _ in range(9)]).arrange(RIGHT, buff=0.12).move_to([LX, -0.2, 0])
        nl = T("9 nodes: one per file", 24, GOLD).next_to(nd, DOWN, buff=0.2)
        sb = T("2 sources back", 26, RED).move_to([LX - 1.6, -1.9, 0])
        yo = T("your index: 34 chunks", 26, VIOLET).move_to([LX + 1.6, -1.9, 0])
        cues = [(0, .15, [FadeIn(bx[0])]), (0, .4, [Create(ar[0]), FadeIn(bx[1])]), (0, .65, [Create(ar[1]), FadeIn(bx[2])]), (0, .85, [FadeIn(ns)]), (1, .2, [FadeIn(nd), FadeIn(nl)]), (1, .35, [nd[2].animate.set_color(RED), nd[6].animate.set_color(RED), FadeIn(sb)]), (1, .85, [FadeIn(yo)])]
        self.run(s, cues, col=[
            (0, "as the LlamaIndex starter", "plain", 0, .15),
            (1, "no settings at all", "sand", 0, .85),
            (3, "2 sources, out of 9 nodes", "danger", 1, .25),
            (4, "one node per file", "sand", 1, .5),
            (5, "your index: 34 chunks", "violet", 1, .85),
        ])
        self.close(s)

        # 4 · Two defaults
        s = "why"; self.title(4, "Two defaults")
        sp = node("the splitter: 1,024 tokens", INK, w=4.6, size=24).move_to([LX, 2.0, 0])
        dc = VGroup(*[page(None, BLUE, w=0.6, h=0.75, lines=2) for _ in range(3)]).arrange(RIGHT, buff=0.3).move_to([LX - 1.4, 0.4, 0])
        on = page("one node each", GOLD, w=1.3, h=1.4, lines=4).move_to([LX + 1.8, 0.4, 0])
        a1 = arr(dc, on)
        qe = node("query engine: top 2", RED, w=4.6, size=24).move_to([LX, -1.8, 0])
        cues = [(0, .1, [FadeIn(sp)]), (0, .3, [FadeIn(dc)]), (0, .55, [GrowArrow(a1), FadeIn(on)]), (0, .85, [FadeIn(qe)])]
        self.run(s, cues, col=[
            (0, "two defaults", "violet", 0, .1),
            (1, "chunk size: 1,024 tokens", "plain", 0, .3),
            (2, "each short doc: one node", "sand", 0, .55),
            (3, "query engine keeps top 2", "danger", 0, .85),
        ])
        self.close(s)

        # 5 · The prompt it sent
        s = "prompt"; self.title(5, "The prompt it sent")
        hd = T("set_global_handler(“simple”)", 26, VIOLET).move_to([LX, 2.4, 0])
        pm = VGroup(T("system (added):", 22, DIM), T("1. Never directly reference the", 24, RED), T("given context in your answer.", 24, RED), T("your rule: cite the chunk id", 24, GREEN)).arrange(DOWN, buff=0.15, aligned_edge=LEFT)
        bx2 = SurroundingRectangle(pm, color=INK, buff=0.25, corner_radius=0.1)
        g = VGroup(bx2, pm).move_to([LX, -0.3, 0])
        vs = eq(r"\neq", 44, RED).next_to(bx2, RIGHT, buff=0.2).align_to(pm[3], DOWN)
        cues = [(0, .2, [FadeIn(hd)]), (1, .15, [Create(bx2), FadeIn(pm[0])]), (1, .4, [FadeIn(pm[1:3])]), (1, .8, [FadeIn(pm[3]), FadeIn(vs)])]
        self.run(s, cues, col=[
            (0, "print the prompt:", "plain", 0, .2),
            (1, "set_global_handler(“simple”)", "violet", 0, .5),
            (3, "a chat model: own system msg", "sand", 1, .15),
            (4, "rule 1: never cite the context", "danger", 1, .4),
            (5, "fights your citation rule", "danger", 1, .85),
        ])
        self.close(s)

        # 6 · Metadata in the prompt
        s = "meta"; self.title(6, "Metadata in the prompt")
        nd = VGroup(T("file_path: /Users/you/rag/docs/autopay.md", 22, RED), T("AutoPay runs 2 days before the due date ...", 22, INK)).arrange(DOWN, buff=0.2, aligned_edge=LEFT)
        bx2 = SurroundingRectangle(nd, color=BLUE, buff=0.25, corner_radius=0.1)
        g = VGroup(bx2, nd).move_to([LX, 1.6, 0])
        fit(g, 6.6)
        em = node("the embedding", RED, w=2.6, size=24).move_to([LX, -0.3, 0])
        a1 = arr(g, em)
        kt = VGroup(node("recipe card", INK, w=2.2, size=22), node("meal kit + salt", GOLD, w=2.6, size=22)).arrange(RIGHT, buff=0.6).move_to([LX, -2.2, 0])
        cues = [(0, .2, [Create(bx2), FadeIn(nd[1])]), (0, .45, [FadeIn(nd[0])]), (0, .8, [GrowArrow(a1), FadeIn(em)]), (1, .35, [FadeIn(kt[0])]), (1, .6, [FadeIn(kt[1])])]
        self.run(s, cues, col=[
            (4, "the kit adds salt", "sand", 1, .4),
            (5, "the card never says so", "sand", 1, .8),
            (0, "metadata comes first", "plain", 0, .3),
            (1, "full path on your laptop", "danger", 0, .55),
            (2, "also in the embedding", "danger", 0, .85),
        ])
        self.close(s)

        # 7 · Each finding, one setting
        s = "own"; self.title(7, "Each finding, one setting")
        tb = table([["finding", "setting"], ["one node per file", "the parser"], ["top 2", "the top k"], ["never cite", "the prompt"], ["laptop path", "the metadata seen"]], size=26).move_to([LX, 0.5, 0])
        fit(tb, 6.6)
        cues = [(0, .1, [FadeIn(tb[0][0]), Create(tb[1])]), (0, .3, [FadeIn(tb[0][1])]), (0, .5, [FadeIn(tb[0][2])]), (0, .65, [FadeIn(tb[0][3])]), (0, .85, [FadeIn(tb[0][4])])]
        self.run(s, cues, col=[
            (0, "you choose the parser", "mint", 0, .3),
            (1, "the top k", "mint", 0, .5),
            (2, "the prompt", "mint", 0, .65),
            (3, "the metadata the model sees", "mint", 0, .85),
        ])
        self.close(s)

        # 8 · The LangChain traps
        s = "lc"; self.title(8, "The LangChain traps")
        ec = node("OllamaEmbeddings: no prefix option", INK, w=5.4, size=22).move_to([LX, 2.4, 0])
        sc = node("lc_rag.py: a tiny subclass", VIOLET, w=5.4, size=22).move_to([LX, 1.4, 0])
        eq_ = VGroup(node("embed_query", BLUE, w=2.4, size=22), node("embed_documents", BLUE, w=2.8, size=22)).arrange(RIGHT, buff=0.6).move_to([LX, 0.1, 0])
        a1 = arr(eq_[0], eq_[1])
        bp = T("search_query: search_document: question", 22, RED).move_to([LX, -0.9, 0])
        fit(bp, 6.4)
        gt = VGroup(node("scores back", BLUE, w=2.0, size=22), node("MIN_SCORE, your code", GREEN, w=3.0, size=22), node("the model", VIOLET, w=1.8, size=22)).arrange(RIGHT, buff=0.35).move_to([LX, -2.3, 0])
        fit(gt, 6.6)
        ga = VGroup(arr(gt[0], gt[1]), arr(gt[1], gt[2]))
        cues = [(0, .25, [FadeIn(ec)]), (0, .75, [FadeIn(sc)]), (1, .2, [FadeIn(eq_[0])]), (1, .35, [GrowArrow(a1), FadeIn(eq_[1])]), (1, .8, [FadeIn(bp)]), (2, .3, [FadeIn(gt[0])]), (2, .6, [GrowArrow(ga[0]), FadeIn(gt[1])]), (2, .85, [GrowArrow(ga[1]), FadeIn(gt[2])])]
        self.run(s, cues, col=[
            (3, "no refusal gate, either one", "danger", 2, .3),
            (4, "LangChain returns scores", "plain", 2, .6),
            (5, "lc_rag.py filters on them", "mint", 2, .85),
            (0, "no prefix option for nomic", "sand", 0, .3),
            (1, "lc_rag.py: a tiny subclass", "violet", 0, .8),
            (3, "look inside embed_query", "plain", 1, .2),
            (4, "it calls embed_documents", "plain", 1, .35),
            (5, "both prefixes, every question", "danger", 1, .8),
        ])
        self.close(s)

        # 9 · Tracing differs
        s = "tracing"; self.title(9, "Tracing differs")
        lh = VGroup(T("LangChain", 30, VIOLET), T("set_debug(True)", 24), T("LangSmith: variable + key", 24)).arrange(DOWN, buff=0.2)
        rh = VGroup(T("LlamaIndex", 30, VIOLET), T("simple handler", 24), T("OpenTelemetry, Langfuse", 24)).arrange(DOWN, buff=0.2)
        VGroup(lh, rh).arrange(RIGHT, buff=0.9).move_to([LX, 0.4, 0])
        dv = DashedLine(UP * 1.2, DOWN * 1.2, color=DIM).move_to([LX + (lh.get_right()[0] + rh.get_left()[0]) / 2 - LX, 0.4, 0])
        cues = [(0, .15, [FadeIn(lh[0]), Create(dv)]), (0, .35, [FadeIn(lh[1])]), (0, .85, [FadeIn(lh[2])]), (1, .1, [FadeIn(rh[0])]), (1, .35, [FadeIn(rh[1])]), (1, .75, [FadeIn(rh[2])])]
        self.run(s, cues, col=[
            (0, "set_debug: every model call", "plain", 0, .35),
            (1, "LangSmith: variable + key", "plain", 0, .85),
            (3, "simple handler: each prompt", "plain", 1, .35),
            (4, "many tools plug in", "violet", 1, .75),
        ])
        self.close(s)

        # 10 · The moral
        s = "moral"; self.title(10, "The moral")
        pr = VGroup(page("one real prompt", VIOLET, w=1.5, h=1.8, lines=4), page("the chunks", BLUE, w=1.5, h=1.8, lines=4)).arrange(RIGHT, buff=0.9).move_to([LX, 1.5, 0])
        st = VGroup(node("chunking", GREEN, w=1.9, size=24), node("top k", GREEN, w=1.9, size=24), node("prompt", GREEN, w=1.9, size=24)).arrange(RIGHT, buff=0.25).move_to([LX, -0.7, 0])
        nx = T("next: the version trap", 26).move_to([LX, -2.3, 0])
        cues = [(0, .25, [FadeIn(pr[0])]), (0, .55, [FadeIn(pr[1])]), (0, .8, [FadeIn(st[0])]), (0, .95, [FadeIn(st[1:])]), (1, .4, [FadeIn(nx)])]
        self.run(s, cues, col=[
            (0, "print one real prompt", "violet", 0, .25),
            (1, "and the retrieved chunks", "violet", 0, .55),
            (2, "set the chunking yourself", "mint", 0, .8),
            (3, "the top k, the prompt", "mint", 0, .95),
            (5, "next: the version trap", "plain", 1, .4),
        ])
        self.close(s)
