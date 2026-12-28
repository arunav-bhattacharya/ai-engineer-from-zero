"""The code boxes and the terminals of a lesson page (owner, 27 December 2026; the first page with this look is "Why Kubernetes" of the course DevOps from zero).

A command stands in a terminal: the default theme of oh-my-zsh, robbyrussell. A green arrow (red after a command that failed), the folder in cyan, git:(branch) in blue and red, light text on near-black, on each page
theme. The words of a command have the colours of the plugin fast-syntax-highlighting; zshcolor.py of the plugin concept-video finds them, so the page and the films have the same ones. origin-site.css draws the
prompt with ::before, so it never gets into a copied text. The Style menu has the other colours.

Code stands in the editor of IntelliJ IDEA in the theme Islands: a frame, one island, the tab of the file with a small sign for its kind, the numbers of the lines, and the line of the caret where the text speaks about one line.
The numbers are an element of their own, so a selection and the copy button give only the code.

box(code)       a code record of a lesson: {"title", "lang", "src", "run", "at"}. "at" is the line of the caret (12, or [5, 9]). "run" is the command that starts the file, or a remark such as "(imported by flow/run.py)"
fence(info, src)       a block in the text. The word after the three backticks tells what it is:
    ```python w01/ask.py:6     code, with the file of the tab and the line of the caret (both can be left out)
    ```bash                    commands. A listing with "$ " at the start of a line has commands and their output
    ```out                     what a program printed: a terminal with no prompt
    ```answer                  the words of a model or a person: normal text
    ```text                    a small drawing in letters, or a text that is no code: a quiet box with no numbers

A terminal starts in the course folder; its prompt follows "cd", and shows a branch only inside the course folder. "terminal": {"dir", "branch"} in the record of a lesson changes both."""
import html, itertools, pathlib, re, sys

from pygments import highlight
from pygments.formatters import HtmlFormatter
from pygments.lexers import get_lexer_by_name

sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[2] / "plugins/concept-video/skills/concept-video/engine"))
import zshcolor  # noqa: E402

FMT = HtmlFormatter(nowrap=True)
ALIAS = {"sh": "bash", "shell": "bash", "zsh": "bash", "console": "bash", "text": "text", "txt": "text", "": "text", "jsonl": "json", "env": "bash", "docker": "dockerfile", "yml": "yaml", "py": "python", "kt": "kotlin", "md": "markdown", "make": "makefile"}
TAB = {"python": "Python", "kotlin": "Kotlin", "java": "Java", "json": "JSON", "yaml": "YAML", "toml": "TOML", "sql": "SQL", "html": "HTML", "xml": "XML", "css": "CSS", "javascript": "JavaScript", "dockerfile": "Dockerfile", "makefile": "Makefile",
       "markdown": "Markdown", "properties": "Properties", "diff": "Diff", "nginx": "nginx", "bash": "Script", "text": "Text"}
HOME = {"dir": "ai-from-zero-labs", "branch": "main"}
TERM = dict(HOME)      # the terminal of the lesson in work: home() sets it
ZCLASS = {"arg0": "z-cmd", "reserved": "z-res", "precommand": "z-pre", "separator": "z-sep", "option": "z-opt", "subcommand": "z-sc", "dir": "z-path z-dir", "quoted": "z-str", "dollar": "z-dol", "variable": "z-var", "path": "z-path",
          "redirection": "z-red", "globbing": "z-glob", "substitution": "z-sub", "comment": "z-com"}
esc = lambda s: html.escape(s, quote=False)


def home(own=None):
    TERM.clear(); TERM.update({**HOME, **(own or {})})


def name_of(lang):
    lang = (lang or "").lower(); return ALIAS.get(lang, lang)


def code(lang, src):
    """The words of a code block with their classes (pygments); lesson.css has the colours of the theme"""
    src = src or ""
    if '<span class="' in src and name_of(lang) not in ("html", "xml", "kotlin", "javascript") and re.search(r'<span class="(n|o|p|k|kn|nn|nb|nf|s|s1|s2|mi|mf|c1|w)">', src):      # a lesson file may hold code with colours already: take it back to plain text
        src = html.unescape(re.sub(r"<[^>]+>", "", src))
    try: lex = get_lexer_by_name({"dockerfile": "docker"}.get(name_of(lang), name_of(lang)))
    except Exception: lex = get_lexer_by_name("text")
    return highlight(src.rstrip("\n"), lex, FMT)


