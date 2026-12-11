"""3Blue1Brown-style twin of "Tuning and locking down a local model" (w11d2-tuning), Manim CE with LaTeX.
Each scene waits for its narration lines by their start times in the timeline, and is padded to its exact length.
Facts from the lesson: keep alive 5 minutes; ollama ps 48% CPU / 52% GPU; KV cache type 8 or 4 bits with Flash Attention;
7B to 14B on 10 to 16 GB GPUs; gpt-oss-20b on a 32 GB Mac, 12 to 13 GB, 39 to 55 tokens a second;
Cisco, September 2025: 1,139 open Ollama servers; default 127.0.0.1, port 11434.
render: TIMELINE=.../w11d2-tuning.timeline.json manim -r 2560,1440 --fps 30 w11d2-tuning.manim.py TuneAndLock"""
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
           ("≈", r"$\approx$"), ("…", r"\dots{}"), ("    ", r"\quad "), ("≤", r"$\leq$"), ("≥", r"$\geq$")]


def tex(s):
    s = "".join(TEX_ESC.get(c, c) for c in s)
    for a, b in TEX_SUB:
        s = s.replace(a, b)
    return s


def T(s, size=36, color=INK):
    m = Tex(tex(s), font_size=size, color=color)
    if m.width > 13.0:  # never wider than the frame
        m.scale_to_fit_width(13.0)
    return m


def node(label, color, w=2.3, h=0.9, size=28):
    box = RoundedRectangle(corner_radius=0.18, width=w, height=h, stroke_color=color, stroke_width=3, fill_color=color, fill_opacity=0.12)
    t = T(label, size)
    if t.width > w - 0.25:
        t.scale_to_fit_width(w - 0.25)
    return VGroup(box, t).arrange(ORIGIN)


def arrow(a, b, color=DIM, buff=0.1):
    return Arrow(a, b, buff=buff, stroke_width=3, color=color, max_tip_length_to_length_ratio=0.15)


def chain(labels, colors, w=2.6, buff=0.8, h=0.9, size=28):
    boxes = VGroup(*[node(t, c, w=w, h=h, size=size) for t, c in zip(labels, colors)]).arrange(RIGHT, buff=buff)
    arrows = VGroup(*[Arrow(boxes[i].get_right(), boxes[i + 1].get_left(), buff=0.06, stroke_width=3, color=DIM,
                            max_tip_length_to_length_ratio=0.3) for i in range(len(boxes) - 1)])
    return boxes, arrows


def rows(items, size=30, buff=0.3):  # items: (text, color)
    return VGroup(*[T(t, size, c) for t, c in items]).arrange(DOWN, buff=buff, aligned_edge=LEFT)


def code(lines, size=24, color=INK):
    return VGroup(*[T("<tt>" + l + "</tt>", size, color) for l in lines]).arrange(DOWN, buff=0.14, aligned_edge=LEFT)


def bars(vals, colors, labels, unit=1.0, w=1.1, buff=0.9, size=26):  # bars standing on one base line
    bs = VGroup(*[Rectangle(width=w, height=max(0.02, v * unit), stroke_width=0, fill_color=c, fill_opacity=0.85) for v, c in zip(vals, colors)])
    bs.arrange(RIGHT, buff=buff, aligned_edge=DOWN)
    ls = VGroup(*[T(l, size, c).next_to(b, DOWN, buff=0.2) for l, c, b in zip(labels, colors, bs)])
    return bs, ls


def person(color, r=0.28):
    h = Circle(radius=r, color=color, fill_opacity=0.3, stroke_width=3)
    b = Arc(radius=r * 1.6, start_angle=PI * 0.1, angle=PI * 0.8, color=color, stroke_width=3).next_to(h, DOWN, buff=0.08)
    return VGroup(h, b)




