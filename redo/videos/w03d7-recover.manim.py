"""3Blue1Brown-style twin of "A turn that breaks, then recovers" (w03d7-recover), Manim CE with LaTeX.
Each scene waits for its narration lines by their start times in the timeline, and is padded to its exact length.
Turn 9: 16 messages, append the question (17), overloaded_error as an event, providers.py raises StreamBroke, get_reply()
returns "broken", history.pop() back to 16. Ctrl+C keeps the partial text, marked [stopped by user]. Ollama default context:
about 4,000 under 24 GiB of GPU memory. Trimming the oldest pair moves the prefix, so the cache misses.
render: TIMELINE=.../w03d7-recover.timeline.json manim -r 2560,1440 --fps 30 w03d7-recover.manim.py TurnRecovers"""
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
def hist(n, last=None, w=0.32, h=0.55):
    cs = [GOLD if i % 2 == 0 else BLUE for i in range(n)]
    g = VGroup(*[Rectangle(width=w, height=h, stroke_width=1, stroke_color=c, fill_color=c, fill_opacity=0.35) for c in cs]).arrange(RIGHT, buff=0.05)
    if last:
        g[-1].set_fill(last, 0.8).set_stroke(last)
    return g


class TurnRecovers(Scene):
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
        # 1 · Turn nine breaks
        s = "ask"; self.title(1, "Turn nine breaks")
        h = T("Turn 9 of a Claude chat", 28, INK).shift(UP * 2.3)
        hs = hist(16).shift(UP * 1.0)
        hl = T("History: 16 messages", 22, DIM).next_to(hs, DOWN, buff=0.2)
        self.go(s, 0, Write(h), FadeIn(hs), FadeIn(hl), rt=0.7)
        br = VGroup(T("“How does autopay ...”", 24, GOLD), T("the stream breaks", 24, RED)).arrange(RIGHT, buff=0.5).shift(DOWN * 0.4)
        self.mid(s, 0, 0.6, FadeIn(br), rt=0.5)
        q = T("What happens to the question? Pause, and make a guess.", 26, VIOLET).to_edge(DOWN, buff=0.6)
        self.go(s, 1, FadeIn(q), rt=0.5)
        self.close(s)

        # 2 · Step by step
        s = "trace"; self.title(2, "Step by step")
        hs = hist(17, last=GOLD).shift(UP * 2.0)
        hl = T("History: 17 messages; the last one: this question", 22, GOLD).next_to(hs, DOWN, buff=0.2)
        self.go(s, 0, FadeIn(hs), FadeIn(hl), rt=0.6)
        ev = VGroup(*[Rectangle(width=0.8, height=0.4, stroke_color=BLUE, fill_color=BLUE, fill_opacity=0.25) for _ in range(3)]).arrange(RIGHT, buff=0.12)
        er = VGroup(Rectangle(width=2.6, height=0.4, stroke_color=RED, fill_color=RED, fill_opacity=0.3), T("overloaded_error, as an event", 18, RED)).arrange(ORIGIN)
        st = VGroup(ev, er).arrange(RIGHT, buff=0.12).shift(DOWN * 0.1)
        self.go(s, 1, FadeIn(ev), rt=0.5)
        self.mid(s, 1, 0.6, FadeIn(er), rt=0.4)
        c = code([("providers.py: APIStatusError, status 200", INK), ("raise StreamBroke", RED)], size=22).shift(DOWN * 1.8)
        self.go(s, 2, FadeIn(c), rt=0.6)
        self.close(s)

        # 3 · Remove the question
        s = "pop"; self.title(3, "Remove the question")
        c = code([('get_reply(): status "broken"', RED)], size=24).shift(UP * 2.2)
        sh = T("some text already shown; a retry: a second answer under the first", 22, GOLD).next_to(c, DOWN, buff=0.2)
        self.go(s, 0, FadeIn(c), rt=0.5)
        self.mid(s, 0, 0.5, FadeIn(sh), rt=0.4)
        hs = hist(17, last=GOLD).shift(DOWN * 0.2)
        self.add(hs)
        pl = VGroup(code([("history.pop()", GREEN)], size=24), T("never save half a reply", 22, GREEN)).arrange(DOWN, buff=0.15).shift(DOWN * 1.6)
        self.go(s, 1, FadeIn(pl), rt=0.4)
        self.mid(s, 1, 0.3, FadeOut(hs[-1], shift=UP * 0.6), rt=0.7)
        nl = T("16 messages: as if the turn never happened", 22, DIM).next_to(hs, UP, buff=0.2)
        self.mid(s, 1, 0.6, FadeIn(nl), rt=0.4)
        self.close(s)

        # 4 · The user asks again
        s = "again"; self.title(4, "The user asks again")
        hs = hist(18).shift(UP * 1.8)
        ok = T("the stream completes; the loop appends the reply", 24, GREEN).next_to(hs, DOWN, buff=0.2)
        self.go(s, 0, FadeIn(hs), FadeIn(ok), rt=0.6)
        cl = code([("[38 in, 1412 cached, 64 out, $0.00005 this turn, $0.0004 total]", INK)], size=22).shift(DOWN * 0.6)
        ex = T("(example output)", 18, DIM).next_to(cl, DOWN, buff=0.12)
        mc = T("most of the input: cached", 24, BLUE).next_to(ex, DOWN, buff=0.3)
        self.go(s, 1, FadeIn(cl), FadeIn(ex), rt=0.5)
        self.mid(s, 1, 0.5, FadeIn(mc), Indicate(cl[1][0], color=BLUE), rt=0.7)
        self.close(s)

        # 5 · Two rules on an error
        s = "rules"; self.title(5, "Two rules on an error")
        a = card("API error", ["print the error class", "drop the user message", "no unanswered question"], RED, w=4.6, size=22, hsize=26)
        b = card("Broke after text", ["drop the turn too"], GOLD, w=4.6, size=22, hsize=26)
        VGroup(a, b).arrange(RIGHT, buff=0.6, aligned_edge=UP).shift(UP * 0.8)
        self.go(s, 0, FadeIn(a), rt=0.6)
        self.go(s, 1, FadeIn(b), rt=0.5)
        m = VGroup(T("A half reply, saved as a whole one, misleads the model later", 22, DIM), T("Save a reply only when it is whole", 28, GREEN)).arrange(DOWN, buff=0.2).shift(DOWN * 1.6)
        self.go(s, 2, FadeIn(m), rt=0.6)
        self.close(s)

        # 6 · The caller hangs up
        s = "hangup"; self.title(6, "The caller hangs up")
        cr = node("The caller", GOLD, w=2.6, size=24).shift(LEFT * 4.4 + UP * 1.6)
        op = node("The operator", BLUE, w=2.8, size=24).shift(RIGHT * 0.2 + UP * 1.6)
        lg = card("Call log", ["note: the caller hung up"], INK, w=3.4, size=20, hsize=24).shift(RIGHT * 4.6 + UP * 1.6)
        ln = DashedLine(cr.get_right(), op.get_left(), color=DIM)
        self.go(s, 0, FadeIn(cr), FadeIn(op), Create(ln), rt=0.6)
        self.mid(s, 0, 0.6, ln.animate.set_color(RED).set_opacity(0.3), rt=0.4)
        self.go(s, 1, FadeIn(lg), Create(arr(op, lg)), rt=0.6)
        mp = maprows([("the hang-up", "Ctrl+C"), ("the note", "[stopped by user]")], size=22, buff=0.8).shift(DOWN * 0.3)
        kp = T("the loop keeps the partial text: the model knows that the reply was cut", 22, GREEN).next_to(mp, DOWN, buff=0.3)
        self.go(s, 2, FadeIn(mp[0]), rt=0.4)
        self.mid(s, 2, 0.4, FadeIn(mp[1]), rt=0.4)
        self.mid(s, 2, 0.7, FadeIn(kp), rt=0.4)
        bl = T("a stopped reply can still be billed; the estimate misses it: fine", 22, GOLD).to_edge(DOWN, buff=0.5)
        self.go(s, 3, FadeIn(bl), rt=0.5)
        self.close(s)

        # 7 · Two provider details
        s = "providers"; self.title(7, "Two provider details")
        c = card("Claude", ["nothing cached under 512 tokens", "cached: 0 for the first turns"], GOLD, w=4.8, size=22, hsize=26)
        o = card("Ollama", ["default context: about 4,000 tokens", "under 24 GiB of GPU memory"], GREEN, w=5.2, size=22, hsize=26)
        VGroup(c, o).arrange(RIGHT, buff=0.5, aligned_edge=UP).shift(UP * 1.4)
        self.go(s, 0, FadeIn(c), rt=0.6)
        self.go(s, 1, FadeIn(o), rt=0.6)
        mc = VGroup(T("your 32 GB Mac: under the line (the GPU gets part of the shared memory)", 22, INK), T("longer prompts: cut, with no warning", 22, RED)).arrange(DOWN, buff=0.12).shift(DOWN * 0.5)
        self.go(s, 2, FadeIn(mc[0]), rt=0.5)
        self.mid(s, 2, 0.6, FadeIn(mc[1]), rt=0.4)
        fx = VGroup(T("the context slider in the Ollama settings, or:", 22, GREEN), code([("launchctl setenv OLLAMA_CONTEXT_LENGTH 32768", GREEN)], size=22), T("then restart the app", 20, DIM)).arrange(DOWN, buff=0.15).to_edge(DOWN, buff=0.35)
        self.go(s, 3, FadeIn(fx), rt=0.6)
        self.close(s)

        # 8 · Trimming moves the prefix
        s = "trim"; self.title(8, "Trimming moves the prefix")
        hs = hist(18).shift(UP * 1.0)
        self.add(hs)
        dl = T("drop the oldest pair", 22, GOLD).next_to(hs, UP, buff=0.2).align_to(hs, LEFT)
        self.go(s, 0, FadeIn(dl), FadeOut(hs[0], shift=DOWN * 0.5), FadeOut(hs[1], shift=DOWN * 0.5), rt=0.8)
        ch = T("the start of the prompt changes", 24, RED).shift(DOWN * 0.3)
        self.mid(s, 0, 0.6, FadeIn(ch), rt=0.4)
        ms = T("the cache misses; the prompt is cached again", 24, RED).shift(DOWN * 1.3)
        self.go(s, 1, FadeIn(ms), rt=0.5)
        self.close(s)

        # 9 · The moral
        s = "moral"; self.title(9, "The moral")
        a = T("One broken stream, one removed question, a clean history", 28, INK).shift(UP * 0.8)
        b = VGroup(T("Save a reply only when it is whole.", 30, GREEN), T("Report the problem, and keep the chat alive.", 28, BLUE)).arrange(DOWN, buff=0.25).shift(DOWN * 0.7)
        self.go(s, 0, Write(a), rt=0.8)
        self.go(s, 1, FadeIn(b), rt=0.6)
        self.close(s)
