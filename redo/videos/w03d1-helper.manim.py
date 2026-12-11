"""3Blue1Brown-style twin of "llm.py: one function, three providers" (w03d1-helper), Manim CE with LaTeX.
Each scene waits for its narration lines by their start times in the timeline, and is padded to its exact length.
The analogy is a payment gateway adapter: bill payment code -> your scripts, charge() -> chat(), the config -> LLM_PROVIDER,
the processors -> Ollama, Claude and OpenAI. Claude Opus 4.1 retired in August 2026.
render: TIMELINE=.../w03d1-helper.timeline.json manim -r 2560,1440 --fps 30 w03d1-helper.manim.py LlmHelper"""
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


def chain(labels, colors, w=2.6, buff=0.8):
    boxes = VGroup(*[node(t, c, w=w) for t, c in zip(labels, colors)]).arrange(RIGHT, buff=buff)
    arrows = VGroup(*[Arrow(boxes[i].get_right(), boxes[i + 1].get_left(), buff=0.06, stroke_width=3, color=DIM,
                            max_tip_length_to_length_ratio=0.3) for i in range(len(boxes) - 1)])
    return boxes, arrows

def arr(a, b, color=DIM, buff=0.1, sw=3):
    return Arrow(a.get_right(), b.get_left(), buff=buff, stroke_width=sw, color=color, max_tip_length_to_length_ratio=0.25)


def darr(a, b, color=DIM, buff=0.1, sw=3):
    return Arrow(a.get_bottom(), b.get_top(), buff=buff, stroke_width=sw, color=color, max_tip_length_to_length_ratio=0.25)


def card(head, lines, color, w=4.2, size=26, hsize=30):
    body = VGroup(T(f"<b>{head}</b>", hsize, color), *[T(l, size, INK) for l in lines]).arrange(DOWN, buff=0.16)
    box = RoundedRectangle(corner_radius=0.18, width=max(w, body.width + 0.5), height=body.height + 0.5, stroke_color=color,
                           stroke_width=3, fill_color=color, fill_opacity=0.10)
    return VGroup(box, body.move_to(box))


def numbered(items, size=30, buff=0.45, ncolor=GOLD):
    return VGroup(*[VGroup(T(f"<b>{n + 1}</b>", size + 2, ncolor), T(t, size, c)).arrange(RIGHT, buff=0.35)
                    for n, (t, c) in enumerate(items)]).arrange(DOWN, buff=buff, aligned_edge=LEFT)


def toks(pieces, color, size=26, h=0.6, pad=0.25, buff=0.08):
    out = VGroup()
    for p in pieces:
        t = Tex(p[1:], font_size=size, color=INK) if p.startswith("!") else (T(p, size) if p else T(" ", size))
        w = max(0.45, t.width + pad)
        box = Rectangle(width=w, height=h, stroke_color=color, stroke_width=2.5, fill_color=color, fill_opacity=0.18)
        out.add(VGroup(box, t.move_to(box)))
    return out.arrange(RIGHT, buff=buff)


def barchart(vals, labels, colors, unit=1.0, w=1.1, buff=0.9, size=26):
    bars = VGroup(*[Rectangle(width=w, height=max(0.02, v * unit), stroke_width=0, fill_color=c, fill_opacity=0.85)
                    for v, c in zip(vals, colors)]).arrange(RIGHT, buff=buff, aligned_edge=DOWN)
    labs = VGroup(*[T(l, size, INK).next_to(b, DOWN, buff=0.2) for l, b in zip(labels, bars)])
    return bars, labs


def strike(m, color=RED):
    return Line(m.get_left() + LEFT * 0.1, m.get_right() + RIGHT * 0.1, color=color, stroke_width=5)



def code(lines, size=22, w=None, color=DIM):
    """monospace lines in a box; a line is text or (text, color)"""
    ls = [(l, INK) if isinstance(l, str) else l for l in lines]
    body = VGroup(*[T(f"<tt>{t.lstrip(' ')}</tt>", size, c) for t, c in ls]).arrange(DOWN, aligned_edge=LEFT, buff=0.14)
    cw = T("<tt>" + "M" * 20 + "</tt>", size).width / 20  # monospace: one character
    for (t, _), m in zip(ls, body):
        m.shift(RIGHT * cw * (len(t) - len(t.lstrip(' '))))
    box = RoundedRectangle(corner_radius=0.12, width=max(w or 0, body.width + 0.5), height=body.height + 0.4, stroke_color=color,
                           stroke_width=2, fill_color=INK, fill_opacity=0.04)
    return VGroup(box, body.move_to(box))


