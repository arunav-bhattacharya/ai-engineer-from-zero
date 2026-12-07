"""3Blue1Brown-style twin of "Where embedding numbers come from" (w02d4-training), Manim CE with LaTeX.
Each scene waits for its narration lines by their start times in the timeline, and is padded to its exact length.
The map is a 2D plane: payments on the right, passwords at the top, recipes at the bottom. The bars in scene 3 use the
query vector of the worked example, [0.9, 0.1, 0.0]; the 24 bars after it and every map position are illustrative.
render: TIMELINE=.../w02d4-training.timeline.json manim -r 2560,1440 --fps 30 w02d4-training.manim.py EmbeddingTraining"""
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
           ("“", "``"), ("”", "''"), ("’", "'"), ("→", r"$\rightarrow$"), ("≥", r"$\geq$"), (">", r"$>$"), ("×", r"$\times$"),
           ("·", r"\textperiodcentered{}"), ("    ", r"\quad ")]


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
    return Arrow(a.get_right(), b.get_left(), buff=buff, stroke_width=4, color=color, max_tip_length_to_length_ratio=0.12)


# map positions: payments right, passwords top, recipes bottom; START is where each text sits before training
PAY, PW, FOOD = GOLD, BLUE, GREEN
DOCS = [("payment declined", PAY, (2.7, 0.9)), ("make a payment", PAY, (2.9, 0.5)), ("", PAY, (2.5, 0.3)),
        ("reset your password", PW, (-0.9, 2.3)), ("", PW, (-1.3, 2.0)), ("banana bread", FOOD, (0.9, -2.3)), ("", FOOD, (0.4, -2.5))]
START = [(-2.2, -1.2), (0.4, 2.4), (-3.0, 0.6), (2.0, -1.0), (-0.6, -2.4), (1.4, 1.4), (-2.6, 2.2)]
QUERY = (2.6, 1.4)


def plane(shift):
    p = NumberPlane(x_range=[-4, 4, 1], y_range=[-3, 3, 1], x_length=6.4, y_length=4.8,
                    background_line_style={"stroke_color": DIM, "stroke_width": 1, "stroke_opacity": 0.35},
                    axis_config={"stroke_color": DIM, "stroke_width": 2})
    return p.shift(shift)


def dot(p, xy, color, r=0.11):
    return Dot(p.c2p(*xy), radius=r, color=color)


def tag(text, d, color=INK, side=UP):
    return T(text, 24, color).next_to(d, side, buff=0.12)


def vec(p, xy, color):
    return Arrow(p.c2p(0, 0), p.c2p(*xy), buff=0, stroke_width=5, color=color, max_tip_length_to_length_ratio=0.1)


def bars(vals, width, gap, color=VIOLET, base=DOWN * 1.2, scale=2.6):
    g = VGroup()
    n = len(vals)
    for k, v in enumerate(vals):
        h = max(0.04, v * scale)
        r = Rectangle(width=width, height=h, stroke_color=color, stroke_width=2, fill_color=color, fill_opacity=0.35)
        r.move_to(base + RIGHT * (k - (n - 1) / 2) * gap, aligned_edge=DOWN)
        g.add(r)
    return g


