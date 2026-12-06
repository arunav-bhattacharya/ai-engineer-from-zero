"""Point the main site at the redo pages that are live.

Writes web/redo/live.json (the lessons with a page in web/redo) and puts a small script into web/index.html:
when the hash names a live lesson (for example #w01d4), the main page opens /redo/w01d4/ instead.
live.json sits behind the sign-in, like the redo pages, so a visitor who is not signed in stays on the main page.
Safe to run again: the script is replaced, never added twice.
usage: python3 redo/pipeline/live_index.py
"""
import json, pathlib, re

REPO = pathlib.Path(__file__).resolve().parents[2]
WEB = REPO / "web"
live = sorted(p.name for p in (WEB / "redo").iterdir() if (p / "index.html").exists())
(WEB / "redo/live.json").write_text(json.dumps(live) + "\n")

JS = ('<script id="redo-live">(function(){var L;function go(){var i=location.hash.slice(1).split(/[^a-z0-9]/)[0];'
      'if(L&&i&&L.indexOf(i)>=0)location.replace("redo/"+i+"/")}addEventListener("hashchange",go);'
      'fetch("redo/live.json",{cache:"no-store"}).then(function(r){return r.ok?r.json():[]})'
      '.then(function(a){L=a;go()},function(){})})();</script>')
page = (WEB / "index.html").read_text()
page, n = re.subn(r'<script id="redo-live">.*?</script>', lambda m: JS, page, count=1, flags=re.S)
if not n:
    anchor = '<meta charset="utf-8">'
    assert anchor in page, "main page head changed: put the redo-live script in by hand"
    page = page.replace(anchor, anchor + "\n" + JS, 1)
(WEB / "index.html").write_text(page)
print("live redo pages:", " ".join(live))
