"""3Blue1Brown-style twin of "What an embedding model does" (w05d3-contract), Manim CE with LaTeX.
Each scene waits for its narration lines by their start times in the timeline, and is padded to its exact length.
render: TIMELINE=.../w05d3-contract.timeline.json manim -r 2560,1440 --fps 30 w05d3-contract.manim.py Contract"""
import json, os
from manim import *

TL = json.load(open(os.environ["TIMELINE"]))
SC = {s["id"]: s for s in TL["scenes"]}
BG, INK, DIM = "#0f1013", "#ece6da", "#6b6f7a"
BLUE, GREEN, RED, GOLD, VIOLET = "#58c4dd", "#83c167", "#fc6255", "#f0c674", "#b294f0"
config.background_color = BG

# Scripts write plain text with a little markup; tex() turns it into LaTeX, so "$3" stays a price, not math.
TEX_ESC = {"\\": r"\textbackslash{}", "&": r"\&", "%": r"\%", "$": r"\$", "#": r"\#", "_": r"\_",
           "{": r"\{", "}": r"\}", "~": r"\textasciitilde{}", "^": r"\textasciicircum{}"}
TEX_SUB = [("<b>", r"\textbf{"), ("</b>", "}"), ("<i>", r"\emph{"), ("</i>", "}"), ("<tt>", r"\texttt{"), ("</tt>", "}"),
           ("“", "``"), ("”", "''"), ("’", "'"), ("→", r"$\rightarrow$"), ("⇒", r"$\Rightarrow$"), ("≈", r"$\approx$"), ("×", r"$\times$"), ("    ", r"\quad ")]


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


def arrow(a, b, color=INK, buff=0.12):
    return Arrow(a.get_right() if a.get_x() < b.get_x() else a.get_left(), b.get_left() if a.get_x() < b.get_x() else b.get_right(),
                 buff=buff, stroke_width=4, color=color, max_tip_length_to_length_ratio=0.12)


def page(color, label, w=1.5, h=1.9, size=24):
    """A document as a page with a few text lines in its section colour."""
    sheet = RoundedRectangle(corner_radius=0.08, width=w, height=h, stroke_color=color, stroke_width=3, fill_color=color, fill_opacity=0.08)
    lines = VGroup(*[Line(LEFT * (w / 2 - 0.22), RIGHT * (w / 2 - 0.22 - (0.35 if i % 2 else 0)), stroke_width=4, color=color, stroke_opacity=0.6) for i in range(4)]).arrange(DOWN, buff=0.22)
    lines.move_to(sheet).shift(UP * 0.1)
    return VGroup(sheet, lines, T(label, size).next_to(sheet, DOWN, buff=0.18))


def plane(w=5.2, h=3.4):
    """A small 2D meaning map: vectors are arrows from its origin."""
    return NumberPlane(x_range=[-3, 3, 1], y_range=[-2, 2, 1], x_length=w, y_length=h,
                       background_line_style={"stroke_color": DIM, "stroke_opacity": 0.35, "stroke_width": 1},
                       axis_config={"stroke_color": DIM, "stroke_opacity": 0.7})


def vec(p, x, y, color, label=None, size=24, d=UP):
    a = Arrow(p.c2p(0, 0), p.c2p(x, y), buff=0, stroke_width=5, color=color, max_tip_length_to_length_ratio=0.15)
    if label is None:
        return a
    return VGroup(a, T(label, size, color).next_to(a.get_end(), d, buff=0.12))


