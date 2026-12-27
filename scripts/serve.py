"""Zero dependency local static server (Python 3)."""
from http.server import ThreadingHTTPServer, SimpleHTTPRequestHandler
from pathlib import Path
import os
class Handler(SimpleHTTPRequestHandler):
    extensions_map = {**SimpleHTTPRequestHandler.extensions_map, ".mjs":"text/javascript", ".webmanifest":"application/manifest+json"}
    def end_headers(self):
        self.send_header("Cache-Control", "no-cache")
        super().end_headers()
os.chdir(Path(__file__).resolve().parent.parent / "dist")
print("CS Atlas: http://127.0.0.1:4173/")
ThreadingHTTPServer(("127.0.0.1", 4173), Handler).serve_forever()