class EmbeddingTraining(Scene):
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

    def construct(self):
        # 1 · The question
        s = "ask"; self.title(1, "The question")
        ask = T("“my card got rejected”", 36, GOLD).move_to(LEFT * 3.9 + UP * 1.4)
        page = T("help page: “payment declined”", 34, INK).next_to(ask, DOWN, buff=0.5)
        self.go(s, 0, Write(ask), FadeIn(page))
        p = plane(RIGHT * 3.2 + DOWN * 0.3)
        q, a = vec(p, QUERY, GOLD), vec(p, DOCS[0][2], PAY)
        dq, da = dot(p, QUERY, GOLD), dot(p, DOCS[0][2], PAY)
        self.go(s, 1, Create(p), GrowArrow(q), GrowArrow(a), FadeIn(dq), FadeIn(da), rt=1.2)
        side = T("no shared words, still side by side", 30, GREEN).next_to(page, DOWN, buff=0.5)
        self.play(FadeIn(side), run_time=0.5)
        rule = T("Nobody wrote this rule.", 34, RED).next_to(side, DOWN, buff=0.6)
        self.go(s, 2, FadeIn(rule))
        big = T("So where do the numbers come from?", 40).to_edge(DOWN, buff=0.5)
        self.go(s, 3, Write(big))
        self.close(s)

        # 2 · A model that writes numbers
        s = "model"; self.title(2, "A model that writes numbers")
        chat = node("Chat model", BLUE, w=2.6).move_to(LEFT * 3.4 + UP * 1.5)
        nxt = T("→ the next token", 32, BLUE).next_to(chat, RIGHT, buff=0.4)
        self.go(s, 0, FadeIn(chat), FadeIn(nxt))
        emb = node("Embedding model", GREEN, w=3.2).move_to(LEFT * 3.0 + DOWN * 0.5)
        goal = T("also a language model, new goal", 30, GREEN).next_to(emb, DOWN, buff=0.35).align_to(emb, LEFT)
        self.go(s, 1, FadeIn(emb), FadeIn(goal))
        text = T("in: “my card got rejected”", 30, GOLD).next_to(goal, DOWN, buff=0.3).align_to(emb, LEFT)
        v = MathTex(r"\begin{bmatrix} 0.12 \\ -0.48 \\ 0.03 \\ \vdots \end{bmatrix}", color=VIOLET, font_size=44).next_to(emb, RIGHT, buff=1.4)
        av = arrow(emb, v, VIOLET)
        none = T("numbers only: no text", 30, VIOLET).next_to(v, RIGHT, buff=0.4)
        self.go(s, 2, FadeIn(text), GrowArrow(av), FadeIn(v), rt=1.0)
        self.play(FadeIn(none), run_time=0.5)
        n768 = T("<tt>nomic-embed-text</tt>: 768 numbers for any input", 32, GOLD).to_edge(DOWN, buff=0.6)
        self.go(s, 3, FadeIn(n768))
        self.close(s)

        # 3 · Does each number have a job?
        s = "labels"; self.title(3, "Does each number have a job?")
        b3 = bars([0.9, 0.1, 0.0], 1.0, 2.0)
        names = VGroup(*[T(t, 30, GOLD).next_to(b3[k], DOWN, buff=0.3).set_y(-1.6) for k, t in enumerate(["payment?", "login?", "food?"])])
        vals = VGroup(*[T(t, 28, VIOLET).next_to(b3[k], UP, buff=0.15) for k, t in enumerate(["0.9", "0.1", "0.0"])])
        self.go(s, 0, FadeIn(b3), FadeIn(vals), rt=0.8)
        self.play(LaggedStart(*[FadeIn(x) for x in names], lag_ratio=0.5), run_time=2.0)
        why = T("the worked example: 3 numbers, labels only for readability", 30, DIM).to_edge(UP, buff=1.1)
        self.go(s, 1, FadeIn(why))
        many = bars([0.1 + ((i * 37 + 11) % 23) * 0.04 for i in range(24)], 0.22, 0.34)
        real = T("a real model: 768 numbers (24 shown), and nobody says what one means", 30, RED).to_edge(UP, buff=1.1)
        self.go(s, 2, ReplacementTransform(b3, many), FadeOut(names), FadeOut(vals), ReplacementTransform(why, real), rt=1.2)
        alone = T("one number alone: no meaning to a person", 32, RED).to_edge(DOWN, buff=0.9)
        self.go(s, 3, FadeIn(alone))
        heads = T("The labels exist only in our heads.", 34).next_to(alone, DOWN, buff=0.25)
        self.wait(2.2)
        self.play(FadeIn(heads), run_time=0.5)
        self.close(s)

        # 4 · A cafeteria with no seating plan
        s = "cafeteria"; self.title(4, "A cafeteria with no seating plan")
        t1 = RoundedRectangle(corner_radius=0.2, width=2.4, height=1.0, stroke_color=GOLD, stroke_width=3, fill_color=GOLD, fill_opacity=0.12).move_to(LEFT * 4.2 + DOWN * 0.4)
        t2 = RoundedRectangle(corner_radius=0.2, width=2.4, height=1.0, stroke_color=BLUE, stroke_width=3, fill_color=BLUE, fill_opacity=0.12).move_to(LEFT * 0.6 + UP * 1.2)
        seats = [t1.get_center() + o for o in (LEFT * 1.6, RIGHT * 1.6, UP * 0.85)] + [t2.get_center() + o for o in (LEFT * 1.6, RIGHT * 1.6, DOWN * 0.85)]
        froms = [LEFT * 1.0 + UP * 1.6, LEFT * 5.5 + UP * 1.8, RIGHT * 0.4 + DOWN * 1.8, LEFT * 3.4 + DOWN * 2.4, LEFT * 5.8 + DOWN * 2.0, RIGHT * 0.8 + DOWN * 0.4]
        kids = VGroup(*[Dot(f, radius=0.17, color=(GOLD if k < 3 else BLUE)) for k, f in enumerate(froms)])
        self.go(s, 0, FadeIn(t1), FadeIn(t2), FadeIn(kids))
        self.go(s, 1, *[kids[k].animate.move_to(seats[k]) for k in range(6)], rt=3.0)
        n1, n2 = T("sports table", 28, GOLD).next_to(t1, DOWN, buff=0.75), T("chess table", 28, BLUE).next_to(t2, UP, buff=0.75)
        self.go(s, 2, FadeIn(n1), FadeIn(n2))
        rows = VGroup(T("a kid → a text", 32), T("a seat → a vector", 32, VIOLET), T("walk in together → a matching pair", 32, GREEN),
                      T("a table → a neighborhood of meaning", 32, GOLD)).arrange(DOWN, aligned_edge=LEFT, buff=0.35).move_to(RIGHT * 3.9 + DOWN * 0.2)
        self.go(s, 3, FadeIn(rows[0]), FadeIn(rows[1]))
        self.go(s, 4, FadeIn(rows[2]), FadeIn(rows[3]))
        self.close(s)

        # 5 · Pull pairs close, push the rest apart
        s = "train"; self.title(5, "Pull pairs close, push the rest apart")
        p = plane(LEFT * 2.6 + DOWN * 0.3)
        ds = VGroup(*[dot(p, START[k], c) for k, (_, c, _) in enumerate(DOCS)])
        steps = VGroup(T("1  collect pairs: a question and its answer", 30), T("2  pull each pair closer", 30, GREEN),
                       T("3  push unrelated texts apart", 30, RED), T("4  repeat over millions of pairs", 30, VIOLET)).arrange(DOWN, aligned_edge=LEFT, buff=0.35).move_to(RIGHT * 3.9 + UP * 0.9)
        self.go(s, 0, Create(p), FadeIn(ds), FadeIn(steps[0]), rt=1.0)
        mid = lambda k, f: [START[k][i] + (DOCS[k][2][i] - START[k][i]) * f for i in (0, 1)]
        pair = Line(ds[0].get_center(), ds[1].get_center(), color=GREEN, stroke_width=3)
        self.go(s, 1, FadeIn(steps[1]), Create(pair), rt=0.6)
        self.play(*[ds[k].animate.move_to(p.c2p(*mid(k, 0.6))) for k in range(7)], FadeOut(pair), run_time=2.4)
        self.go(s, 2, FadeIn(steps[2]), *[ds[k].animate.move_to(p.c2p(*DOCS[k][2])) for k in range(7)], rt=2.4)
        self.play(FadeIn(steps[3]), run_time=0.5)
        tags = VGroup(*[tag(DOCS[k][0], ds[k], DOCS[k][1], {0: LEFT, 1: DOWN}.get(k, UP)) for k in (0, 1, 3, 5)])
        self.play(FadeIn(tags), run_time=0.5)
        new = dot(p, (0.0, 0.0), GOLD, r=0.14)
        guess = T("“my card got rejected” → where?", 32, GOLD).next_to(steps, DOWN, buff=0.6).align_to(steps, LEFT)
        self.go(s, 3, FadeIn(new), FadeIn(guess))
        here = T("right next to “payment declined”", 32, GREEN).move_to(guess, aligned_edge=LEFT)
        self.go(s, 4, new.animate.move_to(p.c2p(*QUERY)), ReplacementTransform(guess, here), rt=1.2)
        only = T("The layout comes only from the pairs.", 32).next_to(here, DOWN, buff=0.3).align_to(here, LEFT)
        self.play(FadeIn(only), run_time=0.5)
        self.close(s)

        # 6 · Token embedding, text embedding
        s = "token"; self.title(6, "Token embedding, text embedding")
        def row(words, y):
            g = VGroup(*[node(w, VIOLET if w == "bank" else DIM, w=1.9, h=0.75, size=30) for w in words]).arrange(RIGHT, buff=0.25)
            return g.move_to(LEFT * 3.6 + UP * y)
        r1, r2 = row(["river", "bank"], 1.6), row(["bank", "account"], 0.2)
        head = T("token embedding: one starting vector per token", 30, VIOLET).to_edge(UP, buff=1.1)
        self.go(s, 0, FadeIn(r1), FadeIn(r2), FadeIn(head))
        e1 = MathTex(r"\vec{e}_{\text{bank}}", color=VIOLET, font_size=40).next_to(r1[1], RIGHT, buff=0.4)
        e2 = MathTex(r"\vec{e}_{\text{bank}}", color=VIOLET, font_size=40).next_to(r2[0], LEFT, buff=0.4)
        same = T("the same start in both", 30, GOLD).next_to(e1, RIGHT, buff=0.4)
        self.go(s, 1, FadeIn(e1), FadeIn(e2), Indicate(r1[1], color=VIOLET), Indicate(r2[0], color=VIOLET), rt=1.0)
        self.play(FadeIn(same), run_time=0.5)
        att = T("attention (w02d5) then adjusts it with the words around it", 30).next_to(r2, DOWN, buff=0.6).align_to(r2, LEFT)
        self.go(s, 2, FadeIn(att))
        emb = node("Embedding model", GREEN, w=3.2).move_to(DOWN * 2.3 + LEFT * 1.2)
        text = T("“my card got rejected”", 28, GOLD).next_to(emb, LEFT, buff=0.5)
        one = MathTex(r"\vec{v}_{\text{text}}", color=GREEN, font_size=44).next_to(emb, RIGHT, buff=1.2)
        a1 = arrow(emb, one, GREEN)
        lab = T("one vector for the whole text", 30, GREEN).next_to(one, RIGHT, buff=0.4)
        self.go(s, 3, FadeIn(text), FadeIn(emb), GrowArrow(a1), FadeIn(one), FadeIn(lab), rt=1.0)
        self.close(s)

        # 7 · What close really means
        s = "limits"; self.title(7, "What close really means")
        head = T("similar = used in similar ways", 34).to_edge(UP, buff=1.1)
        p = plane(LEFT * 3.4 + DOWN * 0.5).scale(0.8)
        self.go(s, 0, FadeIn(head), Create(p), rt=0.8)
        d1, d2 = dot(p, (2.6, 0.8), GOLD), dot(p, (2.75, 0.68), GOLD)
        l1 = tag("payment went through", d1, GOLD, UP)
        l2 = tag("payment did not go through", d2, GOLD, DOWN)
        neg = T("negation: scores very close", 32, RED).move_to(RIGHT * 3.2 + UP * 1.6)
        self.go(s, 1, FadeIn(d1), FadeIn(d2), FadeIn(l1), FadeIn(l2))
        self.play(FadeIn(neg), run_time=0.5)
        two = T("two models: two maps, never compare", 32, RED).next_to(neg, DOWN, buff=0.4)
        self.go(s, 2, FadeIn(two))
        same = T("same text + same model → same vector", 32, GREEN).next_to(two, DOWN, buff=0.6)
        store = T("so compute it once, and store it", 32, GREEN).next_to(same, DOWN, buff=0.3)
        self.go(s, 3, FadeIn(same))
        self.wait(1.4)
        self.play(FadeIn(store), run_time=0.5)
        self.close(s)

        # 8 · The moral
        s = "moral"; self.title(8, "The moral")
        q = T("Who put “rejected card” next to “declined payment”?", 36).to_edge(UP, buff=1.1)
        ans = T("Nobody did. Millions of pairs did.", 36, GOLD).next_to(q, DOWN, buff=0.4)
        self.go(s, 0, Write(q))
        self.play(FadeIn(ans), run_time=0.6)
        rows = VGroup(T("trained on pairs → related texts land close", 32, GREEN), T("close = used in similar ways", 32, VIOLET))
        rows.arrange(DOWN, buff=0.3).next_to(ans, DOWN, buff=0.7)
        self.go(s, 1, FadeIn(rows[0]), FadeIn(rows[1]))
        nxt = T("Next: two arrows sit close. How do we put a number on close?", 30, DIM).to_edge(DOWN, buff=0.6)
        self.go(s, 2, FadeIn(nxt))
        self.close(s)
