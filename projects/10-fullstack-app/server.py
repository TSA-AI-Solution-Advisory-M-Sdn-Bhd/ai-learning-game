"""后端：接收浏览器的请求，检查、限流、调用模型、保存对话，再把回答一段段传回去。

运行：python3 10-fullstack-app/server.py　然后打开 http://localhost:8000
停止：按 Ctrl + C

只用标准库，方便你看清每一步。用户多了以后，可以换成 FastAPI 之类的框架，结构不变。
"""
import json
import re
import secrets
import sys
import time
from http.cookies import CookieError, SimpleCookie
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
import config  # noqa: E402
import llm  # noqa: E402
from db import Database  # noqa: E402
from limiter import RateLimiter  # noqa: E402

STATIC = {      # 只有列在这里的文件才能访问，从根本上避免别人读到 .env 或数据库
    "/": ("index.html", "text/html; charset=utf-8"),
    "/style.css": ("style.css", "text/css; charset=utf-8"),
    "/app.js": ("app.js", "text/javascript; charset=utf-8"),
}
SECURITY_HEADERS = {
    "Content-Security-Policy": "default-src 'self'; frame-ancestors 'none'; base-uri 'none'; form-action 'self'",
    "X-Content-Type-Options": "nosniff",
    "Referrer-Policy": "no-referrer",
}


class HttpError(Exception):
    def __init__(self, status, message):
        super().__init__(message)
        self.status = status


def log(**fields):
    """一行一条 JSON，方便搜索和统计。不记录聊天内容，保护用户隐私。"""
    print(json.dumps({"time": time.strftime("%Y-%m-%dT%H:%M:%S"), **fields}, ensure_ascii=False), flush=True)


