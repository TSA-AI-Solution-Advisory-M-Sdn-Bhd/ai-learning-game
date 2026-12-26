"""自动测试。运行：python3 -m unittest discover -s tests
用假的模型，所以又快又免费，每次结果都一样。"""
import http.client
import io
import json
import os
import sys
import tempfile
import threading
import unittest
from contextlib import redirect_stdout
from pathlib import Path

os.environ["AI_MODE"] = "mock"      # 测试绝不调用真实模型
sys.path.insert(0, str(Path(__file__).resolve().parents[1]))
import config  # noqa: E402
import llm  # noqa: E402
import server  # noqa: E402
from limiter import RateLimiter  # noqa: E402


class AppTest(unittest.TestCase):
    def setUp(self):
        self.output = io.StringIO()
        quiet = redirect_stdout(self.output)
        quiet.__enter__()
        self.addCleanup(quiet.__exit__, None, None, None)
        self.tmp = tempfile.TemporaryDirectory()
        self.addCleanup(self.tmp.cleanup)
        self.seen = []
        self.start()

    def start(self, stream=None, **limits):
        def fake(messages):
            self.seen.append(messages)
            yield "text", "你"
            yield "text", "好"
            yield "done", {"input_tokens": 1, "output_tokens": 2, "stop_reason": "end_turn"}
        app = server.App(("127.0.0.1", 0), Path(self.tmp.name) / "test.db", stream=stream or fake, **{"per_minute": 100, "per_day": 1000, **limits})
        threading.Thread(target=app.serve_forever, kwargs={"poll_interval": 0.02}, daemon=True).start()
        self.addCleanup(app.server_close)
        self.addCleanup(app.shutdown)
        self.port = app.server_address[1]

    def call(self, method, path, body=None, cookie=None, headers=None):
        c = http.client.HTTPConnection("127.0.0.1", self.port, timeout=5)
        head = {"Content-Type": "application/json"} if body is not None else {}
        if cookie:
            head["Cookie"] = cookie
        data = body if isinstance(body, (bytes, type(None))) else json.dumps(body).encode()
        c.request(method, path, data, {**head, **(headers or {})})
        r = c.getresponse()
        r.text = r.read().decode()
        c.close()
        return r

    def ask(self, message, cookie=None):
        r = self.call("POST", "/api/chat", {"message": message}, cookie)
        r.events = [json.loads(e[6:]) for e in r.text.split("\n\n") if e.startswith("data: ")]
        r.cookie = (r.getheader("Set-Cookie") or cookie or "").split(";")[0]
        return r

    def history(self, cookie):
        return json.loads(self.call("GET", "/api/history", cookie=cookie).text)["messages"]

    def test_health_and_pages(self):
        self.assertEqual(json.loads(self.call("GET", "/health").text), {"ok": True})
        page = self.call("GET", "/")
        self.assertIn("我的 AI 助手", page.text)
        self.assertIn("default-src 'self'", page.getheader("Content-Security-Policy"))

    def test_private_files_are_not_served(self):
        for path in ("/.env", "/config.py", "/../config.py", "/static/../.env", "/data/app.db", "//etc/passwd", "/%2e%2e/config.py"):
            self.assertEqual(self.call("GET", path).status, 404, path)

    def test_chat_streams_and_is_saved(self):
        r = self.ask("第一句")
        self.assertEqual([e.get("text") for e in r.events[:2]], ["你", "好"])
        self.assertTrue(r.events[-1]["done"])
        self.assertIn("HttpOnly", r.getheader("Set-Cookie"))
        self.assertEqual(self.history(r.cookie), [{"role": "user", "content": "第一句"}, {"role": "assistant", "content": "你好"}])
        self.ask("第二句", r.cookie)
        self.assertEqual([m["content"] for m in self.seen[-1]], ["第一句", "你好", "第二句"])     # 历史被一起发给模型

    def test_visitors_cannot_see_each_other(self):
        a, b = self.ask("甲的秘密"), self.ask("乙的问题")
        self.assertNotEqual(a.cookie, b.cookie)
        self.assertNotIn("甲的秘密", json.dumps(self.history(b.cookie), ensure_ascii=False))
        self.assertEqual(self.history("sid=' OR 1=1 --"), [])

    def test_bad_input(self):
        self.assertEqual(self.ask("   ").status, 400)
        self.assertEqual(self.ask("长" * (config.MAX_MESSAGE_CHARS + 1)).status, 400)
        self.assertEqual(self.call("POST", "/api/chat", {"message": 123}).status, 400)
        self.assertEqual(self.call("POST", "/api/chat", b"{oops").status, 400)
        self.assertEqual(self.call("POST", "/api/chat", b"[1]").status, 400)
        self.assertEqual(self.call("POST", "/api/chat", b"message=hi", headers={"Content-Type": "application/x-www-form-urlencoded"}).status, 415)
        self.assertEqual(self.call("POST", "/api/chat", b"x" * 65000).status, 413)
        self.assertEqual(self.seen, [])         # 不合格的请求，一次都不该花钱调用模型

    def test_rate_limit(self):
        self.start(per_minute=2)
        self.assertEqual([self.ask("嗨").status for _ in range(3)], [200, 200, 429])

    def test_model_failure_is_friendly_and_not_saved(self):
        def broken(messages):
            yield "text", "说到一半"
            raise llm.LLMError("AI 服务正忙，请稍后再试。", "secret-detail")
        self.start(broken)
        r = self.ask("嗨")
        self.assertEqual(r.events[-1], {"error": "AI 服务正忙，请稍后再试。"})
        self.assertNotIn("secret-detail", r.text)
        self.assertEqual(self.history(r.cookie), [])

    def test_unexpected_error_is_hidden(self):
        def crash(messages):
            raise RuntimeError("database password is 123")
            yield
        self.start(crash)
        r = self.ask("嗨")
        self.assertIn("服务器出错了", r.events[-1]["error"])
        self.assertNotIn("password", r.text)

    def test_clear(self):
        r = self.ask("嗨")
        self.assertEqual(self.call("POST", "/api/clear", {}, r.cookie).status, 200)
        self.assertEqual(self.history(r.cookie), [])

    def test_logs_do_not_contain_messages(self):
        self.ask("我的私人内容")
        self.assertNotIn("我的私人内容", self.output.getvalue())


class LimiterTest(unittest.TestCase):
    def test_minute_window_and_daily_total(self):
        now, day = [0.0], ["周一"]
        limiter = RateLimiter(2, 3, clock=lambda: now[0], today=lambda: day[0])
        self.assertIsNone(limiter.check("a"))
        self.assertIsNone(limiter.check("a"))
        self.assertIn("太快", limiter.check("a"))
        now[0] = 61
        self.assertIsNone(limiter.check("a"))
        self.assertIn("用完", limiter.check("b"))
        day[0] = "周二"
        self.assertIsNone(limiter.check("b"))


if __name__ == "__main__":
    unittest.main()
