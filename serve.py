#!/usr/bin/env python3
"""Local dev server that mimics Vercel's cleanUrls behavior (serves /music -> music.html)."""
import http.server
import os

class CleanURLHandler(http.server.SimpleHTTPRequestHandler):
    def do_GET(self):
        path = self.path.split("?")[0].split("#")[0]
        if path != "/" and not os.path.splitext(path)[1]:
            candidate = path.lstrip("/") + ".html"
            if os.path.isfile(candidate):
                self.path = path + ".html"
        return super().do_GET()

if __name__ == "__main__":
    http.server.test(HandlerClass=CleanURLHandler, port=8765)
