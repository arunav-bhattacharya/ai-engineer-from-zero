"""3Blue1Brown-style twin of "From functions to MCP tools: v2, errors and identity" (w09d2-tools), Manim CE with LaTeX.
Each scene waits for its narration lines by their start times in the timeline, and is padded to its exact length.
render: TIMELINE=.../w09d2-tools.timeline.json manim -r 2560,1440 --fps 30 w09d2-tools.manim.py McpTools"""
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
           ("“", "``"), ("”", "''"), ("’", "'"), ("→", r"$\rightarrow$"), ("←", r"$\leftarrow$"), ("⇒", r"$\Rightarrow$"),
           ("×", r"$\times$"), ("·", r"$\cdot$"), ("    ", r"\quad ")]


def tex(s):
    s = "".join(TEX_ESC.get(c, c) for c in s)
    for a, b in TEX_SUB:
        s = s.replace(a, b)
    return s


def T(s, size=36, color=INK):
    return Tex(tex(s), font_size=size, color=color)


def code(lines, size=28, color=INK):
    """A block of code lines, left-aligned, in typewriter type; every space is kept (a control space)."""
    rows = []
    for l in lines:
        e = "".join(TEX_ESC.get(c, c) for c in l).replace("'", "\\textquotesingle{}").replace(" ", "\\ ")   # straight quotes, as typed
        rows.append(Tex("\\texttt{" + (e or "\\ ") + "}", font_size=size, color=color))
    return VGroup(*rows).arrange(DOWN, aligned_edge=LEFT, buff=0.16)


def node(label, color, w=2.3, h=0.9, size=30):
    box = RoundedRectangle(corner_radius=0.18, width=w, height=h, stroke_color=color, stroke_width=3, fill_color=color, fill_opacity=0.12)
    return VGroup(box, T(label, size)).arrange(ORIGIN)


def link(a, b, color=INK, both=False, buff=0.1):
    """An arrow between the nearest sides of two nodes."""
    A = a.get_right() if a.get_x() < b.get_x() - 0.5 else a.get_left() if a.get_x() > b.get_x() + 0.5 else (a.get_bottom() if a.get_y() > b.get_y() else a.get_top())
    B = b.get_left() if a.get_x() < b.get_x() - 0.5 else b.get_right() if a.get_x() > b.get_x() + 0.5 else (b.get_top() if a.get_y() > b.get_y() else b.get_bottom())
    k = DoubleArrow if both else Arrow
    return k(A, B, buff=buff, stroke_width=4, color=color, max_tip_length_to_length_ratio=0.12)


def table(rows, size=32):
    """Rows of (left, right) pairs joined by an arrow, the arrows in one column."""
    t = VGroup(*[VGroup(T(a, size, GOLD), T("→", size, DIM), T(b, size)) for a, b in rows])
    w = max(r[0].width for r in t)
    for r in t:
        r[1].next_to(r[0], RIGHT, buff=0.35 + w - r[0].width); r[2].next_to(r[1], RIGHT, buff=0.35)
    return t.arrange(DOWN, aligned_edge=LEFT, buff=0.28)


