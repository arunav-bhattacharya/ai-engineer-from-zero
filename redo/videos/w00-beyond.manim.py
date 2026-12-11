"""3Blue1Brown-style twin of "Beyond one agent" (w00-beyond), Manim CE with LaTeX.
Each scene waits for its narration lines by their start times in the timeline, and is padded to its exact length.
Numbers: 2 apps x 3 tools = 6 pieces of glue; Anthropic: a research team beat one agent by about 90%, at about 15x the
tokens of a chat; Google: on planning, every team did worse than one agent.
render: TIMELINE=.../w00-beyond.timeline.json manim -r 2560,1440 --fps 30 w00-beyond.manim.py BeyondOneAgent"""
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
           ("“", "``"), ("”", "''"), ("’", "'"), ("→", r"$\rightarrow$"), ("×", r"$\times$"), ("·", r"$\cdot$"),
           ("≈", r"$\approx$"), ("…", r"\dots{}"), ("    ", r"\quad ")]


def tex(s):
    s = "".join(TEX_ESC.get(c, c) for c in s)
    for a, b in TEX_SUB:
        s = s.replace(a, b)
    return s


def T(s, size=36, color=INK):
    return Tex(tex(s), font_size=size, color=color)


def node(label, color, w=2.3, h=0.9, size=28):
    box = RoundedRectangle(corner_radius=0.18, width=w, height=h, stroke_color=color, stroke_width=3, fill_color=color, fill_opacity=0.12)
    return VGroup(box, T(label, size)).arrange(ORIGIN)


def tag(label, color, size=18):
    t = T(label, size, color)
    box = RoundedRectangle(corner_radius=0.1, width=t.width + 0.24, height=t.height + 0.16, stroke_color=color, stroke_width=2, fill_color=BG, fill_opacity=1)
    return VGroup(box, t.move_to(box))


def arrow(a, b, color=DIM, buff=0.08):
    return Arrow(a, b, buff=buff, stroke_width=3, color=color, max_tip_length_to_length_ratio=0.15)