class Contract(Scene):
    def until(self, t):
        dt = t - self.renderer.time
        if dt > 1e-3:
            self.wait(dt)

    def line(self, sid, k):
        return SC[sid]["lines"][k]["start"]

    def go(self, sid, k, *anims, rt=0.8):
        # Late-lines rule: everything is drawn by the scene end minus 1.6 s. A draw due later starts early enough,
        # and runs no longer than the room left (at least 0.3 s).
        last = SC[sid]["end"] - 1.65
        self.until(min(self.line(sid, k), last - rt))
        if anims:
            self.play(*anims, run_time=max(0.3, min(rt, last - self.renderer.time)))

    def close(self, sid):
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
        # 1 · The question
        s = "ask"; self.title(1, "The question")
        docs, model, db, bot = node("Help docs", VIOLET), node("Embedding model", GREEN, w=3.2), node("Vector DB", BLUE), node("The bot", GOLD)
        VGroup(docs, model, db, bot).arrange(RIGHT, buff=0.8).shift(DOWN * 0.2 + LEFT * 0.3)
        q = node("Question", INK).next_to(model, DOWN, buff=1.3)
        a1, a2, a3, a4 = arrow(docs, model), arrow(model, db), arrow(db, bot), Arrow(q.get_top(), model.get_bottom(), buff=0.1, stroke_width=4, color=INK)
        fri = T("Friday: a newer embedding model, for better search", 32, GOLD).to_edge(UP, buff=1.1)
        self.go(s, 0, FadeIn(VGroup(docs, model, db, bot, q)), GrowArrow(a1), GrowArrow(a2), GrowArrow(a3), GrowArrow(a4), Write(fri))
        new = node("Newer model", GOLD, w=3.2).move_to(model)
        one = T("one line changed, on the query side", 28, GOLD).next_to(model, UP, buff=0.35)
        ok = T("all tests pass", 28, GREEN).next_to(bot, UP, buff=0.35)
        self.go(s, 1, Transform(model, new), a1.animate.set_opacity(0.25), FadeIn(one), FadeIn(ok))
        mon = T("Monday: the wrong pages, more often", 32, RED).to_edge(UP, buff=1.1)
        said = T("“AutoPay runs on the due date.”", 28, RED).next_to(bot, DOWN, buff=0.4).align_to(bot, RIGHT)
        self.go(s, 2, ReplacementTransform(fri, mon), FadeOut(ok), FadeIn(said))
        self.go(s, 3, FadeIn(T("no error anywhere", 30).next_to(said, DOWN, buff=0.3).align_to(bot, RIGHT)))
        self.go(s, 4, Write(T("So what broke?", 44).to_edge(DOWN, buff=0.35)), FadeOut(one))
        self.close(s)

        # 2 · Text in, one vector out
        s = "what"; self.title(2, "Text in, one vector out")
        txt = node("A string", VIOLET).shift(LEFT * 5.4 + UP * 0.6)
        emb = node("nomic-embed-text", GREEN, w=3.4).shift(LEFT * 1.7 + UP * 0.6)
        p = plane(4.6, 3.0).shift(RIGHT * 3.4 + UP * 0.4)
        a = arrow(txt, emb)
        self.go(s, 0, FadeIn(txt), FadeIn(emb), GrowArrow(a))
        v1 = vec(p, 1.2, 1.3, GOLD, "skip the late fee?")
        self.go(s, 1, FadeIn(p), GrowArrow(v1[0]), FadeIn(v1[1]))
        nums = T("[0.12, -0.40, 0.33, ...]: 768 numbers", 30, GOLD).next_to(emb, DOWN, buff=0.5)
        self.go(s, 2, Write(nums))
        v2 = vec(p, 1.8, 0.6, GOLD, "waive the late fee?", size=22, d=RIGHT)   # right of the tip: below it, the label crossed its own arrow
        v3 = vec(p, -1.5, -1.2, BLUE, "AutoPay?", d=DOWN)
        close = T("close meaning, close direction", 30, GREEN).next_to(p, DOWN, buff=0.35)
        self.go(s, 3, GrowArrow(v2[0]), FadeIn(v2[1]), GrowArrow(v3[0]), FadeIn(v3[1]), FadeIn(close))
        self.go(s, 4, FadeIn(T("it never writes text: one job", 30).next_to(nums, DOWN, buff=0.35)))
        same = T("same text → same vector", 30, VIOLET).to_edge(DOWN, buff=1.0)
        self.go(s, 5, FadeIn(same))
        self.go(s, 6, FadeIn(T("so: embed each chunk once, and store it", 30, GREEN).next_to(same, DOWN, buff=0.25)))
        self.close(s)

        # 3 · Make a guess
        s = "guess"; self.title(3, "Make a guess")
        ch, ma = node("Chunks", VIOLET), node("Model A", GREEN)
        qq, mb = node("Question", INK), node("Model B", GOLD)
        db = node("Vector DB", BLUE).shift(RIGHT * 3.6)
        VGroup(ch, ma).arrange(RIGHT, buff=1.0).shift(LEFT * 2.6 + UP * 1.3)
        VGroup(qq, mb).arrange(RIGHT, buff=1.0).shift(LEFT * 2.6 + DOWN * 1.3)
        self.go(s, 0, FadeIn(T("replay the Friday swap", 32, GOLD).to_edge(UP, buff=1.1)), FadeIn(db))
        aa, ab = arrow(ch, ma), Arrow(ma.get_right(), db.get_left() + UP * 0.2, buff=0.12, stroke_width=4, color=GREEN)
        self.go(s, 1, FadeIn(ch), FadeIn(ma), GrowArrow(aa), GrowArrow(ab))
        ba, bb = arrow(qq, mb), Arrow(mb.get_right(), db.get_left() + DOWN * 0.2, buff=0.12, stroke_width=4, color=GOLD)
        self.go(s, 2, FadeIn(qq), FadeIn(mb), GrowArrow(ba), GrowArrow(bb))
        self.go(s, 3, FadeIn(T("768 numbers", 26, VIOLET).next_to(ma, UP, buff=0.25)), FadeIn(T("768 numbers", 26, VIOLET).next_to(mb, DOWN, buff=0.25)))
        self.go(s, 4, Write(T("Does the search fail, or does it run?", 40).to_edge(DOWN, buff=0.6)),
                FadeIn(T("pause and guess", 28, GOLD).to_corner(UR, buff=0.5)))
        self.close(s)

        # 4 · It runs
        s = "noise"; self.title(4, "It runs")
        p = plane(6.4, 4.0).shift(LEFT * 1.6 + DOWN * 0.2)
        fee = vec(p, -1.6, 1.3, GREEN, "late fee page")
        auto = vec(p, 1.9, -1.0, BLUE, "AutoPay page", d=DOWN)
        self.go(s, 0, FadeIn(p), GrowArrow(fee[0]), FadeIn(fee[1]), GrowArrow(auto[0]), FadeIn(auto[1]),
                FadeIn(T("it runs: the sizes match, so nothing complains", 32, GREEN).to_edge(UP, buff=1.1)))
        qb = vec(p, 2.2, -0.5, RED, "question (B)", d=RIGHT)
        self.go(s, 1, GrowArrow(qb[0]), FadeIn(qb[1]))
        near = T("nearest: AutoPay", 30, RED).shift(RIGHT * 4.6 + UP * 1.5)   # high enough that the scores line gets its own row, above "question (B)"
        far = T("late fees: far away", 30, RED).next_to(near, DOWN, buff=0.3)
        self.go(s, 2, FadeIn(near), FadeIn(far), Indicate(auto[0], color=BLUE))
        self.go(s, 3, FadeIn(T("scores: still numbers, no meaning", 28).next_to(far, DOWN, buff=0.45)))
        well = T("Well. That is not the search we paid for.", 34).to_edge(DOWN, buff=0.5)
        self.go(s, 4, Write(well))
        self.go(s, 5, ReplacementTransform(well, T("nothing crashed, and the results got quietly worse", 32, RED).to_edge(DOWN, buff=0.5)))
        self.close(s)

        # 5 · Two libraries
        s = "shelves"; self.title(5, "Two libraries")
        def shelf(lbl, color):
            box = VGroup(*[Rectangle(width=3.0, height=0.62, stroke_color=color, stroke_width=3) for _ in range(4)]).arrange(DOWN, buff=0)
            return VGroup(box, T(lbl, 28, color).next_to(box, UP, buff=0.2))
        la, lb = shelf("Library A", GREEN), shelf("Library B", GOLD)
        VGroup(la, lb).arrange(RIGHT, buff=3.2).shift(DOWN * 0.1)
        self.go(s, 0, FadeIn(la), FadeIn(lb), FadeIn(T("two libraries, two shelf systems", 32, GOLD).to_edge(UP, buff=1.0)))
        tags_a = VGroup(*[T(x, 22, DIM).move_to(la[0][i]) for i, x in enumerate(["late fees", "fee waivers", "disputes", "AutoPay"])])
        tags_b = VGroup(*[T(x, 22, DIM).move_to(lb[0][i]) for i, x in enumerate(["cards", "AutoPay", "late fees", "statements"])])
        self.go(s, 1, FadeIn(tags_a), FadeIn(tags_b))
        bk_a = SurroundingRectangle(la[0][0], color=GREEN, buff=0.04, stroke_width=5)
        bk_b = SurroundingRectangle(lb[0][2], color=GOLD, buff=0.04, stroke_width=5)
        self.go(s, 2, Create(bk_a), Create(bk_b))
        mp = T("book = your text    shelf place = its vector    shelf system = the model", 28, VIOLET).to_edge(DOWN, buff=0.9)
        self.go(s, 3, Write(mp))
        bad = SurroundingRectangle(la[0][3], color=RED, buff=0.04, stroke_width=5)
        self.go(s, 4, Create(bad), FadeIn(T("a place from B, a search in A", 28, RED).next_to(la, DOWN, buff=0.3)))
        self.go(s, 5, FadeIn(T("“Where are the late fee books?”", 26, RED).next_to(la, DOWN, buff=0.75)))
        rule = T("Two vectors are comparable only if the same model made them.", 32).to_edge(DOWN, buff=0.35)
        self.go(s, 6, Write(rule), FadeOut(mp))
        self.go(s, 7, FadeIn(T("the picture stops: nobody can explain the 768 numbers", 26, DIM).next_to(rule, UP, buff=0.3)))
        self.close(s)

        # 6 · The second half
        s = "labels"; self.title(6, "The second half")
        emb = node("nomic-embed-text", GREEN, w=3.4).shift(LEFT * 2.6)
        c1 = T("<tt>search_document: </tt>late fees ...", 28, VIOLET).shift(LEFT * 3.6 + UP * 1.9)
        c2 = T("<tt>search_query: </tt>Can I skip the late fee?", 28, GOLD).shift(LEFT * 3.6 + DOWN * 1.9)
        p = plane(4.4, 3.0).shift(RIGHT * 3.9)
        self.go(s, 0, FadeIn(emb), FadeIn(p), FadeIn(T("the second half of the contract", 32, GOLD).to_edge(UP, buff=1.0)))
        self.go(s, 1, Indicate(emb, color=GREEN))
        ch = vec(p, 1.3, 1.1, VIOLET, "chunk")
        qv = vec(p, 1.6, 0.6, GOLD, "question", d=RIGHT)
        self.go(s, 2, FadeIn(c1), FadeIn(c2), GrowArrow(ch[0]), FadeIn(ch[1]))
        self.go(s, 3, FadeIn(T("a question: short, it asks", 26, DIM).next_to(c2, DOWN, buff=0.2)),
                FadeIn(T("an answer: longer, it tells", 26, DIM).next_to(c1, UP, buff=0.2)))
        self.go(s, 4, GrowArrow(qv[0]), FadeIn(qv[1]))
        c2b = T("Can I skip the late fee?  (no label)", 28, RED).move_to(c2)
        qv2 = vec(p, -0.9, -1.4, RED, "question, no label", d=DOWN)
        self.go(s, 5, Transform(c2, c2b), ReplacementTransform(qv, qv2), FadeIn(T("no error: the scores just drop", 30, RED).next_to(p, DOWN, buff=0.4)))
        self.close(s)

        # 7 · Name it
        s = "name"; self.title(7, "Name it")
        big = T("<b>the contract</b>", 64, GREEN).to_edge(UP, buff=0.9)
        sub = T("one model and its labels, shared by ingest and query", 30, DIM).next_to(big, DOWN, buff=0.25)
        self.go(s, 0, Write(big), FadeIn(sub))
        card = VGroup(T("model: <tt>nomic-embed-text</tt>", 30), T("labels: <tt>search_document: </tt>, <tt>search_query: </tt>", 30)).arrange(DOWN, aligned_edge=LEFT, buff=0.25)
        box = SurroundingRectangle(card, color=GREEN, buff=0.3, corner_radius=0.15)
        VGroup(card, box).shift(DOWN * 0.3)
        self.go(s, 1, Create(box), FadeIn(card))
        self.go(s, 2, FadeIn(T("store it next to the vectors", 28, VIOLET).next_to(box, DOWN, buff=0.4)))
        self.go(s, 3, FadeIn(T("read it back at query time, from that one place", 28, GREEN).next_to(box, DOWN, buff=0.95)))
        mig = T("a new model: embed every chunk again", 32, RED).to_edge(DOWN, buff=0.9)
        self.go(s, 4, Write(mig))
        self.go(s, 5, FadeIn(T("a migration: one line of code cannot do it", 28, GOLD).next_to(mig, DOWN, buff=0.25)))
        self.close(s)

        # 8 · The moral
        s = "moral"; self.title(8, "The moral")
        q = T("So what broke on Friday?", 40).to_edge(UP, buff=1.0)
        self.go(s, 0, Write(q), FadeIn(T("the two sides spoke different models", 32, RED).next_to(q, DOWN, buff=0.4)))
        m1 = T("Text in, one vector out, the same every time.", 34, VIOLET).shift(UP * 0.2)
        self.go(s, 1, FadeIn(m1))
        m2 = T("One model, and the same labels, on both sides.", 34, GOLD).next_to(m1, DOWN, buff=0.5)
        self.go(s, 2, FadeIn(m2))
        p = plane(3.6, 2.2).next_to(m2, DOWN, buff=0.4)
        va, vb = vec(p, 1.6, 0.9, VIOLET), vec(p, 1.5, 1.0, GOLD)
        self.go(s, 3, FadeIn(p), GrowArrow(va), GrowArrow(vb), FadeIn(T("Then the vectors line up.", 32, GREEN).next_to(p, RIGHT, buff=0.5)))
        self.close(s)