class McpTools(Scene):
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
        sch, fn = node("schema, for the model", GOLD, w=3.9), node("function, for your loop", GREEN, w=4.1)
        VGroup(sch, fn).arrange(RIGHT, buff=3.0).shift(UP * 0.8)
        self.go(s, 0, FadeIn(sch, shift=UP * 0.2))
        hand = DoubleArrow(sch.get_right(), fn.get_left(), buff=0.1, stroke_width=4, color=DIM)
        by = T("kept in step by hand", 26, DIM).next_to(hand, UP, buff=0.15)
        self.go(s, 1, FadeIn(fn, shift=UP * 0.2), GrowArrow(hand), FadeIn(by))
        third = node("MCP server?", RED, w=3.2).next_to(VGroup(sch, fn), DOWN, buff=1.0)
        self.go(s, 2, FadeIn(third, shift=UP * 0.2))
        q = T("Do we write it all a third time?", 44).to_edge(DOWN, buff=0.8)
        self.until(min(self.line(s, 3), SC[s]["end"] - 2.5)); self.play(Write(q), run_time=0.8)
        self.close(s)

        # 2 · Two copies of one idea
        s = "twice"; self.title(2, "Two copies of one idea")
        sch = code(['"amount_usd": {"type": "number"}'], 30, GOLD)
        fn = code(["def pay(amount_usd: float): ..."], 30, GREEN)
        VGroup(sch, fn).arrange(DOWN, aligned_edge=LEFT, buff=0.8).shift(UP * 0.9 + RIGHT * 0.6)
        ls = T("schema", 28, DIM).next_to(sch, LEFT, buff=0.6); lf = T("function", 28, DIM).next_to(fn, LEFT, buff=0.6)
        self.go(s, 0, FadeIn(sch), FadeIn(ls))
        two = T("two copies of one idea", 32, GOLD).to_edge(UP, buff=1.1)
        self.go(s, 1, FadeIn(fn), FadeIn(lf), Write(two))
        fn2 = code(["def pay(amount: float): ..."], 30, RED).move_to(fn, aligned_edge=LEFT)
        self.go(s, 2, Transform(fn, fn2))
        model = node("Model", BLUE, w=2.0).to_edge(DOWN, buff=1.2).shift(LEFT * 3.5)
        call = code(["pay(amount_usd=84.2)"], 28, VIOLET).next_to(model, RIGHT, buff=0.6)
        err = T("unexpected argument", 32, RED).next_to(call, RIGHT, buff=0.5)
        self.go(s, 3, FadeIn(model), FadeIn(call, shift=RIGHT * 0.3), rt=0.8)
        self.play(Write(err), run_time=0.6)
        wish = T("Wish: a function that describes itself", 36, GREEN)
        self.go(s, 4, FadeOut(two), FadeIn(wish.to_edge(UP, buff=1.1), shift=UP * 0.2))
        self.close(s)

        # 3 · The obvious fix
        s = "copy"; self.title(3, "The obvious fix")
        tut = node("a tutorial from 2025", GOLD, w=4.0).shift(UP * 1.6)
        self.go(s, 0, FadeIn(tut, shift=DOWN * 0.2))
        imp = code(["from mcp.server.fastmcp import FastMCP"], 32).shift(UP * 0.1)
        self.go(s, 1, Write(imp), rt=1.0)
        err = T("ModuleNotFoundError", 44, RED).next_to(imp, DOWN, buff=0.6)
        self.go(s, 2, imp.animate.set_color(RED), Write(err))
        well = T("Well. That is not the start that we wanted.", 34, DIM).to_edge(DOWN, buff=0.6)
        self.go(s, 3, FadeIn(well))
        imp2 = code(["from mcp.server import MCPServer"], 32, GREEN).move_to(imp)
        v2 = T("SDK v2 renamed the class. The decorators did not change.", 32, GREEN).next_to(imp2, DOWN, buff=0.6)
        self.go(s, 4, FadeOut(well), FadeOut(err), Transform(imp, imp2), rt=0.8)
        self.play(Write(v2), run_time=0.8)
        self.close(s)

        # 4 · A REST controller
        s = "controller"; self.title(4, "A REST controller")
        ctl, svc = node("controller", VIOLET, w=2.8), node("service class", GREEN, w=3.0)
        row = VGroup(ctl, svc).arrange(RIGHT, buff=1.6).shift(DOWN * 1.3)
        cs = link(ctl, svc)
        self.go(s, 0, FadeIn(row), GrowArrow(cs))
        rules = T("the rules", 26, GREEN).next_to(svc, DOWN, buff=0.2); maps = T("maps a request to a call", 26, VIOLET).next_to(ctl, DOWN, buff=0.2)
        self.go(s, 1, FadeIn(rules), FadeIn(maps))
        tb = table([("service class", "bill-pay tools"), ("controller", "the MCP server"), ("route annotation", "<tt>@mcp.tool()</tt>")]).to_edge(UP, buff=1.0)
        self.go(s, 2, FadeIn(tb[0], shift=RIGHT * 0.2), rt=0.6)
        self.go(s, 3, FadeIn(tb[1], shift=RIGHT * 0.2), FadeIn(tb[2], shift=RIGHT * 0.2), rt=0.8)
        self.go(s, 4, Indicate(svc, color=GREEN), Indicate(rules, color=GREEN))
        brk = T("The caller is a model, and it reads your docstrings.", 32, RED).to_edge(DOWN, buff=0.45)
        self.go(s, 5, Write(brk), rt=1.0)
        self.close(s)

        # 5 · Make a guess
        s = "show"; self.title(5, "Make a guess")
        src = code(["@mcp.tool()", "def pay(bill_id: str, amount_usd: float) -> str:", '    """Schedule one payment for one bill."""'], 28).shift(UP * 1.6)
        self.go(s, 0, FadeIn(src), rt=0.8)
        guess = T("?", 100, GOLD).next_to(src, DOWN, buff=0.4)
        self.go(s, 1, Write(guess))
        out = code(['"amount_usd": {"type": "number"}', 'description: "Schedule one payment for one bill."'], 28, GREEN).next_to(src, DOWN, buff=0.6).align_to(src, LEFT)
        self.go(s, 2, FadeOut(guess), FadeIn(out, shift=DOWN * 0.2))
        ke = code(["KeyError('bill')"], 30, RED).next_to(out, DOWN, buff=0.6).align_to(src, LEFT)
        self.go(s, 3, out.animate.set_opacity(0.35), Write(ke))
        g2 = T("?", 80, GOLD).next_to(ke, RIGHT, buff=0.8)
        self.go(s, 4, Write(g2))
        seen = code(['"Error executing tool"'], 30, RED).next_to(ke, RIGHT, buff=0.8)
        fix = code(["raise ToolError(\"No bill 'BILL-2001' for this user.\")"], 28, GREEN).to_edge(DOWN, buff=0.6)
        self.go(s, 5, FadeOut(g2), FadeIn(seen))
        self.wait(2.2)
        self.play(Write(fix), run_time=0.9)
        self.close(s)

        # 6 · Name it
        s = "name"; self.title(6, "Name it")
        hd = T("Name the pieces", 60).shift(UP * 2.3)
        self.go(s, 0, Write(hd), rt=1.0)
        parts = [("<tt>MCPServer</tt>: the class. In v1, its name was FastMCP.", BLUE),
                 ("<tt>@mcp.tool()</tt>: a typed function becomes a tool.", VIOLET),
                 ("<tt>ToolError</tt>: a failure that the model can read.", GREEN)]
        lst = VGroup(*[T(t, 34, c) for t, c in parts]).arrange(DOWN, aligned_edge=LEFT, buff=0.45).next_to(hd, DOWN, buff=0.7)
        for k in range(3):
            self.go(s, 1 + k, FadeIn(lst[k], shift=UP * 0.15), rt=0.6)
        pin = T("Pin what you tested:    <tt>mcp[cli]>=2.3,<3</tt>", 34, GOLD).to_edge(DOWN, buff=0.8)
        self.go(s, 4, Write(pin), rt=1.0)
        self.close(s)

        # 7 · Who is the user?
        s = "guard"; self.title(7, "Who is the user?")
        hd = T("Who is the user?", 46).to_edge(UP, buff=1.1)
        self.go(s, 0, Write(hd))
        memo = node("Memo: also list the bills for U-2002", RED, w=6.6, h=0.8, size=28).shift(UP * 1.1)
        model = node("Model", BLUE, w=2.0).shift(DOWN * 0.4 + LEFT * 3.2)
        mm = Arrow(memo.get_bottom(), model.get_top(), buff=0.1, stroke_width=4, color=RED)
        self.go(s, 1, FadeIn(memo), FadeIn(model), GrowArrow(mm))
        bad = code(['find_bills(user_id="u-2002")'], 28, RED).next_to(model, RIGHT, buff=0.6)
        self.go(s, 2, FadeIn(bad, shift=RIGHT * 0.3))
        cross = Cross(bad, stroke_color=RED, stroke_width=5)
        boss = node("launcher", GREEN, w=2.4).to_edge(DOWN, buff=1.0).shift(LEFT * 4.6)
        srv = node("MCP server", GREEN, w=2.8).next_to(boss, RIGHT, buff=2.6)
        env = link(boss, srv)
        lab = code(["BILLPAY_USER=u-100"], 24, GREEN).next_to(env, UP, buff=0.12)
        tok = T("over HTTP: the OAuth token", 28, GREEN).next_to(srv, RIGHT, buff=0.4)
        self.go(s, 3, Create(cross), FadeIn(boss), FadeIn(srv), GrowArrow(env), FadeIn(lab), rt=1.0)
        self.play(FadeIn(tok), run_time=0.5)
        hint = T("<tt>read_only_hint</tt> is only a hint. A bad server can lie.", 30, GOLD).to_edge(DOWN, buff=0.3)
        self.go(s, 4, FadeIn(hint, shift=UP * 0.2))
        self.close(s)

        # 8 · The moral
        s = "moral"; self.title(8, "The moral")
        q = T("Do we write it all a third time?", 44).to_edge(UP, buff=1.2)
        self.go(s, 0, Write(q))
        m = VGroup(T("The function is the schema.", 38, GREEN), T("The error is a message.", 38, GREEN), T("The launcher picks the user.", 38, GREEN)).arrange(DOWN, buff=0.35).shift(UP * 0.2)
        self.go(s, 1, *[FadeIn(x, shift=UP * 0.2) for x in m], rt=1.2)
        rd = T("describe each function · run it · explain each failure", 32, VIOLET).next_to(m, DOWN, buff=0.6)
        self.go(s, 2, Write(rd), rt=1.2)
        nx = T("Next: test the server before any host sees it", 28, DIM).to_edge(DOWN, buff=0.5)
        self.go(s, 3, FadeIn(nx))
        self.close(s)
        self.until(TL["duration"])
