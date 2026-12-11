"""3Blue1Brown-style twin of "What the agent can touch" (w14d3-access), Manim CE with LaTeX.
Each scene waits for its narration lines by their start times in the timeline, and is padded to its exact length.
Facts: the API gateway with a key per partner; PocketOS (a token with too much access, a volume deleted in about nine
seconds); the hotel key card; least privilege and the tool gateway's four rules; the Agents Rule of Two; MCP stateless.
render: TIMELINE=.../w14d3-access.timeline.json manim -r 2560,1440 --fps 30 w14d3-access.manim.py AgentAccess"""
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


def link(a, b, color=DIM, buff=0.1, dashed=False):
    """An arrow between the nearest sides of two mobjects."""
    dx, dy = b.get_x() - a.get_x(), b.get_y() - a.get_y()
    if abs(dx) > abs(dy) * 1.2:
        A, B = (a.get_right(), b.get_left()) if dx > 0 else (a.get_left(), b.get_right())
    else:
        A, B = (a.get_bottom(), b.get_top()) if dy < 0 else (a.get_top(), b.get_bottom())
    ar = Arrow(A, B, buff=buff, stroke_width=3, color=color, max_tip_length_to_length_ratio=0.25, max_stroke_width_to_length_ratio=8)
    return DashedVMobject(ar, num_dashes=12) if dashed else ar


def rows(items, size=30, buff=0.28):
    """A left-aligned list of (text, colour) rows."""
    return VGroup(*[T(t, size, c) for t, c in items]).arrange(DOWN, buff=buff, aligned_edge=LEFT)


def bars(vals, labels, colors, unit=1.0, w=0.9, buff=0.7, size=26, tops=None):
    """Bars on a common floor, a label under each and an optional value on top."""
    g = VGroup(*[Rectangle(width=w, height=max(0.02, v * unit), stroke_width=0, fill_color=c, fill_opacity=0.85) for v, c in zip(vals, colors)])
    g.arrange(RIGHT, buff=buff, aligned_edge=DOWN)
    ls = VGroup(*[T(l, size, DIM).next_to(b, DOWN, buff=0.18) for b, l in zip(g, labels)])
    ts = VGroup(*[T(t, size, c).next_to(b, UP, buff=0.12) for b, t, c in zip(g, tops, colors)]) if tops else VGroup()
    return g, ls, ts


