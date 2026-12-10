"""3Blue1Brown-style twin of "When the answer lives in a database" (w06d9-sql), Manim CE with LaTeX.
Each scene waits for its narration lines by their start times in the timeline, and is padded to its exact length.
render: TIMELINE=.../w06d9-sql.timeline.json manim -r 2560,1440 --fps 30 w06d9-sql.manim.py SqlAnswer"""
import json, os
from manim import *

TL = json.load(open(os.environ["TIMELINE"]))
SC = {s["id"]: s for s in TL["scenes"]}
BG, INK, DIM = "#0f1013", "#ece6da", "#6b6f7a"
BLUE, GREEN, RED, GOLD, VIOLET = "#58c4dd", "#83c167", "#fc6255", "#f0c674", "#b294f0"
config.background_color = BG

# Scripts write plain text with a little markup; tex() turns it into LaTeX, so "$25" stays a price, not math.
TEX_ESC = {"\\": r"\textbackslash{}", "&": r"\&", "%": r"\%", "$": r"\$", "#": r"\#", "_": r"\_",
           "{": r"\{", "}": r"\}", "~": r"\textasciitilde{}", "^": r"\textasciicircum{}"}
TEX_SUB = [("<b>", r"\textbf{"), ("</b>", "}"), ("<i>", r"\emph{"), ("</i>", "}"), ("<tt>", r"\texttt{"), ("</tt>", "}"),
           ("“", "``"), ("”", "''"), ("’", "'"), ("→", r"$\rightarrow$"), ("←", r"$\leftarrow$"), ("⇒", r"$\Rightarrow$"), ("    ", r"\quad "), (" > ", r" \textgreater{} ")]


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


def person(color, r=0.3):
    return VGroup(Circle(r, color=color, fill_opacity=0.3), RoundedRectangle(corner_radius=0.2, width=r * 2.8, height=r * 2.6, color=color, fill_opacity=0.15)).arrange(DOWN, buff=0.08)


def bubble(text, color, size=30, w=None):
    t = T(text, size)
    box = RoundedRectangle(corner_radius=0.2, width=(w or t.width + 0.6), height=t.height + 0.4, stroke_color=color, stroke_width=3, fill_color=color, fill_opacity=0.15)
    return VGroup(box, t).arrange(ORIGIN)


