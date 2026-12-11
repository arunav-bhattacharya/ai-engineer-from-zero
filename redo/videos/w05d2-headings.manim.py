"""3Blue1Brown-style twin of "Cut by headings, then add a header" (w05d2-headings), Manim CE with LaTeX.
Each scene waits for its narration lines by their start times in the timeline, and is padded to its exact length.
render: TIMELINE=.../w05d2-headings.timeline.json manim -r 2560,1440 --fps 30 w05d2-headings.manim.py HeadingChunks"""
import json, os
from manim import *

TL = json.load(open(os.environ["TIMELINE"]))
SC = {s["id"]: s for s in TL["scenes"]}
BG, INK, DIM = "#0f1013", "#ece6da", "#6b6f7a"
BLUE, GREEN, RED, GOLD, VIOLET = "#58c4dd", "#83c167", "#fc6255", "#f0c674", "#b294f0"
config.background_color = BG

# Scripts write plain text with a little markup; tex() turns it into LaTeX, so "$142.50" stays a price, not math.
TEX_ESC = {"\\": r"\textbackslash{}", "&": r"\&", "%": r"\%", "$": r"\$", "#": r"\#", "_": r"\_",
           "{": r"\{", "}": r"\}", "~": r"\textasciitilde{}", "^": r"\textasciicircum{}"}
TEX_SUB = [("<b>", r"\textbf{"), ("</b>", "}"), ("<i>", r"\emph{"), ("</i>", "}"), ("<tt>", r"\texttt{"), ("</tt>", "}"),
           ("“", "``"), ("”", "''"), ("’", "'"), ("→", r"$\rightarrow$"), ("←", r"$\leftarrow$"), ("⇒", r"$\Rightarrow$"),
           ("×", r"$\times$"), ("·", r"$\cdot$"), ("≈", r"$\approx$"), ("≠", r"$\neq$"), ("≤", r"$\leq$"), ("≥", r"$\geq$"), ("…", r"\dots{}"),
           ("✓", r"$\checkmark$"), ("✗", r"$\times$"), ("    ", r"\quad "), ("\x01", r"\textless{}"), ("\x02", r"\textgreater{}")]
MAXW = 13.0  # the frame is 14.2 wide: a long line shrinks to fit


def tex(s):
    s = s.replace("&lt;", "\x01").replace("&gt;", "\x02")  # angle brackets as text, after the escapes
    s = "".join(TEX_ESC.get(c, c) for c in s)
    for a, b in TEX_SUB:
        s = s.replace(a, b)
    return s


def T(s, size=36, color=INK):
    m = Tex(r"\mbox{" + tex(s) + "}", font_size=size, color=color)  # one line: LaTeX never wraps it
    if m.width > MAXW:
        m.scale_to_fit_width(MAXW)
    return m


def node(label, color, w=2.3, h=0.9, size=28):
    t = T(label, size)
    w = max(w, t.width + 0.4)
    box = RoundedRectangle(corner_radius=0.18, width=w, height=h, stroke_color=color, stroke_width=3, fill_color=color, fill_opacity=0.12)
    return VGroup(box, t).arrange(ORIGIN)


def arrow(a, b, color=DIM, buff=0.12, sw=3):
    if abs(a.get_x() - b.get_x()) >= abs(a.get_y() - b.get_y()):
        p, q = (a.get_right(), b.get_left()) if a.get_x() < b.get_x() else (a.get_left(), b.get_right())
    else:
        p, q = (a.get_bottom(), b.get_top()) if a.get_y() > b.get_y() else (a.get_top(), b.get_bottom())
    return Arrow(p, q, buff=buff, stroke_width=sw, color=color, max_tip_length_to_length_ratio=0.15)


def chain(labels, colors, w=2.4, buff=0.9, size=28):
    boxes = VGroup(*[node(t, c, w=w, size=size) for t, c in zip(labels, colors)]).arrange(RIGHT, buff=buff)
    arrows = VGroup(*[arrow(boxes[i], boxes[i + 1]) for i in range(len(boxes) - 1)])
    return boxes, arrows


def person(color, r=0.3):
    return VGroup(Circle(r, color=color, fill_opacity=0.3), RoundedRectangle(corner_radius=0.2, width=r * 2.8, height=r * 2.6, color=color, fill_opacity=0.15)).arrange(DOWN, buff=0.08)


