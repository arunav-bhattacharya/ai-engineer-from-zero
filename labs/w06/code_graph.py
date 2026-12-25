# w06/code_graph.py: a graph of your own code, made with no model. What breaks if you change one function? (Python only)
# Run: uv run python w06/code_graph.py llm.chat      (add a number for the hops)
import ast
import sys
from collections import Counter, defaultdict
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
SKIP = {".venv", "envs", "node_modules", "adapters"}


def methods(trees):
    """Method name -> the classes that have it, in all files."""
    out = defaultdict(set)
    for module, tree in trees.items():
        for c in (n for n in ast.walk(tree) if isinstance(n, ast.ClassDef)):
            for f in c.body:
                if isinstance(f, ast.FunctionDef):
                    out[f.name].add(f"{module}.{c.name}")
    return out


def read(module, tree, owners):
    """Yield (caller, callee, tag). EXTRACTED: the file names the callee. INFERRED: only one class has this method."""
    known = {n.name: f"{module}.{n.name}" for n in tree.body if isinstance(n, (ast.FunctionDef, ast.ClassDef))}
    for node in ast.walk(tree):
        if isinstance(node, ast.ImportFrom) and node.module and not node.level:
            known.update({a.asname or a.name: f"{node.module}.{a.name}" for a in node.names})
        elif isinstance(node, ast.Import):
            known.update({a.asname or a.name: a.name for a in node.names})
    for top in tree.body:
        caller = f"{module}.{top.name}" if isinstance(top, (ast.FunctionDef, ast.ClassDef)) else module
        for f in (n.func for n in ast.walk(top) if isinstance(n, ast.Call)):
            if isinstance(f, ast.Name) and f.id in known:
                yield caller, known[f.id], "EXTRACTED"
            elif isinstance(f, ast.Attribute) and isinstance(f.value, ast.Name) and f.value.id in known:
                yield caller, f"{known[f.value.id]}.{f.attr}", "EXTRACTED"
            elif isinstance(f, ast.Attribute) and len(owners[f.attr]) == 1:
                yield caller, f"{min(owners[f.attr])}.{f.attr}", "INFERRED"


def callers(links, target, hops):
    """Walk against the arrows: {caller: number of hops}."""
    into = defaultdict(set)
    for a, b, _ in links:
        into[b].add(a)
    found, edge = {}, {target}
    for hop in range(1, hops + 1):
        edge = {c for t in edge for c in into[t]} - found.keys() - {target}
        found |= dict.fromkeys(edge, hop)
    return found


def graph(root=ROOT):
    trees = {".".join(p.relative_to(root).with_suffix("").parts): ast.parse(p.read_text(encoding="utf-8"))
             for p in sorted(root.rglob("*.py")) if not SKIP & set(p.relative_to(root).parts)}
    owners = methods(trees)
    return len(trees), {link for module, tree in trees.items() for link in read(module, tree, owners)}


if __name__ == "__main__":
    target = sys.argv[1] if sys.argv[1:] else "llm.chat"
    hops = int(sys.argv[2]) if sys.argv[2:] else 3
    files, links = graph()
    print(f"{files} files, {len(links)} links: {dict(Counter(tag for _, _, tag in links))}")
    found = callers(links, target, hops)
    for hop in range(1, hops + 1):
        names = sorted(n for n, h in found.items() if h == hop)
        print(f"hop {hop}: {len(names):3} callers of {target}, for example {', '.join(names[:3])}")
