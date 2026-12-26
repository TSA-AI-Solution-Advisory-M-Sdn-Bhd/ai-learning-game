"""在本机启动游戏的 PWA 版。只有这台电脑能访问，不会对外公开。

通常不用直接运行它，双击“启动PWA.command”即可。
端口固定为 8765：安装好的应用和存档都绑定在这个地址上，换了端口就找不到了。
"""
import json
import sys
import threading
import urllib.request
import webbrowser
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path

GAME = Path(__file__).resolve().parents[1] / "game"
PORT = 8765
URL = f"http://localhost:{PORT}/"


class Handler(SimpleHTTPRequestHandler):
    extensions_map = {**SimpleHTTPRequestHandler.extensions_map, ".webmanifest": "application/manifest+json", ".js": "text/javascript"}

    def end_headers(self):
        self.send_header("Cache-Control", "no-cache")   # 每次都确认有没有新版本
        super().end_headers()

    def log_message(self, *args):
        pass


def already_running():
    try:
        with urllib.request.urlopen(URL + "manifest.webmanifest", timeout=2) as r:
            return json.load(r).get("name") == "AI 通关文牒"
    except (OSError, ValueError):
        return False


def main():
    open_page = "--no-open" not in sys.argv
    try:
        server = ThreadingHTTPServer(("127.0.0.1", PORT), partial(Handler, directory=str(GAME)))
    except OSError:
        if already_running():
            print("游戏已经在运行，直接打开。")
            if open_page:
                webbrowser.open(URL)
            return
        sys.exit(f"端口 {PORT} 被别的程序占用了。关掉那个程序，再试一次。")
    print(f"《AI 通关文牒》已启动：{URL}\n\n第一次使用：打开“文牒”页，点“安装”，它就会变成桌面上的应用。\n"
          "装好并打开过一次之后，不开这个窗口也能玩。\n\n要停止，按 Control + C，或直接关掉这个窗口。", flush=True)
    if open_page:
        threading.Timer(0.4, webbrowser.open, [URL]).start()
    try:
        server.serve_forever()
    except KeyboardInterrupt:
        print("\n已停止")


if __name__ == "__main__":
    main()
