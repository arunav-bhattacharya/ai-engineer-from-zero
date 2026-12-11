"""3Blue1Brown-style twin of "Your first call, and why it forgets" (w01d3-call), Manim CE with LaTeX.
Each scene waits for its narration lines by their start times in the timeline, and is padded to its exact length.
render: TIMELINE=.../w01d3-call.timeline.json manim -r 2560,1440 --fps 30 w01d3-call.manim.py Call"""
import json, os
from manim import *

TL = json.load(open(os.environ["TIMELINE"]))
SC = {s["id"]: s for s in TL["scenes"]}
BG, INK, DIM = "#0f1013", "#ece6da", "#6b6f7a"
BLUE, GREEN, RED, GOLD, VIOLET = "#58c4dd", "#83c167", "#fc6255", "#f0c674", "#b294f0"
config.background_color = BG

# Scripts write plain text with a little markup; tex() turns it into LaTeX, so "$5,000" stays a price, not math.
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


def hbar(label, p, color, unit=9.0, size=28, val=None):
    """One labelled horizontal bar: label | bar of length p * unit | value."""
    lab = T(label, size, INK)
    bar = Rectangle(width=max(0.04, p * unit), height=0.34, stroke_width=0, fill_color=color, fill_opacity=0.85)
    v = T(val if val is not None else f"{round(p * 100, 1)}%", size - 2, color)
    return lab, bar, v


