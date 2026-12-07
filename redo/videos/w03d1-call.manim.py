"""3Blue1Brown-style twin of "What a model call is, and where the key lives" (w03d1-call), Manim CE with LaTeX.
Each scene waits for its narration lines by their start times in the timeline, and is padded to its exact length.
render: TIMELINE=.../w03d1-call.timeline.json manim -r 2560,1440 --fps 30 w03d1-call.manim.py ModelCall"""
import json, os
from manim import *

TL = json.load(open(os.environ["TIMELINE"]))
SC = {s["id"]: s for s in TL["scenes"]}
BG, INK, DIM = "#0f1013", "#ece6da", "#6b6f7a"
BLUE, GREEN, RED, GOLD, VIOLET = "#58c4dd", "#83c167", "#fc6255", "#f0c674", "#b294f0"
config.background_color = BG

# Scripts write plain text with a little markup; tex() turns it into LaTeX, so "$5" stays a price, not math.
TEX_ESC = {"\\": r"\textbackslash{}", "&": r"\&", "%": r"\%", "$": r"\$", "#": r"\#", "_": r"\_",
           "{": r"\{", "}": r"\}", "~": r"\textasciitilde{}", "^": r"\textasciicircum{}"}
TEX_SUB = [("<b>", r"\textbf{"), ("</b>", "}"), ("<i>", r"\emph{"), ("</i>", "}"), ("<tt>", r"\texttt{"), ("</tt>", "}"),
           ("“", "``"), ("”", "''"), ("’", "'"), ("→", r"$\rightarrow$"), ("←", r"$\leftarrow$"), ("⇒", r"$\Rightarrow$"), ("    ", r"\quad ")]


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


