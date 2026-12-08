"""3Blue1Brown-style twin of "Hosts, clients and servers: MCP as a standard plug" (w09d1-roles), Manim CE with LaTeX.
Each scene waits for its narration lines by their start times in the timeline, and is padded to its exact length.
render: TIMELINE=.../w09d1-roles.timeline.json manim -r 2560,1440 --fps 30 w09d1-roles.manim.py McpRoles"""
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


def node(label, color, w=2.3, h=0.9, size=30):
    box = RoundedRectangle(corner_radius=0.18, width=w, height=h, stroke_color=color, stroke_width=3, fill_color=color, fill_opacity=0.12)
    return VGroup(box, T(label, size)).arrange(ORIGIN)


def link(a, b, color=INK, both=False, buff=0.1):
    """An arrow between the nearest sides of two nodes."""
    A = a.get_right() if a.get_x() < b.get_x() - 0.5 else a.get_left() if a.get_x() > b.get_x() + 0.5 else (a.get_bottom() if a.get_y() > b.get_y() else a.get_top())
    B = b.get_left() if a.get_x() < b.get_x() - 0.5 else b.get_right() if a.get_x() > b.get_x() + 0.5 else (b.get_top() if a.get_y() > b.get_y() else b.get_bottom())
    k = DoubleArrow if both else Arrow
    return k(A, B, buff=buff, stroke_width=4, color=color, max_tip_length_to_length_ratio=0.12)


def strip(ports=4, plugged=0):
    """A power strip: one rounded bar with square sockets; plugged sockets get a small blue plug."""
    bar = RoundedRectangle(corner_radius=0.2, width=0.55 * ports + 0.5, height=0.75, stroke_color=INK, stroke_width=3, fill_color=INK, fill_opacity=0.08)
    socks = VGroup(*[RoundedRectangle(corner_radius=0.06, width=0.36, height=0.36, stroke_color=INK, stroke_width=2) for _ in range(ports)]).arrange(RIGHT, buff=0.19).move_to(bar)
    plugs = VGroup(*[RoundedRectangle(corner_radius=0.05, width=0.24, height=0.42, stroke_width=0, fill_color=BLUE, fill_opacity=1).move_to(socks[i]).shift(UP * 0.12) for i in range(plugged)])
    return VGroup(bar, socks, plugs)


