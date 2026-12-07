"""3Blue1Brown-style twin of "One tool round trip, step by step" (w08d1-roundtrip), Manim CE with LaTeX.
Each scene waits for its narration lines by their start times in the timeline, and is padded to its exact length.
render: TIMELINE=.../w08d1-roundtrip.timeline.json manim -r 2560,1440 --fps 30 w08d1-roundtrip.manim.py ToolRoundTrip"""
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


def varrow(a, b, color=INK, buff=0.12):  # top to bottom, or bottom to top
    down = a.get_y() > b.get_y()
    return Arrow(a.get_bottom() if down else a.get_top(), b.get_top() if down else b.get_bottom(), buff=buff, stroke_width=4, color=color,
                 max_tip_length_to_length_ratio=0.15)


class ToolRoundTrip(Scene):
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
        user, bot, data = node("User", BLUE), node("Model", GOLD), node("Your bill data", VIOLET, w=3.0)
        VGroup(user, bot, data).arrange(RIGHT, buff=1.5).shift(DOWN * 0.4)
        q = T("“How much is BILL-1001?”", 34).next_to(user, UP, buff=0.5).shift(RIGHT * 0.8)
        a1 = arrow(user, bot)
        self.go(s, 0, FadeIn(user), FadeIn(bot), Write(q), GrowArrow(a1))
        self.travel(a1)
        gap = DashedLine(bot.get_right(), data.get_left(), color=RED, dash_length=0.12)
        self.go(s, 1, FadeIn(data), Create(gap))
        ans = T("a guess, or “I do not know”", 34, RED).next_to(bot, DOWN, buff=0.6)
        self.go(s, 2, Write(ans))
        qm = T(r"The model never runs your code. So who looks it up?", 40).to_edge(UP, buff=1.1)
        self.go(s, 3, Write(qm), rt=1.2)
        self.close(s)

        # 2 · The regex trick
        s = "regex"; self.title(2, "The regex trick")
        model, rx, app = node("Model", BLUE), node("Regex", GOLD), node("Your app", GREEN)
        VGroup(model, rx, app).arrange(RIGHT, buff=1.8).shift(DOWN * 0.2)
        a1, a2 = arrow(model, rx), arrow(rx, app)
        self.go(s, 0, FadeIn(model), FadeIn(rx), FadeIn(app), GrowArrow(a1), GrowArrow(a2))
        good = T("<tt>LOOKUP BILL-1001</tt>", 32, VIOLET).next_to(model, UP, buff=0.6).shift(RIGHT * 1.0)
        ok = T("match", 32, GREEN).next_to(app, UP, buff=0.6)
        self.go(s, 1, Write(good))
        self.travel(a1, VIOLET, 0.6); self.travel(a2, VIOLET, 0.6)
        self.play(FadeIn(ok), run_time=0.4)
        bad = T("“Sure! I will look up BILL-1001 for you.”", 30, VIOLET).move_to(good).shift(RIGHT * 0.6)
        self.go(s, 2, FadeOut(good), FadeOut(ok), FadeIn(bad))
        no = T("no match", 34, RED).next_to(app, UP, buff=0.6)
        x = Cross(rx, stroke_color=RED, stroke_width=5)
        self.go(s, 3, Create(x), FadeIn(no))
        rule = T(r"A decision in model text belongs in a tool call.", 38, VIOLET).to_edge(DOWN, buff=1.0)
        self.go(s, 4, Write(rule), rt=1.2)
        self.close(s)

        # 3 · A payment instruction
        s = "card"; self.title(3, "A payment instruction")
        cli, ins, svc = node("Client", BLUE), node("Instruction", GOLD, w=2.6), node("Your service", GREEN, w=2.8)
        VGroup(cli, ins, svc).arrange(RIGHT, buff=1.4).shift(UP * 1.1)
        a1, a2 = arrow(cli, ins), arrow(ins, svc)
        self.go(s, 0, FadeIn(cli), FadeIn(ins), FadeIn(svc), GrowArrow(a1), GrowArrow(a2))
        fields = T("operation: pay    fields: payee, amount    ID: R-77", 28, GOLD).next_to(ins, DOWN, buff=0.45)
        self.go(s, 1, FadeIn(fields))
        back = CurvedArrow(svc.get_top() + UP * 0.05, cli.get_top() + UP * 0.05, angle=TAU / 8, color=GREEN, stroke_width=4)
        rep = T("result, same ID: R-77", 28, GREEN).next_to(back, UP, buff=0.1)
        self.go(s, 2, Create(back), FadeIn(rep))
        maps = [("client", "the model"), ("operation", "the tool name"), ("fields", "the arguments"), ("request ID", "the tool use ID"), ("your service", "your code")]
        table = VGroup(*[VGroup(T(a, 32, GOLD), T("→", 32, DIM), T(b, 32)) for a, b in maps])
        w = max(r[0].width for r in table)
        for r in table:  # arrows in one column
            r[1].next_to(r[0], RIGHT, buff=0.35 + w - r[0].width); r[2].next_to(r[1], RIGHT, buff=0.35)
        table.arrange(DOWN, aligned_edge=LEFT, buff=0.22).to_edge(DOWN, buff=0.4)
        self.go(s, 3, *[FadeIn(table[k], shift=RIGHT * 0.2) for k in range(3)], rt=1.0)
        self.go(s, 4, *[FadeIn(table[k], shift=RIGHT * 0.2) for k in range(3, 5)], rt=0.8)
        self.close(s)

        # 4 · Make a guess
        s = "guess"; self.title(4, "Make a guess")
        prompt = VGroup(T("<b>Tools:</b> <tt>get_bill(bill_id)</tt>", 28, VIOLET), T("<b>Question:</b> How much is BILL-1001?", 28)).arrange(DOWN, aligned_edge=LEFT, buff=0.2)
        pbox = SurroundingRectangle(prompt, color=DIM, buff=0.3, corner_radius=0.15)
        model = node("Model", BLUE, w=2.2)
        VGroup(VGroup(pbox, prompt), model).arrange(RIGHT, buff=1.2).shift(UP * 1.3)
        a = arrow(pbox, model)
        self.go(s, 0, FadeIn(pbox), FadeIn(prompt), FadeIn(model), GrowArrow(a), rt=1.0)
        q = T(r"?", 120, GOLD).next_to(model, DOWN, buff=0.4)
        self.go(s, 1, Write(q))
        stop = T("<tt>stop_reason: tool_use</tt>", 30, GOLD).next_to(model, DOWN, buff=0.4)
        self.go(s, 2, ReplacementTransform(q, stop))
        call = T("<tt>get_bill(BILL-1001)</tt>  id <tt>toolu_01</tt>", 30, VIOLET).next_to(stop, DOWN, buff=0.3)
        self.go(s, 3, FadeIn(call, shift=DOWN * 0.15))
        code = node("Your code", GREEN, w=2.4).to_edge(DOWN, buff=1.0).shift(LEFT * 1.5)
        res = T("City Power, $84.20, unpaid", 30, GREEN).next_to(code, RIGHT, buff=0.6)
        c1 = Arrow(call.get_bottom(), code.get_top(), buff=0.15, stroke_width=4, color=INK, max_tip_length_to_length_ratio=0.15)
        self.go(s, 4, GrowArrow(c1), FadeIn(code))
        self.play(Write(res), run_time=0.7)
        self.close(s)

        # 5 · The result goes back
        s = "back"; self.title(5, "The result goes back")
        hd = VGroup(T("Ask", 54), T("Run", 54), T("Reply", 54)).arrange(RIGHT, buff=0.9).shift(UP * 2.3)
        for h in hd: h.set_opacity(0.35)
        self.go(s, 0, FadeIn(hd))
        msgs = [("user: How much is BILL-1001?", INK), ("assistant: <tt>tool_use</tt>, id <tt>toolu_01</tt> (as it came)", VIOLET),
                ("user: <tt>tool_result</tt>, id <tt>toolu_01</tt>", GREEN), ("assistant: BILL-1001 is $84.20, unpaid.", GOLD)]
        lst = VGroup(*[T(t, 32, c) for t, c in msgs]).arrange(DOWN, aligned_edge=LEFT, buff=0.42).shift(DOWN * 0.3)
        self.add(lst[0].set_opacity(0.6))
        self.go(s, 1, FadeIn(lst[1], shift=UP * 0.15), hd[0].animate.set_opacity(1), rt=0.6)
        self.go(s, 2, FadeIn(lst[2], shift=UP * 0.15), hd[1].animate.set_opacity(1), rt=0.6)
        link = SurroundingRectangle(VGroup(lst[1], lst[2]), color=DIM, buff=0.15, corner_radius=0.12)
        self.play(Create(link), run_time=0.5)
        self.go(s, 3, FadeIn(lst[3], shift=UP * 0.15), hd[2].animate.set_opacity(1), rt=0.6)
        self.go(s, 4, Indicate(hd, color=GREEN), rt=1.0)
        self.close(s)

        # 6 · The order rules
        s = "rules"; self.title(6, "The order rules")
        hd = T(r"Three order rules, most 400 errors", 44).to_edge(UP, buff=1.1)
        self.go(s, 0, Write(hd))
        items = [(1, "1. Results in the very next user message. Nothing between.", INK), (2, "2. Results first. Any text goes after them.", INK),
                 (3, "3. A failed tool still gets a result: <tt>is_error</tt>, and a reason.", RED), (4, "Each round trip is one more call. Hidden prompt: 286 tokens.", GOLD)]
        lst = VGroup(*[T(t, 34, c) for _, t, c in items]).arrange(DOWN, aligned_edge=LEFT, buff=0.55).shift(DOWN * 0.3)
        for k, (ln, _, _) in enumerate(items):
            self.go(s, ln, FadeIn(lst[k], shift=UP * 0.15), rt=0.6)
        self.close(s)

        # 7 · The moral
        s = "moral"; self.title(7, "The moral")
        q = T(r"How does the bill get looked up?", 44).to_edge(UP, buff=1.2)
        self.go(s, 0, Write(q))
        m1 = T(r"The model writes a typed request.", 38, VIOLET).shift(UP * 0.6)
        m2 = T(r"Your code checks it and runs it.", 38, GREEN).next_to(m1, DOWN, buff=0.45)
        self.go(s, 1, FadeIn(m1, shift=UP * 0.2), FadeIn(m2, shift=UP * 0.2))
        m3 = T(r"The reply goes in the very next message, with the same ID.", 38, GOLD).next_to(m2, DOWN, buff=0.7)
        self.go(s, 2, Write(m3), rt=1.2)
        nx = T(r"Next: two calls in one reply", 30, DIM).to_edge(DOWN, buff=0.5)
        self.go(s, 3, FadeIn(nx))
        self.close(s)
        self.until(TL["duration"])
