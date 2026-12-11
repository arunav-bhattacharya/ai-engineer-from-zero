"""3Blue1Brown-style twin of "LangChain and LlamaIndex, side by side" (w06d8-vocab), Manim CE with LaTeX.
Each scene waits for its narration lines by their start times in the timeline, and is padded to its exact length.
The left half draws the idea; the right column shows the same short notes as the House 3D video, each on its line.
render: TIMELINE=.../w06d8-vocab.timeline.json manim -r 2560,1440 --fps 30 w06d8-vocab.manim.py FrameworkWords"""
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


class FrameworkWords(Scene):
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

        # 1 · The words on the box
        s = "pickup"; self.title(1, "The words on the box")
        st = VGroup(*[node(t, c, w=1.25, h=0.7, size=20) for t, c in zip(["ingest", "embed", "search", "prompt", "answer"], [GOLD, BLUE, BLUE, VIOLET, GREEN])]).arrange(RIGHT, buff=0.12).move_to([LX, 1.4, 0])
        fit(st, 6.6)
        bx = VGroup(node("LangChain", VIOLET, w=2.6, size=24), node("LlamaIndex", VIOLET, w=2.6, size=24)).arrange(RIGHT, buff=0.8).move_to([LX, -0.8, 0])
        nn = T("five stages, new names", 26).move_to([LX, -2.3, 0])
        cues = [(0, .1, [FadeIn(st)]), (0, .3, [FadeIn(bx)]), (0, .6, [FadeIn(nn)])]
        self.run(s, cues, col=[
            (0, "read the box first", "violet", 0, .2),
            (1, "five stages, new names", "plain", 0, .6),
        ])
        self.close(s)

        # 2 · LangChain one
        s = "lc1"; self.title(2, "LangChain one")
        vv = VGroup(node("1.0: a rewrite", INK, w=2.4, size=22), node("1.4.7: current", INK, w=2.4, size=22)).arrange(RIGHT, buff=0.6).move_to([LX, 2.3, 0])
        a0 = arr(vv[0], vv[1])
        ca = node("create_agent", VIOLET, w=2.4, size=24).move_to([LX - 1.7, 0.6, 0])
        tl = node("tools", BLUE, w=1.6, size=24).move_to([LX + 2.0, 0.6, 0])
        c1 = CurvedArrow(ca.get_top(), tl.get_top(), angle=-PI / 3, color=DIM)
        c2 = CurvedArrow(tl.get_bottom(), ca.get_bottom(), angle=-PI / 3, color=DIM)
        lp = T("in a loop until the task is done", 22, DIM).move_to([LX + 0.3, -0.7, 0])
        mw = VGroup(T("middleware", 24, VIOLET), T("hooks around each model or tool call", 22)).arrange(DOWN, buff=0.1).move_to([LX, -2.0, 0])
        cues = [(0, .1, [FadeIn(vv[0])]), (0, .3, [GrowArrow(a0), FadeIn(vv[1])]), (0, .75, [FadeIn(ca)]), (1, .2, [FadeIn(tl), Create(c1), Create(c2), FadeIn(lp)]), (1, .75, [FadeIn(mw)])]
        self.run(s, cues, col=[
            (0, "langchain 1.4.7", "plain", 0, .3),
            (1, "rewrite for version 1.0", "plain", 0, .1),
            (2, "create_agent: the standard", "violet", 0, .75),
            (4, "agent: tools in a loop", "plain", 1, .2),
            (5, "a later lesson builds one", "plain", 1, .4),
            (6, "middleware: hooks per call", "violet", 1, .75),
        ])
        self.close(s)

        # 3 · Several packages
        s = "packages"; self.title(3, "Several packages")
        pk = VGroup(node("langchain: agents, models", INK, w=5.0, h=0.7, size=22), node("langchain-core: base types", INK, w=5.0, h=0.7, size=22),
                    node("text splitters", INK, w=5.0, h=0.7, size=22), node("langchain-anthropic, ...: one per provider", INK, w=5.0, h=0.7, size=22),
                    node("langchain-classic: old chains", GOLD, w=5.0, h=0.7, size=22)).arrange(DOWN, buff=0.18).move_to([LX, 0.3, 0])
        cues = [(0, .3, [FadeIn(pk[0])]), (0, .7, [FadeIn(pk[1])]), (1, .2, [FadeIn(pk[2])]), (1, .45, [FadeIn(pk[3])]), (1, .8, [FadeIn(pk[4])])]
        self.run(s, cues, col=[
            (0, "langchain: agents, models", "plain", 0, .3),
            (1, "langchain-core: base types", "plain", 0, .7),
            (3, "text splitters: own package", "plain", 1, .2),
            (4, "one package per provider", "plain", 1, .45),
            (5, "old chains: langchain-classic", "sand", 1, .8),
        ])
        self.close(s)

        # 4 · The pipe style
        s = "lcel"; self.title(4, "The pipe style")
        pp = VGroup(node("prompt", VIOLET, w=1.6, size=24), T("|", 44, GOLD), node("model", BLUE, w=1.6, size=24), T("|", 44, GOLD), node("output", GREEN, w=1.6, size=24)).arrange(RIGHT, buff=0.2).move_to([LX, 1.8, 0])
        fit(pp, 6.6)
        nm = T("LCEL: still in langchain-core", 26).move_to([LX, 0.4, 0])
        v1 = node("v1 docs: create_agent", VIOLET, w=4.0, size=24).move_to([LX, -1.0, 0])
        ol = T("many pipes: an older post", 24, GOLD).move_to([LX, -2.3, 0])
        cues = [(0, .3, [FadeIn(pp[:3])]), (0, .45, [FadeIn(pp[3:])]), (0, .6, [FadeIn(nm)]), (1, .3, [FadeIn(v1)]), (1, .75, [FadeIn(ol)])]
        self.run(s, cues, col=[
            (0, "prompt | model", "violet", 0, .3),
            (1, "that style: LCEL", "plain", 0, .6),
            (2, "still in langchain-core", "plain", 0, .9),
            (4, "v1 docs: create_agent", "violet", 1, .3),
            (5, "many pipes: an older post", "sand", 1, .75),
        ])
        self.close(s)

        # 5 · Two siblings, two-step RAG
        s = "siblings"; self.title(5, "Two siblings, two-step RAG")
        lg = node("LangGraph: orchestration", VIOLET, w=3.4, size=22).move_to([LX - 1.4, 2.5, 0])
        ca = node("create_agent", INK, w=2.2, size=22).move_to([LX - 1.4, 0.9, 0])
        ls = node("LangSmith: traces, evals", VIOLET, w=2.8, size=20).move_to([LX + 1.9, 0.9, 0])
        ab = arr(ca, lg)
        lb = T("runs on", 20, DIM).next_to(ab, RIGHT, buff=0.1)
        ts = VGroup(node("1. retrieve", BLUE, w=2.2, size=22), node("2. generate", GREEN, w=2.2, size=22)).arrange(RIGHT, buff=0.6).move_to([LX, -0.6, 0])
        ta = arr(ts[0], ts[1])
        tl = T("two-step RAG: your design", 24, VIOLET).next_to(ts, DOWN, buff=0.2)
        ag = T("agentic RAG: the agent decides when", 22).move_to([LX, -2.4, 0])
        fit(ag, 6.6)
        cues = [(0, .3, [FadeIn(lg)]), (0, .5, [FadeIn(ca), GrowArrow(ab), FadeIn(lb)]), (0, .85, [FadeIn(ls)]), (1, .2, [FadeIn(ts), GrowArrow(ta), FadeIn(tl)]), (1, .7, [FadeIn(ag)])]
        self.run(s, cues, col=[
            (3, "two-step RAG: your design", "violet", 1, .2),
            (4, "retrieval always comes first", "mint", 1, .4),
            (5, "agentic RAG: agent decides", "plain", 1, .7),
            (6, "agents: a later lesson", "plain", 1, .9),
            (0, "LangGraph: orchestration", "violet", 0, .3),
            (1, "create_agent runs on it", "plain", 0, .5),
            (2, "LangSmith: traces and evals", "violet", 0, .85),
        ])
        self.close(s)

        # 6 · Documents and Nodes
        s = "li"; self.title(6, "Documents and Nodes")
        ve = node("llama-index-core 0.14.25", INK, w=4.2, size=22).move_to([LX, 2.4, 0])
        pb = T("before 1.0", 22, GOLD).next_to(ve, DOWN, buff=0.1)
        dc = page("Document: autopay.md", VIOLET, w=1.6, h=2.0, lines=5).move_to([LX - 1.8, -0.4, 0])
        nd = VGroup(*[page(None, BLUE, w=0.9, h=0.6, lines=2) for _ in range(3)]).arrange(DOWN, buff=0.15).move_to([LX + 1.8, -0.3, 0])
        nl = T("Nodes", 22, BLUE).next_to(nd, DOWN, buff=0.15)
        a1 = arr(dc[:2], nd)
        au = T("the atomic unit of data", 22, GREEN).move_to([LX, -2.6, 0])
        cues = [(0, .4, [FadeIn(ve)]), (0, .85, [FadeIn(pb)]), (1, .2, [FadeIn(dc)]), (1, .6, [GrowArrow(a1), FadeIn(nd), FadeIn(nl)]), (1, .9, [FadeIn(au)])]
        self.run(s, cues, col=[
            (0, "focus: your data, in an LLM", "plain", 0, .2),
            (1, "llama-index-core 0.14.25", "plain", 0, .55),
            (2, "still before 1.0", "sand", 0, .85),
            (4, "Document: any data source", "violet", 1, .2),
            (5, "here: one markdown file", "plain", 1, .35),
            (6, "Node: a chunk of a Document", "violet", 1, .6),
            (7, "the atomic unit of data", "mint", 1, .9),
        ])
        self.close(s)

        # 7 · Index, retriever, synthesizer
        s = "index"; self.title(7, "Index, retriever, synthesizer")
        vi = node("VectorStoreIndex", VIOLET, w=3.0, size=22).move_to([LX - 1.6, 1.8, 0])
        rt = node("retriever", BLUE, w=2.2, size=22).move_to([LX - 1.6, 0.2, 0])
        sy = node("response synthesizer", BLUE, w=3.0, size=22).move_to([LX + 1.6, 0.2, 0])
        md = node("the LLM", GREEN, w=1.8, size=22).move_to([LX + 1.6, 1.8, 0])
        aa = VGroup(arr(vi, rt), arr(rt, sy), arr(sy, md))
        qe = DashedVMobject(SurroundingRectangle(VGroup(rt, sy), color=GOLD, buff=0.2, corner_radius=0.1))
        ql = T("query engine: question in, answer out", 22, GOLD).next_to(qe, DOWN, buff=0.15)
        cues = [(0, .2, [FadeIn(vi)]), (0, .5, [GrowArrow(aa[0]), FadeIn(rt)]), (0, .85, [GrowArrow(aa[1]), FadeIn(sy), GrowArrow(aa[2]), FadeIn(md)]), (1, .3, [Create(qe)]), (1, .7, [FadeIn(ql)])]
        self.run(s, cues, col=[
            (0, "embeds nodes, stores vectors", "plain", 0, .2),
            (1, "retriever: closest nodes", "plain", 0, .5),
            (2, "synthesizer: prompt, model", "plain", 0, .85),
            (4, "query engine: two parts", "violet", 1, .2),
            (5, "retriever + synthesizer", "violet", 1, .45),
            (6, "question in, answer out", "mint", 1, .8),
        ])
        self.close(s)

        # 8 · In meal kit words
        s = "kit"; self.title(8, "In meal kit words")
        tb = table([["meal kit", "LlamaIndex"], ["grocery bag", "a Document"], ["one chopped item", "a Node"], ["the fridge", "the index"], ["the recipe card", "the query engine"]], size=26).move_to([LX, 0.6, 0])
        fit(tb, 6.6)
        cues = [(0, .05, [FadeIn(tb[0][0]), Create(tb[1])]), (0, .15, [FadeIn(tb[0][1])]), (0, .35, [FadeIn(tb[0][2])]), (0, .6, [FadeIn(tb[0][3])]), (0, .85, [FadeIn(tb[0][4])])]
        self.run(s, cues, col=[
            (0, "grocery bag: a Document", "violet", 0, .15),
            (1, "one chopped item: a Node", "violet", 0, .35),
            (2, "fridge: the index", "violet", 0, .6),
            (3, "recipe card: query engine", "violet", 0, .85),
        ])
        self.close(s)

        # 9 · Settings and LlamaParse
        s = "settings"; self.title(9, "Settings and LlamaParse")
        sg = node("Settings: llm, embed_model", VIOLET, w=4.4, size=22).move_to([LX, 2.4, 0])
        pt = VGroup(node("index", INK, w=1.7, h=0.6, size=20), node("retriever", INK, w=1.7, h=0.6, size=20), node("synthesizer", INK, w=1.9, h=0.6, size=20)).arrange(RIGHT, buff=0.2).move_to([LX, 0.9, 0])
        aa = VGroup(*[Arrow([p.get_center()[0], sg.get_bottom()[1], 0], p.get_top(), buff=0.06, stroke_width=3, color=DIM, max_tip_length_to_length_ratio=0.3) for p in pt])
        wf = T("Workflows: steps on events, @step", 24).move_to([LX, -0.3, 0])
        lp = VGroup(page("PDFs", RED, w=1.0, h=1.2, lines=3), node("LlamaParse, hosted", VIOLET, w=3.0, size=22), page("text", GREEN, w=1.0, h=1.2, lines=3)).arrange(RIGHT, buff=0.45).move_to([LX, -1.7, 0])
        la = VGroup(arr(lp[0][:2], lp[1]), arr(lp[1], lp[2][:2]))
        cues = [(0, .25, [FadeIn(sg)]), (0, .5, [FadeIn(pt), Create(aa)]), (0, .75, [FadeIn(wf)]), (1, .3, [FadeIn(lp), Create(la)])]
        self.run(s, cues, col=[
            (3, "LlamaParse: parses PDFs", "violet", 1, .3),
            (4, "a hosted service", "plain", 1, .5),
            (5, "markdown files: not needed", "mint", 1, .85),
            (0, "Settings: shared defaults", "violet", 0, .25),
            (1, "every part reads them", "plain", 0, .5),
            (2, "Workflows: steps on events", "plain", 0, .75),
            (3, "marked with @step", "plain", 0, .92),
        ])
        self.close(s)

        # 10 · The moral
        s = "moral"; self.title(10, "The moral")
        lh = VGroup(T("LangChain 1", 28, VIOLET), T("create_agent + middleware", 22), T("old chains: langchain-classic", 22)).arrange(DOWN, buff=0.15)
        rh = VGroup(T("LlamaIndex", 28, VIOLET), T("Documents → Nodes", 22), T("index → query engine", 22)).arrange(DOWN, buff=0.15)
        VGroup(lh, rh).arrange(DOWN, buff=0.6).move_to([LX, 0.6, 0])
        nx = T("next: what the defaults hide", 26).move_to([LX, -2.3, 0])
        cues = [(0, .3, [FadeIn(lh[:2])]), (0, .6, [FadeIn(lh[2])]), (0, .75, [FadeIn(rh[:2])]), (0, .9, [FadeIn(rh[2])]), (1, .3, [FadeIn(nx)])]
        self.run(s, cues, col=[
            (0, "create_agent + middleware", "violet", 0, .3),
            (1, "old chains: langchain-classic", "plain", 0, .6),
            (2, "Documents to Nodes", "violet", 0, .75),
            (3, "index, then a query engine", "violet", 0, .9),
            (5, "next: what defaults hide", "plain", 1, .3),
        ])
        self.close(s)