def maprows(pairs, size=24, buff=0.6, ca=GOLD, cb=BLUE, cols=None):
    rows = VGroup(*[VGroup(T(x, size, ca), MathTex(r"\rightarrow", color=DIM), T(y, size, cb)).arrange(RIGHT, buff=0.22) for x, y in pairs])
    if cols:
        return rows.arrange_in_grid(cols=cols, buff=(buff, 0.25), col_alignments="l" * cols)
    return rows.arrange(RIGHT, buff=buff)
class LlmHelper(Scene):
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
        # 1 · Twenty scripts, twenty clients
        s = "ask"; self.title(1, "Twenty scripts, twenty clients")
        sc = VGroup(*[VGroup(Rectangle(width=0.9, height=0.6, stroke_color=BLUE, fill_color=BLUE, fill_opacity=0.15),
                             Dot(radius=0.07, color=GOLD)).arrange(ORIGIN) for _ in range(20)]).arrange_in_grid(4, 5, buff=0.2).shift(LEFT * 3.0 + DOWN * 0.1)
        for t in sc:
            t[1].move_to(t[0].get_corner(UR) + DL * 0.15)
        sl = T("Each script builds its own client", 24, DIM).next_to(sc, UP, buff=0.25)
        self.go(s, 0, LaggedStart(*[FadeIn(t) for t in sc], lag_ratio=0.04), FadeIn(sl), rt=1.0)
        mc = T("a model name changes", 28, RED).shift(RIGHT * 3.4 + UP * 1.0)
        q = T("How many files do you edit? Pause, and make a guess.", 26, VIOLET).to_edge(DOWN, buff=0.4)
        self.go(s, 1, FadeIn(mc), *[t[1].animate.set_color(RED) for t in sc], rt=0.7)
        self.mid(s, 1, 0.5, FadeIn(q), rt=0.4)
        a = T("Twenty. One short helper saves that afternoon.", 28, GREEN).shift(RIGHT * 3.4 + DOWN * 0.2)
        self.go(s, 2, FadeOut(q), FadeIn(a), rt=0.5)
        self.close(s)

        # 2 · A payment gateway adapter
        s = "adapter"; self.title(2, "A payment gateway adapter")
        bc = node("Bill payment code", GOLD, w=3.4).shift(LEFT * 4.6 + UP * 0.6)
        ad = node("Adapter: charge()", VIOLET, w=3.4).shift(LEFT * 0.4 + UP * 0.6)
        pr = VGroup(*[node(f"Processor {x}", BLUE, w=2.6, h=0.75, size=24) for x in "ABC"]).arrange(DOWN, buff=0.2).shift(RIGHT * 4.4 + UP * 0.6)
        self.go(s, 0, FadeIn(bc), FadeIn(ad), Create(arr(bc, ad)), rt=0.8)
        pa = VGroup(*[Arrow(ad.get_right(), p.get_left(), buff=0.1, color=DIM, stroke_width=3) for p in pr])
        self.go(s, 1, FadeIn(pr), Create(pa), rt=0.8)
        cf = T("config = LLM_PROVIDER", 24, VIOLET).next_to(ad, DOWN, buff=0.3)
        st = T("the business code stays the same", 22, GREEN).next_to(bc, DOWN, buff=0.3)
        self.go(s, 2, FadeIn(cf), FadeIn(st), Indicate(pa[1], color=GOLD), rt=0.7)
        new = [("Your scripts", bc), ("llm.py: chat()", ad)]
        self.go(s, 3, Transform(bc[1], T("Your scripts", 28).move_to(bc[0])), rt=0.5)
        self.mid(s, 3, 0.25, Transform(ad[1], T("llm.py: chat()", 28).move_to(ad[0])), rt=0.5)
        self.mid(s, 3, 0.55, *[Transform(pr[i][1], T(n, 24).move_to(pr[i][0])) for i, n in enumerate(["Ollama", "Claude", "OpenAI"])], rt=0.6)
        br = T("The picture breaks: a model usually varies its answer", 26, RED).to_edge(DOWN, buff=0.45)
        self.go(s, 4, FadeIn(br), rt=0.5)
        self.close(s)

        # 3 · One variable picks the provider
        s = "switch"; self.title(3, "One variable picks the provider")
        c = code(["LLM_PROVIDER=ollama"], size=30).shift(UP * 1.9)
        d = T("the default: practice stays free", 24, GREEN).next_to(c, DOWN, buff=0.2)
        self.go(s, 0, FadeIn(c), FadeIn(d), rt=0.7)
        scs = VGroup(*[Rectangle(width=0.7, height=0.5, stroke_color=BLUE, fill_color=BLUE, fill_opacity=0.15) for _ in range(10)]).arrange(RIGHT, buff=0.15).shift(DOWN * 0.1)
        c2 = code([("LLM_PROVIDER=claude", GOLD)], size=30).move_to(c)
        nc = T("every script switches; no script code changes", 24, INK).next_to(scs, DOWN, buff=0.25)
        self.go(s, 1, FadeIn(scs), Transform(c, c2), rt=0.7)
        self.mid(s, 1, 0.45, *[r.animate.set_stroke(GOLD) for r in scs], FadeIn(nc), rt=0.6)
        tb = code(["MODELS = a cheap default model for each provider", ('chat(messages, model="...")  overrides one call', VIOLET)], size=22).to_edge(DOWN, buff=0.45)
        self.go(s, 2, FadeIn(tb), rt=0.6)
        self.close(s)

        # 4 · chat(): messages in, text out
        s = "chat"; self.title(4, "chat(): messages in, text out")
        m = code(['messages = [', '    {"role": "user", "content": "..."},', ']'], size=24).shift(LEFT * 3.2 + UP * 1.4)
        self.go(s, 0, FadeIn(m), rt=0.6)
        ru = T('role <tt>"user"</tt>: you', 24, GOLD).next_to(m, DOWN, buff=0.25)
        ch = node("chat()", VIOLET, w=2.0).shift(RIGHT * 1.2 + UP * 1.4)
        rt_ = T("plain text", 26, GREEN).shift(RIGHT * 4.6 + UP * 1.4)
        self.go(s, 1, FadeIn(ru), FadeIn(ch), Create(arr(m, ch)), rt=0.6)
        self.mid(s, 1, 0.55, FadeIn(rt_), Create(Arrow(ch.get_right(), rt_.get_left(), buff=0.15, color=DIM, stroke_width=3)), rt=0.5)
        b1 = card("Claude: its own branch", ["a different request and reply shape"], GOLD, w=5.0, size=22, hsize=26)
        b2 = card("Chat Completions branch", ["Ollama and OpenAI"], BLUE, w=5.0, size=22, hsize=26)
        VGroup(b1, b2).arrange(RIGHT, buff=0.5).shift(DOWN * 1.6)
        self.go(s, 2, FadeIn(b1), rt=0.5)
        self.go(s, 3, FadeIn(b2), rt=0.5)
        self.close(s)

        # 5 · Two lines that matter most
        s = "lines"; self.title(5, "Two lines that matter most")
        h = T("Two lines in the helper matter most", 30, INK).shift(UP * 2.4)
        self.go(s, 0, Write(h), rt=0.8)
        c1 = code(['"".join(b.text for b in r.content', '        if b.type == "text")'], size=24).shift(UP * 0.9)
        bl = toks(["thinking: (empty)", "text: Sure, ..."], VIOLET, size=22, h=0.55).next_to(c1, DOWN, buff=0.35)
        bl[1][0].set_color(GREEN)
        sk = T("skipped", 20, RED).next_to(bl[0], DOWN, buff=0.12)
        self.go(s, 1, FadeIn(c1), rt=0.6)
        self.mid(s, 1, 0.45, FadeIn(bl), rt=0.5)
        self.mid(s, 1, 0.7, FadeIn(sk), bl[0].animate.set_opacity(0.35), rt=0.4)
        r1 = T("Pick content blocks by type, never by position", 26, GOLD).next_to(bl, DOWN, buff=0.45)
        self.go(s, 2, FadeIn(r1), rt=0.5)
        c2 = code(["max_tokens=1024  # one cap: thinking + answer"], size=24).to_edge(DOWN, buff=0.75)
        e = T("an empty reply: raise max_tokens and try again", 22, RED).next_to(c2, DOWN, buff=0.15)
        self.go(s, 3, FadeIn(c2), rt=0.5)
        self.mid(s, 3, 0.6, FadeIn(e), rt=0.4)
        self.close(s)

        # 6 · Lines for the local model
        s = "local"; self.title(6, "Lines for the local model")
        h = T("Qwen 3.5 thinks before it answers, by default", 28, INK).shift(UP * 2.4)
        self.go(s, 0, Write(h), rt=0.8)
        c = code([('reasoning_effort="none"   # to Ollama: fast local calls', GREEN), ("think=True   # let it think", VIOLET)], size=24).shift(UP * 1.0)
        self.go(s, 1, FadeIn(c), rt=0.6)
        t = code([("temperature   # only to Ollama: hosted models reject it", GOLD)], size=24).next_to(c, DOWN, buff=0.35)
        self.go(s, 2, FadeIn(t), rt=0.5)
        e1 = node("embed()", BLUE, w=2.2).shift(LEFT * 3.6 + DOWN * 1.9)
        e2 = T("returns vectors", 24, BLUE).next_to(e1, RIGHT, buff=0.3)
        e3 = T("on Claude: falls back to Ollama (no embedding model)", 22, GOLD).next_to(e2, RIGHT, buff=0.4)
        self.go(s, 3, FadeIn(e1), FadeIn(e2), rt=0.5)
        self.mid(s, 3, 0.5, FadeIn(e3), rt=0.4)
        self.close(s)

        # 7 · Run it, then break it
        s = "run"; self.title(7, "Run it, then break it")
        hs = node("hello_all.py", INK, w=2.8).shift(LEFT * 5.0 + UP * 1.6)
        hl = node("llm.py", VIOLET, w=2.0).shift(LEFT * 1.6 + UP * 1.6)
        ps = VGroup(*[node(n, BLUE, w=2.0, h=0.7, size=24) for n in ["Ollama", "Claude", "OpenAI"]]).arrange(RIGHT, buff=0.3).shift(RIGHT * 3.4 + UP * 1.6)
        self.go(s, 0, FadeIn(hs), FadeIn(hl), Create(arr(hs, hl)), FadeIn(ps), Create(arr(hl, ps)), rt=0.9)
        bk = ["a wrong key", "Ollama switched off", "a wrong model name"]
        ers = [("AuthenticationError", RED), ("APIConnectionError", RED), ("NotFoundError", RED)]
        rows = VGroup(*[VGroup(T(b, 26, INK), MathTex(r"\rightarrow", color=DIM), T(f"<tt>{e}</tt>", 24, c)).arrange(RIGHT, buff=0.3) for b, (e, c) in zip(bk, ers)]).arrange(DOWN, buff=0.3, aligned_edge=LEFT).shift(DOWN * 0.5)
        q = T("Which error for each? Pause, and make a guess.", 24, VIOLET).to_edge(DOWN, buff=0.4)
        self.go(s, 1, *[FadeIn(r[0]) for r in rows], rt=0.6)
        self.mid(s, 1, 0.6, FadeIn(q), rt=0.4)
        self.go(s, 2, FadeOut(q), FadeIn(rows[0][1:]), rt=0.4)
        self.mid(s, 2, 0.5, FadeIn(rows[1][1:]), rt=0.4)
        rr = T("Claude Opus 4.1 retired in August 2026: calls to it now fail", 22, GOLD).to_edge(DOWN, buff=0.75)
        self.go(s, 3, FadeIn(rows[2][1:]), rt=0.4)
        self.mid(s, 3, 0.4, FadeIn(rr), rt=0.4)
        m = T("The class of the error tells you which layer broke", 24, GREEN).to_edge(DOWN, buff=0.3)
        self.go(s, 4, FadeIn(m), rt=0.4)
        self.close(s)

        # 8 · Why not a framework?
        s = "why"; self.title(8, "Why not a framework?")
        q = T("Why not a framework?", 36, INK).shift(UP * 2.0)
        self.go(s, 0, Write(q), rt=0.7)
        a = card("A short file that you can read", ["shows you every request", "a call fails: you know what went out"], GREEN, w=6.0)
        a.shift(DOWN * 0.1)
        self.go(s, 1, FadeIn(a), rt=0.6)
        c = T("Every later lesson imports this helper: copy it exactly", 26, GOLD).to_edge(DOWN, buff=0.6)
        self.go(s, 2, FadeIn(c), rt=0.5)
        self.close(s)

        # 9 · The moral
        s = "moral"; self.title(9, "The moral")
        m = T("One function, one switch, three providers", 34, INK).shift(UP * 2.2)
        self.go(s, 0, Write(m), rt=0.8)
        ys = node("Your scripts", GOLD, w=2.8).shift(LEFT * 4.4)
        hl = node("llm.py", VIOLET, w=2.2).shift(LEFT * 0.6)
        ps = VGroup(*[node(n, BLUE, w=2.2, h=0.7, size=24) for n in ["Ollama", "Claude", "OpenAI"]]).arrange(DOWN, buff=0.2).shift(RIGHT * 3.8)
        pa = VGroup(*[Arrow(hl.get_right(), p.get_left(), buff=0.1, color=DIM, stroke_width=3) for p in ps])
        st = T("Start every new script from it", 26, GREEN).to_edge(DOWN, buff=0.6)
        self.go(s, 1, FadeIn(ys), FadeIn(hl), Create(arr(ys, hl)), FadeIn(ps), Create(pa), rt=0.9)
        self.mid(s, 1, 0.6, FadeIn(st), rt=0.4)
        self.close(s)