class Call(Scene):
    def until(self, t):
        dt = t - self.renderer.time
        if dt > 1e-3:
            self.wait(dt)

    def line(self, sid, k):
        return SC[sid]["lines"][k]["start"]

    def go(self, sid, k, *anims, rt=0.8):
        t, lim = self.line(sid, k), SC[sid]["end"] - 1.65  # every line fully drawn by the scene end minus 1.6 s
        if anims:
            rt = min(rt, max(0.4, lim - t)); t = min(t, lim - rt)
        self.until(t)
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

    def rows(self, items, size=32, buff=0.28):
        return VGroup(*[T(t, size, c) for t, c in items]).arrange(DOWN, aligned_edge=LEFT, buff=buff)

    def chart(self, data, unit, x0=-2.2, top=1.6, step=0.62, size=28):
        """Bars that start at x0, one row per item: (label, p, color, shown value)."""
        labs, bars, vals = VGroup(), VGroup(), VGroup()
        for i, (label, p, col, val) in enumerate(data):
            lab, bar, v = hbar(label, p, col, unit, size, val)
            y = top - i * step
            lab.move_to([x0 - 0.3, y, 0], aligned_edge=RIGHT)
            bar.move_to([x0, y, 0], aligned_edge=LEFT)
            v.next_to(bar, RIGHT, buff=0.2)
            labs.add(lab); bars.add(bar); vals.add(v)
        return labs, bars, vals


    def arrow(self, a, b, color=INK):
        return Arrow(a.get_right(), b.get_left(), buff=0.12, color=color, stroke_width=3)
    def code(self, lines, size=28, color=INK):
        rows = VGroup(*[T(f"<tt>{l.lstrip()}</tt>", size, color) for l in lines]).arrange(DOWN, aligned_edge=LEFT, buff=0.16)
        for r, l in zip(rows, lines):
            r.shift(RIGHT * 0.12 * (len(l) - len(l.lstrip())))
        return rows

    def construct(self):
        # 1 · Shorter than what?
        s = "ask"; self.title(1, "Shorter than what?")
        me = node("your script", BLUE, w=2.6).shift(LEFT * 4.2 + UP * 1.2)
        llm = node("the model", VIOLET, w=2.6).shift(RIGHT * 4.2 + UP * 1.2)
        out = Arrow(me.get_right(), llm.get_left(), buff=0.12, color=GOLD, stroke_width=3).shift(UP * 0.18)
        back = Arrow(llm.get_left(), me.get_right(), buff=0.12, color=BLUE, stroke_width=3).shift(DOWN * 0.18)
        q1 = T("“What is a late fee?”", 30, GOLD).next_to(out, UP, buff=0.2)
        a1 = T("one answer", 30, BLUE).next_to(back, DOWN, buff=0.2)
        self.go(s, 0, FadeIn(me), FadeIn(llm), GrowArrow(out), FadeIn(q1))
        self.play(GrowArrow(back), FadeIn(a1), run_time=0.7)
        q2 = T("you:  “Make it shorter.”", 36, GOLD).shift(DOWN * 0.7)
        a2 = T("model:  “Shorter than what?”", 36, RED).next_to(q2, DOWN, buff=0.35)
        self.go(s, 1, FadeIn(q2, shift=RIGHT * 0.2))
        self.wait(1.4); self.play(FadeIn(a2, shift=RIGHT * 0.2), run_time=0.6)
        rude = T("Is the model rude? Or does it forget you?", 38, VIOLET).to_edge(DOWN, buff=0.8)
        self.go(s, 2, Write(rude))
        self.close(s)

        # 2 · A web request
        s = "post"; self.title(2, "A web request")
        lib = node("the client library", BLUE, w=4.0, h=0.9).to_edge(UP, buff=1.4)
        self.go(s, 0, FadeIn(lib))
        req = self.code(["POST localhost:11434/v1/chat/completions", "a JSON body: the model, the messages"], 28, GOLD).next_to(lib, DOWN, buff=0.6)
        hid = T("nothing else is hidden", 30, GREEN).next_to(req, DOWN, buff=0.35)
        self.go(s, 1, FadeIn(req, shift=UP * 0.2))
        self.wait(2.0); self.play(FadeIn(hid), run_time=0.6)
        pr = self.rows([("prints: the reply", INK), ("prints: the token counts", INK), ("prints: the time", INK)], 30, 0.22).next_to(hid, DOWN, buff=0.6)
        self.go(s, 2, LaggedStart(*[FadeIn(r, shift=RIGHT * 0.2) for r in pr], lag_ratio=0.5), rt=1.4)
        self.close(s)

        # 3 · Line by line
        s = "lines"; self.title(3, "Line by line")
        src = self.code([
            "client = OpenAI(base_url='http://localhost:11434/v1',",
            "    api_key='ollama')",
            "messages = [",
            "    {'role': 'system', 'content': the standing rules},",
            "    {'role': 'user', 'content': the question},",
            "]",
        ], 26).to_edge(UP, buff=1.3).to_edge(LEFT, buff=1.2)
        self.go(s, 0, FadeIn(src))
        h1 = SurroundingRectangle(src[0], color=GREEN, buff=0.08)
        n1 = T("points the client at Ollama, and not at the servers of OpenAI", 28, GREEN).next_to(src, DOWN, buff=0.7).to_edge(LEFT, buff=1.2)
        self.go(s, 1, Create(h1), FadeIn(n1))
        h2 = SurroundingRectangle(src[1], color=GOLD, buff=0.08)
        n2 = T("a dummy: the client needs a value, and Ollama ignores it", 28, GOLD).next_to(n1, DOWN, buff=0.3).align_to(n1, LEFT)
        self.go(s, 2, ReplacementTransform(h1, h2), FadeIn(n2))
        h3 = SurroundingRectangle(src[2:6], color=VIOLET, buff=0.14)
        n3 = T("messages: a list of turns. system: the standing rules. user: the question.", 28, VIOLET).next_to(n2, DOWN, buff=0.3).align_to(n1, LEFT)
        self.go(s, 3, ReplacementTransform(h2, h3), FadeIn(n3))
        self.close(s)

        # 4 · The response
        s = "reply"; self.title(4, "The response")
        js = self.code([
            "{ 'choices': [ { 'message': { 'content': the reply } } ],",
            "  'usage': { 'prompt_tokens': ..., 'completion_tokens': ... } }",
        ], 26).to_edge(UP, buff=1.5)
        self.go(s, 0, FadeIn(js))
        h1 = SurroundingRectangle(js[0], color=GREEN, buff=0.08)
        p1 = T("<tt>choices[0].message.content</tt>  →  the reply text", 30, GREEN).next_to(js, DOWN, buff=0.7)
        p1b = T("choices is a list: you get one reply by default", 26, DIM).next_to(p1, DOWN, buff=0.2)
        self.go(s, 1, Create(h1), FadeIn(p1))
        self.wait(3.0); self.play(FadeIn(p1b), run_time=0.6)
        h2 = SurroundingRectangle(js[1], color=GOLD, buff=0.08)
        u = self.rows([("<tt>prompt_tokens</tt>: the input", GOLD), ("<tt>completion_tokens</tt>: the output", GOLD)], 30, 0.22).next_to(p1b, DOWN, buff=0.5)
        self.go(s, 2, ReplacementTransform(h1, h2), FadeIn(u))
        w = T("Watch these two numbers in every lesson.", 34, VIOLET).to_edge(DOWN, buff=0.7)
        self.go(s, 3, Write(w))
        self.close(s)

        # 5 · A help line
        s = "agent"; self.title(5, "A help line")
        you = node("you", GOLD, w=1.8).shift(LEFT * 4.6 + UP * 1.4)
        a1 = node("agent 1", BLUE, w=2.2).shift(RIGHT * 0.4 + UP * 2.1)
        a2 = node("agent 2", BLUE, w=2.2).shift(RIGHT * 0.4 + UP * 0.7)
        c1 = Arrow(you.get_right(), a1.get_left(), buff=0.12, color=INK, stroke_width=3)
        c2 = Arrow(you.get_right(), a2.get_left(), buff=0.12, color=INK, stroke_width=3)
        nb = self.rows([("a new agent every call", RED), ("nobody keeps notes", RED)], 28, 0.18).next_to(VGroup(a1, a2), RIGHT, buff=0.6)
        self.go(s, 0, FadeIn(you), FadeIn(a1), GrowArrow(c1))
        self.play(FadeIn(a2), GrowArrow(c2), FadeIn(nb), run_time=0.8)
        say = T("“Make it shorter.”  →  agent 2: “Shorter than what?”", 30, GOLD).shift(DOWN * 0.4)
        story = T("so you tell the whole story again", 28, DIM).next_to(say, DOWN, buff=0.2)
        self.go(s, 1, FadeIn(say)); self.wait(2.4); self.play(FadeIn(story), run_time=0.6)
        mp = self.rows([("each agent = one call to the model", VIOLET), ("the story, told again = the history your code sends", VIOLET)], 28, 0.2).next_to(story, DOWN, buff=0.4)
        self.go(s, 2, FadeIn(mp[0])); self.wait(2.0); self.play(FadeIn(mp[1]), run_time=0.5)
        st = T("Stateless", 52, GREEN).to_edge(DOWN, buff=0.85)
        sd = T("each call starts fresh; the server keeps nothing", 28, INK).next_to(st, DOWN, buff=0.15)
        self.go(s, 3, Write(st), FadeIn(sd))
        self.close(s)

        # 6 · Make a guess
        s = "guess"; self.title(6, "Make a guess")
        h = T("What must the second request carry? Pause, and make a guess.", 34, VIOLET).to_edge(UP, buff=1.3)
        self.go(s, 0, Write(h))
        msgs = VGroup(
            node("system: the standing rules", DIM, w=6.4, h=0.66, size=26),
            node("user: What is a late fee?", GOLD, w=6.4, h=0.66, size=26),
            node("assistant: the first answer, saved by your code", BLUE, w=6.4, h=0.66, size=26),
            node("user: Make it shorter.", GOLD, w=6.4, h=0.66, size=26),
        ).arrange(DOWN, buff=0.14).next_to(h, DOWN, buff=0.55)
        four = T("four messages", 30, GREEN).next_to(msgs, LEFT, buff=0.4)
        self.go(s, 1, LaggedStart(*[FadeIn(m, shift=RIGHT * 0.2) for m in msgs], lag_ratio=0.5), FadeIn(four), rt=2.2)
        ok = T("with the history: “make it shorter” works", 30, GREEN).next_to(msgs, DOWN, buff=0.45)
        no = T("without it: the model sees three words, and nothing else", 30, RED).next_to(ok, DOWN, buff=0.2)
        self.go(s, 2, FadeIn(ok)); self.wait(1.8); self.play(FadeIn(no), run_time=0.6)
        self.close(s)

        # 7 · Two costs
        s = "cost"; self.title(7, "Two costs")
        h = T("Sending the history again has two costs.", 36, INK).to_edge(UP, buff=1.05)
        self.go(s, 0, Write(h))
        data = [("call 1", 0.10, GOLD, ""), ("call 2", 0.22, GOLD, ""), ("call 3", 0.36, GOLD, ""), ("call 4", 0.52, GOLD, "")]
        labs, bars, vals = self.chart(data, 9.0, x0=-3.0, top=1.75, step=0.42, size=26)
        cap = T("input tokens per call (shape only, no real numbers)", 24, DIM).next_to(bars, DOWN, buff=0.25).align_to(bars, LEFT)
        one = T("1 · every turn is billed as input again: slower, and more cost", 28, GOLD).next_to(cap, DOWN, buff=0.35).align_to(labs, LEFT)
        self.go(s, 1, FadeIn(labs), LaggedStart(*[GrowFromEdge(b, LEFT) for b in bars], lag_ratio=0.35), FadeIn(cap), rt=1.6)
        self.play(FadeIn(one), run_time=0.5)
        parts = [("system", VIOLET, 1.5), ("turn 1", BLUE, 1.25), ("turn 2", BLUE, 1.25), ("turn 3", BLUE, 1.25), ("turn 4", BLUE, 1.25), ("newest", GREEN, 1.5)]
        row = VGroup(*[node(t, c, w=w, h=0.6, size=24) for t, c, w in parts]).arrange(RIGHT, buff=0.08).next_to(one, DOWN, buff=0.5)
        row.set_x(0)
        self.go(s, 2, LaggedStart(*[FadeIn(p) for p in row], lag_ratio=0.15), rt=1.0)
        xs = VGroup(*[Cross(row[i], stroke_color=RED, stroke_width=4) for i in (1, 2)])
        two = T("2 · too long: the oldest turns drop, with no warning", 28, RED).next_to(row, DOWN, buff=0.3)
        self.wait(3.2); self.play(Create(xs), row[1].animate.set_opacity(0.3), row[2].animate.set_opacity(0.3), FadeIn(two), run_time=0.8)
        rule = T("The model remembers nothing. Your code keeps the history.", 30, VIOLET).to_edge(DOWN, buff=0.45)
        self.go(s, 3, FadeIn(rule))
        self.close(s)

        # 8 · The moral
        s = "moral"; self.title(8, "The moral")
        h = T("Is the model rude?", 40, INK).to_edge(UP, buff=1.3)
        a = T("No. It is stateless.", 44, GREEN).next_to(h, DOWN, buff=0.35)
        self.go(s, 0, Write(h)); self.play(FadeIn(a), run_time=0.6)
        r = self.rows([("the reply: <tt>choices[0].message.content</tt>", BLUE), ("the token counts: <tt>usage</tt>", GOLD)], 32, 0.25).next_to(a, DOWN, buff=0.6)
        self.go(s, 1, FadeIn(r))
        mem = T("Chat memory is a list that your code keeps, and sends again on every call.", 30, VIOLET).next_to(r, DOWN, buff=0.6)
        self.go(s, 2, Write(mem))
        nx = T("Next: that list meets a size limit, smaller than you expect.", 28, DIM).to_edge(DOWN, buff=0.6)
        self.go(s, 3, FadeIn(nx))
        self.close(s)
