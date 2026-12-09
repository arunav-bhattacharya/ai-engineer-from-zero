"""3Blue1Brown-style twin of "A turn as a tree of spans" (w13d1-spans), Manim CE with LaTeX.
Each scene waits for its narration lines by their start times in the timeline, and is padded to its exact length.
render: TIMELINE=.../w13d1-spans.timeline.json manim -r 2560,1440 --fps 30 w13d1-spans.manim.py SpanTree"""
import json, os
from manim import *

TL = json.load(open(os.environ["TIMELINE"]))
SC = {s["id"]: s for s in TL["scenes"]}
BG, INK, DIM = "#0f1013", "#ece6da", "#6b6f7a"
BLUE, GREEN, RED, GOLD, VIOLET = "#58c4dd", "#83c167", "#fc6255", "#f0c674", "#b294f0"
config.background_color = BG

# Scripts write plain text with a little markup; tex() turns it into LaTeX, so "#9" stays text.
TEX_ESC = {"\\": r"\textbackslash{}", "&": r"\&", "%": r"\%", "$": r"\$", "#": r"\#", "_": r"\_",
           "{": r"\{", "}": r"\}", "~": r"\textasciitilde{}", "^": r"\textasciicircum{}"}
TEX_SUB = [("<b>", r"\textbf{"), ("</b>", "}"), ("<i>", r"\emph{"), ("</i>", "}"), ("<tt>", r"\texttt{"), ("</tt>", "}"),
           ("“", "``"), ("”", "''"), ("’", "'"), ("→", r"$\rightarrow$"), ("←", r"$\leftarrow$"), ("×", r"$\times$"),
           ("≈", r"$\approx$"), ("    ", r"\quad ")]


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


def bar(label, secs, color, x0, scale=2.6, y=0.0, h=0.5):
    """One waterfall row: a bar that starts at x0 (seconds) and lasts secs, with its name on the left."""
    r = Rectangle(width=max(secs * scale, 0.08), height=h, stroke_color=color, stroke_width=2, fill_color=color, fill_opacity=0.35)
    r.move_to(np.array([-2.2 + (x0 + secs / 2) * scale, y, 0]))
    t = T(label, 26, color).next_to(np.array([-2.4, y, 0]), LEFT, buff=0.1)
    return VGroup(r, t)