# ---------------------------------------------------------------- terminals
def words(t):
    """One command. A long one goes on in the next line at a space, never inside --name"""
    marks = zshcolor.marks(t); style = [ZCLASS.get(s, "") for s in marks]
    if "\n" not in t and "comment" in marks and (k := marks.index("comment")):      # the remark after a command is one piece, two spaces behind it
        return words(t[:k].rstrip()) + f'  <span class="w z-com">{esc(t[k:])}</span>'
    def one(m):
        long = " long" if len(m.group(0)) > 26 else ""
        runs = [(k, "".join(c for _, c in g)) for k, g in itertools.groupby(zip(style[m.start():m.end()], m.group(0)), key=lambda q: q[0])]
        if len(runs) == 1: return f'<span class="w{long}{" " + runs[0][0] if runs[0][0] else ""}">{esc(runs[0][1])}</span>'
        return f'<span class="w{long}">' + "".join(f'<span class="{k}">{esc(x)}</span>' if k else esc(x) for k, x in runs) + "</span>"
    return re.sub(r"[^\s]+", one, t)


def after_cd(t, way):
    """The folders of the prompt after a command: ["~", "code", "ai-from-zero-labs"]. A real terminal shows the last one"""
    for m in re.finditer(r"(?:^|&&|;)\s*cd(?:[ \t]+(\"[^\"]+\"|'[^']+'|[^\s;&|]+))?[ \t]*(?=$|\n|&&|;|#)", t):
        for x in ["~"] if not m[1] else m[1].strip("\"'").rstrip("/").split("/") or ["/"]:
            if x in ("", "~"): way = [x or "/"]
            elif x == "..": way = way[:-1] or ["~"]
            elif x not in (".", "-") and not x.startswith("$"): way = [y for y in way if y] + [x]
    return way


def open_quote(t):
    """Does the command go on in the next line, because a ' or a " is not closed? A remark (#) has no quotes"""
    q, i = "", 0
    while i < len(t):
        c = t[i]
        if q == "'": q = "" if c == "'" else q
        elif c == "\\": i += 1
        elif q == '"': q = "" if c == '"' else q
        elif c in "'\"": q = c
        elif c == "#" and (i == 0 or t[i - 1].isspace()): i = (t.find("\n", i) + 1 or len(t) + 1) - 1
        i += 1
    return bool(q)


def lines(src, way=None):
    """The lines of a terminal. With "$ " at the start of a line, the other lines are output; without it, each line is a command or a remark (#)"""
    marked, out, L, i, bad = re.search(r"^\$ ", src, re.M) is not None, [], src.rstrip("\n").split("\n"), 0, False; branch = TERM.get("branch", "")
    way = way or (["~"] if re.search(r"^(\$ )?(mkdir[^\n]*&& )?cd ~", src, re.M) else [TERM["dir"]])      # a box that goes to the course folder begins somewhere else
    while i < len(L):
        t = L[i]; i += 1
        if marked and not t.startswith("$ ") or not marked and (not t.strip() or t.startswith("#")):
            bad = bad or marked and re.match(r"(error|Error|fatal|Traceback)\b|.*: (command not found|No such file)", t) is not None
            out.append(f'<span class="tl{" rem" if t.startswith("#") and not marked else ""}">{esc(t) or " "}</span>'); continue
        t = t[2:] if marked else t; stop = re.search(r"<<-?\s*['\"]?(\w+)", t)
        while i < len(L) and (t.rstrip().endswith("\\") or stop and L[i - 1].strip() != stop.group(1) or open_quote(t)): t += "\n" + L[i]; i += 1      # one command on more lines
        git = f'<i class="git"><i data-t="{html.escape(branch)}"></i></i>' if branch and TERM["dir"] in way else ""
        out.append(f'<span class="tl cmd{" bad" if bad else ""}"><i class="ps1"><i class="dir" data-t="{html.escape(way[-1])}"></i>{git}</i>{words(t)}</span>'); bad = False; way = after_cd(t, way)
        if m := re.search(r"\bgit (?:switch|checkout)(?: -[cb])? ([\w./-]+)\s*(?:#|$)", t): branch = m.group(1)
    return "".join(out)


def shell(title, inner, word="zsh"):
    return f'<div class="code zsh"><div class="code__bar"><b class="code__tab">{esc(title)}</b><span class="code__sh">{word}</span></div><pre><code>{inner}</code></pre></div>'