class McpRoles(Scene):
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

    def travel(self, a, color=GOLD, rt=0.9, back=False):
        p0, p1 = (a.get_end(), a.get_start()) if back else (a.get_start(), a.get_end())
        d = Dot(color=color, radius=0.1).move_to(p0)
        self.add(d)
        self.play(MoveAlongPath(d, Line(p0, p1)), run_time=rt)
        self.remove(d)

    def construct(self):
        # 1 · The question
        s = "ask"; self.title(1, "The question")
        tools = node("your 3 tools", GREEN, w=2.8)
        self.go(s, 0, FadeIn(tools, shift=UP * 0.2))
        hosts = VGroup(node("Chat app", BLUE, w=2.4), node("IDE assistant", BLUE, w=2.8), node("Teammate's agent", BLUE, w=3.2)).arrange(RIGHT, buff=0.6).shift(UP * 1.6)
        self.go(s, 1, *[FadeIn(h, shift=DOWN * 0.2) for h in hosts], rt=1.0)
        self.go(s, 2, *[Indicate(h, color=BLUE) for h in hosts], rt=1.2)
        q = T("How much glue code do you write?", 44).to_edge(DOWN, buff=1.0)
        self.go(s, 3, Write(q))
        self.close(s)

        # 2 · Nine pieces of glue
        s = "glue"; self.title(2, "Nine pieces of glue")
        apps = VGroup(*[node(t, BLUE, w=2.9, h=0.75, size=28) for t in ["Chat app", "IDE assistant", "Teammate's agent"]]).arrange(DOWN, buff=0.6).shift(LEFT * 3.6 + DOWN * 0.2)
        tls = VGroup(*[node(t, GREEN, w=2.6, h=0.75, size=26) for t in ["tool 1", "tool 2", "tool 3"]]).arrange(DOWN, buff=0.6).shift(RIGHT * 3.6 + DOWN * 0.2)
        one = T("the schemas and the code live in one program", 30, GOLD).to_edge(UP, buff=1.1)
        self.go(s, 0, FadeIn(tls), Write(one))
        own = T("each app: its own way to call a tool", 30, VIOLET).to_edge(UP, buff=1.1)
        self.go(s, 1, FadeIn(apps), ReplacementTransform(one, own))
        lines = VGroup(*[Line(a.get_right(), t.get_left(), color=RED, stroke_width=3) for a in apps for t in tls])
        self.go(s, 2, *[Create(l) for l in lines], rt=1.4)
        nine = T("3 apps × 3 tools = 9 pieces of glue", 40, RED).to_edge(DOWN, buff=0.6)
        self.go(s, 3, Write(nine))
        more = T("every new app: 3 more", 30, GOLD).next_to(nine, UP, buff=0.3)
        self.go(s, 4, FadeIn(more, shift=UP * 0.2))
        self.close(s)

        # 3 · The obvious fix
        s = "copy"; self.title(3, "The obvious fix")
        apps = VGroup(*[node(t, BLUE, w=2.9, h=0.75, size=28) for t in ["Chat app", "IDE assistant", "Teammate's agent"]]).arrange(DOWN, buff=0.7).shift(LEFT * 3.2 + DOWN * 0.3)
        copies = VGroup(*[node("copy of the tools", GREEN, w=3.2, h=0.75, size=26).next_to(a, RIGHT, buff=0.8) for a in apps])
        hd = T("Copy the tool code into each app", 38).to_edge(UP, buff=1.1)
        self.go(s, 0, Write(hd), FadeIn(apps), *[FadeIn(c, shift=RIGHT * 0.2) for c in copies], rt=1.0)
        self.go(s, 1, Indicate(copies, color=GOLD))
        rel = VGroup(*[T(f"release {i + 1}", 28, RED).next_to(c, RIGHT, buff=0.4) for i, c in enumerate(copies)])
        self.go(s, 2, *[c[0].animate.set_stroke(RED) for c in copies], *[FadeIn(r) for r in rel])
        four = T("a 4th app: 3 more copies", 32, RED).next_to(apps, DOWN, buff=0.5).align_to(apps, LEFT)
        self.go(s, 3, FadeIn(four, shift=UP * 0.2))
        well = T("Well. That is not the fix we wanted.", 36, DIM).to_edge(DOWN, buff=0.5)
        self.go(s, 4, FadeIn(well))
        self.close(s)

        # 4 · A power strip
        s = "strip"; self.title(4, "A power strip")
        ps = strip(4, 0).scale(1.6).shift(DOWN * 0.4)
        self.go(s, 0, FadeIn(ps))
        same = T("one socket shape: any plug fits", 30, GOLD).next_to(ps, DOWN, buff=0.5)
        ps1 = strip(4, 1).scale(1.6).move_to(ps)
        self.go(s, 1, Transform(ps, ps1), Write(same))
        maps = [("power strip", "MCP server"), ("socket shape", "the protocol"), ("plug", "a client"), ("device behind it", "the host")]
        table = VGroup(*[VGroup(T(a, 32, GOLD), T("→", 32, DIM), T(b, 32)) for a, b in maps])
        w = max(r[0].width for r in table)
        for r in table:
            r[1].next_to(r[0], RIGHT, buff=0.35 + w - r[0].width); r[2].next_to(r[1], RIGHT, buff=0.35)
        table.arrange(DOWN, aligned_edge=LEFT, buff=0.24).to_edge(UP, buff=1.0)
        self.go(s, 2, FadeOut(same), ps.animate.shift(DOWN * 1.2))
        self.go(s, 3, FadeIn(table[0], shift=RIGHT * 0.2), rt=0.6)
        self.go(s, 4, FadeIn(table[1], shift=RIGHT * 0.2), rt=0.6)
        ps3 = strip(4, 3).scale(1.6).move_to(ps)
        self.go(s, 5, FadeIn(table[2], shift=RIGHT * 0.2), FadeIn(table[3], shift=RIGHT * 0.2), Transform(ps, ps3), rt=0.8)
        model = node("Model", BLUE, w=2.0).next_to(ps, RIGHT, buff=2.0)
        txt = Arrow(ps.get_right(), model.get_left(), buff=0.15, stroke_width=4, color=RED)
        brk = T("a host also reads text, and a model reads it", 30, RED).next_to(ps, DOWN, buff=0.45)
        self.go(s, 6, FadeIn(model), GrowArrow(txt), Write(brk), rt=1.0)
        self.close(s)

        # 5 · Make a guess
        s = "call"; self.title(5, "Make a guess")
        user = node("User", GOLD, w=1.8)
        host = VGroup(RoundedRectangle(corner_radius=0.2, width=4.4, height=3.0, stroke_color=BLUE, stroke_width=3, fill_color=BLUE, fill_opacity=0.06))
        hlab = T("Host: chat app", 26, BLUE).next_to(host[0].get_top(), DOWN, buff=0.15)
        model = node("Model", BLUE, w=1.9, h=0.75, size=28)
        client = node("Client", VIOLET, w=1.9, h=0.75, size=28)
        VGroup(model, client).arrange(DOWN, buff=0.55).move_to(host[0]).shift(DOWN * 0.2)
        server = node("MCP server", GREEN, w=2.6)
        row = VGroup(user, VGroup(host, hlab, model, client), server).arrange(RIGHT, buff=1.4).shift(DOWN * 0.2)
        server.set_y(client.get_y())
        u_h = link(user, host[0], both=True)
        q = T("“What is the late fee if I pay 5 days late?”", 30, GOLD).to_edge(UP, buff=1.0)
        self.go(s, 0, FadeIn(row), GrowArrow(u_h), Write(q), rt=1.0)
        guess = T("?", 110, GOLD).next_to(model, UP, buff=0.1).shift(RIGHT * 1.5)
        a_ms = DashedLine(model.get_right(), server.get_left(), color=RED, dash_length=0.12)
        self.go(s, 1, Write(guess), Create(a_ms))
        c_s = link(client, server, both=True)
        lst = T("<tt>tools/list</tt>", 26, VIOLET).next_to(server, UP, buff=0.3)
        self.go(s, 2, FadeOut(guess), FadeOut(a_ms), GrowArrow(c_s), Write(lst))
        m_c = Arrow(model.get_bottom(), client.get_top(), buff=0.08, stroke_width=4, color=INK)
        ask = T("<tt>late_fee(5)</tt>", 24, VIOLET).next_to(m_c, LEFT, buff=0.15)
        self.go(s, 3, GrowArrow(m_c), FadeIn(ask))
        call = T("<tt>tools/call</tt>  id 7", 26, VIOLET).next_to(server, UP, buff=0.3)
        self.go(s, 4, FadeOut(lst), Write(call))
        self.travel(c_s, VIOLET, 0.8)
        res = T("result  id 7:  25.0", 26, GREEN).next_to(server, DOWN, buff=0.3)
        ans = T("“The fee is $25.”", 32, GREEN).next_to(row, DOWN, buff=0.5)
        self.go(s, 5, Write(res))
        self.travel(c_s, GREEN, 0.8, back=True)
        self.play(Write(ans), run_time=0.6)
        self.close(s)

        # 6 · Name it
        s = "name"; self.title(6, "Name it")
        hd = T("The three roles of MCP", 60).shift(UP * 2.3)
        self.go(s, 0, Write(hd), rt=1.0)
        parts = [("<b>host</b>: the app the user works in. It owns the model and the chat.", BLUE),
                 ("<b>client</b>: a connector inside the host, one for each server.", VIOLET),
                 ("<b>server</b>: offers tools, data or prompts.", GREEN)]
        lst = VGroup(*[T(t, 34, c) for t, c in parts]).arrange(DOWN, aligned_edge=LEFT, buff=0.45).next_to(hd, DOWN, buff=0.7)
        for k in range(3):
            self.go(s, 1 + k, FadeIn(lst[k], shift=UP * 0.15), rt=0.6)
        br = T("browser = host    tab = client    website = server", 34, GOLD).to_edge(DOWN, buff=0.8)
        self.go(s, 4, Write(br), rt=1.0)
        self.close(s)

        # 7 · What MCP does not do
        s = "guard"; self.title(7, "What MCP does not do")
        hd = T("What does MCP not do?", 46).to_edge(UP, buff=1.1)
        self.go(s, 0, Write(hd))
        srv, api = node("MCP server", GREEN, w=2.6), node("Your API", BLUE, w=2.4)
        VGroup(srv, api).arrange(RIGHT, buff=1.8).shift(UP * 0.5)
        wr = link(srv, api)
        stays = T("it wraps your API; the API stays", 30, GREEN).next_to(VGroup(srv, api), DOWN, buff=0.35)
        self.go(s, 1, FadeIn(srv), FadeIn(api), GrowArrow(wr), Write(stays))
        unsafe = T("It cannot enforce security at the protocol level.", 34, RED).shift(DOWN * 1.3)
        self.go(s, 2, Write(unsafe), srv[0].animate.set_stroke(RED))
        keep = T("Vet each server. Keep your own checks.", 36, VIOLET).to_edge(DOWN, buff=0.7)
        self.go(s, 3, FadeIn(keep, shift=UP * 0.2))
        self.close(s)

        # 8 · The moral
        s = "moral"; self.title(8, "The moral")
        q = T("How much glue do you write?", 44).to_edge(UP, buff=1.2)
        self.go(s, 0, Write(q))
        ps = strip(4, 3).scale(1.4).shift(UP * 0.4)
        m1 = T("One server. Every host plugs in the same way.", 36, GREEN).next_to(ps, DOWN, buff=0.4)
        self.go(s, 1, FadeIn(ps), FadeIn(m1, shift=UP * 0.2))
        m2 = T("The model asks the host. Only the client talks to the server.", 36, VIOLET).next_to(m1, DOWN, buff=0.45)
        self.go(s, 2, Write(m2), rt=1.2)
        nx = T("Next: what a server can offer, and who presses the button", 28, DIM).to_edge(DOWN, buff=0.5)
        self.go(s, 3, FadeIn(nx))
        self.close(s)
        self.until(TL["duration"])