class SpanTree(Scene):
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

    def travel(self, arrows, color=GOLD, rt=0.9):  # dots along arrows, all at once
        dots = [Dot(color=color, radius=0.1).move_to(a.get_start()) for a in arrows]
        self.add(*dots)
        self.play(*[MoveAlongPath(d, Line(a.get_start(), a.get_end())) for d, a in zip(dots, arrows)], run_time=rt)
        self.remove(*dots)

    def construct(self):
        ch = lambda a, b, c=DIM: Arrow(a.get_right(), b.get_left(), buff=0.12, stroke_width=4, color=c, max_tip_length_to_length_ratio=0.25)
        # 1 · The question
        s = "ask"; self.title(1, "The question")
        cu, hp = node("customer", GOLD, w=2.4), node("the helper", BLUE, w=2.6)
        row = VGroup(cu, hp).arrange(RIGHT, buff=1.6).shift(UP * 1.6)
        a1 = ch(cu, hp)
        say = T("“How much is the late fee?”", 32, GOLD).next_to(row, DOWN, buff=0.5)
        no = T("“I cannot answer that from the docs.”", 32, RED).move_to(say)
        self.go(s, 0, FadeIn(row), GrowArrow(a1), rt=0.7)
        self.travel([a1], GOLD, 0.6)
        self.play(FadeIn(say), run_time=0.4)
        self.wait(1.6); self.play(ReplacementTransform(say, no), run_time=0.6)
        one = VGroup(T("<tt>traces.jsonl</tt>:", 30, DIM), T("<tt>policy · 1508 ms · refused</tt>", 30, INK)).arrange(RIGHT, buff=0.3).next_to(no, DOWN, buff=0.6)
        self.go(s, 1, FadeIn(one, shift=UP * 0.1), rt=0.6)
        qs = VGroup(*[T(x, 30, GOLD) for x in ("the router?", "retrieval?", "the answer call?")]).arrange(RIGHT, buff=0.8).to_edge(DOWN, buff=0.8)
        self.go(s, 2, rt=0)
        self.wait(2.4); self.play(FadeIn(qs[0]), run_time=0.3)
        self.wait(0.5); self.play(FadeIn(qs[1]), run_time=0.3)
        self.wait(0.5); self.play(FadeIn(qs[2]), run_time=0.3)
        self.close(s)

        # 2 · The itemized statement
        s = "statement"; self.title(2, "The itemized statement")
        hd = T("One card payment request: one line per step", 32, GOLD).to_edge(UP, buff=1.0)
        items = [("Total", "2.1 s"), ("router", "0.3 s"), ("search", "0.1 s"), ("answer", "1.7 s")]
        names = VGroup(*[T(a, 30, GOLD if i == 0 else INK) for i, (a, b) in enumerate(items)]).arrange(DOWN, aligned_edge=LEFT, buff=0.32)
        vals = VGroup(*[T(b, 30, GOLD if i == 0 else INK) for i, (a, b) in enumerate(items)])
        for v, n in zip(vals, names):
            v.match_y(n)
        vals.next_to(names, RIGHT, buff=1.4)
        for v, n in zip(vals, names):
            v.match_y(n); v.align_to(vals[0], RIGHT)
        for n in names[1:]:
            n.shift(RIGHT * 0.4)
        rows = VGroup(names, vals)
        box = SurroundingRectangle(rows, buff=0.35, color=GOLD, corner_radius=0.12)
        stmt = VGroup(box, rows, T("STATEMENT", 22, GOLD).next_to(box, UP, buff=0.12)).shift(LEFT * 3.6 + DOWN * 0.2)
        self.go(s, 0, Write(hd), rt=0.8)
        self.wait(0.8); self.play(FadeIn(stmt), run_time=0.6)
        maps = [("the statement", "a trace"), ("each line", "a span"), ("the total", "the root span"), ("the cost on a line", "its tokens")]
        table = VGroup(*[VGroup(T(a, 28, INK), T("→", 28, DIM), T(b, 28, VIOLET)).arrange(RIGHT, buff=0.3) for a, b in maps])
        table.arrange(DOWN, aligned_edge=LEFT, buff=0.35).move_to(RIGHT * 3.4 + DOWN * 0.2)
        self.go(s, 1, rt=0)
        self.wait(0.8); self.play(FadeIn(table[0], shift=RIGHT * 0.15), run_time=0.4)
        self.wait(1.0); self.play(FadeIn(table[1], shift=RIGHT * 0.15), run_time=0.4)
        self.wait(1.0); self.play(FadeIn(table[2], shift=RIGHT * 0.15), run_time=0.4)
        self.wait(1.4); self.play(FadeIn(table[3], shift=RIGHT * 0.15), run_time=0.4)
        brk = VGroup(T("a card statement: the complete record of money", 28, GREEN),
                     T("a trace: cut short, or sampled", 28, RED)).arrange(DOWN, buff=0.25).to_edge(DOWN, buff=0.5)
        self.go(s, 2, rt=0)
        self.wait(1.8); self.play(FadeIn(brk[0]), run_time=0.4)
        self.go(s, 3, FadeIn(brk[1]), rt=0.4)
        money = T("the record of money: the payments table", 28, GOLD).move_to(table)
        self.wait(3.0); self.play(FadeOut(table), FadeIn(money), run_time=0.5)
        self.close(s)

        # 3 · A tree of spans
        s = "tree"; self.title(3, "A tree of spans")
        hd = T("The usual agent shape (OpenTelemetry blog)", 32, GOLD).to_edge(UP, buff=1.0)
        ag = node("<tt>invoke_agent</tt>", VIOLET, w=3.4).next_to(hd, DOWN, buff=0.6)
        c1, t1 = node("<tt>chat</tt>", GREEN, w=2.2), node("<tt>execute_tool</tt>", BLUE, w=3.2)
        kids = VGroup(c1, t1).arrange(RIGHT, buff=1.4).next_to(ag, DOWN, buff=0.9)
        e1, e2 = [Line(ag.get_bottom(), k.get_top(), color=DIM, stroke_width=3) for k in (c1, t1)]
        self.go(s, 0, Write(hd), rt=0.8)
        self.go(s, 1, FadeIn(ag), rt=0.4)
        self.wait(1.4); self.play(Create(e1), FadeIn(c1), run_time=0.5)
        self.wait(1.4); self.play(Create(e2), FadeIn(t1), run_time=0.5)
        gen = VGroup(hd, ag, c1, t1, e1, e2)
        root = node("<tt>invoke_agent bill-pay-helper</tt>", VIOLET, w=6.0, size=28).to_edge(UP, buff=1.2)
        r1 = node("<tt>chat</tt> · router", GREEN, w=2.8, size=26)
        r2 = node("<tt>retrieval</tt>", BLUE, w=2.6, size=26)
        r3 = node("<tt>chat</tt> · answer", GREEN, w=2.8, size=26)
        kids2 = VGroup(r1, r2, r3).arrange(RIGHT, buff=0.6).next_to(root, DOWN, buff=1.0)
        ed = [Line(root.get_bottom(), k.get_top(), color=DIM, stroke_width=3) for k in (r1, r2, r3)]
        self.go(s, 2, FadeOut(gen), rt=0.4)
        self.play(FadeIn(root), run_time=0.4)
        self.wait(1.8); self.play(Create(ed[0]), FadeIn(r1), run_time=0.5)
        self.go(s, 3, Create(ed[1]), FadeIn(r2), rt=0.5)
        self.wait(0.8); self.play(Create(ed[2]), FadeIn(r3), run_time=0.5)
        acct = T("account path: a <tt>chat</tt> span and an <tt>execute_tool</tt> span per step", 26, GOLD).to_edge(DOWN, buff=0.7)
        self.wait(2.2); self.play(FadeIn(acct), run_time=0.4)
        self.close(s)

        # 4 · Make a guess
        s = "predict"; self.title(4, "Make a guess")
        hd = T("A policy turn: 2.1 s", 32, INK).to_edge(UP, buff=1.0)
        b0 = bar("root", 2.1, VIOLET, 0.0, y=1.4)
        lbl = [("router", 0.3, 0.0), ("retrieval", 0.1, 0.3), ("answer", 1.7, 0.4)]
        bars = [bar(n, d, GREEN if n != "answer" else RED, x0, y=0.6 - 0.8 * i) for i, (n, d, x0) in enumerate(lbl)]
        qs = [T("?", 30, GOLD).next_to(np.array([-2.0, 0.6 - 0.8 * i, 0]), RIGHT, buff=0) for i in range(3)]
        q = T("Which child takes most of the time?", 34, GOLD).to_edge(DOWN, buff=0.8)
        t0 = T("2.1 s", 28, INK).next_to(b0[0], RIGHT, buff=0.2)
        self.go(s, 0, Write(hd), FadeIn(b0), FadeIn(t0), rt=0.8)
        self.wait(1.0); self.play(*[FadeIn(b[1]) for b in bars], *[FadeIn(x) for x in qs], run_time=0.6)
        self.wait(2.0); self.play(Write(q), run_time=0.8)
        times = [T(f"{d} s", 28, INK).next_to(b[0], RIGHT, buff=0.2) for b, (n, d, x0) in zip(bars, lbl)]
        self.go(s, 1, FadeOut(q), *[FadeOut(x) for x in qs], rt=0.3)
        self.play(*[GrowFromEdge(b[0], LEFT) for b in bars], run_time=0.8)
        self.play(*[FadeIn(t) for t in times], run_time=0.4)
        look = T("One look: where the time went, or what failed", 30, VIOLET).to_edge(DOWN, buff=0.8)
        self.go(s, 2, FadeIn(look), rt=0.5)
        self.close(s)

        # 5 · Trace only the model?
        s = "break"; self.title(5, "Trace only the model?")
        hd = T("Trace only the model call?", 34, GOLD).to_edge(UP, buff=1.0)
        only = node("<tt>chat</tt> · 1.7 s", GREEN, w=3.2).shift(UP * 1.0)
        self.go(s, 0, Write(hd), rt=0.8)
        self.wait(0.6); self.play(FadeIn(only), run_time=0.5)
        ask = VGroup(T("retrieval found nothing?", 30, INK), T("the model ignored good chunks?", 30, INK)).arrange(DOWN, buff=0.3).next_to(only, DOWN, buff=0.6)
        self.go(s, 1, rt=0)
        self.wait(2.4); self.play(FadeIn(ask[0]), run_time=0.4)
        self.wait(1.2); self.play(FadeIn(ask[1]), run_time=0.4)
        no = T("One span cannot tell them apart.", 32, RED).next_to(ask, DOWN, buff=0.5)
        self.go(s, 2, FadeIn(no), rt=0.5)
        rule = T("Retrieval and every tool: their own span.", 32, GREEN).to_edge(DOWN, buff=0.6)
        self.wait(3.2); self.play(FadeIn(rule), run_time=0.5)
        self.close(s)

        # 6 · How a span works
        s = "open"; self.title(6, "How a span works")
        code = VGroup(T("<tt>with span(\"retrieval\") as sp:</tt>", 30, INK),
                      T("<tt>sp.set(\"chunks\", 4)</tt>", 30, INK)).arrange(DOWN, aligned_edge=LEFT, buff=0.2).to_edge(UP, buff=1.0).shift(LEFT * 2.2)
        code[1].shift(RIGHT * 0.7)
        self.go(s, 0, FadeIn(code), rt=0.6)
        mom = [("opens: a new id, and the parent", VIOLET), ("your code adds facts", INK), ("closes: time, status, one JSON line", GREEN)]
        mm = VGroup(*[T(f"{i + 1}.  {m}", 28, c) for i, (m, c) in enumerate(mom)]).arrange(DOWN, aligned_edge=LEFT, buff=0.3).next_to(code, DOWN, buff=0.5).align_to(code, LEFT)
        self.go(s, 1, FadeIn(mm[0], shift=RIGHT * 0.1), rt=0.4)
        self.wait(2.6); self.play(FadeIn(mm[1], shift=RIGHT * 0.1), run_time=0.4)
        self.wait(1.8); self.play(FadeIn(mm[2], shift=RIGHT * 0.1), run_time=0.4)
        # the stack of open spans: the ContextVar holds the top one
        cv = T("<tt>ContextVar</tt>", 28, GOLD).move_to(RIGHT * 4.3 + UP * 1.9)
        root = node("root span", VIOLET, w=2.6, h=0.7, size=26).move_to(RIGHT * 4.3 + DOWN * 0.6)
        ret = node("retrieval", BLUE, w=2.6, h=0.7, size=26).next_to(root, UP, buff=0.15)
        ptr = Arrow(cv.get_bottom(), ret.get_top(), buff=0.12, stroke_width=4, color=GOLD, max_tip_length_to_length_ratio=0.2)
        self.go(s, 2, FadeIn(cv), FadeIn(root), rt=0.4)
        self.play(FadeIn(ret, shift=DOWN * 0.2), GrowArrow(ptr), run_time=0.5)
        par = T("a new span finds its parent by itself", 24, VIOLET).next_to(root, DOWN, buff=0.35)
        self.wait(2.4); self.play(FadeIn(par), run_time=0.4)
        mdc = T("like the MDC in JVM logging · works with async code too", 28, GOLD).to_edge(DOWN, buff=0.5)
        self.go(s, 3, FadeIn(mdc), rt=0.5)
        self.close(s)

        # 7 · The limits
        s = "guard"; self.title(7, "The limits")
        hd = T("Two limits", 34, GOLD).to_edge(UP, buff=1.0)
        l1 = VGroup(T("<tt>llm.chat()</tt> returns text only", 30, INK), T("local spans: a time, no token counts", 30, GOLD)).arrange(DOWN, buff=0.25).next_to(hd, DOWN, buff=0.6)
        self.go(s, 0, Write(hd), rt=0.6)
        self.wait(1.0); self.play(FadeIn(l1[0]), run_time=0.4)
        self.wait(2.0); self.play(FadeIn(l1[1]), run_time=0.4)
        ok = T("local tokens cost nothing · Claude spans carry real counts", 28, GREEN).next_to(l1, DOWN, buff=0.35)
        self.go(s, 1, FadeIn(ok), rt=0.5)
        err = VGroup(T("a raise inside a span:", 30, INK), T("status error · <tt>error.type</tt>", 30, RED)).arrange(RIGHT, buff=0.3).next_to(ok, DOWN, buff=0.7)
        cont = T("the exception still continues", 28, GOLD).next_to(err, DOWN, buff=0.3)
        self.go(s, 2, FadeIn(err), rt=0.5)
        self.wait(3.0); self.play(FadeIn(cont), run_time=0.4)
        self.close(s)

        # 8 · The moral
        s = "moral"; self.title(8, "The moral")
        q1 = T("Which step made the turn refuse?", 34).to_edge(UP, buff=1.2)
        a1 = VGroup(T("Read its tree from the root down.", 32, VIOLET), T("Stop at the first step that looks wrong.", 32, GREEN)).arrange(DOWN, buff=0.25).next_to(q1, DOWN, buff=0.4)
        self.go(s, 0, Write(q1), rt=0.8)
        self.wait(2.4); self.play(FadeIn(a1[0]), run_time=0.4)
        self.wait(1.4); self.play(FadeIn(a1[1]), run_time=0.4)
        a2 = VGroup(T("A trace: the full record of one turn.", 30, INK), T("Each step: a span, linked to its parent.", 30, INK)).arrange(DOWN, buff=0.25).next_to(a1, DOWN, buff=0.7)
        self.go(s, 1, FadeIn(a2[0]), rt=0.4)
        self.wait(2.0); self.play(FadeIn(a2[1]), run_time=0.4)
        nx = T("Next: numbers by default, and text by choice", 28, DIM).to_edge(DOWN, buff=0.45)
        self.go(s, 2, FadeIn(nx), rt=0.5)
        self.close(s)
        self.until(TL["duration"])