class BeyondOneAgent(Scene):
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

    def construct(self):
        TOOLS = ["Payments", "Refunds", "Receipts"]

        # 1 · The question
        s = "ask"; self.title(1, "The question")
        bot = node("Your agent", GREEN, w=2.6).shift(LEFT * 2.2 + DOWN * 0.2)
        tools = VGroup(*[node(t, BLUE, w=2.0, h=0.6, size=22) for t in TOOLS]).arrange(DOWN, buff=0.3).next_to(bot, LEFT, buff=0.9)
        tl = VGroup(*[Line(bot.get_left(), t.get_right(), stroke_width=3, color=DIM) for t in tools])
        cap = T("payment questions, three tools", 28, GREEN).next_to(VGroup(tools, bot), UP, buff=0.5)
        self.go(s, 0, FadeIn(bot), LaggedStart(*[FadeIn(t) for t in tools], lag_ratio=0.3), Create(tl), FadeIn(cap), rt=1.2)
        reqs = [("Another app: the same tools?", GOLD), ("A teammate: a framework?", GOLD), ("Your manager: a team?", GOLD)]
        rq = VGroup(*[node(t, c, w=5.0, h=0.7, size=26) for t, c in reqs]).arrange(DOWN, buff=0.4).shift(RIGHT * 3.0 + DOWN * 0.2)
        for k, f in enumerate([0.18, 0.45, 0.64]):
            self.mid(s, 1, f, FadeIn(rq[k], shift=LEFT * 0.3), rt=0.5)
        q = T("Each one: the next step up?", 38, VIOLET).to_edge(DOWN, buff=0.6)
        self.go(s, 2, Write(q), rt=0.8)
        self.close(s)

        # 2 · The same tools, in every app
        s = "glue"; self.title(2, "The same tools, in every app")
        a1 = node("Your agent", GREEN, w=2.4).shift(LEFT * 5.2 + UP * 0.6)
        t1 = VGroup(*[node(t, BLUE, w=1.9, h=0.6, size=22) for t in TOOLS]).arrange(DOWN, buff=0.35).move_to(LEFT * 1.6 + UP * 0.6)
        l1 = VGroup(*[Line(a1.get_right(), t.get_left(), stroke_width=3, color=DIM) for t in t1])
        lab = T("the tool code lives inside your agent", 28, DIM).next_to(VGroup(a1, t1), DOWN, buff=0.4)
        self.go(s, 0, FadeIn(a1), FadeIn(t1), Create(l1), FadeIn(lab), rt=1.0)
        a2 = node("Chat app", VIOLET, w=2.4).shift(RIGHT * 5.2 + UP * 0.6)
        t2 = VGroup(*[node(t, BLUE, w=1.9, h=0.6, size=22) for t in TOOLS]).arrange(DOWN, buff=0.35).move_to(RIGHT * 1.6 + UP * 0.6)
        l2 = VGroup(*[Line(a2.get_left(), t.get_right(), stroke_width=3, color=DIM) for t in t2])
        self.go(s, 1, TransformFromCopy(t1, t2), FadeIn(a2), rt=1.0)
        glue = VGroup(*[tag("glue", GOLD).move_to(l.get_center()) for l in list(l1) + list(l2)])
        self.mid(s, 1, 0.6, Create(l2), LaggedStart(*[FadeIn(g) for g in glue], lag_ratio=0.15), rt=1.0)
        eq = MathTex(r"2 \text{ apps} \times 3 \text{ tools} = 6 \text{ pieces of glue}", font_size=40, color=GOLD).shift(DOWN * 2.0)
        self.go(s, 2, FadeOut(lab), Write(eq), rt=1.0)
        more = T("each new app: 3 more", 28, RED).next_to(eq, DOWN, buff=0.3)
        self.mid(s, 2, 0.6, FadeIn(more), rt=0.5)
        wish = T("The wish: write the tools once, plug them into any app.", 32, GREEN).to_edge(DOWN, buff=0.35)
        self.go(s, 3, FadeOut(more), FadeIn(wish), rt=0.6)
        self.close(s)

        # 3 · One plug: MCP
        s = "mcp"; self.title(3, "One plug: MCP")
        nm = T("MCP: the Model Context Protocol", 42, VIOLET).shift(UP * 2.4)
        self.go(s, 0, Write(nm), rt=1.0)
        srv = node("MCP server", VIOLET, w=2.8, h=1.0, size=30)
        yt = node("Your tools", BLUE, w=2.4).shift(RIGHT * 4.3)
        apps = VGroup(node("Your agent", GREEN, w=2.4), node("Chat app", GREEN, w=2.4), node("Any MCP app", GREEN, w=2.4)).arrange(DOWN, buff=0.4).shift(LEFT * 4.3 + DOWN * 0.3)
        srv.shift(DOWN * 0.3); yt.shift(DOWN * 0.3)
        la = VGroup(*[arrow(a.get_right(), srv.get_left()) for a in apps])
        lt = arrow(srv.get_right(), yt.get_left())
        self.go(s, 1, FadeIn(srv), FadeIn(yt), Create(lt), rt=0.8)
        self.mid(s, 1, 0.45, LaggedStart(*[FadeIn(a) for a in apps], lag_ratio=0.3), Create(la), rt=1.2)
        dots = VGroup(*[Dot(a.get_right(), color=GOLD, radius=0.08) for a in apps])
        self.mid(s, 1, 0.75, *[MoveAlongPath(d, Line(a.get_right(), srv.get_left())) for d, a in zip(dots, apps)], rt=1.0)
        self.remove(*dots)
        usb = T("its docs: a USB-C port for AI apps", 32, GOLD).to_edge(DOWN, buff=0.6)
        self.go(s, 2, FadeIn(usb), rt=0.6)
        self.close(s)

        # 4 · What MCP does not do
        s = "limit"; self.title(4, "What MCP does not do")
        srv = node("MCP server", VIOLET, w=2.8).shift(UP * 1.6)
        msg = T("MCP only moves messages", 32, INK).next_to(srv, RIGHT, buff=0.6)
        spec = T("its spec: no security at the protocol level", 28, RED).next_to(srv, DOWN, buff=0.35)
        self.go(s, 0, FadeIn(srv), Write(msg), rt=0.8)
        self.mid(s, 0, 0.5, FadeIn(spec), rt=0.5)
        chk = node("Your check, in code", GREEN, w=3.6).shift(DOWN * 0.4 + LEFT * 3.0)
        cl = T("the permission checks: still in your code", 28, GREEN).next_to(chk, RIGHT, buff=0.4)
        self.go(s, 1, FadeIn(chk), FadeIn(cl), rt=0.7)
        ctx = Rectangle(width=4.6, height=1.1, stroke_color=BLUE, stroke_width=3).shift(DOWN * 2.2 + LEFT * 2.6)
        ctxl = T("the context of your model", 24, BLUE).move_to(ctx.get_top() + DOWN * 0.25)
        desc = T("tool descriptions", 24, GOLD).next_to(srv, LEFT, buff=0.5)
        self.go(s, 2, Create(ctx), FadeIn(ctxl), FadeIn(desc), rt=0.6)
        self.play(desc.animate.move_to(ctx.get_center() + DOWN * 0.18), run_time=1.0)
        who = T("check who publishes a server before you connect it", 26, RED).next_to(ctx, RIGHT, buff=0.35)
        self.mid(s, 2, 0.55, FadeIn(who), rt=0.6)
        self.close(s)

        # 5 · The framework
        s = "frame"; self.title(5, "The framework")
        q = T("“Why write our own loop? A library has it all.”", 32, INK).shift(UP * 2.4)
        self.go(s, 0, FadeIn(q), rt=0.6)
        app = node("Your app", GREEN, w=2.4).shift(LEFT * 2.2 + DOWN * 0.1)
        llm = node("The model", VIOLET, w=2.4).shift(RIGHT * 4.8 + DOWN * 0.1)
        al = arrow(app.get_right(), llm.get_left())
        self.mid(s, 0, 0.55, FadeIn(app), FadeIn(llm), GrowArrow(al), rt=0.7)
        parts = VGroup(*[T(t, 24, BLUE) for t in ["tool loop", "state between turns", "approval pauses", "tracing"]]).arrange(DOWN, buff=0.18, aligned_edge=LEFT).next_to(app, LEFT, buff=0.4)
        box = SurroundingRectangle(VGroup(parts, app), buff=0.25, color=GOLD, corner_radius=0.15)
        bl = T("an agent framework packages these parts", 26, GOLD).next_to(box, DOWN, buff=0.2)
        self.go(s, 1, LaggedStart(*[FadeIn(p) for p in parts], lag_ratio=0.4), rt=1.8)
        self.play(Create(box), FadeIn(bl), run_time=0.7)
        fog = box.copy().set_fill(DIM, opacity=0.75).set_stroke(width=0)
        hide = T("the catch: it can hide the prompts and the responses", 28, RED).to_edge(DOWN, buff=0.9)
        self.go(s, 2, FadeIn(fog), FadeIn(hide), rt=0.7)
        log = node("The exact request, logged", GOLD, w=3.2, h=0.6, size=20).move_to(al.get_center() + UP * 0.75)
        adv = T("Anthropic: start with direct calls to the model API", 26, GREEN).to_edge(DOWN, buff=0.4)
        self.go(s, 3, FadeOut(hide), FadeIn(adv), rt=0.6)
        self.mid(s, 3, 0.55, FadeOut(fog), FadeIn(log), rt=0.6)
        self.close(s)

        # 6 · A team of new hires
        s = "team"; self.title(6, "A team of new hires")
        lead = node("Lead agent", GOLD, w=2.6).shift(UP * 1.4)
        ws = VGroup(*[node("Worker agent", BLUE, w=2.6) for _ in range(3)]).arrange(RIGHT, buff=1.0).shift(DOWN * 0.9)
        self.go(s, 0, FadeIn(lead), LaggedStart(*[FadeIn(w) for w in ws], lag_ratio=0.3), rt=1.2)
        wl = VGroup(*[arrow(lead.get_bottom(), w.get_top()) for w in ws])
        steps = T("split the work · a short brief each · combine the results", 28, GOLD).next_to(lead, UP, buff=0.35)
        self.go(s, 1, Create(wl), FadeIn(steps), rt=0.9)
        briefs = VGroup(*[T("own brief", 22, INK).next_to(w, DOWN, buff=0.2) for w in ws])
        self.go(s, 2, LaggedStart(*[FadeIn(b) for b in briefs], lag_ratio=0.3), rt=0.9)
        walls = VGroup(*[DashedLine(UP * 0.1, DOWN * 1.9, color=RED).move_to((ws[i].get_right() + ws[i + 1].get_left()) / 2 + DOWN * 0.3) for i in range(2)])
        nob = T("nobody sees what the others decided", 26, RED).to_edge(DOWN, buff=0.35)
        self.mid(s, 2, 0.6, Create(walls), FadeIn(nob), rt=0.7)
        mp = T("manager = lead agent · new hire = worker agent · own brief = own context", 26, VIOLET).to_edge(DOWN, buff=0.35)
        self.go(s, 3, FadeOut(nob), FadeIn(mp), rt=0.6)
        self.close(s)

        # 7 · Does a team win?
        s = "evidence"; self.title(7, "Does a team win?")
        q = T("Does a team beat one agent?", 38, VIOLET).shift(UP * 2.4)
        self.go(s, 0, Write(q), rt=0.8)
        res = VGroup(T("Research: the parts run in parallel", 28, INK), T("Anthropic: a team beat one agent by about 90%", 28, GREEN)).arrange(DOWN, buff=0.2, aligned_edge=LEFT).shift(LEFT * 3.3 + UP * 0.9)
        self.go(s, 1, FadeIn(res[0]), rt=0.5)
        self.mid(s, 1, 0.45, FadeIn(res[1]), rt=0.5)
        base = LEFT * 5.0 + DOWN * 2.8
        b1 = Rectangle(width=0.9, height=0.12, stroke_width=0, fill_color=BLUE, fill_opacity=0.9).move_to(base, aligned_edge=DOWN + LEFT)
        b2 = Rectangle(width=0.9, height=1.8, stroke_width=0, fill_color=RED, fill_opacity=0.9).next_to(b1, RIGHT, buff=0.8, aligned_edge=DOWN)
        l1 = T("a chat: 1×", 24, BLUE).next_to(b1, UP, buff=0.15)
        l2 = T("the team: about 15×", 24, RED).next_to(b2, RIGHT, buff=0.2)
        self.go(s, 2, FadeIn(b1), FadeIn(l1), GrowFromEdge(b2, DOWN), FadeIn(l2), rt=0.9)
        pl = VGroup(*[node(f"step {i}", BLUE, w=1.3, h=0.6, size=22) for i in (1, 2, 3)]).arrange(RIGHT, buff=0.5).shift(RIGHT * 3.4 + DOWN * 0.8)
        pa = VGroup(*[arrow(pl[i].get_right(), pl[i + 1].get_left()) for i in range(2)])
        pt = VGroup(T("Planning: each step needs the last", 26, INK), T("Google: every team did worse than one agent", 26, RED)).arrange(DOWN, buff=0.2).next_to(pl, DOWN, buff=0.4)
        self.go(s, 3, FadeIn(pl), Create(pa), FadeIn(pt[0]), rt=0.8)
        self.mid(s, 3, 0.55, FadeIn(pt[1]), rt=0.5)
        self.close(s)

        # 8 · The moral
        s = "moral"; self.title(8, "The moral")
        h = T("each step up has a price", 38, GOLD).shift(UP * 2.4)
        self.go(s, 0, Write(h), rt=0.8)
        cols = [("MCP: share your tools", "price: your code still checks", VIOLET),
                ("Framework: less code", "price: log what it sends", BLUE),
                ("Agent team: parallel work", "only when the parts stand alone", GOLD)]
        cs = VGroup(*[VGroup(node(a, c, w=4.0, h=0.8, size=24), T(b, 22, INK)).arrange(DOWN, buff=0.25) for a, b, c in cols]).arrange(RIGHT, buff=0.35).shift(UP * 0.4)
        self.go(s, 1, FadeIn(cs[0]), rt=0.6)
        self.mid(s, 1, 0.55, FadeIn(cs[1]), rt=0.6)
        self.go(s, 2, FadeIn(cs[2]), rt=0.6)
        later = T("later: What MCP is · Frameworks tour · Multi-agent setups", 28, DIM).shift(DOWN * 1.4)
        self.go(s, 3, FadeIn(later), rt=0.6)
        nx = T("Next: production, when real users arrive", 30, GREEN).to_edge(DOWN, buff=0.5)
        self.go(s, 4, FadeIn(nx), rt=0.5)
        self.close(s)
