#!/usr/bin/env python3
"""Serves the examples on 127.0.0.1 with HTTP range requests (PMTiles reads its files by ranges). Usage: tools/serve.py [port]"""
import os, re, sys
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer

class Handler(SimpleHTTPRequestHandler):
    # local work: the page, its code and styles always as they are now (the engine's entry keeps its name between builds);
    # the data (tiles, PMTiles ranges, GeoJSON, music) kept by the browser for an hour, as a host would, so a step's
    # tiles are not fetched again at every scroll (with no-store everything was, and the maps filled slowly)
    DATA = (".pmtiles", ".geojson", ".pbf", ".png", ".jpg", ".webp", ".mp3", ".woff2", ".ttf")
    def end_headers(self):
        path = self.path.split("?", 1)[0]
        self.send_header("Cache-Control", "public, max-age=3600" if path.endswith(self.DATA) else "no-store")
        super().end_headers()

    def send_head(self):
        rng = self.headers.get("Range")
        path = self.translate_path(self.path)
        if not rng or not os.path.isfile(path):
            return super().send_head()
        m = re.match(r"bytes=(\d*)-(\d*)$", rng.strip())
        size = os.path.getsize(path)
        if not m:
            self.send_error(416); return None
        a, b = m.group(1), m.group(2)
        start, end = (size - int(b), size - 1) if a == "" else (int(a), min(int(b), size - 1) if b else size - 1)
        if start > end or start >= size:
            self.send_response(416); self.send_header("Content-Range", f"bytes */{size}"); self.end_headers(); return None
        f = open(path, "rb"); f.seek(start)
        self.send_response(206)
        self.send_header("Content-Type", self.guess_type(path))
        self.send_header("Content-Range", f"bytes {start}-{end}/{size}")
        self.send_header("Content-Length", str(end - start + 1))
        self.send_header("Accept-Ranges", "bytes")
        self.end_headers()
        self._remaining = end - start + 1
        return f
    def copyfile(self, src, dst):
        n = getattr(self, "_remaining", None)
        if n is None: return super().copyfile(src, dst)
        while n > 0:
            chunk = src.read(min(65536, n))
            if not chunk: break
            dst.write(chunk); n -= len(chunk)
        self._remaining = None

os.chdir(os.path.join(os.path.dirname(os.path.abspath(__file__)), ".."))
ThreadingHTTPServer(("127.0.0.1", int(sys.argv[1]) if len(sys.argv) > 1 else 8766), Handler).serve_forever()