def card(lines, color=DIM, size=26, buff=0.25, tcolor=INK):  # a framed block of text lines
    body = VGroup(*[T(l, size, tcolor) if isinstance(l, str) else l for l in lines]).arrange(DOWN, aligned_edge=LEFT, buff=0.16)
    return VGroup(SurroundingRectangle(body, color=color, buff=buff, corner_radius=0.12, stroke_width=2.5), body)


def rows(items, size=30, buff=0.4):  # [(text, color)] as a left-aligned list
    return VGroup(*[T(t, size, c) for t, c in items]).arrange(DOWN, aligned_edge=LEFT, buff=buff)


def bars(vals, colors, labels, maxh=3.0, w=1.0, buff=0.8, size=26):  # a bar chart on a base line, labels below
    top = max(vals)
    bs = VGroup(*[Rectangle(width=w, height=max(0.04, maxh * v / top), stroke_width=0, fill_color=c, fill_opacity=0.85) for v, c in zip(vals, colors)])
    bs.arrange(RIGHT, buff=buff, aligned_edge=DOWN)
    ls = VGroup(*[T(l, size).next_to(b, DOWN, buff=0.2) for l, b in zip(labels, bs)])
    return bs, ls


class HeadingChunks(Scene):
    def until(self, t):
        dt = t - self.renderer.time
        if dt > 1e-3:
            self.wait(dt)

    def line(self, sid, k):
        return SC[sid]["lines"][k]["start"]

    def go(self, sid, k, *anims, rt=0.8, tail=0.0):  # at the start of line k; this play and `tail` seconds of plays after it end by the scene end minus 2 s
        self.until(min(self.line(sid, k), SC[sid]["end"] - 2.0 - (rt if anims else 0) - tail))
        if anims:
            self.play(*anims, run_time=rt)

    def mid(self, sid, k, frac, *anims, rt=0.5):  # an animation part way through line k
        ln = SC[sid]["lines"][k]
        self.until(min(ln["start"] + frac * (ln["end"] - ln["start"]), SC[sid]["end"] - 2.0 - rt))
        self.play(*anims, run_time=rt)

    def close(self, sid):
        # Split the last wait at end - 2 s: x264 puts a keyframe every 250 frames inside one long still wait,
        # and a keyframe inside the last 1.6 s reads as a late change to latelines.py. The split moves it earlier.
        self.until(SC[sid]["end"] - 2.0)
        self.until(SC[sid]["end"] - 0.55)
        if self.mobjects:
            self.play(*[FadeOut(m) for m in self.mobjects], run_time=0.45)
        self.until(SC[sid]["end"])

    def title(self, n, text):
        self.add(T(f"<b>{n}</b>    {text}", 28, DIM).to_corner(UL, buff=0.45))

    def travel(self, a, color=GOLD, rt=0.9):  # a dot along an arrow
        d = Dot(color=color, radius=0.1).move_to(a.get_start())
        self.add(d)
        self.play(MoveAlongPath(d, Line(a.get_start(), a.get_end())), run_time=rt)
        self.remove(d)

    def construct(self):
        # 1 · A chunk with no subject
        s = "ask"; self.title(1, "A chunk with no subject")
        ck = card(["“...review it. Interest on that amount is paused.”"], GOLD, 30).shift(UP * 1.4)
        cl = T("the last fixed-size chunk of the disputes page", 24, DIM).next_to(ck, UP, buff=0.2)
        self.go(s, 0, FadeIn(cl), FadeIn(ck))
        q = T("Which amount?", 40, RED).shift(DOWN * 0.2)
        al = T("the retriever reads each chunk alone, and so does the model", 26, DIM).next_to(q, DOWN, buff=0.25)
        self.go(s, 1, Write(q), FadeIn(al))
        p = T("Cut at the headings. Give the chunk back its subject.", 30, GREEN).to_edge(DOWN, buff=0.7)
        self.go(s, 2, FadeIn(p))
        self.close(s)

        # 2 · Heading chunks
        s = "headings"; self.title(2, "Heading chunks")
        md = VGroup(*[VGroup(T(f"<tt>\\#\\# {h}</tt>".replace("\\#", "#"), 26, GOLD), Rectangle(width=4.0, height=0.08 * n, stroke_width=0, fill_color=DIM, fill_opacity=0.5)).arrange(DOWN, aligned_edge=LEFT, buff=0.1)
                      for h, n in [("Late fee", 5), ("Disputes", 7), ("Refunds", 3)]]).arrange(DOWN, aligned_edge=LEFT, buff=0.25).shift(LEFT * 3.6 + DOWN * 0.1)
        self.go(s, 0, FadeIn(md))
        boxes = VGroup(*[SurroundingRectangle(m, color=GREEN, buff=0.1) for m in md])
        hc = T("heading-based chunking: one idea, a sharp vector", 26, GREEN).shift(RIGHT * 2.8 + UP * 1.6)
        self.go(s, 1, Create(boxes), FadeIn(hc))
        w = T("headings hold the user's words, such as “late fee”", 26, GOLD).next_to(hc, DOWN, buff=0.4)
        self.go(s, 2, FadeIn(w))
        v = VGroup(T("long section (a fee table): split inside it", 24, INK), T("tiny section: merge with a neighbor", 24, INK)).arrange(DOWN, aligned_edge=LEFT, buff=0.15).next_to(w, DOWN, buff=0.5)
        self.go(s, 3, FadeIn(v))
        self.close(s)

        # 3 · A recursive splitter
        s = "recursive"; self.title(3, "A recursive splitter")
        h = T("for any text: keep whole paragraphs where it can", 30).shift(UP * 2.3)
        self.go(s, 0, FadeIn(h))
        st, ar = chain(["paragraphs", "sentences", "words"], [GREEN, GOLD, RED], w=2.8, buff=1.0)
        VGroup(st, ar).shift(UP * 0.4)
        tl = T("too big? fall back, until each piece fits", 26, DIM).next_to(st, DOWN, buff=0.35)
        self.go(s, 1, LaggedStart(*[FadeIn(x) for x in st], lag_ratio=0.4), Create(ar), FadeIn(tl), rt=1.4)
        lc = T("LangChain4j's recursive splitter works this way", 28, BLUE).shift(DOWN * 1.6)
        self.go(s, 2, FadeIn(lc))
        self.close(s)

        # 4 · A smarter cutter?
        s = "clever"; self.title(4, "A smarter cutter?")
        q = T("A smarter cutter must do better?", 34, VIOLET).shift(UP * 2.3)
        self.go(s, 0, Write(q))
        sm = T("semantic chunker: cuts where sentence embeddings change", 26, DIM).shift(UP * 1.5)
        self.go(s, 1, FadeIn(sm))
        bs, ls = bars([83.6, 88.1], [RED, GREEN], ["semantic, default: 83.6\\%".replace("\\", ""), "recursive, 200 tokens: high".replace("\\", "")], maxh=2.2, w=1.4, buff=2.4)
        VGroup(bs, ls).shift(DOWN * 0.7)
        src = T("Chroma study, recall", 22, DIM).next_to(VGroup(bs, ls), RIGHT, buff=0.6)
        self.go(s, 2, GrowFromEdge(bs[0], DOWN), FadeIn(ls[0]), FadeIn(src))
        self.go(s, 3, GrowFromEdge(bs[1], DOWN), FadeIn(ls[1]))
        g = T("Gap: no recent study compares heading chunks with fixed-size chunks.", 26, GOLD).to_edge(DOWN, buff=0.4)
        self.go(s, 4, FadeIn(g))
        self.close(s)

        # 5 · Cards with names
        s = "cards"; self.title(5, "Cards with names")
        cs = VGroup(*[card([f"<b>{t}</b>", d], GOLD, 24) for t, d in [("Apple pie", "flour, butter, ..."), ("Banana bread", "mash, mix, ..."), ("Corn muffins", "bake for 20 minutes.")]]).arrange(RIGHT, buff=0.4).shift(UP * 0.8)
        for c in cs:
            c[1][0].set_opacity(0)
        self.go(s, 0, LaggedStart(*[FadeIn(c) for c in cs], lag_ratio=0.3), rt=1.0)
        self.go(s, 1, *[c[1][0].animate.set_opacity(1) for c in cs], rt=0.7)
        mp = T("a cut at each title = a heading chunk    the name on top = a header", 28, VIOLET).shift(DOWN * 1.4)
        self.go(s, 2, FadeIn(mp))
        self.close(s)

        # 6 · Add a header
        s = "header"; self.title(6, "Add a header")
        c1 = card(["<b>Late fee</b>", "A late fee of $25 ..."], BLUE, 26); c2 = card(["<b>Disputes</b>", "... review it. Interest on", "that amount is paused."], VIOLET, 26)
        VGroup(c1, c2).arrange(RIGHT, buff=1.0, aligned_edge=UP).shift(UP * 0.6)
        self.go(s, 0, FadeIn(c1), FadeIn(c2))
        hd1 = T("Billing help › Late fee".replace("›", "&gt;"), 24, GOLD).next_to(c1, UP, buff=0.15)
        hd2 = T("Billing help › Disputes".replace("›", "&gt;"), 24, GOLD).next_to(c2, UP, buff=0.15)
        self.go(s, 1, FadeIn(hd1, shift=DOWN * 0.1), FadeIn(hd2, shift=DOWN * 0.1))
        n = T("“that amount” now has a clear meaning: a disputed amount", 26, GREEN).shift(DOWN * 1.4)
        self.go(s, 2, FadeIn(n), Indicate(hd2, color=GOLD))
        c = T("a cheap header, at no cost, and your bot uses it", 26, DIM).to_edge(DOWN, buff=0.5)
        self.go(s, 3, FadeIn(c))
        self.close(s)

        # 7 · A rich header
        s = "rich"; self.title(7, "A rich header")
        h = T("an LLM writes 50 to 100 tokens: where the chunk sits", 28, GOLD).shift(UP * 2.3)
        cr = T("Anthropic: contextual retrieval", 24, DIM).next_to(h, DOWN, buff=0.15)
        self.go(s, 0, FadeIn(h), FadeIn(cr))
        bs, ls = bars([5.7, 3.7], [RED, GREEN], ["before: 5.7\\%".replace("\\", ""), "rich header: 3.7\\%".replace("\\", "")], maxh=2.0, w=1.3, buff=1.4)
        VGroup(bs, ls).shift(LEFT * 3.6 + DOWN * 0.8)
        dl = T("failed retrievals: 35\\% fewer".replace("\\", ""), 26, GREEN).next_to(VGroup(bs, ls), UP, buff=0.2)
        self.go(s, 1, GrowFromEdge(bs[0], DOWN), GrowFromEdge(bs[1], DOWN), FadeIn(ls), FadeIn(dl))
        ing = VGroup(T("cost: once, at ingest", 26, GOLD), T("whole doc + one chunk per call;", 24), T("prompt caching keeps it down", 24)).arrange(DOWN, aligned_edge=LEFT, buff=0.12).shift(RIGHT * 3.0 + UP * 0.2)
        self.go(s, 2, FadeIn(ing))
        em = VGroup(T("embed it with the chunk,", 24, GREEN), T("and show it to the model too", 24, GREEN)).arrange(DOWN, aligned_edge=LEFT, buff=0.12).next_to(ing, DOWN, buff=0.4).align_to(ing, LEFT)
        self.go(s, 3, FadeIn(em))
        self.close(s)

        # 8 · How to pick
        s = "pick"; self.title(8, "How to pick")
        r = rows([("help centers, runbooks: heading chunks, long sections split", GREEN), ("chat logs, no structure: fixed size, a little overlap", BLUE),
                  ("every chunk: source file, heading, and an id", GOLD), ("a new chunking: embed everything again (keep ingest a script)", VIOLET)], 28, 0.42).shift(UP * 0.5)
        for k in range(4):
            self.go(s, k, FadeIn(r[k], shift=RIGHT * 0.2), rt=0.6)
        rd = T("Read your chunks: print 20. Does each make sense alone?", 30, GOLD).to_edge(DOWN, buff=0.6)
        self.go(s, 4, Write(rd))
        self.close(s)

        # 9 · The moral
        s = "moral"; self.title(9, "The moral")
        m = T("A heading cut gives one topic; a header gives back the subject.", 32, GREEN).shift(UP * 1.8)
        self.go(s, 0, Write(m))
        st, ar = chain(["split by heading", "split long sections", "a header on every chunk"], [GOLD, BLUE, GREEN], w=3.4, buff=0.7)
        VGroup(st, ar).shift(UP * 0.1)
        self.go(s, 1, LaggedStart(*[FadeIn(x) for x in st], lag_ratio=0.3), Create(ar), rt=1.2)
        nx = T("Next: Embedding models, a vector for each chunk", 28, DIM).to_edge(DOWN, buff=0.5)
        self.go(s, 2, FadeIn(nx))
        self.close(s)
        self.until(TL["duration"])