class SqlAnswer(Scene):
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
        q = bubble("How much did I pay last month?", GOLD, 36).to_edge(UP, buff=1.2)
        self.go(s, 0, FadeIn(q, shift=DOWN * 0.15))
        flow = VGroup(node("docs", GREEN, w=1.9), node("closest chunks", BLUE, w=3.0), node("answer", GOLD, w=2.0)).arrange(RIGHT, buff=0.9).shift(DOWN * 0.1)
        fa = VGroup(arrow(flow[0], flow[1]), arrow(flow[1], flow[2]))
        wk = T("your RAG bot", 28, DIM).next_to(flow, DOWN, buff=0.35)
        self.go(s, 1, FadeIn(flow), *[GrowArrow(a) for a in fa], FadeIn(wk), rt=1.0)
        qq = T("Can a search for close chunks add up money?", 38).to_edge(DOWN, buff=0.8)
        self.go(s, 2, Write(qq))
        self.close(s)

        # 2 · Documents and data
        s = "familiar"; self.title(2, "Documents and data")
        left = VGroup(T("What is the late fee?", 32, GREEN), node("one document", GREEN, w=3.0)).arrange(DOWN, buff=0.4).shift(LEFT * 3.4 + UP * 0.4)
        self.go(s, 0, FadeIn(left, shift=UP * 0.15))
        tbl = VGroup(*[VGroup(*[Rectangle(width=1.0, height=0.36, stroke_color=VIOLET, stroke_width=2, fill_color=VIOLET, fill_opacity=0.25 if r == 0 else 0.06) for c in range(3)]).arrange(RIGHT, buff=0) for r in range(5)]).arrange(DOWN, buff=0)
        right = VGroup(T("How much did I pay?", 32, VIOLET), tbl, T("a table of payments", 26, VIOLET)).arrange(DOWN, buff=0.3).shift(RIGHT * 3.2 + UP * 0.3)
        self.go(s, 1, FadeIn(right, shift=UP * 0.15))
        ov = T("Which of my bills are overdue?", 32, GOLD).to_edge(DOWN, buff=0.8)
        self.go(s, 2, FadeIn(ov, shift=UP * 0.15))
        self.close(s)

        # 3 · Top k adds up a sample
        s = "break"; self.title(3, "Top k adds up a sample")
        rows = VGroup(*[node(f"row {i + 1}", VIOLET, w=1.6, h=0.6, size=26) for i in range(5)]).arrange(DOWN, buff=0.18).shift(LEFT * 4.6)
        vi = node("vector index", BLUE, w=2.8).shift(LEFT * 0.9)
        ra = VGroup(*[Arrow(r.get_right(), vi.get_left(), buff=0.12, stroke_width=2.5, color=DIM, max_tip_length_to_length_ratio=0.08) for r in rows])
        self.go(s, 0, FadeIn(rows), FadeIn(vi), *[GrowArrow(a) for a in ra], rt=1.0)
        g = T("What comes back?", 36, GOLD).to_edge(UP, buff=1.1)
        self.go(s, 1, Write(g))
        top = VGroup(*[node(f"row {i}", GOLD, w=1.6, h=0.6, size=26) for i in (1, 3, 4)]).arrange(DOWN, buff=0.18).shift(RIGHT * 2.6)
        tk = T("top 3 of 5 that match", 28, GOLD).next_to(top, DOWN, buff=0.3)
        ta = arrow(vi, top)
        self.go(s, 2, GrowArrow(ta), FadeIn(top, shift=RIGHT * 0.2), FadeIn(tk), rt=1.0)
        need = T("a total needs all 5 rows", 30, GREEN).next_to(top, RIGHT, buff=0.5).shift(UP * 0.4)
        wrong = T("sum of 3 rows: wrong", 30, RED).next_to(need, DOWN, buff=0.35)
        self.go(s, 3, FadeIn(need, shift=LEFT * 0.1), FadeIn(wrong, shift=LEFT * 0.1), rt=1.0)
        sure = T("a sample, said with confidence", 34, RED).to_edge(DOWN, buff=0.6)
        self.go(s, 4, Write(sure))
        self.close(s)

        # 4 · A records clerk
        s = "clerk"; self.title(4, "A records clerk")
        you = VGroup(person(GOLD), T("you", 26)).arrange(DOWN, buff=0.15).shift(LEFT * 5.0 + UP * 0.6)
        ck = VGroup(person(GREEN), T("records clerk", 26, GREEN)).arrange(DOWN, buff=0.15).shift(LEFT * 1.8 + UP * 0.6)
        self.go(s, 0, FadeIn(ck, shift=UP * 0.15))
        room = node("reading room: copies", BLUE, w=3.8, size=28).shift(RIGHT * 2.6 + UP * 1.4)
        a1, a2 = arrow(you, ck), Arrow(ck.get_right(), room.get_left(), buff=0.15, stroke_width=4, color=INK, max_tip_length_to_length_ratio=0.12)
        self.go(s, 1, FadeIn(you), GrowArrow(a1), GrowArrow(a2), FadeIn(room), rt=1.0)
        vault = node("vault: originals", RED, w=3.8, size=28).shift(RIGHT * 2.6 + DOWN * 0.2)
        a3 = DashedLine(ck.get_right(), vault.get_left(), color=RED, stroke_width=3, buff=0.15)
        no = T("never", 26, RED).next_to(a3, DOWN, buff=0.1)
        self.go(s, 2, FadeIn(vault), Create(a3), FadeIn(no), rt=1.0)
        m1 = T("clerk = the model    request = a SQL query", 30, GOLD).to_edge(DOWN, buff=1.4)
        self.go(s, 3, FadeIn(m1, shift=UP * 0.15))
        m2 = T("reading room = read-only views    folders = rows    vault = card digits", 30, GREEN).to_edge(DOWN, buff=0.7)
        self.go(s, 4, FadeIn(m2, shift=UP * 0.15))
        self.close(s)

        # 5 · Text-to-SQL
        s = "name"; self.title(5, "Text-to-SQL")
        nm = T("<b>Text-to-SQL</b>", 56, GOLD).shift(UP * 2.4)
        sub = T("still retrieval: a database in place of the vector index", 30, DIM).next_to(nm, DOWN, buff=0.3)
        self.go(s, 0, Write(nm), FadeIn(sub), rt=1.0)
        st = VGroup(node("write", VIOLET, w=2.2), node("run", BLUE, w=2.2), node("answer", GREEN, w=2.2)).arrange(RIGHT, buff=1.2).shift(UP * 0.2)
        sa = VGroup(arrow(st[0], st[1]), arrow(st[1], st[2]))
        self.go(s, 1, FadeIn(st), *[GrowArrow(a) for a in sa], rt=1.0)
        d = [T("question + tables", 26, VIOLET), T("checked, tight limits", 26, BLUE), T("from the rows", 26, GREEN)]
        for i in range(3):
            d[i].next_to(st[i], DOWN, buff=0.35)
            self.go(s, 2 + i, Indicate(st[i], color=GOLD), FadeIn(d[i], shift=UP * 0.1))
        self.close(s)

        # 6 · A slice of the schema
        s = "slice"; self.title(6, "A slice of the schema")
        bad = VGroup(T("pmt_txn_v2", 32, RED), T("status: S3 ?", 32, RED)).arrange(DOWN, buff=0.3).shift(LEFT * 4.0 + UP * 0.8)
        self.go(s, 0, FadeIn(bad, shift=UP * 0.1))
        good = VGroup(T("v_payments: amount_usd", 30, GREEN), T("one row per payment attempt", 30, GREEN), T("status: `POSTED'", 30, GREEN)).arrange(DOWN, buff=0.3, aligned_edge=LEFT).shift(RIGHT * 2.2 + UP * 0.8)
        ga = Arrow(bad.get_right(), good.get_left(), buff=0.3, stroke_width=4, color=INK, max_tip_length_to_length_ratio=0.1)
        self.go(s, 1, GrowArrow(ga), LaggedStart(*[FadeIn(x, shift=RIGHT * 0.1) for x in good], lag_ratio=0.4), rt=1.4)
        lk = VGroup(node("hundreds of tables", DIM, w=3.4, size=28), node("schema linking", GOLD, w=3.2, size=28), node("a few views", GREEN, w=2.6, size=28)).arrange(RIGHT, buff=0.7).to_edge(DOWN, buff=0.9)
        la = VGroup(arrow(lk[0], lk[1]), arrow(lk[1], lk[2]))
        self.go(s, 2, FadeIn(lk), *[GrowArrow(a) for a in la], rt=1.0)
        self.close(s)

        # 7 · Where the clerk picture breaks
        s = "guard"; self.title(7, "Where the clerk picture breaks")
        hd = T("The clerk picture breaks here.", 38).to_edge(UP, buff=1.1)
        self.go(s, 0, Write(hd))
        c1 = bubble("a clerk: I am not sure", GREEN, 32).shift(LEFT * 3.2 + UP * 0.3)
        self.go(s, 1, FadeIn(c1, shift=UP * 0.1))
        c2 = bubble("a model: SUM(amount_due)", RED, 32).shift(RIGHT * 3.0 + UP * 0.3)
        c3 = T("no such column", 28, RED).next_to(c2, DOWN, buff=0.25)
        self.go(s, 2, FadeIn(c2, shift=UP * 0.1), FadeIn(c3))
        w = T("So put walls around every query.", 36, GOLD).to_edge(DOWN, buff=0.9)
        self.go(s, 3, Write(w))
        self.close(s)

        # 8 · The moral
        s = "moral"; self.title(8, "The moral")
        q = T("Can a search for close chunks add up money?", 38).to_edge(UP, buff=1.2)
        self.go(s, 0, Write(q))
        m1 = T("No. It returns a sample.", 36, RED).shift(UP * 0.6)
        m2 = T("Totals, counts and statuses need SQL.", 36, BLUE).next_to(m1, DOWN, buff=0.4)
        self.go(s, 1, FadeIn(m1, shift=UP * 0.2), FadeIn(m2, shift=UP * 0.2), rt=1.0)
        m3 = T("A sample sounds sure. A query counts every row.", 38, GOLD).to_edge(DOWN, buff=1.0)
        self.go(s, 2, Write(m3), rt=1.0)
        nx = T("Next: four walls around each query", 30, DIM).to_edge(DOWN, buff=0.5)
        self.go(s, 3, FadeIn(nx))
        self.close(s)
        self.until(TL["duration"])