class AgentAccess(Scene):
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

    def fin(self, sid, k, *anims, rt=0.6):  # the last line: drawn by the scene end minus 1.6 s
        self.until(min(self.line(sid, k), SC[sid]["end"] - 1.75 - rt))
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
        q = T("What can the agent touch?", 34, GOLD).shift(UP * 1.8)
        self.go(s, 0, FadeIn(q), rt=0.5)
        ag = node("agent", VIOLET, w=2.2).shift(LEFT * 3.0 + DOWN * 0.2)
        ks = VGroup(*[node(f"tool {i + 1} key", GOLD, w=2.4, h=0.7, size=24) for i in range(3)]).arrange(DOWN, buff=0.25).shift(RIGHT * 2.4 + DOWN * 0.2)
        self.go(s, 1, FadeIn(ag), LaggedStart(*[FadeIn(k) for k in ks], lag_ratio=0.25), *[GrowArrow(Arrow(ag.get_right(), k.get_left(), buff=0.15, color=DIM, stroke_width=2, tip_length=0.15)) for k in ks], rt=0.9)
        sf = T("Is that safe?", 30, VIOLET).shift(DOWN * 2.3)
        self.go(s, 2, FadeIn(sf), rt=0.4)
        self.close(s)

        # 2 · What you know
        s = "familiar"; self.title(2, "What you know")
        gw = node("API gateway", BLUE, w=3.0).shift(UP * 0.3)
        db = node("database", DIM, w=2.6).shift(RIGHT * 4.2 + UP * 0.3)
        self.go(s, 0, FadeIn(gw), FadeIn(db), GrowArrow(link(gw, db)), rt=0.6)
        ps = VGroup(*[node(f"partner {c}", GOLD, w=2.4, h=0.7, size=24) for c in "ABC"]).arrange(DOWN, buff=0.3).shift(LEFT * 4.2 + UP * 0.3)
        pl = T("own key, own routes, own rate limit", 24, INK).next_to(ps, DOWN, buff=0.3)
        self.go(s, 1, LaggedStart(*[FadeIn(p) for p in ps], lag_ratio=0.25), *[GrowArrow(Arrow(p.get_right(), gw.get_left(), buff=0.15, color=DIM, stroke_width=2, tip_length=0.15)) for p in ps], rt=0.9)
        self.mid(s, 1, 0.5, FadeIn(pl), rt=0.4)
        mk = T("no partner holds the master key; the gateway checks every call", 26, GREEN).shift(DOWN * 2.4)
        self.go(s, 2, FadeIn(mk), rt=0.5)
        self.close(s)

        # 3 · One strong token?
        s = "break"; self.title(3, "One strong token?")
        tk = node("one strong token in the agent config", RED, w=5.6).shift(UP * 2.1)
        self.go(s, 0, FadeIn(tk), rt=0.5)
        po = VGroup(T("PocketOS: a coding agent finds a token with too much access,", 24, INK), T("in a file that has nothing to do with its task", 24, INK)).arrange(DOWN, buff=0.15).shift(UP * 0.8)
        self.go(s, 1, FadeIn(po), rt=0.5)
        dl = VGroup(VGroup(T("about 9 s", 40, RED), T("to delete a production volume", 24, DIM)).arrange(DOWN, buff=0.15), VGroup(T("same volume", 32, RED), T("held the backups", 24, DIM)).arrange(DOWN, buff=0.15)).arrange(RIGHT, buff=1.6).shift(DOWN * 0.6)
        self.go(s, 2, FadeIn(dl[0]), rt=0.4)
        self.mid(s, 2, 0.6, FadeIn(dl[1]), rt=0.4)
        sc = T("the token allowed it; a token scoped to the task can stop that", 26, GOLD).shift(DOWN * 2.2)
        self.go(s, 3, FadeIn(sc), rt=0.5)
        self.close(s)

        # 4 · The key card
        s = "analogy"; self.title(4, "The key card")
        fd = node("front desk", GOLD, w=2.6).shift(LEFT * 4.2 + UP * 1.7)
        self.go(s, 0, FadeIn(fd), rt=0.4)
        kc = node("key card", BLUE, w=2.4).shift(UP * 1.7)
        dr = VGroup(node("your room", GREEN, w=2.4, h=0.7, size=24), node("the gym", GREEN, w=2.4, h=0.7, size=24)).arrange(DOWN, buff=0.25).shift(RIGHT * 4.0 + UP * 1.7)
        nt = T("only for the nights of your stay", 24, DIM).next_to(kc, DOWN, buff=0.25)
        self.go(s, 1, FadeIn(kc), GrowArrow(link(fd, kc)), rt=0.5)
        self.mid(s, 1, 0.4, FadeIn(dr), *[GrowArrow(Arrow(kc.get_right(), d.get_left(), buff=0.12, color=DIM, stroke_width=2, tip_length=0.15)) for d in dr], FadeIn(nt), rt=0.6)
        mk = T("the master key stays behind the desk", 24, RED).next_to(fd, DOWN, buff=0.3)
        self.go(s, 2, FadeIn(mk), rt=0.4)
        mp = T("desk = tool gateway;  card = a one-tenant credential;  doors = the allow list", 24, GOLD).shift(DOWN * 0.6)
        self.go(s, 3, FadeIn(mp), rt=0.5)
        br = VGroup(T("breaks: a guest has one intent;", 26, RED), T("an agent reads text from users, pages and documents that can steer it", 26, RED)).arrange(DOWN, buff=0.15).shift(DOWN * 1.9)
        self.go(s, 4, FadeIn(br[0]), rt=0.4)
        self.mid(s, 4, 0.35, FadeIn(br[1]), rt=0.4)
        self.close(s)

        # 5 · Least privilege
        s = "name"; self.title(5, "Least privilege")
        lp = VGroup(T("least privilege", 36, GOLD), T("each part gets only the access it needs", 26, INK)).arrange(DOWN, buff=0.2).shift(UP * 2.0)
        self.go(s, 0, FadeIn(lp), rt=0.5)
        gw = node("tool gateway: one front door for all tool calls", BLUE, w=6.6).shift(UP * 0.5)
        self.go(s, 1, FadeIn(gw), rt=0.5)
        rl = VGroup(*[node(t, GREEN, w=3.0, h=0.8, size=22) for t in ["one-tenant credentials", "allow list per agent", "read and write apart", "rate limit per tool"]]).arrange(RIGHT, buff=0.2).shift(DOWN * 1.2)
        self.go(s, 2, FadeIn(rl[0]), rt=0.3)
        self.mid(s, 2, 0.25, FadeIn(rl[1]), rt=0.3)
        self.mid(s, 2, 0.5, FadeIn(rl[2]), rt=0.3)
        self.mid(s, 2, 0.75, FadeIn(rl[3]), rt=0.3)
        self.close(s)

        # 6 · Make a guess
        s = "predict"; self.title(6, "Make a guess")
        pi = T("prompt injection: text that tries to override your instructions", 26, DIM).shift(UP * 2.5)
        self.go(s, 0, FadeIn(pi), rt=0.5)
        r2 = T("Meta, the Agents Rule of Two: at most two of three in one session", 26, GOLD).shift(UP * 1.6)
        self.go(s, 1, FadeIn(r2), rt=0.5)
        pw = VGroup(*[node(t, c, w=3.8) for t, c in [("untrusted input", RED), ("sensitive data or systems", BLUE), ("change state or talk out", VIOLET)]]).arrange(RIGHT, buff=0.3).shift(UP * 0.3)
        self.go(s, 2, LaggedStart(*[FadeIn(p) for p in pw], lag_ratio=0.3), rt=0.9)
        g = T("A bill pay agent: which two does it need? Make a guess.", 26, VIOLET).shift(DOWN * 1.0)
        self.go(s, 3, FadeIn(g), rt=0.4)
        an = T("the last two: so its input must be trusted, or a person approves each write", 24, GREEN).shift(DOWN * 1.9)
        self.go(s, 4, Indicate(pw[1], color=BLUE), Indicate(pw[2], color=VIOLET), FadeIn(an), rt=0.8)
        sw = T("Simon Willison: the lethal trifecta", 24, DIM).shift(DOWN * 2.7)
        self.go(s, 5, FadeIn(sw), rt=0.4)
        self.close(s)

        # 7 · Two more points
        s = "guard"; self.title(7, "Two more points")
        hd = T("two more points for the design round", 26, DIM).shift(UP * 2.5)
        self.go(s, 0, FadeIn(hd), rt=0.4)
        p1 = T("1. the gateway does not make the model safe; it limits the damage", 28, GOLD).shift(UP * 1.2)
        self.go(s, 1, FadeIn(p1), rt=0.5)
        p2 = T("2. MCP, the Model Context Protocol: a standard way to give tools to agents", 26, BLUE).shift(UP * 0.0)
        self.go(s, 2, FadeIn(p2), rt=0.5)
        lb = node("load balancer", DIM, w=2.8).shift(LEFT * 3.0 + DOWN * 1.6)
        sv = VGroup(*[node("tool server", GREEN, w=2.4, h=0.6, size=22) for _ in range(3)]).arrange(DOWN, buff=0.15).shift(RIGHT * 2.0 + DOWN * 1.6)
        nl = T("no handshake, no session ID", 22, INK).next_to(lb, UP, buff=0.25)
        self.go(s, 3, FadeIn(lb), FadeIn(nl), rt=0.4)
        self.mid(s, 3, 0.35, FadeIn(sv), *[GrowArrow(Arrow(lb.get_right(), x.get_left(), buff=0.12, color=DIM, stroke_width=2, tip_length=0.15)) for x in sv], rt=0.6)
        self.close(s)

        # 8 · The moral
        s = "moral"; self.title(8, "The moral")
        q = T("The key of every tool for the agent?", 30, VIOLET).shift(UP * 2.0)
        self.go(s, 0, FadeIn(q), rt=0.5)
        a = T("No: no raw credentials; one front door, keys scoped to the task", 28, RED).shift(UP * 0.9)
        self.go(s, 1, FadeIn(a), rt=0.5)
        m = T("Give each agent the smallest key that does the job.", 30, GOLD).shift(DOWN * 0.3)
        self.go(s, 2, FadeIn(m), rt=0.5)
        nx = T("Next in this lesson: budgets, traces and three real systems", 26, VIOLET).to_edge(DOWN, buff=0.5)
        self.fin(s, 3, FadeIn(nx), rt=0.5)
        self.close(s)