class Handler(BaseHTTPRequestHandler):
    server_version = "app"
    sys_version = ""
    timeout = 60        # 对方一直不发完数据，就断开

    # ---------- 路由 ----------
    def do_GET(self):
        self.route({"/health": self.health, "/api/history": self.history, **{path: self.static for path in STATIC}})

    def do_POST(self):
        self.route({"/api/chat": self.chat, "/api/clear": self.clear})

    def route(self, table):
        self.started, self.status, self.extra, self.new_session = time.time(), 0, {}, None
        self.path_only = self.path.split("?", 1)[0]
        try:
            if self.path_only not in table:
                raise HttpError(404, "没有这个页面")
            table[self.path_only]()
        except HttpError as e:
            self.send_json(e.status, {"error": str(e)})
        except (BrokenPipeError, ConnectionResetError, TimeoutError):
            self.extra["note"] = "访客中途离开"
        except Exception as e:                      # 细节写日志，用户只看到一句人话
            self.extra["error"] = repr(e)
            if not self.status:
                self.send_json(500, {"error": "服务器出错了，请稍后再试。"})
        finally:
            log(method=self.command, path=self.path_only, status=self.status, ms=round((time.time() - self.started) * 1000), **self.extra)

    # ---------- 各个接口 ----------
    def health(self):
        self.server.db.ping()
        self.send_json(200, {"ok": True})

    def static(self):
        name, kind = STATIC[self.path_only]
        self.reply(200, kind, (config.ROOT / "static" / name).read_bytes())

    def history(self):
        self.send_json(200, {"messages": self.server.db.history(self.session(), 200), "mode": config.AI_MODE})

    def clear(self):
        self.read_json()
        self.server.db.clear(self.session())
        self.send_json(200, {"ok": True})

    def chat(self):
        text = self.read_json().get("message")
        if not isinstance(text, str) or not text.strip():
            raise HttpError(400, "请先输入内容")
        text = text.strip()
        if len(text) > config.MAX_MESSAGE_CHARS:
            raise HttpError(400, f"内容太长，最多 {config.MAX_MESSAGE_CHARS} 个字")
        if reason := self.server.limiter.check(self.visitor()):
            raise HttpError(429, reason)

        session, db = self.session(), self.server.db
        messages = db.history(session, config.HISTORY_MESSAGES)
        while messages and messages[0]["role"] != "user":       # 历史必须从用户的话开始
            messages.pop(0)
        messages.append({"role": "user", "content": text})

        # SSE：连接保持打开，来一段就发一段
        self.start(200, "text/event-stream; charset=utf-8", {"X-Accel-Buffering": "no"})
        answer = ""
        try:
            for kind, value in self.server.stream(messages):
                if kind == "text":
                    answer += value
                    self.event({"text": value})
                else:
                    self.extra.update(value)                    # 用量写进日志，方便算费用
            if not answer.strip():
                raise llm.LLMError("没有得到回答，请再试一次。", "空回答")
            db.save_turn(session, text, answer)
            self.event({"done": True, "truncated": self.extra.get("stop_reason") == "max_tokens"})
        except llm.LLMError as e:
            self.extra["error"] = e.detail
            self.event({"error": str(e)})
        except (BrokenPipeError, ConnectionResetError):
            raise
        except Exception as e:                                  # 已经开始发送，不能再改状态码，只能发一条错误
            self.extra["error"] = repr(e)
            self.event({"error": "服务器出错了，请稍后再试。"})

    # ---------- 小工具 ----------
    def read_json(self):
        if self.headers.get("Content-Type", "").split(";")[0].strip() != "application/json":
            raise HttpError(415, "只接受 JSON")                  # 同时挡住别的网站用表单偷偷提交
        try:
            size = int(self.headers.get("Content-Length", ""))
        except ValueError:
            raise HttpError(411, "缺少内容长度") from None
        if not 0 <= size <= 64_000:
            raise HttpError(413, "内容太大")
        try:
            data = json.loads(self.rfile.read(size))
        except (json.JSONDecodeError, UnicodeDecodeError):
            raise HttpError(400, "不是合法的 JSON") from None
        if not isinstance(data, dict):
            raise HttpError(400, "格式不对")
        return data

    def session(self):
        """用一个猜不到的随机编号区分访客，放在 Cookie 里。它不是登录系统，正式产品要加上账号。"""
        if self.new_session:
            return self.new_session
        try:
            found = SimpleCookie(self.headers.get("Cookie", "")).get("sid")
        except CookieError:
            found = None
        if found and re.fullmatch(r"[\w-]{43}", found.value):
            return found.value
        self.new_session = secrets.token_urlsafe(32)
        return self.new_session

    def visitor(self):
        if config.TRUST_PROXY and (forwarded := self.headers.get("X-Forwarded-For")):
            return forwarded.split(",")[-1].strip()             # 最后一个是紧挨着我们的代理写的，别人伪造不了
        return self.client_address[0]

    def start(self, status, kind, headers=None):
        self.status = status
        self.send_response(status)
        for key, value in {"Content-Type": kind, "Cache-Control": "no-store", **SECURITY_HEADERS, **(headers or {})}.items():
            self.send_header(key, value)
        if self.new_session:
            secure = "; Secure" if config.SECURE_COOKIE else ""
            self.send_header("Set-Cookie", f"sid={self.new_session}; Path=/; HttpOnly; SameSite=Lax; Max-Age=31536000{secure}")
        self.end_headers()

    def reply(self, status, kind, body):
        self.start(status, kind, {"Content-Length": str(len(body))})
        self.wfile.write(body)

    def send_json(self, status, data):
        try:
            self.reply(status, "application/json; charset=utf-8", json.dumps(data, ensure_ascii=False).encode())
        except (BrokenPipeError, ConnectionResetError):
            pass

    def event(self, data):
        self.wfile.write(f"data: {json.dumps(data, ensure_ascii=False)}\n\n".encode())
        self.wfile.flush()

    def log_message(self, *args):       # 关掉默认的日志，用我们自己的
        pass


class App(ThreadingHTTPServer):
    daemon_threads = True

    def __init__(self, address, db_path, per_minute=None, per_day=None, stream=llm.stream):
        super().__init__(address, Handler)
        self.db = Database(db_path)
        self.limiter = RateLimiter(per_minute or config.RATE_PER_MINUTE, per_day or config.DAILY_LIMIT)
        self.stream = stream            # 测试时可以换成假的模型


def main():
    try:
        app = App((config.HOST, config.PORT), config.DB_PATH)
    except OSError as e:
        sys.exit(f"无法使用端口 {config.PORT}：{e.strerror}。换一个试试：PORT=8001 python3 server.py")
    mode = "离线模拟（免费）" if config.AI_MODE != "claude" else f"真实模型 {config.AI_MODEL}（会产生费用）"
    print(f"服务已启动：http://localhost:{config.PORT}\n模式：{mode}\n按 Ctrl + C 停止\n", flush=True)
    try:
        app.serve_forever()
    except KeyboardInterrupt:
        print("\n已停止")
    finally:
        app.server_close()


if __name__ == "__main__":
    main()