class ModelCall(Scene):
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

    def travel(self, a, color=GOLD, rt=0.9):  # a dot along an arrow
        d = Dot(color=color, radius=0.1).move_to(a.get_start())
        self.add(d)
        self.play(MoveAlongPath(d, Line(a.get_start(), a.get_end())), run_time=rt)
        self.remove(d)

    def construct(self):
        # 1 · The question
        s = "ask"; self.title(1, "The question")
        lead, you = person(GOLD), person(BLUE)
        VGroup(lead, you).arrange(RIGHT, buff=2.4).shift(LEFT * 3 + DOWN * 0.6)
        names = VGroup(T("team lead", 26).next_to(lead, DOWN), T("you", 26).next_to(you, DOWN))
        say = T("“Call a model from your own code.”", 32, GOLD).next_to(lead, UP, buff=0.6).shift(RIGHT * 1.2)
        self.go(s, 0, FadeIn(lead), FadeIn(you), FadeIn(names), Write(say))
        big = T("a big new skill?", 36, DIM).next_to(you, RIGHT, buff=1.2)
        self.go(s, 1, FadeIn(big, shift=RIGHT * 0.2))
        model = node("Model", BLUE).move_to(RIGHT * 4 + DOWN * 0.6)
        q = T(r"What happens when your code calls a model?", 42).to_edge(UP, buff=1.2)
        self.go(s, 2, FadeOut(big), FadeIn(model), Write(q))
        a = DashedLine(you.get_right(), model.get_left(), color=GOLD, dash_length=0.15)
        self.play(Create(a), run_time=0.8)
        self.close(s)

        # 2 · One web request
        s = "request"; self.title(2, "One web request")
        code, svc = node("Your code", GREEN, w=2.6), node("A web service", BLUE, w=3.0)
        VGroup(code, svc).arrange(RIGHT, buff=4.2).shift(UP * 0.4)
        a1 = arrow(code, svc)
        self.go(s, 0, FadeIn(code), FadeIn(svc), GrowArrow(a1))
        self.travel(a1)
        back = T("answer", 30, GREEN).next_to(a1, DOWN, buff=0.3)
        self.go(s, 1, FadeIn(back))
        claude = node("Claude API", VIOLET, w=3.0).move_to(svc)
        tag = T("one web request, with JSON inside", 34, VIOLET).to_edge(UP, buff=1.2)
        self.go(s, 2, ReplacementTransform(svc, claude), Write(tag))
        body = T("<tt>model</tt> · <tt>max_tokens</tt> · <tt>messages</tt>", 30, GOLD).next_to(a1, UP, buff=0.35)
        self.go(s, 3, FadeOut(back), FadeIn(body, shift=UP * 0.15))
        reply = T("content blocks · <tt>stop_reason</tt> · <tt>usage</tt>", 30, GREEN).next_to(a1, DOWN, buff=0.35)
        self.go(s, 4, FadeIn(reply, shift=DOWN * 0.15))
        key = T("API key: the owner of the key pays", 32, RED).to_edge(DOWN, buff=0.9)
        self.go(s, 5, Write(key), Indicate(code, color=RED))
        self.close(s)

        # 3 · The bill
        s = "bill"; self.title(3, "The bill")
        q = T("The question, the answer, or both?", 42).to_edge(UP, buff=1.2)
        self.go(s, 0, Write(q))
        code, claude = node("Your code", GREEN, w=2.6), node("Claude API", VIOLET, w=3.0)
        VGroup(code, claude).arrange(RIGHT, buff=4.2).shift(DOWN * 0.2)
        a1 = arrow(code, claude)
        tin, tout = T("tokens in", 32, GOLD).next_to(a1, UP, buff=0.3), T("tokens out", 32, GREEN).next_to(a1, DOWN, buff=0.3)
        self.go(s, 1, FadeIn(code), FadeIn(claude), GrowArrow(a1), FadeIn(tin), FadeIn(tout), Transform(q, T("Both.", 42).to_edge(UP, buff=1.2)))
        n_in, n_out = T("15 tokens in", 32, GOLD).move_to(tin), T("12 tokens out", 32, GREEN).move_to(tout)
        self.go(s, 2, Transform(tin, n_in), Transform(tout, n_out))
        price = T("Every call has a price.", 40, INK).to_edge(DOWN, buff=1.0)
        self.go(s, 3, Write(price))
        self.close(s)

        # 4 · Three providers
        s = "providers"; self.title(4, "Three providers")
        code = node("Your code", GREEN, w=2.6)
        ol, cl, oa = node("Ollama", GREEN, w=2.2), node("Claude", VIOLET, w=2.2), node("OpenAI", BLUE, w=2.2)
        VGroup(ol, cl, oa).arrange(RIGHT, buff=1.4).shift(DOWN * 1.2)
        code.shift(UP * 1.4)
        arr = [Arrow(code.get_bottom(), n.get_top(), buff=0.15, stroke_width=4, color=INK, max_tip_length_to_length_ratio=0.12) for n in (ol, cl, oa)]
        self.go(s, 0, FadeIn(code), *[FadeIn(n) for n in (ol, cl, oa)], *[GrowArrow(a) for a in arr], rt=1.0)
        free = T("free · private · a bit slower", 26, GREEN).next_to(ol, DOWN, buff=0.3)
        self.go(s, 1, Write(free), Indicate(ol, color=GREEN))
        paid = VGroup(T("paid · its own SDK", 26, VIOLET).next_to(cl, DOWN, buff=0.3), T("paid · its own SDK", 26, BLUE).next_to(oa, DOWN, buff=0.3))
        self.go(s, 2, FadeIn(paid))
        pkg = T("the <tt>openai</tt> package talks to both", 32, GOLD).to_edge(DOWN, buff=0.5)
        self.go(s, 3, Write(pkg), arr[0].animate.set_color(GOLD), arr[2].animate.set_color(GOLD))
        self.close(s)

        # 5 · The quick way
        s = "paste"; self.title(5, "The quick way")
        code, git, anyone = node("Your code", GREEN, w=2.6), node("Git history", VIOLET, w=2.8), person(RED)
        VGroup(code, git, anyone).arrange(RIGHT, buff=1.8).shift(UP * 0.2)
        line = T("<tt>api_key=\"sk-ant-...\"</tt>", 30, RED).next_to(code, UP, buff=0.4)
        self.go(s, 0, FadeIn(code), Write(line))
        a1 = arrow(code, git)
        cm = T("commit", 26, GOLD).next_to(a1, UP, buff=0.2)
        self.go(s, 1, GrowArrow(a1), FadeIn(git), FadeIn(cm))
        self.travel(a1, RED)
        gone = T("line deleted", 30, GREEN).move_to(line)
        self.go(s, 2, Transform(line, gone))
        still = T("the key stays in history", 30, RED).next_to(git, DOWN, buff=0.4)
        a2 = arrow(git, anyone, RED)
        self.go(s, 3, Write(still), GrowArrow(a2), FadeIn(anyone), FadeIn(T("anyone with the repo", 24, RED).next_to(anyone, DOWN, buff=0.2)))
        well = T(r"Well. Not the quick win we wanted.", 36, DIM).to_edge(DOWN, buff=0.6)
        self.go(s, 4, FadeIn(well))
        self.close(s)

        # 6 · A company card
        s = "card"; self.title(6, "A company card")
        drawer, clerk, till = node("Locked drawer", GOLD, w=3.0), person(GREEN), node("Till", BLUE, w=2.0)
        row = VGroup(drawer, clerk, till).arrange(RIGHT, buff=1.8).shift(UP * 1.3)
        cname = T("clerk", 26).next_to(clerk, DOWN, buff=0.15)
        self.go(s, 0, FadeIn(drawer))
        tape = T("never taped to the screen", 28, RED).next_to(drawer, DOWN, buff=0.35)
        self.go(s, 1, FadeIn(tape))
        a1, a2 = arrow(drawer, clerk), arrow(clerk, till)
        self.go(s, 2, FadeOut(tape), FadeIn(clerk), FadeIn(cname), GrowArrow(a1), GrowArrow(a2), FadeIn(till))
        self.travel(a1, VIOLET, 0.7); self.travel(a2, VIOLET, 0.7)
        maps = [(r"drawer", r"the Keychain"), (r"clerk", r"direnv"), (r"till", r"the SDK"), (r"your code", r"never touches the key")]
        table = VGroup(*[VGroup(T(a, 32, GOLD), T("→", 32, DIM), T(b, 32)) for a, b in maps])
        w = max(r[0].width for r in table)
        for r in table:  # arrows in one column
            r[1].next_to(r[0], RIGHT, buff=0.35 + w - r[0].width); r[2].next_to(r[1], RIGHT, buff=0.35)
        table.arrange(DOWN, aligned_edge=LEFT, buff=0.26).to_edge(DOWN, buff=0.5)
        for k in range(4):
            self.go(s, 3 + k, FadeIn(table[k], shift=RIGHT * 0.2), rt=0.6)
        self.close(s)

        # 7 · A limit on the card
        s = "limit"; self.title(7, "A limit on the card")
        hd = T("Give your key a limit too.", 42).to_edge(UP, buff=1.2)
        self.go(s, 0, Write(hd))
        code = node("Your code", GREEN, w=2.6).shift(LEFT * 4.2)
        g1, g2 = node("limit", GOLD, w=1.6, h=0.7, size=26), node("limit", GOLD, w=1.6, h=0.7, size=26)
        cl, oa = node("Claude", VIOLET, w=2.2), node("OpenAI", BLUE, w=2.2)
        VGroup(g1, cl).arrange(RIGHT, buff=1.4).move_to(RIGHT * 1.6 + UP * 0.9)
        VGroup(g2, oa).arrange(RIGHT, buff=1.4).move_to(RIGHT * 1.6 + DOWN * 1.1)
        c1, c2 = Arrow(code.get_right(), g1.get_left(), buff=0.12, stroke_width=4, color=INK), Arrow(code.get_right(), g2.get_left(), buff=0.12, stroke_width=4, color=INK)
        d1, d2 = arrow(g1, cl), arrow(g2, oa)
        self.go(s, 1, FadeIn(code), FadeIn(g1), FadeIn(g2), FadeIn(cl), FadeIn(oa), GrowArrow(c1), GrowArrow(c2), GrowArrow(d1), GrowArrow(d2), rt=1.0)
        e1, e2 = T("past it: HTTP 400", 28, RED).next_to(cl, RIGHT, buff=0.3), T("past it: HTTP 429, not instant", 28, RED).next_to(oa, DOWN, buff=0.3)
        self.go(s, 2, Write(e1), Write(e2), d1.animate.set_color(RED), d2.animate.set_color(RED))
        run = T("runaway loop → a failed call", 34, GOLD).move_to(hd)
        self.go(s, 3, Transform(hd, run))
        self.travel(c1, RED, 0.5); self.travel(c1, RED, 0.5)
        leak = T("Leak? Revoke it first. Then store the new key in the Keychain.", 30, INK).to_edge(DOWN, buff=0.5)
        self.go(s, 4, Write(leak), rt=1.0)
        self.close(s)

        # 8 · The moral
        s = "moral"; self.title(8, "The moral")
        q = T(r"What happens when your code calls a model?", 42).to_edge(UP, buff=1.2)
        self.go(s, 0, Write(q))
        m1 = T(r"One web request, with JSON inside.", 38, VIOLET).shift(UP * 0.8)
        self.go(s, 1, FadeIn(m1, shift=UP * 0.2))
        m2 = T(r"One key, from the environment.", 38, GREEN).next_to(m1, DOWN, buff=0.5)
        self.go(s, 2, FadeIn(m2, shift=UP * 0.2))
        m3 = T(r"One bill, counted in tokens.", 38, GOLD).next_to(m2, DOWN, buff=0.5)
        self.go(s, 3, FadeIn(m3, shift=UP * 0.2))
        nx = T(r"Next: three lines that break", 30, DIM).to_edge(DOWN, buff=0.5)
        self.go(s, 4, FadeIn(nx))
        self.close(s)
        self.until(TL["duration"])