def output(src, title="Output"):
    return shell(title, "".join(f'<span class="tl">{esc(l) or " "}</span>' for l in src.rstrip("\n").split("\n")), "").replace('class="code zsh"', 'class="code zsh out"')


def python_shell(src, title="", run=""):
    """A session with the Python prompt: >>> is no code, so it is not copied. "run" is the command that starts Python: the first line"""
    out = lines(run) if run else ""; out += "".join(f'<span class="tl cmd"><i class="py" data-t="{l[:3]} "></i>{code("python", l[4:])}</span>'.replace("\n</span>", "</span>") if re.match(r"(>>>|\.\.\.) ", l) else f'<span class="tl">{esc(l) or " "}</span>' for l in src.rstrip("\n").split("\n"))
    return shell(title or "Python", out, "")


# ---------------------------------------------------------------- the editor
def isle(lang, src, name="", at=None, run=""):
    lang = name_of(lang); src = (src or "").rstrip("\n"); at = {int(x) for x in (at if isinstance(at, (list, set)) else [at] if at else [])}; n = src.count("\n") + 1
    if at and max(at) > n: raise ValueError(f"{name or lang}: the line of the caret is {max(at)}, and the code has {n} lines")
    nums = "\n".join(f"<b>{i}</b>" if i in at else str(i) for i in range(1, n + 1)); row = f' style="--at:{min(at) - 1}"' if at else ""
    return (f'<div class="code isle" data-lang="{html.escape(lang)}"><div class="code__bar"><b class="code__tab">{esc(name or TAB.get(lang, lang))}</b></div>'
            f'<pre{row}><span class="ln" aria-hidden="true">{nums}</span><code>{code(lang, src)}</code></pre>{runs(run)}</div>')


REMARK = re.compile(r"\(|[A-Z][a-z]+\b(?!=)")      # "(imported by ...)", "Data file. ..."
def runs(run):
    """The line under a file: the command that starts it, as a terminal, or a remark in words"""
    if not (run or "").strip(): return ""
    if REMARK.match(run): return f'<p class="code__note">{esc(run.strip("()") if run.startswith("(") and run.endswith(")") and run.count("(") == 1 else run)}</p>'
    m = re.match(r"(.*?)\s{2,}(\(.*\).*)$", run, re.S); cmd, note = (m.group(1), m.group(2)) if m else (run, "")
    return f'<div class="code__run"><pre><code>{lines(cmd)}</code></pre></div>' + (f'<p class="code__note">{esc(note)}</p>' if note else "")


# ---------------------------------------------------------------- the two ways in
def is_term(lang, src, title=""):
    if re.match(r"\.\w|[\w./-]+\.(sh|zsh|bash|env|example)\b", title or "") or src.startswith("#!"): return False      # a file with shell code, not a terminal
    return name_of(lang) == "bash" or name_of(lang) == "text" and re.search(r"^\$ ", src, re.M) is not None


def quiet(src):
    """A text that is no code: no tab and no numbers. grid: columns made with spaces scroll, and do not break"""
    return f'<pre class="cx{" grid" if re.search(r"\\S   *\\S.*\\n.*\\S   *\\S", src) else ""}" data-lang="text"><code>{esc(src.rstrip(chr(10)))}</code></pre>'


def box(c):
    if is_term(c.get("lang"), c["src"], c.get("title")): return shell(c.get("title") or "Terminal", lines(c["src"])) + runs(c.get("run"))
    if re.match(r">>> ", c["src"]): return python_shell(c["src"], c.get("title"), c.get("run"))
    if name_of(c.get("lang")) == "text" and not c.get("title"): return quiet(c["src"])
    return isle(c.get("lang"), c["src"], c.get("title", ""), c.get("at"), c.get("run", ""))


def fence(info, src, prose=None):
    lang, _, rest = info.strip().partition(" "); name, _, at = rest.strip().partition(":"); at = [int(x) for x in at.split(",") if x.isdigit()]; lang = lang or "text"
    if lang == "answer": return f'<div class="answer">{prose(src) if prose else esc(src)}</div>'
    if lang == "out": return output(src, name or "Output")
    if is_term(lang, src, name): return shell(name or "Terminal", lines(src))
    if re.match(r">>> ", src): return python_shell(src)
    if name_of(lang) == "text" and not name: return quiet(src)
    return isle(lang, src, name, at)
