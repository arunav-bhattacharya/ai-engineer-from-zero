#!/usr/bin/env python3
"""Local preview server with HTTP byte ranges, so videos and audio can seek (python -m http.server cannot).
usage: python3 redo/pipeline/serve.py [DIR] [PORT]
When DIR is the repo's web/ folder, /lessons/LID/ and the old /redo/LID/ show web/lessons/LID/; a lesson file that is not
published there comes from redo/sample/ (the one build folder), so a worktree can check its pages with no publish step."""
import os, re, sys
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer


class RangeHandler(SimpleHTTPRequestHandler):
    def translate_path(self, path):
        # on the repo's web/ folder, /lessons/X (and the old /redo/X) is web/lessons/X, or redo/sample/X when not published
        p = super().translate_path(path)
        web = os.path.abspath(self.directory)
        sample = os.path.join(os.path.dirname(web), "redo", "sample")
        if os.path.basename(web) != "web" or not os.path.isdir(sample):
            return p
        rel = os.path.relpath(p, web).split(os.sep)
        if rel[0] not in ("lessons", "redo") or len(rel) < 2:
            return p
        pub = os.path.join(web, "lessons", *rel[1:])
        return pub if os.path.exists(pub) else os.path.join(sample, *rel[1:])

    def send_head(self):
        m = re.fullmatch(r"bytes=(\d*)-(\d*)", self.headers.get("Range", ""))
        path = self.translate_path(self.path)
        if not m or not os.path.isfile(path):
            return super().send_head()
        size = os.path.getsize(path)
        a, b = m.groups()
        start, end = (int(a), int(b) if b else size - 1) if a else (max(0, size - int(b or 0)), size - 1)
        if start >= size:
            self.send_error(416, "Range not satisfiable"); return None
        end = min(end, size - 1)
        f = open(path, "rb"); f.seek(start)
        self.send_response(206)
        self.send_header("Content-Type", self.guess_type(path))
        self.send_header("Content-Range", f"bytes {start}-{end}/{size}")
        self.send_header("Content-Length", str(end - start + 1))
        self.send_header("Accept-Ranges", "bytes")
        self.end_headers()
        self.remaining = end - start + 1
        return f

    def copyfile(self, src, dst):
        n = getattr(self, "remaining", None)
        if n is None:
            return super().copyfile(src, dst)
        while n > 0 and (chunk := src.read(min(n, 1 << 16))):
            dst.write(chunk); n -= len(chunk)

    def end_headers(self):
        if not self.headers.get("Range"):
            self.send_header("Accept-Ranges", "bytes")
        super().end_headers()


if __name__ == "__main__":
    root, port = (sys.argv[1:] + ["."])[0], int((sys.argv[2:] + ["8765"])[0])
    print(f"serving {os.path.abspath(root)} on http://localhost:{port}", flush=True)
    ThreadingHTTPServer(("", port), partial(RangeHandler, directory=root)).serve_forever()