class TuneAndLock(Scene):
    def until(self, t):
        dt = t - self.renderer.time
        if dt > 1e-3:
            self.wait(dt)

    def line(self, sid, k):
        return SC[sid]["lines"][k]["start"]

    def go(self, sid, k, *anims, rt=0.8):
        t = min(self.line(sid, k), SC[sid]["end"] - 1.75 - rt)  # every line fully drawn by the scene end minus 1.6 s
        self.until(t)
        if anims:
            self.play(*anims, run_time=rt)

    def mid(self, sid, k, frac, *anims, rt=0.5):  # an animation part way through line k
        ln = SC[sid]["lines"][k]
        self.until(min(ln["start"] + frac * (ln["end"] - ln["start"]), SC[sid]["end"] - 1.75 - rt))
        self.play(*anims, run_time=rt)

    def close(self, sid):
        self.until(SC[sid]["end"] - 0.55)
        if self.mobjects:
            self.play(*[FadeOut(m) for m in self.mobjects], run_time=0.45)
        self.until(SC[sid]["end"])

    def title(self, n, text):
        self.add(T(f"<b>{n}</b>    {text}", 28, DIM).to_corner(UL, buff=0.45))

    def construct(self):
        # 1 · A few settings
        s = "pickup"; self.title(1, "A few settings")
        h = T("Your model fits. A few settings change how it behaves.", 32, INK).shift(UP * 1.6)
        f = T("settings from the Ollama FAQ", 28, DIM).next_to(h, DOWN, buff=0.35)
        o = T("one setting decides who else can reach it", 30, RED).shift(DOWN * 1.0)
        self.go(s, 0, Write(h), FadeIn(f), rt=1.0)
        self.mid(s, 0, 0.6, FadeIn(o), rt=0.5)
        self.close(s)

        # 2 · Keep alive
        s = "alive"; self.title(2, "Keep alive")
        ax = NumberLine(x_range=[0, 6, 1], length=9, color=DIM, include_numbers=True, font_size=24).shift(DOWN * 0.2)
        ml = T("minutes after the last request", 22, DIM).next_to(ax, DOWN, buff=0.5)
        bar = Rectangle(width=ax.n2p(5)[0] - ax.n2p(0)[0], height=0.4, stroke_width=0, fill_color=GREEN, fill_opacity=0.7).next_to(ax, UP, buff=0.15, aligned_edge=LEFT)
        bl = T("keep alive: 5 minutes after the last request", 28, GREEN).next_to(bar, UP, buff=0.3).align_to(bar, LEFT)
        self.go(s, 0, Create(ax), FadeIn(ml), GrowFromEdge(bar, LEFT), FadeIn(bl), rt=1.0)
        r = rows([("a negative value: it stays loaded", BLUE), ("0: it unloads at once", RED), ("then the next request waits for a reload", RED)], 26, 0.15).to_edge(DOWN, buff=0.35).shift(LEFT * 2)
        self.go(s, 1, FadeIn(r[0]), rt=0.5)
        self.mid(s, 1, 0.35, FadeIn(r[1]), rt=0.4)
        self.mid(s, 1, 0.6, FadeIn(r[2]), rt=0.4)
        self.close(s)

        # 3 · Make a guess
        s = "ps"; self.title(3, "Make a guess")
        c = code(["$ ollama ps"], 30, GOLD).shift(UP * 2.0 + LEFT * 3.6)
        h = T("each loaded model, and where it sits", 28, INK).next_to(c, RIGHT, buff=0.6)
        self.go(s, 0, FadeIn(c), FadeIn(h), rt=0.6)
        bar = VGroup(Rectangle(width=4.8, height=0.8, stroke_width=0, fill_color=RED, fill_opacity=0.7),
                     Rectangle(width=5.2, height=0.8, stroke_width=0, fill_color=GREEN, fill_opacity=0.7)).arrange(RIGHT, buff=0).shift(UP * 0.4)
        bl = VGroup(T("CPU: 48\\%", 28, INK).move_to(bar[0]), T("GPU: 52\\%", 28, INK).move_to(bar[1]))
        bl = VGroup(T("CPU: 48%", 28, INK).move_to(bar[0]), T("GPU: 52%", 28, INK).move_to(bar[1]))
        g = T("Pause and guess: 48% CPU, 52% GPU?", 30, VIOLET).shift(DOWN * 1.0)
        self.go(s, 1, FadeIn(bar), FadeIn(bl), rt=0.6)
        self.mid(s, 1, 0.3, Write(g), rt=0.7)
        a = rows([("part did not fit in the GPU share of memory", INK), ("that part runs on the CPU: much slower", RED), ("you want 100% GPU", GREEN)], 28, 0.2).shift(DOWN * 1.6)
        self.go(s, 2, FadeOut(g), FadeIn(a[0]), rt=0.5)
        self.mid(s, 2, 0.4, FadeIn(a[1]), rt=0.4)
        self.mid(s, 2, 0.75, FadeIn(a[2]), rt=0.4)
        self.close(s)

        # 4 · Settings for the cache
        s = "cache"; self.title(4, "Settings for the cache")
        reqs = VGroup(*[node(f"request {i}", GOLD, w=2.2, h=0.6, size=22) for i in (1, 2, 3)]).arrange(DOWN, buff=0.2).shift(LEFT * 4.6 + UP * 0.8)
        caches = VGroup(*[Rectangle(width=2.4, height=0.5, stroke_width=0, fill_color=VIOLET, fill_opacity=0.7).next_to(r, RIGHT, buff=0.4) for r in reqs])
        p = T("the parallel setting: a cache per request", 28, VIOLET).next_to(reqs, UP, buff=0.4).align_to(reqs, LEFT)
        self.go(s, 0, FadeIn(p), LaggedStart(*[AnimationGroup(FadeIn(r), GrowFromEdge(c, LEFT)) for r, c in zip(reqs, caches)], lag_ratio=0.4), rt=1.4)
        bits = VGroup(*[VGroup(Rectangle(width=w, height=0.5, stroke_width=0, fill_color=c, fill_opacity=0.75), T(t, 24, INK)).arrange(RIGHT, buff=0.3)
                        for w, c, t in [(3.2, BLUE, "16 bits"), (1.6, GREEN, "8 bits: about half"), (0.8, GOLD, "4 bits: about a quarter")]]).arrange(DOWN, buff=0.2, aligned_edge=LEFT).shift(RIGHT * 2.6 + UP * 0.8)
        ct = T("the cache type: 8 or 4 bits, not 16", 28, GREEN).next_to(bits, UP, buff=0.4)
        fa = T("the cache type needs Flash Attention", 26, GOLD).next_to(bits, DOWN, buff=0.3)
        self.go(s, 1, FadeIn(ct), LaggedStart(*[FadeIn(b) for b in bits], lag_ratio=0.4), rt=1.2)
        self.mid(s, 1, 0.65, FadeIn(fa), rt=0.5)
        rs = rows([("read at start: set it, close Ollama, open it again", INK), ("a restart of the Mac resets it", RED)], 28, 0.2).to_edge(DOWN, buff=0.4)
        self.go(s, 2, FadeIn(rs[0]), rt=0.5)
        self.mid(s, 2, 0.65, FadeIn(rs[1]), rt=0.4)
        self.close(s)

        # 5 · How big a model?
        s = "size"; self.title(5, "How big a model?")
        a = VGroup(node("a GPU with 10 to 16 GB", BLUE, w=4.4), T("models of 7B to 14B", 30, BLUE)).arrange(DOWN, buff=0.3).shift(LEFT * 3.4 + UP * 1.0)
        tw = T("Thoughtworks podcast", 24, DIM).next_to(a, UP, buff=0.3)
        self.go(s, 0, FadeIn(tw), FadeIn(a), rt=0.8)
        b = VGroup(node("a Mac: 24 to 48 GB of unified memory", GREEN, w=5.6), T("the same range fits", 28, GREEN)).arrange(DOWN, buff=0.3).shift(RIGHT * 3.2 + UP * 1.0)
        self.go(s, 1, FadeIn(b), rt=0.7)
        sw = T("Simon Willison: gpt-oss-20b on a 32 GB Mac", 30, GOLD).shift(DOWN * 1.2)
        self.mid(s, 1, 0.55, FadeIn(sw), rt=0.5)
        r = T("about 12 to 13 GB, 39 to 55 tokens a second", 30, INK).next_to(sw, DOWN, buff=0.35)
        self.go(s, 2, FadeIn(r), rt=0.5)
        self.close(s)

        # 6 · Share it with the team?
        s = "break"; self.title(6, "Share it with the team?")
        lap = node("your laptop: Ollama", GREEN, w=3.6).shift(LEFT * 4.0)
        net = node("the internet", RED, w=2.8).shift(RIGHT * 3.6)
        a = DoubleArrow(lap.get_right(), net.get_left(), buff=0.1, color=RED, stroke_width=3)
        al = T("listen on every interface", 26, RED).next_to(a, UP, buff=0.15)
        h = T("The obvious fix: one setting, and done", 32, GOLD).shift(UP * 2.2)
        self.go(s, 0, Write(h), FadeIn(lap), rt=0.8)
        self.mid(s, 0, 0.55, GrowFromCenter(a), FadeIn(al), FadeIn(net), rt=0.7)
        c = T("Cisco, September 2025: 1,139 Ollama servers open to the internet", 28, RED).shift(DOWN * 1.5)
        n = T("no login at all", 32, RED).next_to(c, DOWN, buff=0.3)
        self.go(s, 1, FadeIn(c), rt=0.6)
        self.mid(s, 1, 0.65, FadeIn(n), rt=0.4)
        self.close(s)

        # 7 · What Cisco found
        s = "risks"; self.title(7, "What Cisco found")
        srv = node("your open server", RED, w=3.4).shift(LEFT * 3.8)
        rk = VGroup(*[T(t, 28, c) for t, c in [("strangers use your models", INK), ("resource hijacking: they burn your compute", GOLD),
                                                ("model extraction: they copy it", VIOLET), ("poisoning: they change a model", RED)]]).arrange(DOWN, buff=0.45, aligned_edge=LEFT).shift(RIGHT * 2.2)
        ar = VGroup(*[arrow(srv.get_right(), r.get_left(), DIM) for r in rk])
        self.go(s, 0, FadeIn(srv), FadeIn(rk[0]), GrowArrow(ar[0]), rt=0.6)
        self.mid(s, 0, 0.5, FadeIn(rk[1]), GrowArrow(ar[1]), rt=0.5)
        self.go(s, 1, FadeIn(rk[2]), GrowArrow(ar[2]), rt=0.5)
        self.mid(s, 1, 0.5, FadeIn(rk[3]), GrowArrow(ar[3]), rt=0.5)
        self.close(s)

        # 8 · A database with no password
        s = "analogy"; self.title(8, "A database with no password")
        h = T("You never put a database on the open internet with no password", 30, INK).shift(UP * 2.3)
        db = node("a database: no password", RED, w=4.2).shift(LEFT * 2.8 + UP * 0.6)
        net = node("the open internet", RED, w=3.4).shift(RIGHT * 3.2 + UP * 0.6)
        self.go(s, 0, Write(h), FadeIn(db), FadeIn(net), Create(arrow(net.get_left(), db.get_right(), RED)), rt=1.0)
        mp = rows([("the open port = the open database port", GOLD), ("the model and your compute = the data they take", GOLD)], 28, 0.25).shift(DOWN * 0.9)
        t = T("Treat it like any internal service that moves money", 30, GREEN).to_edge(DOWN, buff=0.5)
        self.go(s, 1, LaggedStart(*[FadeIn(m) for m in mp], lag_ratio=0.6), rt=1.2)
        self.mid(s, 1, 0.65, FadeIn(t), rt=0.5)
        self.close(s)

        # 9 · Lock it down
        s = "fix"; self.title(9, "Lock it down")
        d = T("The default: 127.0.0.1, port 11434. Keep it there.", 32, GREEN).shift(UP * 2.3)
        self.go(s, 0, Write(d), rt=0.9)
        cs = T("A shared server: the fixes from Cisco", 28, GOLD).shift(UP * 1.3)
        team = node("the team", INK, w=1.8).shift(LEFT * 5.4 + DOWN * 0.2)
        fw = node("firewall or VPN", BLUE, w=2.6).shift(LEFT * 2.2 + DOWN * 0.2)
        px = node("reverse proxy: auth", VIOLET, w=3.0).shift(RIGHT * 1.3 + DOWN * 0.2)
        ol = node("Ollama", GREEN, w=1.8).shift(RIGHT * 4.9 + DOWN * 0.2)
        ars = VGroup(arrow(team.get_right(), fw.get_left()), arrow(fw.get_right(), px.get_left()), arrow(px.get_right(), ol.get_left()))
        self.go(s, 1, FadeIn(cs), FadeIn(team), FadeIn(ol), rt=0.6)
        self.mid(s, 1, 0.3, FadeIn(px), GrowArrow(ars[2]), rt=0.6)
        self.mid(s, 1, 0.65, FadeIn(fw), GrowArrow(ars[0]), GrowArrow(ars[1]), rt=0.6)
        r = rows([("rate limits", INK), ("verify the hashes of the model files", INK)], 28, 0.2).shift(DOWN * 1.8)
        self.go(s, 2, FadeIn(r), rt=0.6)
        self.close(s)

        # 10 · The moral
        s = "moral"; self.title(10, "The moral")
        r = rows([("keep alive: tuned", GREEN), ("ollama ps: 100% GPU", GREEN), ("the cache: sized on purpose", GREEN), ("on your machine, or behind auth and a firewall", GOLD)], 32, 0.3).shift(UP * 0.4)
        self.go(s, 0, LaggedStart(*[FadeIn(x, shift=RIGHT * 0.2) for x in r], lag_ratio=0.5), rt=2.0)
        n = T("Next: When fine-tuning is worth it", 30, VIOLET).to_edge(DOWN, buff=0.6)
        self.go(s, 1, FadeIn(n), rt=0.5)
        self.close(s)
