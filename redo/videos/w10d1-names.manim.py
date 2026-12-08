"""3Blue1Brown-style twin of "Shared span names, and whether to record the text" (w10d1-names), Manim CE with LaTeX.
Each scene waits for its narration lines by their start times in the timeline, and is padded to its exact length.
render: TIMELINE=.../w10d1-names.timeline.json manim -r 2560,1440 --fps 30 w10d1-names.manim.py SpanNames"""
import json, os
from manim import *

TL = json.load(open(os.environ["TIMELINE"]))
SC = {s["id"]: s for s in TL["scenes"]}
BG, INK, DIM = "#0f1013", "#ece6da", "#6b6f7a"
BLUE, GREEN, RED, GOLD, VIOLET = "#58c4dd", "#83c167", "#fc6255", "#f0c674", "#b294f0"
config.background_color = BG

# Scripts write plain text with a little markup; tex() turns it into LaTeX, so "$84.20" stays a price, not math.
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


def arrow(a, b, color=INK, buff=0.12):
    return Arrow(a.get_right() if a.get_x() < b.get_x() else a.get_left(), b.get_left() if a.get_x() < b.get_x() else b.get_right(),
                 buff=buff, stroke_width=4, color=color, max_tip_length_to_length_ratio=0.12)


def down(a, b, color=INK, buff=0.12):
    return Arrow(a.get_bottom(), b.get_top(), buff=buff, stroke_width=4, color=color, max_tip_length_to_length_ratio=0.12)


