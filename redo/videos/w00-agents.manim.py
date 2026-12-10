"""3Blue1Brown-style twin of "Agents: the model asks, your code acts" (w00-agents), Manim CE with LaTeX.
Each scene waits for its narration lines by their start times in the timeline, and is padded to its exact length.
render: TIMELINE=.../w00-agents.timeline.json manim -r 2560,1440 --fps 30 w00-agents.manim.py ModelAsksCodeActs"""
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
           ("“", "``"), ("”", "''"), ("’", "'"), ("→", r"$\rightarrow$"), ("·", r"$\cdot$"), ("≈", r"$\approx$"),
           ("✓", r"$\checkmark$"), ("✗", r"$\times$"), ("    ", r"\quad ")]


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


def harrow(x0, x1, y, color=INK, label=None, size=24):
    """A horizontal message arrow from x0 to x1 at height y, with an optional label above it."""
    a = Arrow([x0, y, 0], [x1, y, 0], buff=0.08, stroke_width=4, color=color, max_tip_length_to_length_ratio=0.06)
    if label is None:
        return a
    lab = T(label, size, color).next_to(a, UP, buff=0.08)
    return VGroup(a, VGroup(BackgroundRectangle(lab, color=BG, fill_opacity=1, buff=0.06), lab))


class ModelAsksCodeActs(Scene):
    def until(self, t):
        dt = t - self.renderer.time
        if dt > 1e-3:
            self.wait(dt)

    def line(self, sid, k):
        return SC[sid]["lines"][k]["start"]

    def at(self, sid, k, f):  # a moment inside line k: f of the way to the next line (or the scene end)
        L = SC[sid]["lines"]; a = L[k]["start"]; b = L[k + 1]["start"] if k + 1 < len(L) else SC[sid]["end"]
        return a + (b - a) * f

    def go(self, sid, k, *anims, rt=0.8, t=None):
        self.until(self.line(sid, k) if t is None else t)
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
        cu = node("customer", GOLD, w=2.3).shift(LEFT * 4.6 + UP * 0.6)
        ap = node("your app", BLUE, w=2.3).shift(UP * 0.6)
        md = node("the model", VIOLET, w=2.3).shift(RIGHT * 4.6 + UP * 0.6)
        q = T("“Did my payment go through?”", 32, GOLD).next_to(cu, UP, buff=0.5).shift(RIGHT * 1.2)
        self.go(s, 0, FadeIn(cu), Write(q), rt=0.9)
        self.play(GrowArrow(arrow(cu, ap)), FadeIn(ap), GrowArrow(arrow(ap, md)), FadeIn(md), run_time=1.0)
        pay = node("payment system", RED, w=3.2).shift(RIGHT * 4.6 + DOWN * 1.7)
        link = DashedLine(md.get_bottom(), pay.get_top(), color=RED, stroke_width=4)
        x = T("✗", 44, RED).move_to(link.get_center()).shift(LEFT * 0.35)
        txt = T("text in, text out", 28, VIOLET).next_to(md, UP, buff=0.3)
        self.go(s, 1, FadeIn(pay), Create(link), FadeIn(x), rt=0.9)
        self.play(FadeIn(txt), run_time=0.5)
        a = T("So how does the bot answer?", 40).to_edge(DOWN, buff=0.6)
        self.go(s, 2, Write(a), rt=0.9)
        self.close(s)

        # 2 · Start with a function
        s = "familiar"; self.title(2, "Start with a function")
        fn = T("<tt>get_payment_status(id)    →    status</tt>", 36).shift(UP * 1.9)
        self.go(s, 0, Write(fn), rt=1.0)
        lab = VGroup(T("a name", 26, BLUE), T("an input", 26, GOLD), T("a result", 26, GREEN)).arrange(RIGHT, buff=1.4).next_to(fn, DOWN, buff=0.3)
        self.play(LaggedStart(*[FadeIn(l, shift=UP * 0.1) for l in lab], lag_ratio=0.4), run_time=1.0)
        tools = VGroup(*[node(x, GREEN, w=3.6, h=0.7, size=24) for x in ("get_payment_status", "a second tool", "a third tool")]).arrange(DOWN, buff=0.18).shift(LEFT * 3.4 + DOWN * 1.2)
        md = node("the model", VIOLET, w=2.4).shift(RIGHT * 3.6 + DOWN * 1.2)
        brace = Brace(tools, RIGHT, color=DIM)
        ar = Arrow(brace.get_right(), md.get_left(), buff=0.15, stroke_width=4, color=INK)
        can = T("it can ask for any of these", 26, DIM).next_to(ar, UP, buff=0.1)
        self.go(s, 1, FadeOut(lab), fn.animate.set_opacity(0.4), LaggedStart(*[FadeIn(t) for t in tools], lag_ratio=0.3), rt=1.1)
        self.play(GrowFromCenter(brace), GrowArrow(ar), FadeIn(md), FadeIn(can), run_time=0.9)
        desc = VGroup(T("<tt>name: get_payment_status</tt>", 26, BLUE), T("<tt>description: looks up a payment</tt>", 26, INK),
                      T("<tt>input_schema: { id: string }</tt>", 26, GOLD)).arrange(DOWN, aligned_edge=LEFT, buff=0.18)
        card = VGroup(SurroundingRectangle(desc, color=GREEN, buff=0.25, corner_radius=0.12), desc).move_to(fn.get_center() + DOWN * 0.1)
        js = T("its inputs: a JSON schema", 24, GOLD).next_to(card, RIGHT, buff=0.3)
        self.go(s, 2, FadeOut(fn), FadeIn(card, shift=DOWN * 0.1), rt=0.9)
        self.until(self.at(s, 2, 0.55))
        self.play(FadeIn(js), run_time=0.5)
        self.close(s)

        # 3 · Five steps
        s = "steps"; self.title(3, "Five steps")
        xs = [-4.8, -1.6, 1.6, 4.8]
        heads = VGroup(*[node(n, c, w=2.4, h=0.7, size=24).move_to([x, 2.4, 0]) for n, c, x in
                         zip(("customer", "your app", "the model", "payment system"), (GOLD, BLUE, VIOLET, RED), xs)])
        lines = VGroup(*[DashedLine([x, 2.0, 0], [x, -2.9, 0], color=DIM, stroke_width=2) for x in xs])
        self.go(s, 0, FadeIn(heads), Create(lines), rt=0.9)
        q = harrow(xs[0], xs[1], 1.5, GOLD, "“did my payment go through?”", 22)
        self.play(GrowArrow(q[0]), FadeIn(q[1]), run_time=0.7)
        st = [harrow(xs[1], xs[2], 0.7, BLUE, "1 · question + tool list", 22),
              harrow(xs[2], xs[1], -0.1, VIOLET, "2 · get_payment_status(P123)", 22),
              harrow(xs[1], xs[3], -0.9, GREEN, "3 · your code runs it", 22),
              harrow(xs[1], xs[2], -1.7, GREEN, "4 · the result: paid", 22),
              harrow(xs[2], xs[0], -2.5, VIOLET, "5 · “Yes, it went through.”", 22)]
        self.go(s, 1, GrowArrow(st[0][0]), FadeIn(st[0][1]), rt=0.8)
        self.go(s, 2, GrowArrow(st[1][0]), FadeIn(st[1][1]), rt=0.8)
        self.go(s, 3, GrowArrow(st[2][0]), FadeIn(st[2][1]), rt=0.8)
        self.until(self.at(s, 3, 0.5))
        self.play(GrowArrow(st[3][0]), FadeIn(st[3][1]), run_time=0.8)
        ag = T("or: ask for another tool", 22, DIM).next_to(st[4], DOWN, buff=0.05).shift(RIGHT * 1.6)
        self.go(s, 4, GrowArrow(st[4][0]), FadeIn(st[4][1]), rt=0.8)
        self.play(FadeIn(ag), run_time=0.4)
        self.close(s)

        # 4 · Who calls the API?
        s = "trap"; self.title(4, "Who calls the API?")
        md = node("the model", VIOLET, w=2.4).shift(LEFT * 3.6 + UP * 1.2)
        api = node("your API", RED, w=2.4).shift(RIGHT * 3.6 + UP * 1.2)
        wrong = Arrow(md.get_right(), api.get_left(), buff=0.12, stroke_width=4, color=RED)
        pic = T("the picture many people have", 24, DIM).next_to(wrong, UP, buff=0.15)
        self.go(s, 0, FadeIn(md), FadeIn(api), GrowArrow(wrong), FadeIn(pic), rt=0.9)
        cross = Cross(wrong, stroke_color=RED, stroke_width=6).scale(0.4)
        never = T("never", 30, RED).next_to(wrong, DOWN, buff=0.2)
        self.until(self.at(s, 0, 0.55))
        self.play(Create(cross), FadeIn(never), run_time=0.6)
        code = node("your code", BLUE, w=2.4).shift(DOWN * 0.6)
        req = Arrow(md.get_bottom(), code.get_left(), buff=0.12, stroke_width=4, color=VIOLET)
        rl = T("writes a request", 24, VIOLET).next_to(req, LEFT, buff=0.1).shift(DOWN * 0.2)
        run = Arrow(code.get_right(), api.get_bottom(), buff=0.12, stroke_width=4, color=GREEN)
        dl = T("decides whether to run it", 24, GREEN).next_to(run, RIGHT, buff=0.1).shift(DOWN * 0.2)
        self.go(s, 1, VGroup(wrong, cross, pic, never).animate.set_opacity(0.25), FadeIn(code), GrowArrow(req), FadeIn(rl), rt=0.9)
        self.play(GrowArrow(run), FadeIn(dl), run_time=0.7)
        care = VGroup(*[T(x, 26, GOLD) for x in ("check permissions", "validate inputs", "write logs")]).arrange(RIGHT, buff=0.9).shift(DOWN * 2.0)
        self.go(s, 2, LaggedStart(*[FadeIn(c, shift=UP * 0.1) for c in care], lag_ratio=0.4), rt=1.4)
        ex = T("The exception: a few tools that the provider hosts, such as web search.", 28, VIOLET).to_edge(DOWN, buff=0.4)
        self.go(s, 3, FadeIn(ex), rt=0.7)
        self.close(s)

        # 5 · A request form
        s = "hire"; self.title(5, "A request form")
        hd = T("A brilliant new hire who cannot touch the payment system", 32, GOLD).to_edge(UP, buff=1.2)
        self.go(s, 0, Write(hd), rt=1.2)
        story = VGroup(node("new hire", GOLD, w=2.2, size=26), node("request form", GOLD, w=2.6, size=26), node("your team", GOLD, w=2.2, size=26),
                       node("the result", GOLD, w=2.2, size=26)).arrange(RIGHT, buff=0.9).shift(UP * 0.4)
        sa = VGroup(*[arrow(story[i], story[i + 1], DIM) for i in range(3)])
        chk = T("checks it · runs the job · hands it back", 24, DIM).next_to(story[2], DOWN, buff=0.25)
        self.go(s, 1, LaggedStart(*[FadeIn(x) for x in story[:2]], GrowArrow(sa[0]), lag_ratio=0.4), rt=1.0)
        self.play(GrowArrow(sa[1]), FadeIn(story[2]), FadeIn(chk), GrowArrow(sa[2]), FadeIn(story[3]), run_time=1.0)
        maps = VGroup(*[T(x, 26, VIOLET) for x in ("the model", "the tool call", "your code", "into the context window")])
        for m, n in zip(maps, story):
            m.next_to(n, DOWN, buff=1.0)
        downs = VGroup(*[Arrow(n.get_bottom(), m.get_top(), buff=0.1, stroke_width=3, color=VIOLET, max_tip_length_to_length_ratio=0.2) for n, m in zip(story, maps)])
        self.go(s, 2, FadeOut(chk), rt=0.3)
        self.play(LaggedStart(*[AnimationGroup(GrowArrow(d), FadeIn(m)) for d, m in zip(downs, maps)], lag_ratio=0.5), run_time=2.4)
        self.close(s)

        # 6 · The loop has a name
        s = "loop"; self.title(6, "The loop has a name")
        md = node("the model", VIOLET, w=2.4).shift(LEFT * 2.2 + UP * 0.6)
        cd = node("your code", BLUE, w=2.4).shift(RIGHT * 2.2 + UP * 0.6)
        top = CurvedArrow(md.get_top() + RIGHT * 0.3, cd.get_top() + LEFT * 0.3, angle=-TAU / 5, color=VIOLET, stroke_width=4)
        bot = CurvedArrow(cd.get_bottom() + LEFT * 0.3, md.get_bottom() + RIGHT * 0.3, angle=-TAU / 5, color=GREEN, stroke_width=4)
        tl = T("asks for a tool", 24, VIOLET).next_to(top, UP, buff=0.1)
        bl = T("runs it, sends the result", 24, GREEN).next_to(bot, DOWN, buff=0.1)
        self.go(s, 0, FadeIn(md), FadeIn(cd), Create(top), FadeIn(tl), Create(bot), FadeIn(bl), rt=1.2)
        until = T("until the task is done", 26, DIM).next_to(VGroup(md, cd), RIGHT, buff=0.4)
        self.play(FadeIn(until), run_time=0.5)
        nm = T("An agent: a model that runs tools in a loop to reach a goal.", 32, GREEN).to_edge(DOWN, buff=0.7)
        self.go(s, 1, Write(nm), rt=1.4)
        loopg = VGroup(md, cd, top, bot, tl, bl)
        wf = VGroup(*[node(f"step {i}", GOLD, w=1.7, h=0.7, size=24) for i in (1, 2, 3)]).arrange(RIGHT, buff=0.75).shift(LEFT * 3.2 + UP * 0.9)
        wa = VGroup(*[arrow(wf[i], wf[i + 1], GOLD) for i in range(2)])
        wl = T("a workflow: your code sets the steps", 26, GOLD).next_to(wf, UP, buff=0.3)
        self.go(s, 2, FadeOut(nm), FadeOut(until), loopg.animate.scale(0.6).shift(RIGHT * 3.0 + UP * 0.3), rt=0.8)
        self.play(FadeIn(wf), GrowArrow(wa[0]), GrowArrow(wa[1]), FadeIn(wl), run_time=0.8)
        al = T("an agent: the model picks", 26, VIOLET).next_to(loopg, UP, buff=0.3)
        self.play(FadeIn(al), run_time=0.4)
        t1 = T("Temporal workflow: activities in an order that you wrote", 28, GOLD).shift(DOWN * 1.6)
        t2 = T("agent: picks its next activity at runtime", 28, VIOLET).next_to(t1, DOWN, buff=0.3)
        self.go(s, 3, FadeIn(t1), rt=0.6)
        self.until(self.at(s, 3, 0.55))
        self.play(FadeIn(t2), run_time=0.6)
        self.close(s)

        # 7 · Limits
        s = "guard"; self.title(7, "Limits")
        hd = T("Does every feature need an agent?    No.", 36).to_edge(UP, buff=1.2)
        self.go(s, 0, Write(hd), rt=0.9)
        cw = VGroup(node("workflow", GOLD, w=2.4), T("cheaper · faster · easier to test", 26, GREEN)).arrange(DOWN, buff=0.25).shift(LEFT * 3.4 + UP * 0.6)
        ca = VGroup(node("agent", VIOLET, w=2.4), T("open tasks: the next step depends", 26, DIM), T("on what the model finds", 26, DIM)).arrange(DOWN, buff=0.2).shift(RIGHT * 3.4 + UP * 0.6)
        self.play(FadeIn(cw), run_time=0.6)
        self.go(s, 1, FadeIn(ca), rt=0.7)
        most = T("In companies, most agents are really workflows.", 28, GOLD).shift(DOWN * 1.0)
        self.until(self.at(s, 1, 0.55))
        self.play(FadeIn(most), run_time=0.6)
        g1 = VGroup(cw, ca, most)
        lim = VGroup(T("step limit:    stop after N tool calls", 30, GREEN), T("cost cap:    stop at a budget", 30, GREEN)).arrange(DOWN, aligned_edge=LEFT, buff=0.3).shift(UP * 0.5)
        lw = T("a confused agent can loop and run up a bill", 26, RED).next_to(lim, UP, buff=0.35)
        self.go(s, 2, FadeOut(g1), FadeOut(hd), FadeIn(lw), rt=0.7)
        self.play(LaggedStart(*[FadeIn(l, shift=UP * 0.1) for l in lim], lag_ratio=0.5), run_time=1.0)
        idem = MathTex(r"\text{pay}(\text{bill}) \text{ twice} \;=\; \text{pay}(\text{bill}) \text{ once}", font_size=40, color=GREEN).shift(DOWN * 1.2)
        il = T("idempotent: two runs have the same effect as one", 26, GREEN).next_to(idem, DOWN, buff=0.25)
        bad = T("otherwise: a retry pays twice", 28, RED).to_edge(DOWN, buff=0.35)
        self.go(s, 3, Write(idem), FadeIn(il), rt=1.1)
        self.until(self.at(s, 3, 0.7))
        self.play(FadeIn(bad), run_time=0.5)
        self.close(s)

        # 8 · The moral
        s = "moral"; self.title(8, "The moral")
        q = T("“Did my payment go through?”", 34, GOLD).to_edge(UP, buff=1.2)
        self.go(s, 0, Write(q), rt=0.9)
        chain = VGroup(node("model asks", VIOLET, w=2.4, size=26), node("check the user", BLUE, w=2.6, size=26), node("run the lookup", BLUE, w=2.6, size=26),
                       node("send the result", BLUE, w=2.6, size=26)).arrange(RIGHT, buff=0.95).shift(UP * 0.2)
        ca = VGroup(*[arrow(chain[i], chain[i + 1], DIM) for i in range(3)])
        ans = T("then the model writes the answer:    “Yes, P123 went through.”", 28, GREEN).next_to(chain, DOWN, buff=0.6)
        self.go(s, 1, FadeIn(chain[0]), rt=0.4)
        self.play(LaggedStart(*[AnimationGroup(GrowArrow(a), FadeIn(c)) for a, c in zip(ca, chain[1:])], lag_ratio=0.6), run_time=2.4)
        self.until(self.at(s, 1, 0.8))
        self.play(FadeIn(ans), run_time=0.6)
        m = T("The model asks. Your code acts.", 44, GREEN).to_edge(DOWN, buff=0.6)
        self.go(s, 2, Write(m), rt=1.0)
        nx = T("Next: beyond one agent.", 32, DIM).move_to(DOWN * 0.8)
        self.go(s, 3, FadeOut(VGroup(q, chain, ca, ans)), m.animate.move_to(UP * 0.4), FadeIn(nx, shift=UP * 0.1), rt=1.0)
        self.close(s)
        self.until(TL["duration"])
