"""3Blue1Brown-style twin of "One Pydantic class, and validate-and-retry" (w03d4-pydantic), Manim CE with LaTeX.
Each scene waits for its narration lines by their start times in the timeline, and is padded to its exact length.
One Pydantic class; Claude: messages.parse(output_format=...) -> parsed_output; OpenAI: responses.parse(text_format=...) ->
output_parsed; Ollama: format= / response_format=. A raw top-level output_format field is deprecated (needs a beta header);
raw calls use output_config. The portable fallback validates and retries with the error text. Qwen 3.5 9B: about 7 GB.
render: TIMELINE=.../w03d4-pydantic.timeline.json manim -r 2560,1440 --fps 30 w03d4-pydantic.manim.py PydanticRetry"""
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
class PydanticRetry(Scene):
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
        # 1 · One shape, three providers
        s = "ask"; self.title(1, "One shape, three providers")
        ft = node("Free text", GOLD, w=2.4).shift(LEFT * 4.8 + UP * 0.8)
        ob = T("intent · amount · due date", 26, GREEN).shift(LEFT * 0.6 + UP * 0.8)
        self.go(s, 0, FadeIn(ft), FadeIn(ob), Create(arr(ft, ob)), rt=0.7)
        ps = VGroup(*[VGroup(node(n, BLUE, w=2.2, h=0.7, size=24), T(f"shape {i + 1}?", 20, RED)).arrange(DOWN, buff=0.12) for i, n in enumerate(["Claude", "OpenAI", "Ollama"])]).arrange(RIGHT, buff=0.5).shift(DOWN * 1.0)
        q = T("Three times? Pause, and make a guess.", 26, VIOLET).to_edge(DOWN, buff=0.4)
        self.go(s, 1, FadeIn(ps), rt=0.6)
        self.mid(s, 1, 0.55, FadeIn(q), rt=0.4)
        self.close(s)

        # 2 · One Pydantic class
        s = "class"; self.title(2, "One Pydantic class")
        c = code([("class PaymentRequest(BaseModel):", INK), ('    intent: Literal["pay_bill", ...]', GOLD), ("    amount: float | None", BLUE),
                  ('    due_date: str | None = Field(description="...")', VIOLET)], size=24).shift(LEFT * 1.6 + UP * 1.1)
        for r in c[1][1:]:
            r.set_opacity(0)
        on = T("Once: a Python class becomes a JSON schema", 24, GREEN).shift(UP * 2.6)
        kt = T("a cousin of a Kotlin data class + Jackson + Bean Validation", 22, DIM).next_to(c, DOWN, buff=0.25)
        self.go(s, 0, FadeIn(on), FadeIn(c), rt=0.6)
        self.mid(s, 0, 0.6, FadeIn(kt), rt=0.4)
        lt = T("Literal: a fixed set, like an enum", 22, GOLD).next_to(c, RIGHT, buff=0.3).shift(UP * 0.2)
        nn = T("or None: can be empty", 22, BLUE).next_to(lt, DOWN, buff=0.15, aligned_edge=LEFT)
        self.go(s, 1, c[1][1].animate.set_opacity(1), c[1][2].animate.set_opacity(1), FadeIn(lt), FadeIn(nn), rt=0.6)
        un = T("unknown? ask for null; the description goes into the schema", 22, VIOLET).next_to(kt, DOWN, buff=0.2)
        self.go(s, 2, c[1][3].animate.set_opacity(1), FadeIn(un), rt=0.6)
        mv = code([("PaymentRequest.model_json_schema()", INK), ("PaymentRequest.model_validate_json(text)", GREEN)], size=22).to_edge(DOWN, buff=0.75)
        ro = T("a real object, or <tt>ValidationError</tt>", 22, GREEN).next_to(mv, DOWN, buff=0.12)
        self.go(s, 3, FadeOut(kt), FadeIn(mv), rt=0.5)
        self.mid(s, 3, 0.55, FadeIn(ro), rt=0.4)
        self.close(s)

        # 3 · A parse helper on each provider
        s = "helpers"; self.title(3, "A parse helper on each provider")
        h = T("Write the class once. Each provider has a helper.", 28, INK).shift(UP * 2.4)
        self.go(s, 0, Write(h), rt=0.7)
        rows = [("Claude", "messages.parse(output_format=...)", "resp.parsed_output", GOLD),
                ("OpenAI", "responses.parse(text_format=...)", "resp.output_parsed", GREEN),
                ("Ollama", "format= / response_format=", "the schema, on each endpoint", BLUE)]
        g = VGroup(*[VGroup(T(a, 26, c), T(f"<tt>{b}</tt>", 22, INK), T(f"<tt>{d}</tt>" if d.startswith("resp") else d, 22, c)).arrange(RIGHT, buff=0.4) for a, b, d, c in rows])
        g.arrange(DOWN, buff=0.45, aligned_edge=LEFT).shift(DOWN * 0.1)
        for r in g:
            r[1].set_x(-3.4, direction=LEFT); r[2].set_x(2.4, direction=LEFT); r[0].set_x(-5.8, direction=LEFT)
        for i in range(3):
            self.go(s, i + 1, FadeIn(g[i], shift=RIGHT * 0.2), rt=0.5)
        self.close(s)

        # 4 · A trap in old tutorials
        s = "trap"; self.title(4, "A trap in old tutorials")
        a = card("A copied raw call", ["raw top-level output_format", "deprecated; needs a beta header"], RED, w=5.2)
        b = card("Use instead", ["raw call: output_config", "parse(output_format=...): fine"], GREEN, w=5.2)
        VGroup(a, b).arrange(RIGHT, buff=0.6)
        self.go(s, 0, FadeIn(a), rt=0.6)
        self.go(s, 1, FadeIn(b), rt=0.6)
        self.close(s)

        # 5 · The portable fallback
        s = "fallback"; self.title(5, "The portable fallback")
        hl = node("llm.py: chat()", VIOLET, w=3.0, size=24).shift(LEFT * 4.2 + UP * 1.8)
        nn = T("no schema option", 22, RED).next_to(hl, DOWN, buff=0.15)
        sm = node("A small local model", BLUE, w=3.6, size=24).shift(RIGHT * 2.6 + UP * 1.8)
        oo = T("odd output, now and then", 22, RED).next_to(sm, DOWN, buff=0.15)
        self.go(s, 0, FadeIn(hl), FadeIn(nn), FadeIn(sm), FadeIn(oo), rt=0.7)
        fb = T("A fallback for any provider: it needs only chat()", 24, GREEN).shift(UP * 0.4)
        self.go(s, 1, FadeIn(fb), rt=0.5)
        st = numbered([("schema in the system prompt", INK), ("“reply with JSON only”", INK), ("strip fences, then validate", INK),
                       ("error? send it back, ask for a fix", GOLD)], size=24, buff=0.25).shift(DOWN * 1.5)
        self.go(s, 2, FadeIn(st[0]), rt=0.4)
        self.mid(s, 2, 0.35, FadeIn(st[1]), rt=0.4)
        self.mid(s, 2, 0.7, FadeIn(st[2]), rt=0.4)
        self.go(s, 3, FadeIn(st[3]), rt=0.4)
        self.close(s)

        # 6 · The form comes back
        s = "form"; self.title(6, "The form comes back")
        h = T("The paper form and the clerk, again", 28, INK).shift(UP * 2.4)
        self.go(s, 0, Write(h), rt=0.6)
        frm = VGroup(Rectangle(width=2.8, height=2.4, stroke_color=INK, fill_color=INK, fill_opacity=0.05),
                     VGroup(*[Rectangle(width=1.8, height=0.38, stroke_color=DIM) for _ in range(3)]).arrange(DOWN, buff=0.3)).arrange(ORIGIN).shift(LEFT * 4.0 + DOWN * 0.1)
        sn = VGroup(Square(0.7, stroke_width=0, fill_color=GOLD, fill_opacity=0.9), T("empty!", 16, BG)).arrange(ORIGIN).next_to(frm[1][1], RIGHT, buff=-0.3).shift(UP * 0.2)
        self.go(s, 1, FadeIn(frm), FadeIn(sn), rt=0.6)
        mp = VGroup(T("sticky note = the error text", 24, GOLD), T("the person = the model", 24, BLUE),
                    T("models often fix a missing field once they see the exact complaint", 22, GREEN)).arrange(DOWN, buff=0.25, aligned_edge=LEFT).shift(RIGHT * 1.6 + UP * 0.2)
        self.go(s, 2, FadeIn(mp[0]), rt=0.4)
        self.mid(s, 2, 0.25, FadeIn(mp[1]), rt=0.4)
        self.mid(s, 2, 0.6, FadeIn(mp[2]), rt=0.4)
        br = VGroup(T("The picture breaks on cost:", 22, RED), T("each retry is a full call, billed and timed like the first", 22, RED)).arrange(DOWN, buff=0.1).to_edge(DOWN, buff=0.45)
        self.go(s, 3, FadeIn(br), rt=0.5)
        self.close(s)

        # 7 · A few tries, then stop
        s = "guard"; self.title(7, "A few tries, then stop")
        lp = code(["for attempt in range(max_tries):", "    ...", "raise RuntimeError(\"no valid reply\")"], size=24).shift(LEFT * 2.8 + UP * 1.4)
        nf = T("never loop forever", 24, RED).next_to(lp, RIGHT, buff=0.4)
        self.go(s, 0, FadeIn(lp), FadeIn(nf), rt=0.6)
        t2 = VGroup(T("keep max_tries small; log every retry", 22, INK), T("often needs retries? fix the prompt, or use a stronger model", 22, GOLD)).arrange(DOWN, buff=0.12, aligned_edge=LEFT).shift(DOWN * 0.2 + LEFT * 1.0)
        self.go(s, 1, FadeIn(t2), rt=0.5)
        ol = VGroup(T("Ollama docs: schema in the prompt, temperature 0", 22, BLUE), T("the local script follows both", 22, BLUE)).arrange(DOWN, buff=0.1).shift(DOWN * 1.4)
        self.go(s, 2, FadeIn(ol), rt=0.5)
        qw = T("Qwen 3.5 9B: about 7 GB; runs well in 32 GB of memory", 24, GREEN).to_edge(DOWN, buff=0.5)
        self.go(s, 3, FadeIn(qw), rt=0.5)
        self.wait(3)
        self.close(s)

        # 8 · The moral
        s = "moral"; self.title(8, "The moral")
        a = T("Write one class. Use the parse helper of each provider.", 30, INK).shift(UP * 0.8)
        b = T("On local models: validate, and retry with the error text.", 28, GOLD).shift(DOWN * 0.4)
        self.go(s, 0, Write(a), rt=0.8)
        self.go(s, 1, FadeIn(b), rt=0.5)
        self.close(s)