class SpanNames(Scene):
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
        ln = lambda a, b, c=DIM: Arrow(a, b, buff=0.15, stroke_width=4, color=c, max_tip_length_to_length_ratio=0.18)
        # 1 · The question
        s = "ask"; self.title(1, "The question")
        bot, sp, phx = node("bill-pay bot", BLUE, w=2.6), node("spans", VIOLET, w=1.9), node("Phoenix: your laptop", GREEN, w=3.7)
        row = VGroup(bot, sp, phx).arrange(RIGHT, buff=1.0).shift(UP * 1.2)
        a1, a2 = ch(bot, sp), ch(sp, phx)
        lfu = node("Langfuse: the team", GOLD, w=3.7).next_to(phx, DOWN, buff=0.9)
        a3 = ln(sp.get_bottom(), lfu.get_left(), GOLD)
        self.go(s, 0, FadeIn(row), GrowArrow(a1), GrowArrow(a2), rt=0.8)
        self.travel([a1], VIOLET, 0.6); self.travel([a2], VIOLET, 0.6)
        self.go(s, 1, FadeIn(lfu), GrowArrow(a3), rt=0.6)
        self.travel([a3], VIOLET, 0.6)
        q = VGroup(T("Can Langfuse read your spans?", 34, GOLD), T("What text do your spans keep?", 34, GOLD)).arrange(DOWN, buff=0.3).to_edge(DOWN, buff=0.6)
        self.go(s, 2, rt=0)
        self.wait(1.0); self.play(Write(q[0]), run_time=0.8)
        self.wait(0.8); self.play(Write(q[1]), run_time=0.8)
        self.close(s)

        # 2 · The parcel label
        s = "label"; self.title(2, "The parcel label")
        hd = T("A parcel depot: the same fields, in the same places", 34, GOLD).to_edge(UP, buff=1.0)
        lab = VGroup(*[T(f, 30, INK) for f in ("from", "to", "weight")]).arrange(DOWN, aligned_edge=LEFT, buff=0.28)
        box = SurroundingRectangle(lab, buff=0.35, color=GOLD, corner_radius=0.12)
        label = VGroup(box, lab, T("LABEL", 22, GOLD).next_to(box, UP, buff=0.12)).shift(LEFT * 4.2 + DOWN * 0.2)
        dA, dB = node("Depot A", BLUE, w=2.3), node("Depot B", GREEN, w=2.3)
        dA.move_to(LEFT * 0.4 + UP * 0.8); dB.move_to(LEFT * 0.4 + DOWN * 1.2)
        aA, aB = ln(box.get_right(), dA.get_left()), ln(box.get_right(), dB.get_left())
        self.go(s, 0, Write(hd), rt=0.8)
        self.wait(0.6); self.play(FadeIn(label), run_time=0.6)
        self.go(s, 1, FadeIn(dA), FadeIn(dB), GrowArrow(aA), GrowArrow(aB), rt=0.7)
        self.travel([aA, aB], GOLD, 0.8)
        rows = [("the label fields", "the span names", VIOLET), ("the shared layout", "the conventions", VIOLET), ("each depot", "a backend", VIOLET)]
        table = VGroup(*[VGroup(T(a, 28, INK), T("→", 28, DIM), T(b, 28, c)).arrange(RIGHT, buff=0.3) for a, b, c in rows])
        table.arrange(DOWN, aligned_edge=LEFT, buff=0.35).move_to(RIGHT * 4.0 + DOWN * 0.2)
        self.go(s, 2, rt=0)
        self.wait(1.0); self.play(FadeIn(table[0], shift=RIGHT * 0.15), run_time=0.4)
        self.wait(1.3); self.play(FadeIn(table[1], shift=RIGHT * 0.15), run_time=0.4)
        self.wait(1.3); self.play(FadeIn(table[2], shift=RIGHT * 0.15), run_time=0.4)
        brk = VGroup(T("a label layout: the same for years", 28, GREEN), T("these names: they can still change", 28, RED)).arrange(DOWN, buff=0.25).to_edge(DOWN, buff=0.45)
        self.go(s, 3, rt=0)
        self.wait(1.4); self.play(FadeIn(brk[0]), run_time=0.4)
        self.wait(1.4); self.play(FadeIn(brk[1]), run_time=0.4)
        self.close(s)

        # 3 · The shared names
        s = "names"; self.title(3, "The shared names")
        hd = T("OpenTelemetry: the GenAI semantic conventions", 34, GOLD).to_edge(UP, buff=1.0)
        def pair(op, rest, what):
            a, b = T(f"<tt>{op}</tt>", 34, VIOLET), T(f"<tt>{rest}</tt>", 34, BLUE)
            g = VGroup(a, b).arrange(RIGHT, buff=0.3)
            la, lb = T("operation", 22, DIM).next_to(a, DOWN, buff=0.15), T(what, 22, DIM).next_to(b, DOWN, buff=0.15)
            return VGroup(g, la, lb)
        p1, p2 = pair("chat", "qwen3.5:4b", "the model"), pair("execute_tool", "get_payment_status", "the tool")
        pp = VGroup(p1, p2).arrange(DOWN, buff=0.5).next_to(hd, DOWN, buff=0.6)
        must = VGroup(T("must carry:", 28, DIM), T("<tt>gen_ai.operation.name</tt>", 28, GREEN), T("<tt>gen_ai.provider.name</tt>", 28, GREEN)).arrange(RIGHT, buff=0.4).next_to(pp, DOWN, buff=0.6)
        also = T("also recommended: the model · tokens in and out", 28, GOLD).next_to(must, DOWN, buff=0.4)
        self.go(s, 0, Write(hd), rt=0.8)
        self.go(s, 1, FadeIn(p1), rt=0.5)
        self.wait(1.8); self.play(FadeIn(p2), run_time=0.5)
        self.go(s, 2, FadeIn(must[0]), rt=0.3)
        self.wait(1.2); self.play(FadeIn(must[1]), run_time=0.4)
        self.wait(0.8); self.play(FadeIn(must[2]), run_time=0.4)
        self.go(s, 3, FadeIn(also), rt=0.5)
        self.close(s)

        # 4 · The catch
        s = "catch"; self.title(4, "The catch")
        nm = T("<tt>gen_ai.*</tt>", 54, VIOLET).shift(UP * 1.7 + LEFT * 2.0)
        tag = T("Development status", 32, RED).next_to(nm, RIGHT, buff=0.6)
        chg = T("a name can change between releases", 30, INK).next_to(VGroup(nm, tag), DOWN, buff=0.4)
        repo = VGroup(T("June 2026: moved into its own repo", 30, INK), T("no tagged release yet", 30, RED)).arrange(DOWN, buff=0.25).next_to(chg, DOWN, buff=0.6)
        rule = T("<b>Link the repo. Do not pin a version.</b>", 34, GREEN).next_to(repo, DOWN, buff=0.6)
        lag = T("Tools lag behind the spec: check what your backend reads.", 28, VIOLET).to_edge(DOWN, buff=0.5)
        self.go(s, 0, rt=0)
        self.wait(0.6); self.play(Write(nm), run_time=0.6)
        self.wait(0.6); self.play(FadeIn(tag), run_time=0.4)
        self.wait(1.0); self.play(FadeIn(chg), run_time=0.4)
        self.go(s, 1, FadeIn(repo[0]), rt=0.4)
        self.wait(2.4); self.play(FadeIn(repo[1]), run_time=0.4)
        self.go(s, 2, Write(rule), rt=0.8)
        self.go(s, 3, FadeIn(lag), rt=0.5)
        self.close(s)

        # 5 · Make a guess
        s = "predict"; self.title(5, "Make a guess")
        hd = T("The conventions: prompt capture stays off until you opt in", 32, INK).to_edge(UP, buff=1.0)
        sp_, qk = node("Spring AI", BLUE, w=3.6, h=1.0), node("Quarkus Langfuse extension", BLUE, w=5.2, h=1.0)
        fw = VGroup(sp_, qk).arrange(RIGHT, buff=1.0).shift(UP * 0.6)
        q = T("Which one records the prompt for you?", 34, GOLD).to_edge(DOWN, buff=0.9)
        self.go(s, 0, Write(hd), rt=0.8)
        self.go(s, 1, rt=0)
        self.wait(1.6); self.play(FadeIn(fw), run_time=0.6)
        self.wait(1.4); self.play(Write(q), run_time=0.8)
        on = T("capture on: the prompt · the reply · tool arguments", 28, RED).next_to(fw, DOWN, buff=0.6)
        self.go(s, 2, qk[0].animate.set_stroke(RED).set_fill(RED, 0.15), FadeOut(q), rt=0.5)
        self.play(FadeIn(on), run_time=0.4)
        off = T("prompt logging off · its docs warn about sensitive data", 28, GREEN).next_to(on, DOWN, buff=0.35)
        self.go(s, 3, sp_[0].animate.set_stroke(GREEN).set_fill(GREEN, 0.15), rt=0.5)
        self.play(FadeIn(off), run_time=0.4)
        self.close(s)

        # 6 · The guardrail
        s = "guard"; self.title(6, "The guardrail")
        say = T("“Was card 4111 1111 1111 1111 charged twice?”", 34, GOLD).to_edge(UP, buff=1.0)
        s1, s2 = node("agent span", VIOLET, w=3.0), node("chat span", VIOLET, w=3.0)
        spans = VGroup(s1, s2).arrange(RIGHT, buff=1.2).shift(UP * 0.6)
        n1, n2 = [T("4111 1111 1111 1111", 26, RED).next_to(x, DOWN, buff=0.2) for x in (s1, s2)]
        two = T("with capture on: the number in 2 spans", 28, RED).next_to(VGroup(n1, n2), DOWN, buff=0.35)
        self.go(s, 0, Write(say), rt=0.9)
        self.wait(0.6); self.play(FadeIn(spans), run_time=0.5)
        self.play(FadeIn(n1), FadeIn(n2), run_time=0.5)
        self.wait(0.4); self.play(FadeIn(two), run_time=0.4)
        g = VGroup(T("Always: token counts and ids.", 32, GREEN), T("The text: only after masking.", 32, GREEN)).arrange(DOWN, aligned_edge=LEFT, buff=0.3).next_to(two, DOWN, buff=0.5)
        self.go(s, 1, FadeIn(g[0], shift=RIGHT * 0.1), rt=0.5)
        nx = T("PII and privacy builds the masking", 26, DIM).to_edge(DOWN, buff=0.4)
        self.go(s, 2, FadeIn(g[1], shift=RIGHT * 0.1), rt=0.5)
        self.wait(1.6); self.play(FadeIn(nx), run_time=0.4)
        self.close(s)

        # 7 · The moral
        s = "moral"; self.title(7, "The moral")
        q1 = T("Can Langfuse read your spans?", 34).to_edge(UP, buff=1.2)
        a1 = VGroup(T("Yes, through the shared names.", 32, GREEN), T("But expect the names to change.", 32, GOLD)).arrange(DOWN, buff=0.25).next_to(q1, DOWN, buff=0.4)
        q2 = T("What text do your spans keep?", 34).next_to(a1, DOWN, buff=0.7)
        a2 = T("Only text that you mask first.", 32, GREEN).next_to(q2, DOWN, buff=0.35)
        self.go(s, 0, Write(q1), rt=0.8)
        self.wait(2.2); self.play(FadeIn(a1[0]), run_time=0.4)
        self.wait(1.2); self.play(FadeIn(a1[1]), run_time=0.4)
        self.go(s, 1, Write(q2), rt=0.8)
        self.wait(0.6); self.play(FadeIn(a2), run_time=0.4)
        nx = T("Next: where the spans go", 28, DIM).to_edge(DOWN, buff=0.45)
        self.go(s, 2, FadeIn(nx), rt=0.5)
        self.close(s)
        self.until(TL["duration"])
